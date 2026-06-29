import { Box, Button, IconButton, Typography } from '@mui/material'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import React, { useRef } from 'react'
import { Item } from '../../../common/snippets'
import { useState } from 'react'
import jsPDF from 'jspdf'
import moment from 'moment'
import autoTable from 'jspdf-autotable'
import { useEffect } from 'react'
import LRWiseDetailedTable from './ReportTable/LRWiseDetailedTable'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoNormal } from '../../../common/font/Roboto-normal'
import { backGroundColor, focusElemnt, navigation3 } from '../../../common/helper'
import LRWiseDetailedExcel from './excelTable/LRWiseDetailedexcel'
import * as id from '../reportId'
import AppsIcon from '@mui/icons-material/Apps'
import * as mdt from '../../../common/modaltypes'
import { DetailsReportHeaderExcel, DetailsReportHeaderExcelForBoth, DetailsReportHeaderExcelFormattedLRNO, calculateDynamicFormatLandscape, calculateDynamicFormatPortrait, calculateTotalTableWidth } from './NonMovementConstant'
import { generateDynamicColumnStyles } from '../../../common/helper'


export const LRWiseDetailedStatus = (props) => {
    const tableRef = useRef(null);
    const {tableData2=[],UseToPayAsCOD}=props
    const { loginData, tableData, updateLoader, filterData, disableExcel, updateModal, manageColumn, columnSummaryDefs, isPdfLoading, setIsPdfLoading, isBranchWise,UseFormattedLRinReports } = props
    const {DefaultCurrencyID}=props
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const [reportData, setReportData] = useState([])    
    let selectedFields = manageColumn.filter((item) => item.isSelected).reduce((result, item) => ({ ...result, [item.field]: true }), {})
    const mainHeader = ['srNo', 'FullLRNo', 'BookingDateTime', 'BookingBranch', 'Sender', 'Receiver', 'PaymentType', 'CurrentCity', 'LastStatus', 'LastTransactionTime']
    if (UseFormattedLRinReports === 3) {
        const lrIndex = mainHeader.indexOf('FullLRNo');
        if (lrIndex !== -1) {
            mainHeader.splice(lrIndex + 1, 0, 'FormattedLRNO');
        }
    }
    const matchFields = Object.fromEntries(
        Object.entries(selectedFields).filter(([key]) => mainHeader.includes(key))
    );
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    useEffect(() => {
      if (!tableData2.length) {
        tableData.sort((a, b) => {
          return a.BookingCity - b.BookingCity
        })
        const data =tableData.map((item)=>({...item,PaymentType:UseToPayAsCOD===1&&item.PaymentTypeID===2?'COD':item.PaymentTypeID===7?'COD(MANUAL)':item.PaymentTypeID===9?'COD(DDDV)':item.PaymentType}))
        CityWiseGroupData(data)
      } else {
        tableData.sort((a, b) => {
          return a.BookingCity - b.BookingCity
        })
        const data =tableData.map((item)=>({...item,PaymentType:UseToPayAsCOD===1&&item.PaymentTypeID===2?'COD':item.PaymentTypeID===7?'COD(MANUAL)':item.PaymentTypeID===9?'COD(DDDV)':item.PaymentType}))
        const data2=tableData2.map((item)=>({...item,PaymentType:UseToPayAsCOD===1&&item.PaymentType==="TOPAY"?'COD':item.PaymentType==='TOPAY(MANUAL)'?'COD(MANUAL)':item.PaymentType==='TOPAY(DDDV)'?'COD(DDDV)':item.PaymentType}))
        CityWiseGroupData(data,data2)
      }
    }, [tableData, tableData2])
    const GroupData = (array) => {
        if (array.length >= 1) {
            var newData = {}
            array?.forEach((item, index) => {
                if (!(item['DestinationCity'] in newData)) {
                    newData[item['DestinationCity']] = []
                }
                newData[item['DestinationCity']].push({
                    isRowData: true,
                    FullLRNo: item['FullLRNo'],
                    FormattedLRNO:item['FormattedLRNO'],
                    ManualLRNo: item['ManualLRNo'] === null ? '' : item['ManualLRNo'],
                    BookingDate: moment(item['BookingDate']).format("DD-MMM-YY"),
                    BookingTime: moment(item['BookingTime']).format("HH:mm"),
                    BookingDateTime: item['BookingDateTime'],
                    BookingBranch: item['BookingBranch'],
                    BookingCity: item['BookingCity'],
                    DestinationBranch: item['DestinationBranch'],
                    DestinationCity: item['DestinationCity'],
                    Sender: item['Sender'],
                    SenderContactNo: item['SenderContactNo'],
                    Receiver: item['Receiver'],
                    ReceiverContactNo: item['ReceiverContactNo'],
                    PaymentType: item['PaymentType'],
                    CurrentCity: item['CurrentCity'],
                    CurrentBranch: item['CurrentBranch'],
                    LastStatus: item['LastStatus'],
                    SinceDays: item['SinceDays'],
                    NOP: item['NOP'],
                    Freight: item['Freight'],
                    DocumentCharges: item['DocumentCharges'],
                    CartageAmount: item['CartageAmount'],
                    HamaliCharges: item['HamaliCharges'],
                    OperatorHamaliChg: item['OperatorHamaliChg'],
                    Valuation: item['Valuation'],
                    OtherCharges: item['OtherCharges'],
                    ServiceTaxAmount: item['ServiceTaxAmount'],
                    NetAmount: item['NetAmount'],
                    LastTransactionTime: item['LastTransactionTime'],
                    DaysInterval: item['DaysInterval'],
                    BookedByUser: item['BookedByUser']

                })
            })
            let totalUnits = 0;
            let totalFrgtChrg = 0;
            let totalDocChrg = 0;
            let totalCartChrg = 0;
            let totalHamChrg = 0;
            let totalOpHam = 0;
            let totalValChrg = 0;
            let totalOthChrg = 0;
            let totalBkgGST = 0;
            let totalNetAmt = 0;
            let sortData = {}
            Object.keys(newData)?.forEach((val) => {
                sortData[val] = newData[val]?.sort((a, b) => {
                    let timeA = moment(a.BookingDateTime).valueOf(),
                        timeB = moment(b.BookingDateTime).valueOf();

                    if (timeA < timeB) {
                        return -1;
                    }
                    if (timeA > timeB) {
                        return 1;
                    }
                    return 0;
                });
            })

            Object.keys(sortData)?.map((val) => {
                sortData[val].forEach((val) => {
                    totalUnits += Number(val.NOP)
                    totalFrgtChrg += Number(val.Freight)
                    totalDocChrg += Number(val.DocumentCharges)
                    totalCartChrg += Number(val.CartageAmount)
                    totalHamChrg += Number(val.HamaliCharges)
                    totalOpHam += Number(val.OperatorHamaliChg)
                    totalValChrg += Number(val.Valuation)
                    totalOthChrg += Number(val.OtherCharges)
                    totalBkgGST += Number(val.ServiceTaxAmount)
                    totalNetAmt += Number(val.NetAmount)
                })
                sortData[val]?.push({ isTotalRow: true, align: "right", caption: `TOTAL: Src. City: ${sortData[val][0].BookingCity} /Dest. City: ${val}`, colSpan: 10, NOP: totalUnits.toFixed(2), Freight: totalFrgtChrg.toFixed(2), DocumentCharges: totalDocChrg.toFixed(2), CartageAmount: totalCartChrg.toFixed(2), HamaliCharges: totalHamChrg.toFixed(2), OperatorHamaliChg: totalOpHam.toFixed(2), Valuation: totalValChrg.toFixed(2), OtherCharges: totalOthChrg.toFixed(2), ServiceTaxAmount: totalBkgGST.toFixed(2), NetAmount: totalNetAmt.toFixed(2) })
                sortData[val]?.unshift({
                    isSubHeadingRow: true, isSubHeadingData: [
                        { caption: "Current State:", value: filterData.stateName, colSpan: 5, align: 'left' },
                        { caption: "Src. City:", value: sortData[val][0].BookingCity, colSpan: 5, align: 'center' },
                        { caption: "Dest. City:", value: val, colSpan: 5, align: 'center' },
                        { caption: filterData.IncludeDate ? 'Booking Date:' : 'Financial Year:', value: filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear, colSpan: 5, align: 'right' },
                    ]
                })
                totalUnits = 0;
                totalFrgtChrg = 0;
                totalDocChrg = 0;
                totalCartChrg = 0;
                totalHamChrg = 0;
                totalOpHam = 0;
                totalValChrg = 0;
                totalOthChrg = 0;
                totalBkgGST = 0;
                totalNetAmt = 0;
            })
            Object.keys(sortData).forEach((item, i) => {
                sortData[item]?.forEach((val, i) => {
                    if (Object.keys(val).length >= 5) {
                        val.srNo = i + 1 - 1
                    }
                })
            })
            const mainData = { ...sortData }
            let bodyData = []
            Object.keys(mainData)?.map((item) => {
                const data = [...bodyData]
                bodyData = [...data, ...mainData[item]]
            })
            // setTableData(bodyData)
            return bodyData;
        } else {
            setReportData([])
        }
    }
    const CityWiseGroupData = (array,array2=[]) => {
        if (array.length >= 1) {
            var newData = {}
            array?.forEach((item, index) => {
                if (!(item['BookingCity'] in newData)) {
                    newData[item['BookingCity']] = []
                }
                newData[item['BookingCity']].push({
                    FullLRNo: item['FullLRNo'],
                    FormattedLRNO: item['FormattedLRNO'],
                    ManualLRNo: item['ManualLRNo'] === null ? '' : item['ManualLRNo'],
                    BookingDate: item['BookingDateTime'],
                    BookingTime: item['BookingDateTime'],
                    BookingDateTime: item['BookingDateTime'],
                    BookingBranch: item['BookingBranch'],
                    DestinationBranch: item['DestinationBranch'],
                    BookingCity: item['BookingCity'],
                    DestinationCity: item['DestinationCity'],
                    Sender: item['Sender'],
                    SenderContactNo: item['SenderContactNo'],
                    Receiver: item['Receiver'],
                    ReceiverContactNo: item['ReceiverContactNo'],
                    PaymentType: item['PaymentType'],
                    CurrentCity: item['CurrentCity'],
                    CurrentBranch: item['CurrentBranch'],
                    LastStatus: item['LastStatus'],
                    SinceDays: item['SinceDays'],
                    NOP: item['NOP'],
                    Freight: item['Freight'],
                    DocumentCharges: item['DocumentCharges'],
                    CartageAmount: item['CartageAmount'],
                    HamaliCharges: item['HamaliCharges'],
                    OperatorHamaliChg: item['OperatorHamaliChg'],
                    Valuation: item['Valuation'],
                    OtherCharges: item['OtherCharges'],
                    ServiceTaxAmount: item['ServiceTaxAmount'],
                    NetAmount: item['NetAmount'],
                    LastTransactionTime: item['LastTransactionTime'],
                    DaysInterval: item['DaysInterval'],
                    BookedByUser: item['BookedByUser']
                })
            })
            let sortData = {}
            Object.keys(newData)?.forEach((val) => {
                sortData[val] = newData[val]?.sort((a, b) => {
                    let cityA = a.DestinationCity.toLowerCase(),
                        cityB = b.DestinationCity.toLowerCase();

                    if (cityA < cityB) {
                        return -1;
                    }
                    if (cityA > cityB) {
                        return 1;
                    }
                    return 0;
                });
            })
            let data = []
            let totalUnits = 0;
            let totalFrgtChrg = 0;
            let totalDocChrg = 0;
            let totalCartChrg = 0;
            let totalHamChrg = 0;
            let totalOpHam = 0;
            let totalValChrg = 0;
            let totalOthChrg = 0;
            let totalBkgGST = 0;
            let totalNetAmt = 0;
            let totalUnits2 = 0;
            let totalFrgtChrg2 = 0;
            let totalDocChrg2 = 0;
            let totalCartChrg2 = 0;
            let totalHamChrg2 = 0;
            let totalOpHam2 = 0;
            let totalValChrg2 = 0;
            let totalOthChrg2 = 0;
            let totalBkgGST2 = 0;
            let totalNetAmt2 = 0;
            Object.keys(sortData)?.forEach((val) => {
                const arr = GroupData(sortData[val])
                const dataFilter = arr?.filter((item) => item.isTotalRow)
                dataFilter?.forEach((val) => {
                    totalUnits += Number(val.NOP)
                    totalFrgtChrg += Number(val.Freight)
                    totalDocChrg += Number(val.DocumentCharges)
                    totalCartChrg += Number(val.CartageAmount)
                    totalHamChrg += Number(val.HamaliCharges)
                    totalOpHam += Number(val.OperatorHamaliChg)
                    totalValChrg += Number(val.Valuation)
                    totalOthChrg += Number(val.OtherCharges)
                    totalBkgGST += Number(val.ServiceTaxAmount)
                    totalNetAmt += Number(val.NetAmount)
                })
                data = [...data, ...arr]
            })
            if(array2.length){
                let newData = {}
                array2?.forEach((item, index) => {
                    if (!(item['BookingCity'] in newData)) {
                        newData[item['BookingCity']] = []
                    }
                    newData[item['BookingCity']].push({
                        FullLRNo: item['FullLRNo'],
                        FormattedLRNO: item['FormattedLRNO'],
                        ManualLRNo: item['ManualLRNo'] === null ? '' : item['ManualLRNo'],
                        BookingDate: item['BookingDateTime'],
                        BookingTime: item['BookingDateTime'],
                        BookingDateTime: item['BookingDateTime'],
                        BookingBranch: item['BookingBranch'],
                        DestinationBranch: item['DestinationBranch'],
                        BookingCity: item['BookingCity'],
                        DestinationCity: item['DestinationCity'],
                        Sender: item['Sender'],
                        SenderContactNo: item['SenderContactNo'],
                        Receiver: item['Receiver'],
                        ReceiverContactNo: item['ReceiverContactNo'],
                        PaymentType: item['PaymentType'],
                        CurrentCity: item['CurrentCity'],
                        CurrentBranch: item['CurrentBranch'],
                        LastStatus: item['LastStatus'],
                        SinceDays: item['SinceDays'],
                        NOP: item['NOP'],
                        Freight: item['Freight'],
                        DocumentCharges: item['DocumentCharges'],
                        CartageAmount: item['CartageAmount'],
                        HamaliCharges: item['HamaliCharges'],
                        OperatorHamaliChg: item['OperatorHamaliChg'],
                        Valuation: item['Valuation'],
                        OtherCharges: item['OtherCharges'],
                        ServiceTaxAmount: item['ServiceTaxAmount'],
                        NetAmount: item['NetAmount'],
                        LastTransactionTime: item['LastTransactionTime'],
                        DaysInterval: item['DaysInterval'],
                        BookedByUser: item['BookedByUser']
                    })
                })
                let sortData = {}
                Object.keys(newData)?.forEach((val) => {
                    sortData[val] = newData[val]?.sort((a, b) => {
                        let cityA = a.DestinationCity.toLowerCase(),
                            cityB = b.DestinationCity.toLowerCase();
    
                        if (cityA < cityB) {
                            return -1;
                        }
                        if (cityA > cityB) {
                            return 1;
                        }
                        return 0;
                    });
                })
                data.unshift({
                  isHeadingRow: true,
                  isHeadingData: [{ caption: 'Booked but Pending Dispatch', value: '', colSpan: 20, align: 'left' }],
                })
                data = [
                  ...data,
                  {
                    isHeadingRow: true,
                    isHeadingData: [{ caption: 'Received But Pending dispatch', value: '', colSpan: 20, align: 'left' }],
                  },
                ]
                Object.keys(sortData)?.forEach((val) => {
                    const arr = GroupData(sortData[val])
                    const dataFilter = arr?.filter((item) => item.isTotalRow)
                    dataFilter?.forEach((val) => {
                        totalUnits2 += Number(val.NOP)
                        totalFrgtChrg2 += Number(val.Freight)
                        totalDocChrg2+= Number(val.DocumentCharges)
                        totalCartChrg2 += Number(val.CartageAmount)
                        totalHamChrg2 += Number(val.HamaliCharges)
                        totalOpHam2 += Number(val.OperatorHamaliChg)
                        totalValChrg2 += Number(val.Valuation)
                        totalOthChrg2 += Number(val.OtherCharges)
                        totalBkgGST2 += Number(val.ServiceTaxAmount)
                        totalNetAmt2 += Number(val.NetAmount)
                    })
                    data = [...data, ...arr]
                })
            }
            setReportData([...data, { isTotalRow: true, align: "right", caption: `TOTAL: Src. City: All /Dest. City: ${"All"}`, colSpan: 10, NOP: (totalUnits+totalUnits2).toFixed(2), Freight: (totalFrgtChrg+totalFrgtChrg2).toFixed(2), DocumentCharges: (totalDocChrg+totalDocChrg2).toFixed(2), CartageAmount: (totalCartChrg+totalCartChrg2).toFixed(2), HamaliCharges: (totalHamChrg+totalHamChrg2).toFixed(2), OperatorHamaliChg: (totalOpHam+totalOpHam2).toFixed(2), Valuation: (totalValChrg+totalValChrg2).toFixed(2), OtherCharges: (totalOthChrg+totalOthChrg2).toFixed(2), ServiceTaxAmount: (totalBkgGST+totalBkgGST2).toFixed(2), NetAmount: (totalNetAmt+totalNetAmt2).toFixed(2) }])
            updateLoader(false)
        } else {
            setReportData([{ isNoData: true, caption: 'No Records', colSpan: manageColumn.length }])
            updateLoader(false)
        }


    }

    const printReport = (isSave = false) => {
        setState({ ...state, load: true, generatePDF: true })
        setIsPdfLoading(true);
        const widthCell = calculateTotalTableWidth(columnSummaryDefs)
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoNormal])
        const doc = new jsPDF({ orientation: columnSummaryDefs.length > 12 ? 'l' : 'p', format: columnSummaryDefs.length > 12 ? calculateDynamicFormatLandscape((widthCell > 1122 ? widthCell : 1122) + 60) : calculateDynamicFormatPortrait((widthCell > 900 ? widthCell : 900) + 60), unit: 'px', compress: true })
        doc.setProperties({
            title: `LR Wise Detailed Status.pdf`,
            subject: 'LR Wise Detailed Status Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, LRWise',
            creator: 'MTLPL',
        })
        var pageSize = doc.internal.pageSize
        var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
        var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()
        var scaleFactor = pageWidth / (columnSummaryDefs.length > 12 ? 1122 : 793);
        var totalPagesExp = '{total_pages_count_string}'
        const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
            const doc = data.doc
            // Footer
            var str = 'Page : ' + doc.internal.getNumberOfPages()
            if (typeof doc.putTotalPages === 'function') {
                str = str + ' of ' + totalPagesExp
            }
            doc.setFontSize(scaleFactor * 14)
            doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, "right")
            doc.setFont('Roboto', 'bold')
            doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
            doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 5)
        }
        const HeaderColumns = [
            { header: 'State', dataKey: 'state', xlCol: { dataType: 'string' } },
            { header: 'City', dataKey: 'city', xlCol: { dataType: 'string' } },
            { header: 'Branch', dataKey: 'branch', xlCol: { dataType: 'string' } },
            { header: 'Payment Type', dataKey: 'paymentType', xlCol: { dataType: 'string' } },
        ]
        const HeaderData = [{
            state: filterData.stateName,
            city: filterData.cityName,
            branch: filterData.BranchName,
            paymentType: filterData.paymentTypeName,
        }]
        autoTable(doc, {
            margin: { top: 60, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns,
            body: HeaderData,
            startY: 160,
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: scaleFactor * 14,
                fontStyle: 'normal',
                font: 'Roboto',
                lineWidth: 0.6,
            },
            columnStyles: {
                0: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                1: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                2: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                3: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
            },
            didDrawPage: function (data) {
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(scaleFactor * 16).setFont('Roboto', 'bold')
                doc.text(`Collection Date: ${filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear}`, data.settings.margin.left, 150)
                doc.text(`Report View: Detailed`, doc.internal.pageSize.width - data.settings.margin.left, 150, "right")
            },
            showHead: "firstPage",
        })
        const HeaderColumns1 = [
            { header: 'Report Option', dataKey: 'reportOption', xlCol: { dataType: 'string' } },
            { header: 'Crossing Transaction', dataKey: 'crossingTransaction', xlCol: { dataType: 'string' } },
            { header: 'LR Status', dataKey: 'status', xlCol: { dataType: 'string' } },
            { header: '', dataKey: '', xlCol: { dataType: 'string' } },
        ]
        const HeaderData1 = [{
            reportOption: filterData.reportOption,
            crossingTransaction: filterData.crossingTransactions,
            status: filterData.Status,
            paymentType: '',
        }]
        autoTable(doc, {
            margin: { top: 60, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns1,
            body: HeaderData1,
            startY: doc.lastAutoTable.finalY,
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: scaleFactor * 14,
                fontStyle: 'normal',
                font: 'Roboto',
                lineWidth: 0.6,

            },
            columnStyles: {
                0: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                1: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                2: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                3: { fontSize: scaleFactor * 14, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },

            },
            showHead: "firstPage",
        })

        let drawCell = function (data) {
            var rows = data.table.body
            if (data.row.section === 'head') {
                if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                    data.cell.styles.halign = "right";
                } else {
                    data.cell.styles.halign = "left";
                }
            }
            rows.map((val) => {
                if (val.raw.isSubHeadingRow) {
                    if (val.raw.isSubHeadingData.length > 0) {
                        let prevColSpan = 0;
                        val.raw.isSubHeadingData.map((obj, index) => {
                            val.cells[prevColSpan].text = `${obj.caption}${obj.value}`;
                            val.cells[prevColSpan].colSpan = index !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3
                            val.cells[prevColSpan].styles.font = 'Roboto'
                            val.cells[prevColSpan].styles.halign = obj.align
                            prevColSpan += index !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3
                        })
                    }
                }if (val.raw.isHeadingRow) {
                    if (val.raw.isHeadingData.length > 0) {
                        let prevColSpan = 0;
                        val.raw.isHeadingData.map((obj, index) => {
                            val.cells[prevColSpan].text = `${obj.caption}${obj.value}`;
                            val.cells[prevColSpan].colSpan = index !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3
                            val.cells[prevColSpan].styles.font = 'Roboto'
                            val.cells[prevColSpan].styles.halign = obj.align
                            val.cells[prevColSpan].styles.valign = 'middle'
                            val.cells[prevColSpan].styles.fontSize = scaleFactor * 14
                            prevColSpan += index !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3
                        })
                    }
                }else if (val.raw.isTotalRow) {
                    let prevColSpan = 0;
                    for (let key in val.raw) {
                        if (key == 'caption') {
                            val.cells[prevColSpan].text = val.raw.caption.toString();
                            val.cells[prevColSpan].colSpan = Object.keys(matchFields).length;
                            val.cells[prevColSpan].styles.halign = val.raw.align
                            prevColSpan += Object.keys(matchFields).length;
                        }
                        else {
                            if (key !== 'isTotalRow' && key !== 'colSpan' && key !== 'align' && key !== 'srNo') {
                                if (selectedFields.hasOwnProperty(key)) {
                                    val.cells[prevColSpan].text = val.raw[key];
                                    prevColSpan += 1;
                                }
                            }
                        }
                    }
                } else if (val.raw.isNoData) {
                    val.cells[0].text = val.raw.caption.toString();
                    val.cells[0].colSpan = columnSummaryDefs.length;
                    val.cells[0].styles.halign = 'center'
                } else if (val.raw.isPrintHeading) {
                    val.cells[0].text = val.raw.caption + val.raw.value;
                    val.cells[0].colSpan = columnSummaryDefs.length;
                    val.cells[0].styles.halign = val.raw.align
                }

            })
        }
        let pdfColumns = columnSummaryDefs.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        let pdfColumnsData = reportData.map((obj) => {
            if (obj.isRowData) {
                return {
                    ...obj,
                    FullLRNo: `${UseFormattedLRinReports===2?obj.FormattedLRNO:obj.FullLRNo}\n${obj.ManualLRNo}`,
                    BookingDateTime: `${obj.BookingDate}\n${obj.BookingTime}`,
                    Sender: `${obj.Sender}\n${obj.SenderContactNo}`,
                    BookingBranch: `${obj.BookingBranch}\n${obj.DestinationBranch}`,
                    Receiver: `${obj.Receiver}\n${obj.ReceiverContactNo}`,
                    CurrentCity: `${obj.CurrentCity}\n${obj.CurrentBranch}`,
                    LastStatus: `${obj.LastStatus}\n${obj.DaysInterval}`,
                }
            }
            return obj
        })
        autoTable(doc, {
            margin: { top: 120, left: 30, right: 30, bottom: 40 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: pdfColumns,
            tableLineWidth: 0.6,
            body: pdfColumnsData,
            styles: {
                lineWidth: [0, 0.6, 0, 0.6]
            },
            columnStyles: generateDynamicColumnStyles(columnSummaryDefs, scaleFactor * 12),
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'top',
                cellPadding: 6,
                fontSize: scaleFactor * 12,
                font: 'Roboto',
                fontStyle: 'normal'
            },
            didParseCell: (data) => {
                drawCell(data)
            },
            willDrawCell: (data) => {
                if (data.row.raw.isSubHeadingRow) {
                    doc.setFillColor(241, 249, 255);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(scaleFactor * 12).setFont("Roboto", 'normal')
                } else if (data.row.raw.isHeadingRow) {
                    doc.setFillColor(191, 225, 255);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(scaleFactor * 12).setFont("Roboto", 'normal')
                } else if (data.row.raw.isTotalRow) {
                    doc.setFillColor(238, 238, 238);
                    doc.setTextColor(0, 0, 0);
                    data.cell.styles.valign = 'middle';
                    doc.setFontSize(scaleFactor * 12).setFont("Roboto", 'normal')
                }
            },
            didDrawPage: function (data) {
                doc.setTextColor(scaleFactor * 40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 30, 50, 50)
                doc.setFontSize(scaleFactor * 20).setFont("Roboto", 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo System | Non Movement Reports', 30 + 60, 60)
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(scaleFactor * 20).setFont("Roboto", 'bold')
                doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 60, "right")
                jsPdfHeaderFooter(data, loginData, totalPagesExp)
            },
        })
        doc.setFont('Roboto')
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp)
        }
        if (isSave) {
            doc.save(`LRWise Detailed Status ${currentDateTime}.pdf`)
        }
        setTimeout(() => {
            setState({ ...state, generatePDF: false, load: true })
            document.getElementById('output').data = doc.output('datauristring', 'LRWise Detailed Status.pdf')
            focusElemnt('backBtn')
        }, 2000)
    }
    const backToScreenView = () => {
        setIsPdfLoading(false)
        const data = document.getElementById('output')
        data.innerHTML = ''
    }
    let commonExcelHeader =
      UseFormattedLRinReports === 0 || UseFormattedLRinReports === 1
        ? DetailsReportHeaderExcel
        : UseFormattedLRinReports === 2
        ? DetailsReportHeaderExcelFormattedLRNO
        : DetailsReportHeaderExcelForBoth
    if (DefaultCurrencyID === 2) {
        commonExcelHeader = commonExcelHeader.map((col) => {
            if (col.field === 'Valuation') {
                return { ...col, header: 'Insu.\nChrg.', exportHead: 'Insu.\nChrg.' };
            }
            return col;
        });
    }
    return (
        <>
            <Box sx={{ ...sx.reportFlex, justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h5" display="block" sx={{ fontWeight: 600, color: '#444' }}>
                        Report For: Non Movement Report - LR Wise Detailed Status
                    </Typography>
                    <Box
                        sx={{
                            minHeight: '32px',
                            display: 'flex',
                            padding: '8px 12px',
                            justifycontent: 'center',
                            alignitems: 'center',
                            gap: '6px',
                            marginX: '10px',
                            fontSize: '14px'
                        }}
                        id="dispatchReportManageColumn"
                        tabIndex={0}
                        onClick={() => updateModal(true, mdt.LRWiseDetailsReport)}
                    >
                        <span tabIndex={0} style={{ display: 'flex', margin: '-3px' }}>
                            <AppsIcon />
                        </span>
                        <span tabIndex={0} style={{ fontWeight: '600' }}>
                            MANAGE COLUMNS
                        </span>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }} className="itemButtons">
                    {!isPdfLoading ?
                        <>
                            <Item sx={sx.itemsx} className="disabled-wrapper">
                                {disableExcel ?
                                    <Button variant="outlined" sx={{ width: '100%' }} disabled={true} className="receiveitembtn">
                                        Export to Excel
                                    </Button>
                                    :
                                    <div
                                        onKeyDown={(e) => {
                                            navigation3(e, "exportPdf", id.reportmainButton, () => { })
                                        }}
                                    >
                                        <ReactHtmlTableToExcel
                                            id="exportExcelBtn"
                                            className="receiveitemExcelBtn"
                                            table="LRWiseDetailed"
                                            filename={`LR Wise Detailed Status ${currentDateTime}`}
                                            sheet="tablexls"
                                            buttonText="Export to Excel"
                                        />
                                    </div>
                                }
                            </Item>
                            <Item sx={sx.itemsx} className="disabled-wrapper">
                                <Button variant="outlined" id={"exportPdf"} sx={{ width: '100%' }} className="receiveitembtn"
                                    onKeyDown={(e) => {
                                        navigation3(e, "printBtn", disableExcel ? id.reportmainButton : "exportExcelBtn", () => printReport(true))
                                    }}
                                    onClick={() => {
                                        printReport(true)
                                    }} >
                                    Export As PDF
                                </Button>
                            </Item>
                            <Item sx={sx.itemsx} className="disabled-wrapper">
                                <Button variant="outlined" id={'printBtn'} sx={{ width: '100%' }} className="receiveitembtn"
                                    onKeyDown={(e) => {
                                        navigation3(e, id.fromDate, "exportPdf", () => printReport())
                                    }}
                                    onClick={() => {
                                        printReport()
                                    }} >
                                    Print
                                </Button>
                            </Item>
                        </>
                        :
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button variant="outlined" id={"backBtn"} sx={{ width: '100%' }} className="receiveitembtn"
                                onKeyDown={(e) => {
                                    navigation3(e, isBranchWise ? id.fromDate : id.financialYear, id.reportmainButton, () => {
                                        backToScreenView()
                                        focusElemnt(id.reportmainButton)
                                    })
                                }}
                                onClick={backToScreenView}>
                                Back
                            </Button>
                        </Item>
                    }
                </Box>
            </Box>
            {!isPdfLoading ?
                <>
                    <Box sx={{ ...sx.reportFlex }}>
                        <LRWiseDetailedTable UseFormattedLRinReports={UseFormattedLRinReports} reportData={reportData} selectedFields={selectedFields} tableRef={tableRef} columnSummaryDefs={manageColumn.filter((obj) => obj.isSelected)} filterData={filterData} loginData={loginData} matchFields={matchFields} />
                        <LRWiseDetailedExcel UseFormattedLRinReports={UseFormattedLRinReports} reportData={reportData} selectedFields={selectedFields} columnSummaryDefs={commonExcelHeader.filter((val) => selectedFields[val.field])} id={'LRWiseDetailed'} filterData={filterData} loginData={loginData} />
                    </Box>

                </>
                :
                <Box sx={{ ...sx.reportFlex, justifyContent: 'center', height: '55vh' }}>
                    {state.generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
                    {state.load ? (
                        <object
                            id="output"
                            type="application/pdf"
                            width="100%"
                            height="100%"
                            title="MTLPL -Cargo System - LR Wise Detailed Status"
                            aria-label="MTLPL -Cargo System - LR Wise Detailed Status"
                        ></object>
                    ) : (
                        ''
                    )}
                </Box>
            }
        </>
    )
}
