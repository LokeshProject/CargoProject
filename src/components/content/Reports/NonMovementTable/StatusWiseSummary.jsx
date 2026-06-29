import { Box, Button, Typography } from '@mui/material'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import React, { useEffect } from 'react'
import { Item } from '../../../common/snippets'
import { useState } from 'react'
import autoTable from 'jspdf-autotable'
import jsPDF from 'jspdf'
import moment from 'moment'
import StatusWiseSummaryTable from './ReportTable/StatusWiseSummaryTable'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../common/font/Roboto-Medium-normal'
import StatusWiseSummaryExcel from './excelTable/StatusWiseSummaryExcel'
import * as id from '../reportId'
import { focusElemnt, navigation3 } from '../../../common/helper'

export const StatusWiseSummary = (props) => {
    const { loginData, filterData, updateLoader, tableData, disableExcel, isPdfLoading, setIsPdfLoading, isBranchWise } = props
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    useEffect(() => {
        if (tableData.length > 0) {
            groupTableData(tableData)
        } else {
            setReportData([{ isNoData: true, caption: 'No Records', colSpan: subColumnSummary.length }])
        }
        updateLoader(false)
    }, [tableData])
    const groupTableData = (data) => {
        const groupedData = data.reduce((result, item) => {
            const key = `${item.CurrentCity}-${item.CurrentBranch}`
            if (!result[key]) {
                result[key] = []
            } result[key].push(item)
            return result
        }, {})
        let newData = []
        Object.keys(groupedData).map((val) => {
            const updateData = groupData(groupedData[val]);
            newData = [...newData, ...updateData]
        })
        let grandTotalRow = {
            totalLRB: 0,
            totalUnitB: 0,
            totalNetAmtB: 0,
            totalLRD: 0,
            totalUnitD: 0,
            totalNetAmtD: 0,
            totalLRR: 0,
            totalUnitR: 0,
            totalNetAmtR: 0,
            totalLRDR: 0,
            totalUnitDR: 0,
            totalNetAmtDR: 0,
        }
        newData.forEach((val) => {
            if (val.isTotalRow) {
                grandTotalRow = {
                    totalLRB: grandTotalRow.totalLRB + val.totalLRB,
                    totalUnitB: grandTotalRow.totalUnitB + val.totalUnitB,
                    totalNetAmtB: grandTotalRow.totalNetAmtB + val.totalNetAmtB,
                    totalLRD: grandTotalRow.totalLRD + val.totalLRD,
                    totalUnitD: grandTotalRow.totalUnitD + val.totalUnitD,
                    totalNetAmtD: grandTotalRow.totalNetAmtD + val.totalNetAmtD,
                    totalLRR: grandTotalRow.totalLRR + val.totalLRR,
                    totalUnitR: grandTotalRow.totalUnitR + val.totalUnitR,
                    totalNetAmtR: grandTotalRow.totalNetAmtR + val.totalNetAmtR,
                    totalLRDR: grandTotalRow.totalLRDR + val.totalLRDR,
                    totalUnitDR: grandTotalRow.totalUnitDR + val.totalUnitDR,
                    totalNetAmtDR: grandTotalRow.totalNetAmtDR + val.totalNetAmtDR,
                }
            }
        })
        setReportData([...newData, { isTotalRow: true, align: 'right', caption: `TOTAL: ${filterData.BranchName}`, colSpan: 4, ...grandTotalRow }])
    }
    const groupData = (data) => {
        let groupTotalRow = {
            totalLRB: 0,
            totalUnitB: 0,
            totalNetAmtB: 0,
            totalLRD: 0,
            totalUnitD: 0,
            totalNetAmtD: 0,
            totalLRR: 0,
            totalUnitR: 0,
            totalNetAmtR: 0,
            totalLRDR: 0,
            totalUnitDR: 0,
            totalNetAmtDR: 0,
        }
        let groupByPayment = data.reduce((result, item) => {
            const key = `${item.BookingBranch}-${item.DestinationBranch}-${item.PaymentType}`
            if (!result[key]) {
                result[key] = []
            } result[key].push(item)
            return result
        }, {})
        let finallyValue = Object.keys(groupByPayment).map((item, index) => {
            let paymentTotal = {
                totalLRB: 0,
                totalUnitB: 0,
                totalNetAmtB: 0,
                totalLRD: 0,
                totalUnitD: 0,
                totalNetAmtD: 0,
                totalLRR: 0,
                totalUnitR: 0,
                totalNetAmtR: 0,
                totalLRDR: 0,
                totalUnitDR: 0,
                totalNetAmtDR: 0,
            }
            groupByPayment[item].forEach((val) => {
                if (val.StatusCode == 'D') {
                    paymentTotal = {
                        ...paymentTotal,
                        totalLRD: ++paymentTotal.totalLRD,
                        totalUnitD: Number((paymentTotal.totalUnitD + Number(val.NOP)).toFixed(2)),
                        totalNetAmtD: Number((paymentTotal.totalNetAmtD + Number(val.NetAmount)).toFixed(2)),
                    }
                } else if (val.StatusCode == 'B') {
                    paymentTotal = {
                        ...paymentTotal,
                        totalLRB: ++paymentTotal.totalLRB,
                        totalUnitB: Number((paymentTotal.totalUnitB + Number(val.NOP)).toFixed(2)),
                        totalNetAmtB: Number((paymentTotal.totalNetAmtB + Number(val.NetAmount)).toFixed(2)),
                    }
                } else if (val.StatusCode === 'DR' || val.StatusCode === 'BR') {
                    paymentTotal = {
                        ...paymentTotal,
                        totalLRDR: ++paymentTotal.totalLRDR,
                        totalUnitDR: Number((paymentTotal.totalUnitDR + Number(val.NOP)).toFixed(2)),
                        totalNetAmtDR: Number((paymentTotal.totalNetAmtDR + Number(val.NetAmount)).toFixed(2)),
                    }
                } else if (val.StatusCode === 'R') {
                    paymentTotal = {
                        ...paymentTotal,
                        totalLRR: ++paymentTotal.totalLRR,
                        totalUnitR: Number((paymentTotal.totalUnitR + Number(val.NOP)).toFixed(2)),
                        totalNetAmtR: Number((paymentTotal.totalNetAmtR + Number(val.NetAmount)).toFixed(2)),
                    }
                }
            })
            groupTotalRow = {
                totalLRB: Number((groupTotalRow.totalLRB + paymentTotal.totalLRB).toFixed(2)),
                totalUnitB: Number((groupTotalRow.totalUnitB + paymentTotal.totalUnitB).toFixed(2)),
                totalNetAmtB: Number((groupTotalRow.totalNetAmtB + paymentTotal.totalNetAmtB).toFixed(2)),
                totalLRD: Number((groupTotalRow.totalLRD + paymentTotal.totalLRD).toFixed(2)),
                totalUnitD: Number((groupTotalRow.totalUnitD + paymentTotal.totalUnitD).toFixed(2)),
                totalNetAmtD: Number((groupTotalRow.totalNetAmtD + paymentTotal.totalNetAmtD).toFixed(2)),
                totalLRR: Number((groupTotalRow.totalLRR + paymentTotal.totalLRR).toFixed(2)),
                totalUnitR: Number((groupTotalRow.totalUnitR + paymentTotal.totalUnitR).toFixed(2)),
                totalNetAmtR: Number((groupTotalRow.totalNetAmtR + paymentTotal.totalNetAmtR).toFixed(2)),
                totalLRDR: Number((groupTotalRow.totalLRDR + paymentTotal.totalLRDR).toFixed(2)),
                totalUnitDR: Number((groupTotalRow.totalUnitDR + paymentTotal.totalUnitDR).toFixed(2)),
                totalNetAmtDR: Number((groupTotalRow.totalNetAmtDR + paymentTotal.totalNetAmtDR).toFixed(2)),
            };
            return { isRowData: true, sNo: index + 1, BookingBranch: groupByPayment[item]?.[0].BookingBranch, DestinationBranch: groupByPayment[item]?.[0].DestinationBranch, PaymentType: groupByPayment[item]?.[0].PaymentType, ...paymentTotal }
        })
        finallyValue.unshift({
            isSubHeadingRow: true, isSubHeadingData: [
                { caption: "State:", value: filterData.stateName, colSpan: 3, align: 'left' },
                { caption: "City:", value: data[0].CurrentCity, colSpan: 4, align: 'left' },
                { caption: "Branch:", value: data[0].CurrentBranch, colSpan: 4, align: 'left' },
                { caption: filterData.IncludeDate ? 'Booking Date:' : 'Financial Year', value: filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear, colSpan: 5, align: 'right' },
            ]
        })
        finallyValue.push({ isTotalRow: true, align: 'right', caption: `TOTAL: ${data[0].CurrentBranch}`, colSpan: 4, ...groupTotalRow })
        return finallyValue

    }
    const [reportData, setReportData] = useState([])
    const columnSummaryDefs = [
        { headerName: 'S/N', exportHead: 'S/N', field: 'sNo', xlCol: { halign: 'left' }, headerSx: { textAlign: 'right', border: 'none', minWidth: '50px', }, colSpan: 1, border: 'none' },
        { headerName: 'Source Branch', exportHead: 'Source Branch', field: 'BookingBranch', xlCol: { halign: 'left' }, headerSx: { textAlign: 'left', border: 'none', minWidth: '120px' }, colSpan: 1, borderBottom: 'none' },
        { headerName: 'Destination Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { halign: 'left' }, headerSx: { textAlign: 'left', border: 'none', minWidth: '120px' }, colSpan: 1, borderBottom: 'none' },
        { headerName: 'Payment Type', exportHead: 'Pymt Type', field: 'PaymentType', xlCol: { halign: 'left' }, headerSx: { textAlign: 'left', border: 'none', minWidth: '110px' }, colSpan: 1, borderBottom: 'none' },
        { headerName: 'Booked But Pending Transfer/Disp.', exportHead: 'Booked But Pending Transfer/Disp.', field: 'BookingPending', xlCol: { halign: 'center' }, headerSx: { textAlign: 'center', border: 'none', minWidth: "200px" }, colSpan: 3, borderBottom: "1px solid" },
        { headerName: 'Trans./Disp. But Pending Rec', exportHead: 'Trans./Disp. But Pending Rec', field: 'PendingRec', xlCol: { halign: 'center' }, headerSx: { textAlign: 'center', border: 'none', minWidth: "200px" }, colSpan: 3, borderBottom: "1px solid" },
        { headerName: 'Rec. But Pend. Trans./ Dispatch', exportHead: 'Rec. But Pend. Trans./ Dispatch', field: 'RecDispatch', xlCol: { halign: 'center' }, headerSx: { textAlign: 'center', border: 'none', minWidth: "200px" }, colSpan: 3, borderBottom: "1px solid" },
        { headerName: 'Received But Pending Delivery', exportHead: 'Received But Pending Delivery', field: 'PendingDelivery', xlCol: { halign: 'center' }, headerSx: { textAlign: 'center', border: 'none', minWidth: "200px" }, colSpan: 3, borderBottom: "1px solid" },
    ];
    const subColumnSummary = [
        { isSubColHeader: false, headerName: 'S/N', exportHead: 'S/N', field: 'sNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx: { minWidth: '50px', textAlign: 'left' } },
        { isSubColHeader: false, headerName: 'Source Branch', exportHead: 'Source Branch', field: 'BookingBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '120px', textAlign: 'left' } },
        { isSubColHeader: false, headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '120px', textAlign: 'left' } },
        { isSubColHeader: false, headerName: 'Payment Type', exportHead: 'Pymt Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '110px', textAlign: 'left' } },
        { isSubColHeader: true, headerName: 'LR Count', exportHead: 'LR Count', field: 'totalLRB', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Units', exportHead: 'Total Units', field: 'totalUnitB', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Amt.', exportHead: 'Total Amt.', field: 'totalNetAmtB', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'LR Count', exportHead: 'LR Count', field: 'totalLRD', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Units', exportHead: 'Total Units', field: 'totalUnitD', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Amt.', exportHead: 'Total Amt.', field: 'totalNetAmtD', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'LR Count', exportHead: 'LR Count', field: 'totalLRR', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Units', exportHead: 'Total Units', field: 'totalUnitR', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Amt.', exportHead: 'Total Amt.', field: 'totalNetAmtR', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'LR Count', exportHead: 'LR Count', field: 'totalLRDR', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Units', exportHead: 'Total Units', field: 'totalUnitDR', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
        { isSubColHeader: true, headerName: 'Total Amt.', exportHead: 'Total Amt.', field: 'totalNetAmtDR', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '70px', textAlign: 'right', } },
    ]
    const printReport = (isSave = false) => {
        setState({ ...state, load: true, generatePDF: true })
        setIsPdfLoading(true);
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
        const doc = new jsPDF({ orientation: 'p', format: [1240, 1754], unit: 'px', compress: true })
        var totalPagesExp = '{total_pages_count_string}';
        doc.setProperties({
            title: `StatusWise Summary.pdf`,
            subject: 'StatusWise Summary Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, StatusWise',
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
            doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, "right")
            doc.setFont('Roboto', 'bold')
            doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
            doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 5)
        }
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
                        val.raw.isSubHeadingData.map((obj) => {
                            val.cells[prevColSpan].text = `${obj.caption}${obj.value}`;
                            val.cells[prevColSpan].colSpan = obj.colSpan
                            val.cells[prevColSpan].styles.font = 'Roboto'
                            val.cells[prevColSpan].styles.halign = obj.align
                            prevColSpan += obj.colSpan
                        })
                    }
                } else if (val.raw.isTotalRow) {
                    let prevColSpan = 0;
                    for (let key in val.raw) {
                        if (key == 'caption') {
                            val.cells[prevColSpan].text = val.raw.caption.toString();
                            val.cells[prevColSpan].colSpan = val.raw.colSpan;
                            val.cells[prevColSpan].styles.halign = val.raw.align
                            prevColSpan += val.raw.colSpan;
                        }
                        else {
                            if (key !== 'isTotalRow' && key !== 'colSpan' && key !== 'align') {
                                val.cells[prevColSpan].text = val.raw[key].toFixed(2);
                                prevColSpan += 1;
                            }
                        }
                    }
                } else if (val.raw.isNoData) {
                    val.cells[0].text = val.raw.caption.toString();
                    val.cells[0].colSpan = val.raw.colSpan;
                    val.cells[0].styles.halign = 'center'
                } else if (val.raw.isPrintHeading) {
                    val.cells[0].text = val.raw.caption + val.raw.value;
                    val.cells[0].colSpan = val.raw.colSpan;
                    val.cells[0].styles.halign = val.raw.align
                }
            })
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
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                3: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
            },
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: 18,
                fontStyle: 'normal',
                font: "Roboto",
                lineWidth: 0.6,
            },
            didDrawPage: function (data) {
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(18).setFont('Roboto', 'bold')
                doc.text(`Collection Date: ${filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear}`, data.settings.margin.left, 150)
                doc.text(`Report View: Summary`, doc.internal.pageSize.width - data.settings.margin.left, 150, "right")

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
            margin: { top: 19, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            startY: doc.lastAutoTable.finalY,
            columns: HeaderColumns1,
            body: HeaderData1,
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                3: { textColor: [0, 0, 0], fontSize: 18, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
            },
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: 18,
                fontStyle: 'normal',
                font: "Roboto",
                lineWidth: 0.6,

            },
            showHead: "firstPage",
        })
        let pdfHead = []
        let HeadContent = columnSummaryDefs.map((col) => {
            return { content: col.exportHead, colSpan: col.colSpan, styles: col.xlCol }
        })
        pdfHead.push(HeadContent);
        let contectHeader = subColumnSummary.map((col) => {
            return { content: col.isSubColHeader ? col.exportHead : '' }
        })
        pdfHead.push(contectHeader)
        let pdfColumns = subColumnSummary.map((col) => {
            return { header: col.isSubColHeader ? col.exportHead : '', dataKey: col.field, xlCol: col.xlCol }
        })
        autoTable(doc, {
            margin: { top: 100, left: 30, right: 30, bottom: 40 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            head: pdfHead,
            columns: pdfColumns,
            body: reportData,
            tableLineWidth: 0.6,
            bodyStyles: {
                lineWidth: [0, 0.6, 0, 0.6]
            },
            columnStyles: {
                0: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 25, cellPadding: 6 },
                1: { halign: 'left', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 50, cellPadding: 6 },
                2: { halign: 'left', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 50, cellPadding: 6 },
                3: { halign: 'left', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 90, cellPadding: 6 },
                4: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                5: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                6: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                7: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                8: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                9: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                10: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                11: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                12: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                13: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                14: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                15: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
                16: { halign: 'right', fontSize: 16, textColor: [0, 0, 0], font: 'Roboto', fontStyle: "normal", valign: 'middle', minCellHeight: 36, minCellWidth: 70, cellPadding: 6 },
            },
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                cellPadding: 6,
                fontSize: 16,
                valign: 'middle',
                font: 'Roboto',
                fontStyle: 'normal',
            },
            didParseCell: (data) => {
                drawCell(data)
            },
            willDrawCell: (data) => {
                if (data.row.raw.isSubHeadingRow) {
                    doc.setFillColor(241, 249, 255);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(16).setFont("Roboto", 'normal')
                    data.cell.styles.valign = 'middle';

                } else if (data.row.raw.isTotalRow) {
                    doc.setFillColor(238, 238, 238);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(16).setFont("Roboto", 'normal')
                    data.cell.styles.valign = 'middle';

                }
            },
            didDrawPage: function (data) {
                doc.setTextColor(40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 30, 50, 50)
                doc.setFontSize(26).setFont("Roboto", 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo System | Non Movement Reports', 30 + 60, 60)
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(22).setFont("Roboto", 'bold')
                doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 60, "right")
                jsPdfHeaderFooter(data, loginData, totalPagesExp)
            },
        })
        doc.setFont('Roboto')
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp)
        }
        if (isSave) {
            doc.save(`StatusWise Summary ${currentDateTime}.pdf`)
        }
        setTimeout(() => {
            setState({ ...state, generatePDF: false, load: true })
            document.getElementById('output').data = doc.output('datauristring', 'StatusWise Summary.pdf')
            focusElemnt('backBtn')
        }, 2000)

    }
    const backToScreenView = () => {
        setIsPdfLoading(false)
        const data = document.getElementById('output')
        data.innerHTML = ''
    }
    return (
        <>
            <Box sx={{ ...sx.reportFlex, justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <Typography variant="h5" display="block" sx={{ fontWeight: 600 }}>
                    Report For: Non Movement Report - Status Wise Summary
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }} className="reportButtons">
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
                                            table="statusWiseSummary"
                                            filename={`StatusWise Summary Report ${currentDateTime}`}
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
                    <Box sx={sx.reportFlex}>
                        <StatusWiseSummaryTable reportData={reportData} columnSummaryDefs={columnSummaryDefs} subColumnSummary={subColumnSummary} />
                        <StatusWiseSummaryExcel reportData={reportData} columnSummaryDefs={columnSummaryDefs} subColumnSummary={subColumnSummary} id={'statusWiseSummary'} filterData={filterData} loginData={loginData} />
                    </Box>
                </>
                :
                <Box sx={{ ...sx.reportFlex, justifyContent: 'center' }}>
                    {state.generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
                    {state.load ? (
                        <object
                            id="output"
                            type="application/pdf"
                            width="100%"
                            height="440"
                            title="MTLPL -Cargo System - StatusWise Summary Report"
                            aria-label="MTLPL -Cargo System - StatusWise Summary Report"
                        ></object>
                    ) : (
                        ''
                    )}
                </Box>
            }
        </>
    )
}
