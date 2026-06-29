import { Box, Button, Typography } from '@mui/material'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import React, { useEffect } from 'react'
import { Item } from '../../../common/snippets'
import { useState } from 'react'
import jsPDF from 'jspdf'
import moment from 'moment'
import autoTable from 'jspdf-autotable'
import PaymentTypeWiseTable from './ReportTable/PaymentTypeWiseTable'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../common/font/Roboto-Medium-normal'
import PaymentTypeWiseExcel from './excelTable/PaymentTypeWiseExcel'
import * as id from '../reportId'
import { focusElemnt, navigation3 } from '../../../common/helper'

export const PaymentTypeWise = (props) => {
    const { loginData, tableData, updateLoader, filterData, disableExcel, isPdfLoading, setIsPdfLoading, isBranchWise } = props
    const {DefaultCurrencyID}=props
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const [reportData, setReportData] = useState([])
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    useEffect(() => {
        if (tableData.length > 0) {
            let summaryData = []
            summaryData.push({
                isSubHeadingRow: true, isSubHeadingData: [
                    { caption: "State:", value: filterData.stateName, colSpan: 3, align: 'left' },
                    { caption: "City:", value: filterData.cityName, colSpan: 4, align: 'left' },
                    { caption: "Branch:", value: filterData.BranchName, colSpan: 3, align: 'left' },
                    { caption: filterData.IncludeDate ? 'Booking Date:' : 'Financial Year', value: filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear, colSpan: 3, align: 'right' },
                ]
            })
            let totalRow = {
                totalLRCount: 0,
                totalUnits: 0,
                totalFreight: 0,
                totalDocCharge: 0,
                totalCartage: 0,
                totalHamali: 0,
                totalOperatorHamali: 0,
                totalValuationChg: 0,
                totalOtherChg: 0,
                totalBookingGST: 0,
                totalNetAmt: 0
            }
            tableData.forEach((obj, index) => {
                summaryData.push({ isRowData: true, sNo: index + 1, ...obj })
                totalRow = {
                    totalLRCount: totalRow.totalLRCount + obj.TotalLRCount,
                    totalUnits: totalRow.totalUnits + obj.TotalNOP,
                    totalFreight: totalRow.totalFreight + obj.TotalFreight,
                    totalDocCharge: totalRow.totalDocCharge + obj.TotalDocumentCharges,
                    totalCartage: totalRow.totalCartage + obj.TotalCartageAmount,
                    totalHamali: totalRow.totalHamali + obj.TotalHamaliCharges,
                    totalOperatorHamali: totalRow.totalOperatorHamali + obj.TotalOperatorHamaliChg,
                    totalValuationChg: totalRow.totalValuationChg + obj.TotalValuation,
                    totalOtherChg: totalRow.totalOtherChg + obj.TotalOtherCharges,
                    totalBookingGST: totalRow.totalBookingGST + obj.TotalServiceTaxAmount,
                    totalNetAmt: totalRow.totalNetAmt + obj.TotalNetAmount
                }
            })
            setReportData([...summaryData, { isTotalRow: true, caption: `TOTAL:${filterData?.paymentTypeName}`, colSpan: 2, ...totalRow }])

        } else {
            setReportData([{ isNoData: true, caption: 'No Records', colSpan: 13 }])
        }
        updateLoader(false)
    }, [tableData])
    let columnSummaryDefs = [
        { headerName: 'S/N', exportHead: 'S/N', field: 'sNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx: { minWidth: '20px', textAlign: 'right' } },
        { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'left' } },
        { headerName: 'LR Count', exportHead: 'LR Count', field: 'TotalLRCount', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'right' } },
        { headerName: 'Units', exportHead: 'Units', field: 'TotalNOP', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '80px', textAlign: 'right' } },
        { headerName: 'Freight', exportHead: 'Freight', field: 'TotalFreight', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '80px', textAlign: 'right' } },
        { headerName: 'Doc Charge', exportHead: 'Doc Chrg.', field: 'TotalDocumentCharges', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'right' } },
        { headerName: 'Cartage', exportHead: 'Cartage', field: 'TotalCartageAmount', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '80px', textAlign: 'right' } },
        { headerName: 'Hamali', exportHead: 'Ham', field: 'TotalHamaliCharges', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '80px', textAlign: 'right' } },
        { headerName: 'Operator Hamali', exportHead: 'Op. Ham', field: 'TotalOperatorHamaliChg', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '120px', textAlign: 'right' } },
        { headerName: 'Valuation Chg', exportHead: 'Val. Chrg', field: 'TotalValuation', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '120px', textAlign: 'right' } },
        { headerName: 'Other Chg.', exportHead: 'Other Chrg.', field: 'TotalOtherCharges', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'right' } },
        { headerName: 'Booking GST', exportHead: 'Bkg GST', field: 'TotalServiceTaxAmount', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '120px', textAlign: 'right' } },
        { headerName: 'Net Amt', exportHead: 'Net Amt', field: 'TotalNetAmount', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '80px', textAlign: 'right' } },
    ];
    if (DefaultCurrencyID === 2) {
        columnSummaryDefs = columnSummaryDefs.map((col) => {
            if (col.field === 'TotalValuation') {
                return { ...col, headerName: 'Insurance\nChrg.', exportHead: 'Insurance\nChrg.' };
            }
            return col;
        });
    }
    const printReport = (isSave = false) => {
        setState({ ...state, load: true, generatePDF: true })
        setIsPdfLoading(true);
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
        const doc = new jsPDF({ orientation: 'p', format: [1080, 1528], unit: 'px', compress: true })
        doc.setProperties({
            title: `PaymentType Wise Summary.pdf`,
            subject: 'Payment Type Wise Summary Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, PaymentType Wise',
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
                            val.cells[prevColSpan].styles.font = 'Nirmala'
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
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: 18,
                font: 'Roboto',
                fontStyle: 'normal',
                lineWidth: 0.2,

            },
            columnStyles: {
                0: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', halign: 'left', fontStyle: 'normal' },
                1: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', halign: 'left', fontStyle: 'normal' },
                2: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', halign: 'left', fontStyle: 'normal' },
                3: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', halign: 'left', fontStyle: 'normal' },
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
                fontSize: 18,
                font: 'Roboto',
                fontStyle: 'normal',
                lineWidth: 0.2,

            },
            columnStyles: {
                0: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                1: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                2: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                3: { fontSize: 18, textColor: [0, 0, 0], cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
            },
            showHead: "firstPage",
        })
        let pdfColumns = columnSummaryDefs.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        autoTable(doc, {
            margin: { top: 120, left: 30, right: 30, bottom: 40 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: pdfColumns,
            tableLineWidth: 0.2,
            body: reportData,
            styles: {
                lineWidth: [0, 0.2, 0, 0.2]
            },
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 8, font: 'Roboto', halign: 'right' },
                1: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                3: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                4: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                5: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                6: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                7: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                8: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                9: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                10: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, cellWidth: "wrap", font: 'Roboto', halign: 'right' },
                11: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
                12: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, minCellHeight: 36, valign: "middle", fontStyle: 'normal', minCellWidth: 10, font: 'Roboto', halign: 'right' },
            },
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                fontSize: 16,
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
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
                    doc.setFontSize(16).setFont("Roboto", 'normal')
                } else if (data.row.raw.isTotalRow) {
                    doc.setFillColor(238, 238, 238);
                    doc.setTextColor(0, 0, 0);
                    doc.setFontSize(16).setFont("Roboto", 'normal')
                }
            },
            didDrawPage: function (data) {
                doc.setTextColor(40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                doc.setFontSize(26).setFont("Roboto", 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo System | Non Movement Reports', 30 + 60, 80)
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(22).setFont("Roboto", 'bold')
                doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
                jsPdfHeaderFooter(data, loginData, totalPagesExp)
            },
        })
        doc.setFont('Roboto')
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp)
        }
        if (isSave) {
            doc.save(`PaymentType Wise Summary ${currentDateTime}.pdf`)
        }
        setTimeout(() => {
            setState({ ...state, generatePDF: false, load: true })
            document.getElementById('output').data = doc.output('datauristring', 'PaymentType Wise Summary.pdf')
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
                <Typography variant="h5" display="block" sx={{ fontWeight: 600, color: '#444' }}>
                    Report For: Non Movement Report - Payment Type Wise Summary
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
                                            table="PaymentTypeWise"
                                            filename={`PaymentType Wise Report ${currentDateTime}`}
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
                                    }}  >
                                    Print
                                </Button>
                            </Item>
                        </>
                        :
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button variant="outlined" sx={{ width: '100%' }} id={"backBtn"} className="receiveitembtn"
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
                        <PaymentTypeWiseTable reportData={reportData} columnSummaryDefs={columnSummaryDefs} filterData={filterData} loginData={loginData} />
                        <PaymentTypeWiseExcel reportData={reportData} columnSummaryDefs={columnSummaryDefs} id={'PaymentTypeWise'} filterData={filterData} loginData={loginData} />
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
                            title="MTLPL -Cargo System - PaymentType Wise Report"
                            aria-label="MTLPL -Cargo System - PaymentType Wise Report"
                        ></object>
                    ) : (
                        ''
                    )}
                </Box>
            }
        </>
    )
}
