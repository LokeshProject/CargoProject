import React, { useEffect, useRef } from 'react'
import { useState } from 'react';
import { Item } from '../../../common/snippets';
import { Box, Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import '../../../../css/ewayReport.scss'
import moment from 'moment';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { callAddFontRobotoBold } from '../../../common/font/font/Roboto-bold';
import { callAddFontRobotoMedium } from '../../../common/font/font/Roboto-Medium-normal';
import { headCellStyles, cellStyles, totalRowStyles, headerTableStyles, trimmedTextStyle, headerTblDefs, partATblDefs, partATblStyles, partBTblDefs, partBTblStyles, summaryTblDefs, summaryTblStyles, partATblDefsFormattedLRNO, partBTblDefsFormattedLRNO, partATblDefsForBoth, partBTblDefsForBoth, partATblStylesTwo, partBTblStylesTwo, partBTblStylesTwoForPortrait, partATblStylesForPortrait, headerTableStylesForPortrait } from './const';
import { focusElemnt, navigation3 } from '../../../common/helper';

const EwayReportTable = (props) => {
    const { data, reportViewId,UseFormattedLRinReports,EwaybillReportPortrait } = props
    const { loginData, fromDate, toDate, bookingCity, bookingBranchName, destinationCity, destinationBranchName, reportViewName, companyName, ewayBookingTableData, selectedRadio, roleRights } = data
    const [isPdfLoaded, setIsPdfLoaded] = useState(false)
    const [partAData, setPartAData] = useState([])
    const [partBData, setPartBData] = useState([])
    const [summaryData, setSummaryData] = useState([])
    const tableRef = useRef(null)
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    const partATblColDefs=UseFormattedLRinReports===0||UseFormattedLRinReports===1?partATblDefs:UseFormattedLRinReports===2?partATblDefsFormattedLRNO:partATblDefsForBoth
    const partBTblColDefs=UseFormattedLRinReports===0||UseFormattedLRinReports===1?partBTblDefs(EwaybillReportPortrait):UseFormattedLRinReports===2?partBTblDefsFormattedLRNO(EwaybillReportPortrait):partBTblDefsForBoth(EwaybillReportPortrait)
    useEffect(() => {
        if (ewayBookingTableData?.Table2?.length >= 1) {
            let summary = ewayBookingTableData?.Table2?.map((item, i) => {
                return { srNo: i + 1, ...item }
            })
            let total = { isTotalRow: 'true', srNo: 'TOTAL', NoofEwayBill: 0, units: 0, Freight: 0 }
            for (let i = 0; i < summary?.length; i++) {
                total.NoofEwayBill += summary[i].NoofEwayBill
                total.units += summary[i].units
                total.Freight += summary[i].Freight
            }
            setSummaryData([...summary, total]);
        }
    }, [ewayBookingTableData])
    useEffect(() => {
        if (ewayBookingTableData?.Table) {
            let partANewData = ewayBookingTableData?.Table?.map((item, i) => {
                return { srNo: i + 1, ...item }
            })
            let totalRowA = calculateTotal(partANewData, 'Total: Part A Generation');
            setPartAData([...partANewData, totalRowA]);
        }
        if (ewayBookingTableData?.Table1) {
            let partBNewData = ewayBookingTableData?.Table1?.map((item, i) => {
                return { srNo: i + 1, ...item }
            })
            let totalRowB = calculateTotal(partBNewData, 'Total: Part B Updation');
            setPartBData([...partBNewData, totalRowB]);
        }
    }, [ewayBookingTableData])
    const calculateTotal = (arr, totalCaption) => {
        let total = { isTotalRow: 'true', caption: totalCaption, Units: 0, Freight: 0, GoodsValue: 0 }
        for (let i = 0; i < arr?.length; i++) {
            total.Units += arr[i].Units
            total.Freight += arr[i].Freight
            total.GoodsValue += arr[i].GoodsValue
        }
        return total
    }

    const getPartAInfo = () => {
        let newData = []
        partAData.map((item, index) => {
            !item.isTotalRow ?
                (newData[index] = {
                    srNo: item.srNo,
                    BookingDate: item.BookingDate,
                    LRNO: `\u200B${item.LRNO}`,
                    FormattedLRNO: `\u200B${item.FormattedLRNO}`,
                    srcCityBrnch: item.SoureCity + '\n' + item.SourceBranch,
                    destCityBrnch: item.DestinationCity + '\n' + item.DestinationBranch,
                    sndrDetails: item.Sender + '\n' + item.SenderMobileNo + '\n' + item.SenderGSTN + '\n' + item.SenderEmailID,
                    rcvrDetails: item.RecName + '\n' + item.RecMobileNo + '\n' + item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
                    EwayBillNo: item.EwayBillNo,
                    EWBValidity: moment(item.EWBValidity).format('DD-MMM-YYYY'),
                    Units: item.Units,
                    Freight: item.Freight,
                    GoodsValue: item.GoodsValue,
                }
                )

                : (newData[index] = {
                    isTotalRow: item.isTotalRow,
                    srNo: item.totalCaption,
                    itemUnits: item.Units,
                    Freight: item.Freight,
                    GoodsValue: item.GoodsValue,
                }
                )
        })

        return [...newData]
    }
    const getPartBInfo = () => {
        let newData = []
        partBData.map((item, index) => {
            !item.isTotalRow ?
                (newData[index] = {
                    srNo: index + 1,
                    Dispatchdate: item.Dispatchdate,
                    DispatchType: item.DispatchType,
                    LRNO: `\u200B${item.LRNO}`,
                    FormattedLRNO: `\u200B${item.FormattedLRNO}`,
                    srcCityBrnch: item.SoureCity + '\n' + item.SourceBranch,
                    destCityBrnch: item.DestinationCity + '\n' + item.DestinationBranch,
                    CurrtCityBrnch: item.CurrentCity + '\n' + item.CurrentBranch,
                    sndrDetails: item.Sender + '\n' + item.SenderMobileNo + '\n' + item.SenderGSTN + '\n' + item.SenderEmailID,
                    rcvrDetails: item.RecName + '\n' + item.RecMobileNo + '\n' + item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
                    EwayBillNo: item.EwayBillNo,
                    VehicleNo: item.VehicleNo,
                    GenerateCity: item.GenerateCity,
                    PartBStatus: item.PartBStatus,
                    EwayBillValidity: moment(item.EwayBillValidity).format('DD-MMM-YY'),
                    EwayBillNewValidity: moment(item.EwayBillNewValidity).format('DD-MMM-YY'),
                    Message: item.Message,
                    Units: item.Units,
                    Freight: item.Freight,
                    GoodsValue: item.GoodsValue,
                    ChallanNo: item.ChallanNo,
                    CEwbNo: item.CEwbNo,
                }
                )
                : (newData[index] = {
                    isTotalRow: item.isTotalRow,
                    srNo: item.totalCaption,
                    Units: item.Units,
                    Freight: item.Freight,
                    GoodsValue: item.GoodsValue,
                }
                )
        })

        return [...newData]
    }

    const headerTblBody = [{ companyName: companyName, fromDate: moment(fromDate).format('DD-MMM-YY'), toDate: moment(toDate).format('DD-MMM-YY'), srcCity: bookingCity, srcBranch: bookingBranchName, destCity: destinationCity, destBranch: destinationBranchName, reportView: reportViewName }]
    const printClick = (param) => {
        setIsPdfLoaded(false);
        generatePdf(param)
    }
    const generatePdf = (isSave) => {
        let partAInfo = []
        let partBInfo = []
        if (reportViewId === 1 || reportViewId === 0) {
            partAInfo = getPartAInfo()
        }
        if (reportViewId === 2 || reportViewId === 0) {
            partBInfo = getPartBInfo()
        }
        try {
            setIsPdfLoaded(false);
            jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
            jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
            let doc;
            if (EwaybillReportPortrait === 1) {
                 doc = new jsPDF({ orientation: 'p', format: [1754, 1240], unit: 'px', compress: true });
            } else {
                 doc = new jsPDF({ orientation: 'l', format: [1754, 1240], unit: 'px', compress: true });
            }
            doc.autoTableSetDefaults({
                headStyles: { fontSize: 16, width: 'auto', halign: 'left', fillColor: '#BFE1FF' },
            })
            doc.setProperties({
                title: `EwayBillReport.pdf`,
                subject: 'Eway Bills',
                author: 'Maven Tech Labs Pvt. Ltd.',
                keywords: 'maven tech, Cargo system, Eway Bill Report',
                creator: 'MTLPL',
            })
            var totalPagesExp = '{total_pages_count_string}'
            const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {

                const doc = data.doc
                // Footer
                var pageSize = doc.internal.pageSize
                var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
                var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

                var str = 'Page : ' + doc.internal.getNumberOfPages()
                if (typeof doc.putTotalPages === 'function') {
                    str = str + ' of ' + totalPagesExp
                }
                doc.setFontSize(16)
                doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 25, "right")
                doc.setFont('Roboto', 'normal')
                doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 25)
                doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 25)
            }
            autoTable(doc, {
                margin: { left: 30, right: 30, bottom: 5 },
                startY: 180,
                alternateRowStyles: {
                    fillColor: [255, 255, 255],
                },
                theme: 'grid',
                columns: headerTblDefs,
                body: headerTblBody,
                styles: {
                    cellPadding: { top: 6, right: 12, bottom: 6, left: 12 },
                    minCellHeight: 35,
                    valign: 'middle',
                    fontSize: 18,
                    textColor: '#000000'
                },
                headStyles: {
                    lineWidth: 1,
                    fontSize: 18
                },
                columnStyles: EwaybillReportPortrait===1?headerTableStylesForPortrait:headerTableStyles,
                didParseCell: function (data) {
                    if (data.row.index === 0) {
                        data.cell.styles.textColor = '#000000';
                    }
                },
                didDrawPage: function (data) {
                    doc.setTextColor(0, 0, 0)
                    doc.setFontSize(18)
                    doc.setFont("Roboto", 'normal')
                    var dateHeading = selectedRadio === 'Booking' ? 'Booking Date' : 'Dispatch Date'
                    doc.text(`${dateHeading}: ${moment(fromDate).format('DD-MMM-YYYY')} To ${moment(toDate).format('DD-MMM-YYYY')}`, 30, 170)
                    doc.setFontSize(18)
                    doc.setFont("Roboto", 'normal')
                    doc.text(`Report View: ${reportViewName}`, doc.internal.pageSize.width - data.settings.margin.left, 170, 'right')
                    jsPdfHeaderFooter(data, loginData, totalPagesExp);
                }
            })
            if (reportViewId === 1 || reportViewId === 0) {
                autoTable(doc, {
                    margin: { left: 30, right: 30, bottom: 0 },
                    startY: doc.lastAutoTable.finalY + 24,
                    theme: 'grid',
                    head: [],
                    body: [['Report View: Eway Bill Part A Generation']],
                    bodyStyles: {
                        cellPadding: { top: 6, right: 6, bottom: 6, left: 6 },
                        minCellHeight: 35,
                        valign: 'middle',
                        font: 'Roboto',
                        fontStyle: 'bold',
                        fontSize: 16,
                        halign: 'left',
                    },
                    didParseCell: function (data) {
                        if (data.row.index === 0) {
                            data.cell.styles.textColor = '#000000'
                            data.cell.styles.fillColor = '#BFE1FF'
                        }
                    }
                })
                autoTable(doc, {
                    margin: { top: 120, left: 30, right: 30, bottom: 60 },
                    startY: doc.lastAutoTable.finalY,
                    alternateRowStyles: {
                        fillColor: [255, 255, 255],
                    },
                    theme: 'grid',
                    columns: partATblColDefs,
                    showHead: 'everyPage',
                    body: partAInfo,
                    tableLineWidth: 0.6,
                    rowPageBreak: 'avoid',
                    styles: {
                        cellPadding: { top: 5, right: 6, bottom: 5, left: 6 },
                        minCellHeight: 35,
                        valign: 'top',
                        lineWidth: [1, 0, 1, 0],
                        fontSize: 16,
                        textColor: '#000000'
                    },
                    headStyles: {
                        fontSize: 16,
                    },
                    columnStyles:EwaybillReportPortrait===1?partATblStylesForPortrait:UseFormattedLRinReports===3?partATblStylesTwo:partATblStyles,
                    didParseCell: function (data) {
                        var rows = data.table.body
                        if (data.row.section === 'head') {
                            if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                                data.cell.styles.halign = "right";
                            } else {
                                data.cell.styles.halign = "left";
                            }
                            if (data.column.raw.dataKey === 'srNo') {
                                data.cell.styles.halign = "center";
                            }
                        }
                        rows.map((val) => {
                            if (val.raw.isTotalRow) {
                                if (UseFormattedLRinReports === 3) {
                                    val.cells[0].colSpan = 10
                                    val.cells[0].styles.font = 'Roboto'
                                    val.cells[0].styles.fontStyle = 'bold'
                                    val.cells[0].styles.fontSize = '16'
                                    val.cells[0].styles.fillColor = [238, 238, 238]

                                    for (let i = 10; i < 13; i++) {
                                        val.cells[i].colSpan = 1
                                        val.cells[i].styles.font = 'Roboto'
                                        val.cells[i].styles.fontStyle = 'bold'
                                        val.cells[i].styles.fontSize = '16'
                                        val.cells[i].styles.minCellWidth = 15
                                        val.cells[i].styles.fillColor = '#eeeeee'
                                    }
                                } else {
                                    val.cells[0].colSpan = 9
                                    val.cells[0].styles.font = 'Roboto'
                                    val.cells[0].styles.fontStyle = 'bold'
                                    val.cells[0].styles.fontSize = '16'
                                    val.cells[0].styles.fillColor = [238, 238, 238]

                                    for (let i = 9; i < 12; i++) {
                                        val.cells[i].colSpan = 1
                                        val.cells[i].styles.font = 'Roboto'
                                        val.cells[i].styles.fontStyle = 'bold'
                                        val.cells[i].styles.fontSize = '16'
                                        val.cells[i].styles.minCellWidth = 15
                                        val.cells[i].styles.fillColor = '#eeeeee'
                                    }
                                }

                            }
                        })
                    },
                    didDrawPage: function (data) {
                        doc.setTextColor(40)
                        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                        doc.setFontSize(26).setFont("Roboto", 'bold')
                        doc.setTextColor(16, 79, 162)
                        doc.text('Cargo System | Eway Bills Report', 30 + 60, 80)
                        doc.setTextColor(0, 0, 0)
                        doc.setFontSize(22).setFont("Roboto", 'normal')
                        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
                        jsPdfHeaderFooter(data, loginData, totalPagesExp);
                    }
                })
            }
            if (reportViewId === 2 || reportViewId === 0) {
                autoTable(doc, {
                    margin: { left: 30, right: 30, bottom: 0 },
                    startY: doc.lastAutoTable.finalY + 24,
                    theme: 'grid',
                    head: [],
                    body: [['Report View: Eway Bill Part B Updation']],
                    bodyStyles: {
                        cellPadding: { top: 6, right: 6, bottom: 6, left: 6 },
                        minCellHeight: 35,
                        valign: 'middle',
                        font: 'Roboto',
                        fontStyle: 'bold',
                        fontSize: 16,
                        halign: 'left',
                    },
                    didParseCell: function (data) {
                        if (data.row.index === 0) {
                            data.cell.styles.textColor = '#000000'
                            data.cell.styles.fillColor = '#BFE1FF'
                        }
                    }
                })
                autoTable(doc, {
                    margin: { top: 120, left: 30, right: 30, bottom: 60 },
                    startY: doc.lastAutoTable.finalY,
                    alternateRowStyles: {
                        fillColor: [255, 255, 255],
                    },
                    theme: 'grid',
                    columns: partBTblColDefs,
                    showHead: 'everyPage',
                    body: partBInfo,
                    tableLineWidth: 0.6,
                    rowPageBreak: 'avoid',
                    styles: {
                        cellPadding: { top: 5, right: 6, bottom: 5, left: 6 },
                        minCellHeight: 35,
                        valign: 'top',
                        lineWidth: [1, 0, 1, 0],
                        fontSize: 16,
                        textColor: '#000000'
                    },
                    headStyles: {
                        fontSize: 16,
                    },
                    columnStyles: EwaybillReportPortrait ===1?partBTblStylesTwoForPortrait:UseFormattedLRinReports === 3?partBTblStylesTwo:partBTblStyles,
                    didParseCell: function (data) {
                        var rows = data.table.body
                        if (data.row.section === 'head') {
                            if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                                data.cell.styles.halign = "right";
                            } else {
                                data.cell.styles.halign = "left";
                            }
                            if (data.column.raw.dataKey === 'srNo') {
                                data.cell.styles.halign = "center";
                            }
                        }
                        if (data.row.section === 'body' && data.column.index ===11) {
                            if (data.row.raw.PartBStatus === 'Success') {
                                data.cell.styles.textColor = '#16B851'
                            } else {
                                data.cell.styles.textColor = '#FF1616'
                            }
                        }
                        rows.map((val) => {
                            if (EwaybillReportPortrait !== 1) {
                                if (val.raw.isTotalRow) {
                                    if (UseFormattedLRinReports === 3) {
                                        val.cells[0].colSpan = 16
                                        val.cells[0].styles.font = 'Roboto'
                                        val.cells[0].styles.fontStyle = 'bold'
                                        val.cells[0].styles.fontSize = '16'
                                        val.cells[0].styles.fillColor = [238, 238, 238]

                                        for (let i = 16; i < 22; i++) {
                                            val.cells[i].colSpan = 1
                                            val.cells[i].styles.font = 'Roboto'
                                            val.cells[i].styles.fontStyle = 'bold'
                                            val.cells[i].styles.fontSize = '16'
                                            val.cells[i].styles.minCellWidth = 15
                                            val.cells[i].styles.fillColor = '#eeeeee'
                                        }
                                    } else {
                                        val.cells[0].colSpan = 15
                                        val.cells[0].styles.font = 'Roboto'
                                        val.cells[0].styles.fontStyle = 'bold'
                                        val.cells[0].styles.fontSize = '16'
                                        val.cells[0].styles.fillColor = [238, 238, 238]

                                        for (let i = 15; i < 21; i++) {
                                            val.cells[i].colSpan = 1
                                            val.cells[i].styles.font = 'Roboto'
                                            val.cells[i].styles.fontStyle = 'bold'
                                            val.cells[i].styles.fontSize = '16'
                                            val.cells[i].styles.minCellWidth = 15
                                            val.cells[i].styles.fillColor = '#eeeeee'
                                        }
                                    }

                                }
                            }  
                        })
                    },
                    didDrawPage: function (data) {
                        doc.setTextColor(40)
                        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                        doc.setFontSize(26).setFont("Roboto", 'bold')
                        doc.setTextColor(16, 79, 162)
                        doc.text('Cargo System | Eway Bills Report', 30 + 60, 80)
                        doc.setTextColor(0, 0, 0)
                        doc.setFontSize(22).setFont("Roboto", 'normal')
                        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
                        jsPdfHeaderFooter(data, loginData, totalPagesExp);
                    }
                })
            }
            doc.setFontSize(16)
            doc.setFont('Roboto', 'bold')
            doc.text(`Eway Bill Summary`, 30, doc.lastAutoTable.finalY + 24)
            autoTable(doc, {
                margin: { top: 120, left: 30, right: 801, bottom: 60 },
                startY: doc.lastAutoTable.finalY + 46,
                alternateRowStyles: {
                    fillColor: [255, 255, 255],
                },
                theme: 'grid',
                columns: summaryTblDefs,
                showHead: 'everyPage',
                body: summaryData,
                tableLineWidth: 0.6,
                rowPageBreak: 'avoid',
                styles: {
                    cellPadding: { top: 5, right: 6, bottom: 5, left: 6 },
                    minCellHeight: 35,
                    valign: 'middle',
                    lineWidth: [1, 0, 1, 0],
                    fontSize: 16,
                    textColor: '#000000'
                },
                headStyles: {
                    fontSize: 16,
                },
                columnStyles: summaryTblStyles,
                didParseCell: function (data) {
                    var rows = data.table.body
                    if (data.row.section === 'head') {
                        if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                            data.cell.styles.halign = "right";
                        } else {
                            data.cell.styles.halign = "left";
                        }
                        if (data.column.raw.dataKey === 'srNo') {
                            data.cell.styles.halign = "center";
                        }
                    }

                    rows.map((val) => {
                        if (val.raw.isTotalRow) {
                            val.cells[0].colSpan = 2
                            val.cells[0].styles.font = 'Roboto'
                            val.cells[0].styles.fontStyle = 'bold'
                            val.cells[0].styles.fontSize = '16'
                            val.cells[0].styles.fillColor = [238, 238, 238]

                            for (let i = 2; i < 5; i++) {
                                val.cells[i].colSpan = 1
                                val.cells[i].styles.font = 'Roboto'
                                val.cells[i].styles.fontStyle = 'bold'
                                val.cells[i].styles.fontSize = '16'
                                val.cells[i].styles.minCellWidth = 15
                                val.cells[i].styles.fillColor = '#eeeeee'
                            }
                        }
                    })
                },
                didDrawPage: function (data) {
                    doc.setTextColor(40)
                    doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                    doc.setFontSize(26).setFont("Roboto", 'bold')
                    doc.setTextColor(16, 79, 162)
                    doc.text('Cargo System | Eway Bills Report', 30 + 60, 80)
                    doc.setTextColor(0, 0, 0)
                    doc.setFontSize(22).setFont("Roboto", 'normal')
                    doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
                    jsPdfHeaderFooter(data, loginData, totalPagesExp);
                }
            })

            doc.setFont('Roboto')
            if (typeof doc.putTotalPages === 'function') {
                doc.putTotalPages(totalPagesExp)
            }
            setIsPdfLoaded(true);
            if (isSave) {
                setTimeout(() => {
                    doc.save(`EwayBillReport ${currentDateTime}.pdf`)
                    const pdfUrl = doc.output('bloburl')
                    document.getElementById('ewayBookingOutput').data = pdfUrl
                    // document.getElementById('ewayBookingOutput').data = doc.output('datauristring', 'EwayBookingReport.pdf')
                    focusElemnt('ewayBackBtn')
                }, 1000)
            } else {
                setTimeout(() => {
                    const pdfUrl = doc.output('bloburl')
                    document.getElementById('ewayBookingOutput').data = pdfUrl
                    // document.getElementById('ewayBookingOutput').data = doc.output('datauristring', 'EwayBookingReport.pdf')
                    focusElemnt('ewayBackBtn')
                }, 1000)
            }
        } catch (err) {
            console.log(err)
            setIsPdfLoaded(false)
        }
    }
    return (
        <Item className='eway-bill-report'>
            <Stack style={{ margin: "0px 0px", paddingTop: '5px' }}>
                <Item className='userReport' sx={{ padding: '0px 14px 0px 14px', marginTop: '-8px', marginBottom: '-5px' }}>
                    <Item className='userReport-heading' style={{ color: '#444444' }} >
                        Eway Bills Report
                    </Item>
                    <Item className='userReport-buttons'>
                        {!isPdfLoaded ? <>
                            <Box>
                                {roleRights?.Table1[0]?.AllowExportExcel === 1 ?
                                    <div onKeyDown={(e) => { navigation3(e, 'ewayExportAsPdfBtn', 'ewaySplitBtnContainer', () => { }) }}>
                                        <ReactHtmlTableToExcel
                                            id="eway-table-xls-button"
                                            className="ewayBillReportExcelBtn"
                                            table="ewayBillExcelTbl"
                                            filename={`Eway Bill Report ${currentDateTime}`}
                                            sheet="sheet1"
                                            buttonText="Export to Excel"
                                        />
                                    </div>
                                    :
                                    <Button variant="outlined" className="userWisereporttembtn"
                                        onClick={() => { }}
                                        disabled={true}
                                    >
                                        Export As Excel
                                    </Button>
                                }
                            </Box>
                            <Box>
                                <Button variant="outlined" className="userWisereporttembtn" id='ewayExportAsPdfBtn'
                                    onClick={() => { printClick(true) }}
                                    onKeyDown={(e) => { navigation3(e, 'ewayPrintBtn', roleRights?.Table1[0]?.AllowExportExcel === 1 ? 'eway-table-xls-button' : 'isCrossingRadioYes', () => { printClick(true) }) }}
                                >
                                    Export to Pdf
                                </Button>
                            </Box>
                            <Box className='userReport-buttons'>
                                <Button
                                    id='ewayPrintBtn'
                                    variant="outlined"
                                    className="userWisereporttembtn"
                                    onClick={() => { printClick(false) }}
                                    onKeyDown={(e) => { navigation3(e, 'isCrossingRadioYes', 'ewayExportAsPdfBtn', () => { printClick(false) }) }}
                                >
                                    Print
                                </Button>
                            </Box>
                        </> : <>
                            <Box>
                                <Button
                                    id='ewayBackBtn'
                                    variant="outlined"
                                    className="userWisereporttembtn"
                                    onClick={() => { setIsPdfLoaded(false) }}
                                    style={{ marginBottom: '8px' }}
                                    onKeyDown={(e) => { navigation3(e, 'isCrossingRadioYes', 'ewayBackBtn', () => { setIsPdfLoaded(false); focusElemnt('isCrossingRadioYes') }) }}
                                >
                                    Back
                                </Button>
                            </Box>
                        </>}

                    </Item>
                </Item>
            </Stack>
            {
                !isPdfLoaded ? <>
                    {(reportViewId === 0 || reportViewId === 1) && 
                    <Stack style={{ padding: '0px 3px 0px 5px' }}>
                        <Item>
                            <TableContainer className="lr-popup-table lrModel  scroll" style={{ maxHeight: '420px', border: '1px solid #ddd' }} component={Paper}>
                                <Table style={{ border: "none", overflow: 'auto' }} id="prtyBkngDetailedTbl" stickyHeader className="table1 table-Received " size="small" aria-label="a dense table">
                                    <TableHead style={{ position: `sticky`, top: `0`, background: `white`, zIndex: 2 }}>
                                        <TableRow className='sammary-heading' >
                                            <TableCell colSpan={UseFormattedLRinReports===3?13:12} style={{ fontSize: "12px", fontWeight: "900", paddingLeft: "10px", textAlign: "left", backgroundColor: "#BFE1FF", color: "#444444" }}>
                                                Report View: Eway Bill Part A Generation
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell style={{ ...headCellStyles, width: '4%' }}>Sr<br />No.</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '6%' }}>Bkg<br />Date</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '12%',whiteSpace:'pre-line' }}>{UseFormattedLRinReports===2?'Formatted\nLRNO':'LR\nNumber'}</TableCell>
                                            {
                                                UseFormattedLRinReports===3&&
                                            <TableCell style={{ ...headCellStyles, width: '12%' }}>Formatted<br />LRNO</TableCell>
                                            }
                                            <TableCell style={{ ...headCellStyles, width: '12%' }}>Src. City<br />Src. Branch</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '12%' }}>Dest. City<br />Dest. Branch</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '12%' }}>Sndr.<br />Details</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '12%' }}>Rcvr.<br />Details</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '9%' }}>Eway Bill<br />Number</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '6%' }}>EWB Validity<br />Expired On</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '5%' }}>Item <br />Units</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '5%' }}>Frt.<br />Chrg.</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '5%' }}>Goods<br />Value</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody >
                                        {partAData.length < 1 ?
                                            <EmptyTableRow /> :
                                            partAData.map((item, index) => (
                                                <PartATblRow data={item} key={index} index={index} cellStyles={cellStyles} totalRowStyles={totalRowStyles} fontVal={'12px'} UseFormattedLRinReports={UseFormattedLRinReports}/>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Item>
                    </Stack>}
                    {(reportViewId === 0 || reportViewId === 2) && <Stack className='party-booking-detail-tbl' style={{ padding: '0px 3px 0px 5px' }} >
                        <Item style={{ width: '100%' }}>
                            <TableContainer className="lr-popup-table lrModel  scroll" ref={tableRef} style={{ maxHeight: '420px', border: '1px solid #ddd' }} component={Paper}>
                                <Table style={{ border: "none", overflow: 'auto' }} id="" stickyHeader className="table1 table-Received " size="small" aria-label="a dense table">
                                    <TableHead style={{ position: `sticky`, top: `0`, background: `white`, zIndex: 2 }}>
                                        <TableRow>
                                            <TableCell colSpan={UseFormattedLRinReports===3?22:21} style={{ fontSize: "12px", fontWeight: "900", paddingLeft: "10px", textAlign: "left", backgroundColor: "#BFE1FF", color: "#444444", height: '36px' }}>
                                                Report View: Eway Bill Part B Updation
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell style={{ ...headCellStyles, width: "4%" }}>Sr<br />No.</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "6%" }}>Disp.<br />Date</TableCell>
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "6%" }}>Disp.<br />Type</TableCell>}
                                            <TableCell style={{ ...headCellStyles, width: "6%" }}>Disp.<br />Challan</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '7.5%',whiteSpace:'pre-line' }}>{UseFormattedLRinReports===2?'Formatted\nLRNO':'LR\nNumber'}</TableCell>
                                            {
                                                UseFormattedLRinReports===3&&
                                            <TableCell style={{ ...headCellStyles, width: '7.5%' }}>Formatted<br />LRNO</TableCell>
                                            }
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "9%" }}>Src. City<br />Src. Branch</TableCell>}
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "9%" }}>Dest. City<br />Dest. Branch</TableCell>}
                                            <TableCell style={{ ...headCellStyles, width: "9%" }}>Currt. City<br />Currt. Branch</TableCell>
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "10.5%" }}>Sndr.<br />Details</TableCell>}
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "10.5%" }}>Rcvr.<br />Details</TableCell>}
                                            <TableCell style={{ ...headCellStyles, width: "10.5%" }}>Consolidated<br />Eway Bill No</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "5.2%" }}>Eway Bill<br />Number</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "6.2%" }}>Master<br />Vehicle No.</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "6.7%" }}>Generate<br />Part B City</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "5.2%" }}>Part B<br />Status</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "6%" }}>Eway Bill<br />Validity</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "6%" }}>EWB New<br />Validity</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: "9%" }}>API Response<br />From Vendor</TableCell>
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "5%" }}>Item<br />Units</TableCell>}
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "5%" }}>Frt.<br />Chrg.</TableCell>}
                                            {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles, width: "5%" }}>Goods<br />Value</TableCell>}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody >
                                        {partBData.length < 1 ?
                                            <EmptyTableRow /> :
                                            partBData.map((item, index) => (
                                                <PartBTblRow data={item} key={index} index={index} cellStyles={cellStyles} totalRowStyles={totalRowStyles} fontVal={'12px'} UseFormattedLRinReports={UseFormattedLRinReports} EwaybillReportPortrait={EwaybillReportPortrait}/>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Item>
                    </Stack>}
                    <Stack style={{ padding: '0px 3px 0px 5px' }}>
                        <Item sx={{ fontSize: '14px', fontWeight: '600', color: '#202020', padding: '3px 8px 3px 8px' }}>
                            Eway Bill Summary
                        </Item>
                        <Item style={{ width: '100%' }}>
                            <TableContainer style={{ maxHeight: '300px', border: '1px solid #ddd' }} component={Paper}>
                                <Table>
                                    <TableHead >
                                        <TableRow >
                                            <TableCell style={{ ...headCellStyles, width: "8%", backgroundColor: "#BFE1FF" }}>SN</TableCell>
                                            <TableCell style={{ ...headCellStyles, width: '23%', backgroundColor: "#BFE1FF" }}>Eway Bill Part</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF" }}>No of Eway Bills</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF" }}>Total Units</TableCell>
                                            <TableCell style={{ ...headCellStyles, textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF" }}>Freight Amount</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {summaryData.length < 1 ?
                                            <EmptyTableRow /> :
                                            summaryData.map((item, index) => (
                                                item.isTotalRow ?
                                                    <TableRow key={`summary-row-${index}`}>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'left' }} colSpan={2}>{item.srNo}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right' }}>{item.NoofEwayBill}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right' }}>{item.units}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right' }}>{item.Freight}</TableCell>
                                                    </TableRow> : <TableRow key={`summary-total-row-${index}`}>
                                                        <TableCell style={cellStyles}>{item.srNo}</TableCell>
                                                        <TableCell style={cellStyles}>{item.EwayBillType}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right' }}>{item.NoofEwayBill}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right' }}>{item.units}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right' }}>{item.Freight}</TableCell>
                                                    </TableRow>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <TableContainer >
                                <Table id='ewayBillExcelTbl' style={{ border: "none", display: 'none' }}>
                                    <TableHead style={{ fontWeight: 'bold' }}>
                                        <TableRow>
                                            <TableCell
                                                className="reportTD"
                                                style={{ fontWeight: 'bold', fontSize: '14px', fontWeight: '500', textAlign: 'left' }}
                                                colSpan={UseFormattedLRinReports===3?7:6}
                                            >
                                                <h3 style={{ paddingLeft: '17px', fontFamily: 'Roboto', fontSize: '18px' }}>Eway Booking Report: {reportViewName}</h3>
                                            </TableCell>
                                            <TableCell
                                                className="reportTD"
                                                style={{ fontWeight: 'bold', fontSize: '14px', fontWeight: '500', textAlign: 'left' }}
                                                colSpan={6}
                                            >
                                                <h3 style={{ paddingLeft: '17px', fontFamily: 'Roboto', fontSize: '18px' }}>Company Name : {loginData.strCompanyName}</h3>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow ><TableCell colSpan={UseFormattedLRinReports===3?13:12}></TableCell></TableRow>
                                        <TableRow>
                                            <TableCell
                                                className="reportTD"
                                                style={{ fontWeight: 'bold', fontSize: '14px', fontWeight: '500', textAlign: 'left' }}
                                                colSpan={UseFormattedLRinReports===3?7:6}
                                            >
                                                <h3 style={{ paddingLeft: '17px', fontFamily: 'Roboto', fontSize: '16px' }}>{selectedRadio === 'Booking' ? 'Booking Date' : 'Dispatch Date'}: {moment(fromDate).format("DD-MMM-YYYY")} To {moment(toDate).format("DD-MMM-YYYY")}</h3>
                                            </TableCell>
                                            <TableCell
                                                className="reportTD"
                                                style={{ fontWeight: 'bold', fontSize: '14px', fontWeight: '500', textAlign: 'left' }}
                                                colSpan={6}
                                            >
                                                <h3 style={{ paddingLeft: '17px', fontFamily: 'Roboto', fontSize: '16px' }}>Report View : {reportViewName}</h3>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow ><TableCell colSpan={UseFormattedLRinReports===3?13:12}></TableCell></TableRow>
                                        <TableRow style={{ color: '#444444' }}>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{ ...headCellStyles, fontWeight: '650', fontSize: '16px', textAlign: 'left', borderRight: '1px solid #ccc' }}
                                                colSpan={3}
                                            >
                                                Company Name
                                            </TableCell>
                                            <TableCell className="ReportItemHead"
                                                style={{ ...headCellStyles, fontWeight: '650', fontSize: '16px', textAlign: 'left', borderRight: '1px solid #ccc' }}
                                                colSpan={UseFormattedLRinReports===3?3:2}
                                            >
                                                Booking City
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{ ...headCellStyles, fontWeight: '650', fontSize: '16px', textAlign: 'left', borderRight: '1px solid #ccc' }}
                                                colSpan={2}
                                            >
                                                Booking Branch
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{ ...headCellStyles, fontWeight: '650', fontSize: '16px', textAlign: 'left', borderRight: '1px solid #ccc' }}
                                                colSpan={2}
                                            >
                                                Destination City
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{ ...headCellStyles, fontWeight: '650', fontSize: '16px', textAlign: 'left', borderRight: '1px solid #ccc' }}
                                                colSpan={3}
                                            >
                                                Destination Branch
                                            </TableCell>
                                        </TableRow>
                                        <TableRow >
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{
                                                    ...cellStyles, fontWeight: 'bold', color: 'black', fontSize: '16px', fontWeight: '500', textAlign: 'left', borderRight: '1px solid #ccc'
                                                }}
                                                colSpan={3}
                                            >{companyName}
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{
                                                    ...cellStyles, fontWeight: 'bold', color: 'black', fontSize: '16px', fontWeight: '500', textAlign: 'left', borderRight: '1px solid #ccc'
                                                }}
                                                colSpan={UseFormattedLRinReports===3?3:2}
                                            >
                                                {bookingCity}
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{
                                                    ...cellStyles, fontWeight: 'bold', color: 'black', fontSize: '16px', fontWeight: '500', textAlign: 'left', borderRight: '1px solid #ccc'
                                                }}
                                                colSpan={2}
                                            >
                                                {bookingBranchName}
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{
                                                    ...cellStyles, fontWeight: 'bold', color: 'black', fontSize: '16px', fontWeight: '500', textAlign: 'left', borderRight: '1px solid #ccc'
                                                }}
                                                colSpan={2}
                                            >
                                                {destinationCity}
                                            </TableCell>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{
                                                    ...cellStyles, fontWeight: 'bold', color: 'black', fontSize: '16px', fontWeight: '500', textAlign: 'left', borderRight: '1px solid #ccc'
                                                }}
                                                colSpan={3}
                                            >
                                                {destinationBranchName}
                                            </TableCell>
                                        </TableRow>
                                        <TableRow ><TableCell colSpan={UseFormattedLRinReports===3?13:12}></TableCell></TableRow>
                                    </TableHead>
                                    {(reportViewId === 0 || reportViewId === 1) && <>
                                        <TableHead>
                                            <TableRow className='sammary-heading' style={{ position: 'sticky', top: '0px' }} >
                                                <TableCell colSpan={UseFormattedLRinReports===3?13:12} style={{ fontSize: "16px", fontFamily: 'Roboto', fontWeight: "900", paddingLeft: "10px", textAlign: "left", backgroundColor: "#BFE1FF", color: "#444444", borderTop: '1px solid #ddd', borderTopLeftRadius: '3px', }}>
                                                    Report View: Eway Bill Part A Generation
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'center' }}>Sr No.</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Bkg Date</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left', whiteSpace: 'pre-line' }}>{UseFormattedLRinReports === 2 ? 'Formatted\nLRNO' : 'LR\nNumber'}</TableCell>
                                                {
                                                    UseFormattedLRinReports === 3 &&
                                                    <TableCell style={{ ...headCellStyles, width: '7.5%' }}>Formatted LRNO</TableCell>
                                                }
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Src. City</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Src. Branch</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Dest. City</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Dest. Branch</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Sender Name</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Sender MobileNo</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Sender GSTN</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Sender EmailID</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Receiver Name</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Receiver MobileNo</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Receiver GSTN</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Receiver EmailID</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>Eway Bill Number</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'left' }}>EWB Validity Expired On</TableCell>
                                               <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right' }}>Item Units</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right' }}>Frt. Chrg.</TableCell>
                                                <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right', }}>Goods Value</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody >
                                            {partAData.length < 1 ?
                                                <EmptyTableRow /> :
                                                partAData.map((item, index) => (
                                                    <PartATblRowForExcel data={item} key={index} index={index} cellStyles={cellStyles} totalRowStyles={totalRowStyles} fontVal={'16px'} UseFormattedLRinReports={UseFormattedLRinReports} EwaybillReportPortrait={EwaybillReportPortrait}/>
                                                ))}
                                        </TableBody></>}
                                    {(reportViewId === 0 || reportViewId === 2) && <>
                                        <TableHead>
                                            <TableRow><TableCell colSpan={UseFormattedLRinReports===3?13:12}></TableCell></TableRow>
                                            <TableRow>
                                                <TableCell colSpan={UseFormattedLRinReports===3?22:21} style={{ fontSize: "16px", fontWeight: "900", paddingLeft: "10px", textAlign: "left", backgroundColor: "#BFE1FF", color: "#444444", height: '36px', fontFamily: 'Roboto' }}>
                                                    Report View: Eway Bill Part B Updation
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Sr No.</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Disp. Date</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Disp. Type</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Disp. Challan</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left', whiteSpace: 'pre-line' }}>{UseFormattedLRinReports === 2 ? 'Formatted\nLRNO' : 'LR\nNumber'}</TableCell>
                                                {
                                                    UseFormattedLRinReports === 3 &&
                                                    <TableCell style={{ ...headCellStyles,textAlign:'left', width: '7.5%' }}>Formatted LRNO</TableCell>
                                                }
                                                {EwaybillReportPortrait!==1&& <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Src. City</TableCell>}
                                                {EwaybillReportPortrait!==1&& <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Src. Branch</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Dest. City</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Dest. Branch</TableCell>}
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Currt. City</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Currt. Branch</TableCell>
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Sender Name</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Sender MobileNo</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Sender GSTN</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Sender EmailID</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Receiver Name</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Receiver MobileNo</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Receiver GSTN</TableCell>}
                                                {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', textAlign: 'left' }}>Receiver EmailID</TableCell>}
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Consolidated Eway Bill No</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Eway Bill Number</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Master Vehicle No.</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Generate Part B City</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Part B Status</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>Eway Bill Validity</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>EWB New Validity</TableCell>
                                                <TableCell style={{ ...headCellStyles,textAlign:'left', fontSize: '16px', width: "8%" }}>API Response From Vendor</TableCell>
                                                 {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'right', fontSize: '16px', width: "8%" }}>Item Units</TableCell>}
                                                 {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'right', fontSize: '16px', width: "8%" }}>Frt. Chrg.</TableCell>}
                                                 {EwaybillReportPortrait!==1&&<TableCell style={{ ...headCellStyles,textAlign:'right', fontSize: '16px', width: "8%" }}>Goods Value</TableCell>}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody >
                                            {partBData.length < 1 ?
                                                <EmptyTableRow /> :
                                                partBData.map((item, index) => (
                                                    <PartBTblRowForExcel data={item} key={index} index={index} cellStyles={cellStyles} totalRowStyles={totalRowStyles} fontVal={'16px'} UseFormattedLRinReports={UseFormattedLRinReports} EwaybillReportPortrait={EwaybillReportPortrait}/>
                                                ))}
                                        </TableBody></>}
                                    <TableHead>
                                        <TableRow><TableCell colSpan={18}></TableCell></TableRow>
                                        <TableRow><TableCell colSpan={5} style={{ fontSize: '16px', textAlign: 'left', fontFamily: 'Roboto' }}>Eway Bill Summary</TableCell></TableRow>
                                        <TableRow >
                                            <TableCell style={{ ...headCellStyles, fontSize: '16px', width: "8%", backgroundColor: "#BFE1FF", }}>SN</TableCell>
                                            <TableCell style={{ ...headCellStyles, fontSize: '16px', width: '23%', backgroundColor: "#BFE1FF", }}>Eway Bill Part</TableCell>
                                            <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF", }}>No of Eway Bills</TableCell>
                                            <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF", }}>Total Units</TableCell>
                                            <TableCell style={{ ...headCellStyles, fontSize: '16px', textAlign: 'right', width: '23%', backgroundColor: "#BFE1FF", }}>Freight Amount</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {summaryData.length < 1 ?
                                            <EmptyTableRow /> :
                                            summaryData.map((item, index) => (
                                                item.isTotalRow ?
                                                    <TableRow key={`summary-row-${index}`}>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'left', fontSize: '16px' }} colSpan={2}>{item.srNo}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right', fontSize: '16px' }}>{item.NoofEwayBill}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right', fontSize: '16px' }}>{item.units}</TableCell>
                                                        <TableCell style={{ ...totalRowStyles, textAlign: 'right', fontSize: '16px' }}>{item.Freight}</TableCell>
                                                    </TableRow> : <TableRow key={`summary-total-row-${index}`}>
                                                        <TableCell style={{ ...cellStyles, fontSize: '16px' }}>{item.srNo}</TableCell>
                                                        <TableCell style={{ ...cellStyles, fontSize: '16px' }}>{item.EwayBillType}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right', fontSize: '16px' }}>{item.NoofEwayBill}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right', fontSize: '16px' }}>{item.units}</TableCell>
                                                        <TableCell style={{ ...cellStyles, textAlign: 'right', fontSize: '16px' }}>{item.Freight}</TableCell>
                                                    </TableRow>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Item>
                    </Stack>
                </> :
                    <object
                        id="ewayBookingOutput"
                        type="application/pdf"
                        width={window.innerWidth - 30}
                        height="440"
                        title="MTLPL - Eway Bills Report"
                        aria-label="MTLPL - CARGO - Eway Bills Report"
                    ></object>
            }
        </Item>
    )
}
const EmptyTableRow = () => {
    return (
        <TableRow>
            <TableCell colSpan={12}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginTop: '15px',
                        marginBottom: '15px',
                        color: 'red',
                        fontSize: '14px',
                    }}
                >
                    <span>No results found for the selected filters.</span>
                </div>
            </TableCell>
        </TableRow>
    )
}

const PartATblRow = (props) => {
    const { data, index, cellStyles, totalRowStyles, fontVal,UseFormattedLRinReports } = props
    return (
        <>{
            data.isTotalRow ?
                <TableRow>
                    <TableCell colSpan={UseFormattedLRinReports===3?10:9} style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.caption}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.GoodsValue}</TableCell>

                </TableRow> :
                <TableRow>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '4%', textAlign: 'canter' }}>{data.srNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%', textAlign: 'left' }}>{data.BookingDate}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{UseFormattedLRinReports===2?data.FormattedLRNO:data.LRNO}</TableCell>
                    {
                        UseFormattedLRinReports===3&&
                        <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.FormattedLRNO}</TableCell>
                    }
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SoureCity}<div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.SourceBranch?.length > 20 ? 'underline' : '' }} title={data?.SourceBranch}>{data.SourceBranch}</div></TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.DestinationCity}<div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.DestinationBranch?.length > 20 ? 'underline' : '' }} title={data?.DestinationBranch}>{data.DestinationBranch}</div></TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}><div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.Sender?.length > 20 ? 'underline' : '' }} title={data?.Sender}>{data.Sender}</div>{data.SenderMobileNo}<br />{data.SenderGSTN}<br />{data.SenderEmailID}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}><div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.RecName?.length > 20 ? 'underline' : '' }} title={data.RecName}>{data.RecName}</div>{data.RecMobileNo}<br />{data.ReceiverGSTN}<br />{data.ReceiverEmailID}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.EwayBillNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%', textAlign: 'left' }}>{moment(data.EWBValidity).format('DD-MMM-YYYY')}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.GoodsValue}</TableCell>
                </TableRow>
        }

        </>
    )
}
const PartATblRowForExcel = (props) => {
    const { data, index, cellStyles, totalRowStyles, fontVal,UseFormattedLRinReports } = props
    return (
        <>{
            data.isTotalRow ?
                <TableRow>
                    <TableCell colSpan={UseFormattedLRinReports===3?18:17} style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.caption}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.GoodsValue}</TableCell>
                </TableRow> :
                <TableRow>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '4%', textAlign: 'canter' }}>{data.srNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%', textAlign: 'left' }}>{data.BookingDate}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{UseFormattedLRinReports===2?data.FormattedLRNO:data.LRNO}</TableCell>
                    {
                        UseFormattedLRinReports===3&&
                        <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.FormattedLRNO}</TableCell>
                    }
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SoureCity}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SourceBranch}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.DestinationCity}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.DestinationBranch}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.Sender}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SenderMobileNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SenderGSTN}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.SenderEmailID}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.RecName}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.RecMobileNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.ReceiverGSTN}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '12%', textAlign: 'left' }}>{data.ReceiverEmailID}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.EwayBillNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%', textAlign: 'left' }}>{moment(data.EWBValidity).format('DD-MMM-YYYY')}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.GoodsValue}</TableCell>
                </TableRow>
        }

        </>
    )
}
const PartBTblRow = (props) => {
    const { data, index, cellStyles, totalRowStyles, fontVal,UseFormattedLRinReports,EwaybillReportPortrait } = props
    return (
        <>{
            data.isTotalRow ?
                EwaybillReportPortrait!==1&&<TableRow>
                    <TableCell colSpan={UseFormattedLRinReports===3?19:18} style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.caption}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.GoodsValue}</TableCell>
                </TableRow>:
                <TableRow>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '4%' }}>{index + 1}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%' }}>{data.Dispatchdate}</TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%' }}>{data.DispatchType}</TableCell>}
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%' }}>{data.ChallanNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '7.5%', textAlign: 'left' }}>{UseFormattedLRinReports===2?data.FormattedLRNO:data.LRNO}</TableCell>
                    {
                        UseFormattedLRinReports===3&&
                        <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '7.5%', textAlign: 'left' }}>{data.FormattedLRNO}</TableCell>
                    }
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SoureCity}<div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.SourceBranch?.length > 20 ? 'underline' : '' }} title={data?.SourceBranch}>{data.SourceBranch}</div></TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.DestinationCity}<div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.DestinationBranch?.length > 20 ? 'underline' : '' }} title={data?.DestinationBranch}>{data.DestinationBranch}</div></TableCell>}
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.CurrentCity}<div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.CurrentBranch?.length > 20 ? 'underline' : '' }} title={data?.CurrentBranch}>{data.CurrentBranch}</div></TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, width: '10.5%', textAlign: 'left' }}><div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.Sender?.length > 20 ? 'underline' : '' }} title={data?.Sender}>{data.Sender}</div>{data.SenderMobileNo}<br />{data.SenderGSTN}<br />{data.SenderEmailID}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, width: '10.5%', textAlign: 'left' }}><div style={{ ...trimmedTextStyle, fontSize: fontVal, textDecoration: data?.RecName?.length > 20 ? 'underline' : '' }} title={data.RecName}>{data.RecName}</div>{data.RecMobileNo}<br />{data.ReceiverGSTN}<br />{data.ReceiverEmailID}</TableCell>}
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '5.2%' }}>{data.CEwbNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '5.2%' }}>{data.EwayBillNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6.2%' }}>{data.VehicleNo}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6.7%' }}>{data.GenerateCity}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '5.2%', color: data?.PartBStatus === 'Success' ? '#16B851' : '#FF1616' }}>{data.PartBStatus}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%' }}>{moment(data.EwayBillValidity).format('DD-MMM-YY')}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '6%' }}>{moment(data.EwayBillNewValidity).format('DD-MMM-YY')}</TableCell>
                    <TableCell style={{ ...cellStyles, fontSize: fontVal, width: '9%', whiteSpace: 'normal' }}>{data.Message}</TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Units}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Freight}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles, fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.GoodsValue}</TableCell>}
                </TableRow>
        }

        </>
    )
}
const PartBTblRowForExcel = (props) => {
    const { data, index, cellStyles, totalRowStyles, fontVal,UseFormattedLRinReports,EwaybillReportPortrait } = props
    return (
        <>{
            data.isTotalRow ?
                EwaybillReportPortrait!==1&&<TableRow>
                    <TableCell colSpan={UseFormattedLRinReports===3?28:27} style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.caption}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Units}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.Freight}</TableCell>
                    <TableCell style={{ ...totalRowStyles, fontSize: fontVal, textAlign: 'right' }}>{data.GoodsValue}</TableCell>
                </TableRow>:
                <TableRow>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '4%' }}>{index + 1}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6%' }}>{data.Dispatchdate}</TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6%' }}>{data.DispatchType}</TableCell>}
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6%' }}>{data.ChallanNo}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '7.5%', textAlign: 'left' }}>{UseFormattedLRinReports===2?data.FormattedLRNO:data.LRNO}</TableCell>
                    {
                        UseFormattedLRinReports===3&&
                        <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '7.5%', textAlign: 'left' }}>{data.FormattedLRNO}</TableCell>
                    }
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SoureCity}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SourceBranch}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.DestinationCity}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.DestinationBranch}</TableCell>}
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.CurrentCity}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.CurrentBranch}</TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.Sender}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SenderMobileNo}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SenderGSTN}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.SenderEmailID}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.RecName}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.RecMobileNo}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.ReceiverGSTN}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', textAlign: 'left' }}>{data.ReceiverEmailID}</TableCell>}
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '5.2%' }}>{data.CEwbNo}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '5.2%' }}>{data.EwayBillNo}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6.2%' }}>{data.VehicleNo}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6.7%' }}>{data.GenerateCity}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '5.2%', color: data?.PartBStatus === 'Success' ? '#16B851' : '#FF1616' }}>{data.PartBStatus}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6%' }}>{moment(data.EwayBillValidity).format('DD-MMM-YY')}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '6%' }}>{moment(data.EwayBillNewValidity).format('DD-MMM-YY')}</TableCell>
                    <TableCell style={{ ...cellStyles,textAlign:'left', fontSize: fontVal, width: '9%', whiteSpace: 'normal' }}>{data.Message}</TableCell>
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'right', fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Units}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'right', fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.Freight}</TableCell>}
                    {EwaybillReportPortrait!==1&&<TableCell style={{ ...cellStyles,textAlign:'right', fontSize: fontVal, textAlign: 'right', width: '5%' }}>{data.GoodsValue}</TableCell>}
                </TableRow>
        }

        </>
    )
}
export default EwayReportTable
