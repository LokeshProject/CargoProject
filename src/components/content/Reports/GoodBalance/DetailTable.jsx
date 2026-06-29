import React, { useState, useEffect } from 'react'
import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import { Item } from '../../../common/snippets'
import { Box } from '@mui/system'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import { detailColumnsStyles, detailFormateData, jsPdfHeaderFooter, pdfHeaderColumn, PDFHeaderColumns, DetailsDrawCell, PDFHeaderColumnsForEx, excelHeader, detailColumnsStyles1, } from './constants'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { callAddFontRobotoBold } from "../../../common/font/Roboto-bold"
import { callAddFontRobotoMedium } from "../../../common/font/Roboto-Medium-normal"
import * as sx from '../../../common/stylesInline/report_daily_branch'
import { useSelector } from 'react-redux'
import { colors } from '../../../common/helper'
import moment from 'moment'
import * as id from '../reportId'
import { focusElemnt, navigation3 } from '../../../common/helper'

const DetailTable = (props) => {
    const { tableData, headerData, UseFormattedLRinReports,UseToPayAsCOD,loginCountryId } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    const [colDefs, setColDefs] = useState([])
    const { loginData } = useSelector(state => state?.common)

    const [showTableData, setShowTableData] = useState([])
    const [searchResult, setSearchResult] = useState(true)
    const [largePDF, setLargePDF] = useState(false)
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const { generatePDF, load, } = { ...state }
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    useEffect(() => {
        if (tableData?.length > 0) {
            const formatedData = detailFormateData(tableData, headerData,loginData?.intCompanyID)
            const data =formatedData.map((item)=>({...item,PaymentType:UseToPayAsCOD===1&&item.PaymentTypeID===2?'COD':item.PaymentTypeID===7?'COD(MANUAL)':item.PaymentTypeID===9?'COD(DDDV)':item.PaymentType}))
            setShowTableData(data)
        } else {
            setShowTableData([])
        }
    }, [tableData])
    useEffect(() => {
        if (UseFormattedLRinReports === 3) {
            const newObject = { headerName: 'Formatted\n LR No.', exportHead: 'Formatted\n LR No.', field: 'FormattedLRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" }
            // Check if it already exists
            const isPresent = PDFHeaderColumns.some(col => col.headerName === newObject.headerName);
            const isExcelPresent = PDFHeaderColumnsForEx.some(col => col.headerName === newObject.headerName);
            if (!isPresent) {
                PDFHeaderColumns.splice(2, 0, newObject);
            }
            if (!isExcelPresent) {
                PDFHeaderColumnsForEx.splice(2, 0, newObject);
            }
        }
        if (loginCountryId === 2) {
            PDFHeaderColumns.forEach(col => {
                if (col.field === 'Valuation') {
                    col.headerName = 'Insu.\nChrg.';
                    col.exportHead = 'Insu.\nChrg.';
                }
            });
            PDFHeaderColumnsForEx.forEach(col => {
                if (col.field === 'Valuation') {
                    col.headerName = 'Insu.\nChrg.';
                    col.exportHead = 'Insu.\nChrg.';
                }
            });
        }
    }, [UseFormattedLRinReports, UseToPayAsCOD,loginCountryId])
    const printClick = (isSave) => {
        setState({ ...state, load: true, generatePDF: true })
        jsPDF.API.events.push(["addFonts", callAddFontRobotoBold]);
        jsPDF.API.events.push(["addFonts", callAddFontRobotoMedium]);
        const HeaderColumns = pdfHeaderColumn.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        const pdfColumns = PDFHeaderColumns.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        const doc = new jsPDF({ orientation: 'p', format: [1240, 1754], unit: 'px', compress: true })
        var totalPagesExp = '{total_pages_count_string}'
        doc.setProperties({
            title: `Good Balance Reports.pdf`,
            subject: 'Good Balance  Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, Receive',
            creator: 'MTLPL',
        })
        autoTable(doc, {
            margin: { top: 60, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns,
            body: [headerData],
            columnStyles: {
                0: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
                1: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
                2: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
                3: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
                4: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
            },
            theme: 'grid',
            startY: 160,
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: 18,
                font: 'Roboto',
                fontStyle: 'normal',
                lineWidth: 0.6,
            },
            didDrawPage: function (data) {
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(18).setFont('Roboto', 'bold')
                doc.text(`Booking Date : ${headerData?.fromDate}  To  ${headerData.toDate}`, data.settings.margin.left, 150)
                doc.text(`Report: ${headerData.reportOptions}`, doc.internal.pageSize.width - data.settings.margin.left, 150, "right")
            },
        })

        autoTable(doc, {
            margin: { top: 120, left: 30, right: 30, bottom: 40 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            headStyles: {
                fillColor: [191, 225, 255],
                fontSize: 16,
                minCellHeight: 36,
                cellPadding: 6,
                valign: 'top',
                fontStyle: 'normal',
                font: 'Roboto',
                textColor: [0, 0, 0]
            },
            tableLineWidth: 0.6,
            columns: pdfColumns,
            body: showTableData,
            styles: {
                lineWidth: [0, 0.2, 0, 0.2]
            },
            theme: 'grid',
            columnStyles:UseFormattedLRinReports==2?detailColumnsStyles1: detailColumnsStyles,
            didParseCell: (data) => {
                DetailsDrawCell(data,UseFormattedLRinReports)
            },
            didDrawPage: function (data) {
                doc.setTextColor(40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                doc.setFontSize(26).setFont("Roboto", 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo System |  Good Balance Report', 30 + 60, 80)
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
            doc.save(`Good Balance Report ${currentDateTime}.pdf`)
            setTimeout(() => {
                setState({ ...state, generatePDF: false, load: true })
                const pdfUrl = doc.output('bloburl')
                document.getElementById('gbDetailsOutput').data = pdfUrl
                // document.getElementById('gbDetailsOutput').data = doc.output('datauristring', ' Good Balance Reports.pdf')
                focusElemnt("backBtn")
            }, 2000)
        } else {
            setTimeout(() => {
                setState({ ...state, generatePDF: false, load: true })
                const pdfUrl = doc.output('bloburl')
                document.getElementById('gbDetailsOutput').data = pdfUrl
                // document.getElementById('gbDetailsOutput').data = doc.output('datauristring', ' Good Balance Reports.pdf')
                focusElemnt("backBtn")
            }, 2000)

        }
    }
    const InsideRowContent = ({ item, index }) => {
        return (
            <TableRow className="receivedTr" key={index}>
                {
                    item?.isTotal ?
                        <>
                            <TableCell className="userWiseReportSubTotal" colSpan={UseFormattedLRinReports===3?8:7} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.SN}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Items}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Freight}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Cartage}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Hamali}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Valuation}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.OtherCharges}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.BookingGST}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}><span style={{ color: "#0086FF" }}>{item.NetAmount}</span></TableCell>
                        </>
                        :
                        <>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", textAlign: "center", verticalAlign: "top", maxWidth: "10px" }}>{item.SN}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", borderRight: "none", maxWidth: "90px" }}><span style={{ color: "#157AFF", textDecoration: "underline" }}>{item.LRNO}</span><span>{item.BookingDate}</span></TableCell>
                            {UseFormattedLRinReports===3 &&<TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", borderRight: "none", maxWidth: "90px" }}>{item.FormattedLRNO}</TableCell>}
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", textAlign: "center", verticalAlign: "top", maxWidth: "10px" }}>{item.ManualLRNO}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", maxWidth: "100px" }}><span title={item.SourceCity}>{item.SourceCity}</span><span title={item.SourceBranch}>{item.SourceBranch}</span></TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", maxWidth: "100px" }}><span title={item.DestinationCity}>{item.DestinationCity}</span><span title={item.DestinationBranch}>{item.DestinationBranch}</span></TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", maxWidth: "80px" }}><span title={item.Sender}>{item.Sender}</span><span title={item.SenRecName}>{item.SenRecName}</span></TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", verticalAlign: "top", maxWidth: "80px" }}><span className='status' style={{ backgroundColor: colors[item.PaymentTypeID - 1], display: "inline-block", paddingLeft: "10px", paddingRight: "10px" }}>{item.PaymentType}</span></TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", textAlign: "right", }}>{item.Items}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", textAlign: "right", }}>{item.Freight}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", textAlign: "right" }} >{item.Cartage}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top" }}>{item.Hamali}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", }}>{item.Valuation}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", }}>{item.OtherCharges}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", }}>{item.BookingGST}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", color: "#0086FF" }}>{item.NetAmount}</TableCell>
                        </>
                }
            </TableRow>
        )
    }
    const InsideRowContentForEx = ({ item, index }) => {
        return (
            <TableRow className="receivedTr" key={index}>
                {
                    item?.isTotal ?
                        <>
                            <TableCell className="userWiseReportSubTotal" colSpan={UseFormattedLRinReports===3?12:11} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.SN}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Items}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Freight}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Cartage}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Hamali}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.Valuation}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.OtherCharges}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}>{item.BookingGST}</TableCell>
                            <TableCell className="userWiseReportSubTotal" colSpan={1} style={{ verticalAlign: "top", fontWeight: "600", fontSize: "20px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, height: "36px" }}><span style={{ color: "#0086FF" }}>{item.NetAmount}</span></TableCell>
                        </>
                        :
                        <>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "center", verticalAlign: "top", fontSize: "20px", }}>{item.SN}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}><span style={{ color: "#157AFF", textDecoration: "underline" }}>{item.LRNO}&nbsp;</span></TableCell>
                            {UseFormattedLRinReports===3 &&<TableCell className="userwiseTD" colSpan={1} style={{ padding: "8px 9px", textAlign: "center", verticalAlign: "top", maxWidth: "10px" }}>{item.FormattedLRNO}</TableCell>}
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.ManualLRNO}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.BookingDate}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.SourceCity}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.SrcCityBranch}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.DestinationCity}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.DestinationBranch}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.Sender}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}>{item.SenRecName}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", }}><span className='status' style={{ backgroundColor: colors[item.PaymentTypeID - 1], display: "inline-block", paddingLeft: "10px", paddingRight: "10px" }}>{item.PaymentType}</span></TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", textAlign: "right", }}>{item.Items}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", textAlign: "right", }}>{item.Freight}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ verticalAlign: "top", fontSize: "20px", textAlign: "right" }} >{item.Cartage}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", fontSize: "20px" }}>{item.Hamali}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", fontSize: "20px", }}>{item.Valuation}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", fontSize: "20px", }}>{item.OtherCharges}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", fontSize: "20px", }}>{item.BookingGST}</TableCell>
                            <TableCell className="userwiseTD" colSpan={1} style={{ textAlign: "right", verticalAlign: "top", fontSize: "20px", color: "#0086FF" }}>{item.NetAmount}</TableCell>
                        </>
                }
            </TableRow>
        )
    }
    return (
        <>
            <Stack style={{ margin: "0px 10px", marginRight: "0px" }}>
                <Item className='userReport'>
                    <Item className='userReport-heading'>
                        Report For: Good Balance Report
                    </Item>
                    <Item className='userReport-buttons'>
                        {searchResult ? <>
                            <Box onKeyDown={(e) => navigation3(e, "ExportToPdf", id.reportmainButton, () => { })}>
                                <ReactHtmlTableToExcel
                                    id="ExportToExl"
                                    className="userWisereporttemExcelBtn"
                                    table="table-gbDetailsTableReport-xls"
                                    filename={`Good Balance Report ${currentDateTime}`}
                                    sheet="tablexls"
                                    buttonText="Export to Excel"
                                />
                            </Box>
                            <Box>
                                <Button variant="outlined" className="userWisereporttembtn" id="ExportToPdf"
                                    onClick={() => {
                                        setSearchResult(false);
                                        printClick(true)
                                    }}
                                    onKeyDown={(e) => navigation3(e, "PrintBtn", "ExportToExl", () => { setSearchResult(false); printClick(true) })}
                                >
                                    Export to Pdf
                                </Button>
                            </Box>
                            <Box>
                                <Button
                                    variant="outlined" id="PrintBtn"
                                    className="userWisereporttembtn"
                                    onClick={() => {
                                        setSearchResult(false);
                                        printClick(false)
                                    }}
                                    onKeyDown={(e) => navigation3(e, id.fromDate, "ExportToPdf", () => { setSearchResult(true); printClick(false) })}
                                >
                                    Print
                                </Button>
                            </Box>
                        </> : <>
                            <Box>
                                <Button
                                    variant="outlined" id="backBtn"
                                    className="userWisereporttembtn"
                                    onClick={() => { setSearchResult(true) }}
                                    onKeyDown={(e) => navigation3(e, id.fromDate, id.reportmainButton, () => { setSearchResult(true); setLargePDF(false); focusElemnt(id.reportmainButton) })}
                                >
                                    Back
                                </Button>
                            </Box>
                        </>}

                    </Item>
                </Item>
            </Stack>
            {
                searchResult ?
                    <Stack sx={{ marginLeft: 2, marginRight: 1, height: 470 }} className="scroll">
                        <TableContainer className="lr-popup-table lrModel " component={Paper} style={{ borderRadius: "6px", border: '1px solid #aeaeae' }}>
                            <Table size="small" aria-label="a dense table">
                                <TableHead style={{ position: `sticky`, top: `0`, background: `white`, borderRadius: "10px 10px 10px 10px" }}>
                                    <TableRow className='sammary-heading' style={{ borderRadius: "10px 10px 10px 10px" }}>
                                        {PDFHeaderColumns?.map((item, i) =>
                                            <TableCell className="userWiseReportHeading" key={i} style={{ textAlign: item.align, verticalAlign: "top", color: tableHeaderColor.textColor, backgroundColor: tableHeaderColor.isHeadingColor, whiteSpace: "pre-line" }}>{item?.headerName}</TableCell>
                                        )}
                                    </TableRow>
                                </TableHead>
                                {showTableData?.length < 1 ? (
                                    <>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell colSpan={14}>
                                                    <div
                                                        style={{
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            marginTop: '20px',
                                                            marginBottom: '20px',
                                                            color: 'red',
                                                            fontSize: '14px',
                                                        }}
                                                    >
                                                        <span>No results found. Please refine your search parameters and search again.</span>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </>
                                ) : showTableData.length > 0 ? (
                                    <TableBody className="filter-data-row-BorderNone" sx={{ border: "none !important" }}>
                                        {showTableData?.map((item, index) => (
                                            <InsideRowContent item={item} index={index} key={index} />
                                        ))}
                                    </TableBody>
                                ) : (
                                    ''
                                )}
                            </Table>
                            <Table id="table-gbDetailsTableReport-xls" size="small" aria-label="a dense table" style={{ display: "none" }}>
                                <TableHead style={{ display: 'none', fontWeight: 'bold' }}>
                                    <TableRow>
                                        <TableCell className="reportTD" style={{ fontSize: '24px', fontWeight: '600', textAlign: 'left' }} colSpan={9}>
                                            <h3 style={{ paddingLeft: '17px' }}>Report For: Good Balance Reports</h3>
                                        </TableCell>
                                        <TableCell className="reportTD" style={{ fontSize: '24px', fontWeight: '600', textAlign: 'left' }} colSpan={9}>
                                            <h3 style={{ paddingLeft: '17px' }}>Company Name : {loginData?.strCompanyName}</h3>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell colSpan={18}></TableCell>
                                    </TableRow>
                                    <TableRow style={{ color: 'white' }}>
                                        {excelHeader?.map((item, i) =>
                                            <TableCell
                                                className="ReportItemHead"
                                                style={{ backgroundColor: '#e5f3ff', color: '#454646', fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                                colSpan={item.span}
                                                key={i}
                                            >
                                                {item.headerName}
                                            </TableCell>
                                        )}
                                    </TableRow>
                                    <TableRow>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={3}
                                        >
                                            {moment(headerData.fromDate).format('DD-MMM-YYYY')}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={3}
                                        >
                                            {moment(headerData.toDate).format('DD-MMM-YYYY')}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={2}
                                        >
                                            {headerData.selSelectedCity}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={2}
                                        >
                                            {headerData?.selSelectedBranch}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={2}
                                        >
                                            {headerData?.paymentType}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={3}
                                        >
                                            {headerData?.reportView}
                                        </TableCell>
                                        <TableCell
                                            className="reportTD"
                                            style={{ fontSize: '20px', fontWeight: '600', textAlign: "left" }}
                                            colSpan={3}
                                        >
                                            {headerData?.reportOptions}
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell colSpan={18}></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableHead style={{ position: `sticky`, top: `0`, background: `white`, borderRadius: "10px 10px 10px 10px" }}>
                                    <TableRow className='sammary-heading' style={{ borderRadius: "10px 10px 10px 10px" }}>
                                        {PDFHeaderColumnsForEx?.map((item, i) =>
                                            <TableCell className="userWiseReportHeading" colSpan={item.span} key={i} style={{ textAlign: item.align, color: tableHeaderColor.textColor, backgroundColor: tableHeaderColor.isHeadingColor, fontSize: "20px" }}>{item?.headerName}</TableCell>
                                        )}
                                    </TableRow>
                                </TableHead>
                                {showTableData?.length < 1 ? (
                                    <>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell colSpan={14}>
                                                    <div
                                                        style={{
                                                            display: 'flex',
                                                            justifyContent: 'center',
                                                            marginTop: '20px',
                                                            marginBottom: '20px',
                                                            color: 'red',
                                                            fontSize: '14px',
                                                        }}
                                                    >
                                                        <span>No results found. Please refine your search parameters and search again.</span>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </>
                                ) : showTableData.length > 0 ? (
                                    <TableBody className="filter-data-row-BorderNone" sx={{ border: "none !important" }}>
                                        {showTableData?.map((item, index) => (
                                            <InsideRowContentForEx item={item} index={index} key={index} />
                                        ))}
                                    </TableBody>
                                ) : (
                                    ''
                                )}
                            </Table>
                        </TableContainer>
                    </Stack>
                    :
                    <>
                        <Box sx={{ ...sx.reportFlex, justifyContent: 'center' }}>
                            {generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
                            {load ? (
                                <object
                                    id="gbDetailsOutput"
                                    type="application/pdf"
                                    width={"100%"}
                                    height="440"
                                    title="MTLPL -Cargo System -Good Balance Report"
                                    aria-label="MTLPL -Cargo System -Good Balance Report"
                                ></object>
                            ) : (
                                ''
                            )}
                            {/* </>
                        } */}
                        </Box>
                    </>

            }

        </>
    )
}

export default DetailTable