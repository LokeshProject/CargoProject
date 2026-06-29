import { Box, Button, Typography } from '@mui/material'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import React, { useEffect } from 'react'
import { Item } from '../../../common/snippets'
import { useState } from 'react'
import jsPDF from 'jspdf'
import moment from 'moment'
import autoTable from 'jspdf-autotable'
import BranchWiseSummaryTable from './ReportTable/BranchWiseSummaryTable'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../common/font/Roboto-Medium-normal'
import BranchWiseSummaryExcel from './excelTable/BranchWiseSummaryExcel'
import * as id from '../reportId'
import { focusElemnt, navigation3 } from '../../../common/helper'

export const BranchWiseSummary = (props) => {
    const { loginData, tableData, updateLoader, filterData, disableExcel, isPdfLoading, setIsPdfLoading, isBranchWise } = props
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const [reportData, setReportData] = useState([])
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    const columnSummaryDefs = [
        { headerName: 'S/N', exportHead: 'S/N', field: 'srNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '50px', textAlign: 'left' } },
        { headerName: 'Source Branch', exportHead: 'Source Branch', field: 'BookingBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '130px', textAlign: 'left' } },
        { headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '130px', textAlign: 'left' } },
        { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'left' } },
        { headerName: 'Unit', exportHead: 'Unit', field: 'NOP', xlCol: { dataType: 'quantity', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'right' } },
        { headerName: 'Amount', exportHead: 'Amount', field: 'NetAmount', xlCol: { dataType: 'currency', dataFormatter: null }, headerSx: { minWidth: '100px', textAlign: 'right' } },
    ];
    useEffect(() => {
        tableData.sort((a, b) => {
            return a.BookingBranch - b.BookingBranch;
        });
        CityWiseGroupData(tableData)
    }, [tableData])
    const addTotalPayment = (array) => {
        let result = {}
        array.forEach((obj) => {
            let payment = obj.PaymentType
            if (result[payment]) {
                result[payment].NOP = Number(result[payment].NOP) + Number(obj.NOP);
                result[payment].NetAmount = Number(result[payment].NetAmount) + Number(obj.NetAmount);
            } else {
                result[payment] = { ...obj }
            }
        })
        return Object.values(result);
    }
    const GroupData = (array) => {
        if (array.length >= 1) {
            var newData = {}
            array?.forEach((item, index) => {
                if (!(item['DestinationBranch'] in newData)) {
                    newData[item['DestinationBranch']] = []
                }
                newData[item['DestinationBranch']].push({
                    isRowData: true,
                    BookingBranch: item['BookingBranch'],
                    DestinationBranch: item['DestinationBranch'],
                    PaymentType: item['PaymentType'],
                    NOP: item['NOP'],
                    NetAmount: item['NetAmount'],
                })
            })
            Object.keys(newData)?.forEach((val) => {
                newData[val] = addTotalPayment(newData[val])
            })
            let totalUnits = 0;
            let totalNetAmt = 0;
            Object.keys(newData)?.map((val) => {
                newData[val].forEach((val) => {
                    totalUnits += Number(val.NOP)
                    totalNetAmt += Number(val.NetAmount)
                })
                newData[val]?.push({ isTotalRow: true, align: "right", caption: `Total: Src. Br. : ${newData[val][0].BookingBranch} / Dest. Br.:  ${val}`, colSpan: 4, totalUnits: totalUnits.toFixed(2), totalNetAmt: totalNetAmt.toFixed(2) })
                newData[val]?.unshift({
                    isSubHeadingRow: true, isSubHeadingData: [
                        { caption: "City:", value: filterData.cityName, colSpan: 2, align: 'left' },
                        { caption: "Src. Branch:", value: newData[val][0].BookingBranch, colSpan: 1, align: 'left' },
                        { caption: "Dest. Br.:", value: val, colSpan: 1, align: 'left' },
                        { caption: filterData.IncludeDate ? 'Booking Date:' : 'Financial Year:', value: filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear, colSpan: 2, align: 'right' },
                    ]
                })
                totalUnits = 0;
                totalNetAmt = 0;
            })

            Object.keys(newData).forEach((item, i) => {
                newData[item]?.forEach((val, i) => {
                    if (Object.keys(val).length >= 5) {
                        val.srNo = i + 1 - 1
                    }
                })
            })
            const mainData = { ...newData }
            let bodyData = []
            Object.keys(mainData)?.map((item) => {
                const data = [...bodyData]
                bodyData = [...data, ...mainData[item]]
            })
            return bodyData;
        } else {
            setReportData([])
        }
    }
    const CityWiseGroupData = (array) => {
        if (array.length >= 1) {
            var newData = {}
            array?.forEach((item, index) => {
                if (!(item['BookingBranch'] in newData)) {
                    newData[item['BookingBranch']] = []
                }
                newData[item['BookingBranch']].push({
                    BookingBranch: item['BookingBranch'],
                    DestinationBranch: item['DestinationBranch'],
                    PaymentType: item['PaymentType'],
                    NOP: item['NOP'],
                    NetAmount: item['NetAmount'],
                })
            })
            let sortData = {}
            Object.keys(newData)?.forEach((val) => {
                sortData[val] = newData[val]?.sort((a, b) => {
                    let cityA = a.DestinationBranch.toLowerCase(),
                        cityB = b.DestinationBranch.toLowerCase();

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
            let totalNetAmt = 0;
            Object.keys(sortData)?.forEach((val) => {
                const arr = GroupData(sortData[val])
                const dataFilter = arr?.filter((item) => item.isTotalRow)
                dataFilter?.forEach((val) => {
                    totalUnits += Number(val.totalUnits)
                    totalNetAmt += Number(val.totalNetAmt)
                })
                data = [...data, ...arr]
            })
            setReportData([...data, { isTotalRow: true, align: "right", caption: `Total: Src. Br. : ${"ALL"} / Dest. Br.:  ${"All"}`, colSpan: 4, totalUnits: totalUnits.toFixed(2), totalNetAmt: totalNetAmt.toFixed(2) }])
        } else {
            setReportData([{ isNoData: true, caption: 'No Records', colSpan: 6 }])
        }
        updateLoader(false)

    }
    const printReport = (isSave = false) => {
        setState({ ...state, load: true, generatePDF: true })
        setIsPdfLoading(true);
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
        const doc = new jsPDF({ orientation: 'p', format: [1080, 1528], unit: 'px', compress: true })
        doc.setProperties({
            title: `Branchwise Summary.pdf`,
            subject: 'Branchwise Summary Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, Branchwise',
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
                } else if (val.raw.isNoData) {
                    val.cells[0].text = val.raw.caption.toString();
                    val.cells[0].colSpan = val.raw.colSpan;
                    val.cells[0].styles.halign = 'center'
                } else if (val.raw.isPrintHeading) {
                    val.cells[0].text = val.raw.caption + val.raw.value;
                    val.cells[0].colSpan = val.raw.colSpan;
                    val.cells[0].styles.halign = val.raw.align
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
                            if (key !== 'isTotalRow' && key !== 'colSpan' && key !== 'align' && key !== 'srNo') {
                                val.cells[prevColSpan].text = val.raw[key];
                                prevColSpan += 1;
                            }
                        }
                    }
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
                fontStyle: 'normal',
                font: 'Roboto',
                lineWidth: 0.6,
            },
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                3: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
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
                fontStyle: 'normal',
                font: 'Roboto',
                lineWidth: 0.6,
            },
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                3: { textColor: [0, 0, 0], fontSize: 16, cellPadding: 12, minCellHeight: 36, minCellWidth: 200, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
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
            tableLineWidth: 0.6,
            body: reportData,
            styles: {
                lineWidth: [0, 0.2, 0, 0.2]
            },
            columnStyles: {
                0: { halign: 'right', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 10 },
                1: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 90 },
                2: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 90 },
                3: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 90 },
                4: { halign: 'right', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 90 },
                5: { halign: 'right', textColor: [0, 0, 0], fontSize: 16, cellPadding: 6, valign: "middle", font: 'Roboto', fontStyle: 'normal', minCellHeight: 36, minCellWidth: 90 },
            },
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                fontSize: 16,
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 6,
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
            doc.save(`Branchwise Summary ${currentDateTime}.pdf`)
        }
        setTimeout(() => {
            setState({ ...state, generatePDF: false, load: true })
            document.getElementById('output').data = doc.output('datauristring', 'Branchwise Summary.pdf')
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
                    Report For: Non Movement Report - Branch Wise Summary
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
                                            table="BranchWiseSummary"
                                            filename={`BranchWise Summary Report ${currentDateTime}`}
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
                        <BranchWiseSummaryTable reportData={reportData} columnSummaryDefs={columnSummaryDefs} />
                        <BranchWiseSummaryExcel reportData={reportData} columnSummaryDefs={columnSummaryDefs} id={'BranchWiseSummary'} filterData={filterData} loginData={loginData} />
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
                            title="MTLPL -Cargo System - BranchWise Summary Report"
                            aria-label="MTLPL -Cargo System - BranchWise Summary Report"
                        ></object>
                    ) : (
                        ''
                    )}
                </Box>
            }
        </>
    )
}
