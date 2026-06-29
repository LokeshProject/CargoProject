import { Box, Typography, Button, TableCell, useTheme, TableRow, } from '@mui/material'
import  { useRef } from 'react'
import { Item } from '../../../common/snippets'
import { useState } from 'react'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import autoTable from 'jspdf-autotable'
import jsPDF from 'jspdf'
import moment from 'moment'
import { focusElemnt, navigation3 } from '../../../common/helper'
import { useEffect } from 'react'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../common/font/Roboto-Medium-normal'
import * as id from '../reportId'
import AppsIcon from '@mui/icons-material/Apps'
import * as mdt from '../../../common/modaltypes'
import { branchTransferFilterHeader, calculateDynamicFormatLandscape, calculateDynamicFormatPortrait, calculateTotalTableWidth } from './BrnhTransfConstant'
import VirtualizedTable from '../../../common/virtualisedTable'
import { divideInNIntegers } from '../../../common/mathHelper'
import { exportToExcel } from '../../../common/hook'
import { makeTable } from '../analysisReport/pdfAutotable'
const BranchTransfer = (props) => {
    const {loginCountryId,loginData, filterData, tableData, disableExcel, updateModal, columnSummaryDefs = [], selectedFields, matchFields, isPdfLoading, setIsPdfLoading } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    const [state, setState] = useState({
        generatePDF: false,
        load: false,
    })
    const reportName ='Branch Transfer Report'
    const [reportData, setReportData] = useState([])
    const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
    const headers = columnSummaryDefs?.map((item) => {
        return {
            header: item.header,
            field: item.field,
            headerSx: item.headerSx,
            exportHead: item.exportHead,
            textAlign: item.headerSx?.textAlign || 'left',
        }
    })
    useEffect(() => {
        if (tableData.length > 0) {
            const data = formatData(tableData,columnSummaryDefs,filterData)
            setReportData(data)
        } else {
            setReportData([{ isNoData: true, caption: 'No Records', colSpan: columnSummaryDefs.length }])
        }
    }, [tableData,columnSummaryDefs])
    const getPickedHeaders = (headers, parts = 3) => {
        const lengths = divideInNIntegers(headers.length, parts)
        let index = 0
        const pickedHeaders = []

        lengths.forEach(span => {
            pickedHeaders.push(headers[index]?.field)
            index += span
        })
        return { pickedHeaders, lengths }
    }
    const makeSubHeadingRows = (headers, filterData) => {
        const { pickedHeaders, lengths } = getPickedHeaders(headers, 3)
        return [{
            dataType: 'subHeader',
            colSpan: Object.fromEntries(
                pickedHeaders.map((key, i) => [key, lengths[i]])
            ),
            align: {
                [pickedHeaders[0]]: 'left',
                [pickedHeaders[1]]: 'center',
                [pickedHeaders[2]]: 'right'
            },
            [pickedHeaders[0]]: `Report View: ${filterData.Report}`,
            [pickedHeaders[1]]: `Transfer From Branch: ${filterData.fromBranchName}`,
            [pickedHeaders[2]]: `Transfer To Branch: ${filterData.toBranchName}`,
        }]
    }
    const formatData = (data = [], headers = [], filterData = {}) => {
        let detailsData = []
        let totalRow = {
            Units: 0,
            Freight: 0,
            CartageAmount: 0,
            HamaliCharge: 0,
            OtherCharges: 0,
            Valuation: 0,
            BookingGST: 0,
            NetAmount: 0
        }
        data.forEach((val) => {
            detailsData.push({
                ...val,
                isRowData: true,
                'LRNO^^ManualLRNo': `${val.LRNO}\n${val.ManualLRNo}`,
                'SourceCity^^SourceBranch': `${val.SourceCity}\n${val.SourceBranch}`,
                'DestinationCity^^DestinationBranch': `${val.DestinationCity}\n${val.DestinationBranch}`,
                'Sender^^SenderMobileNo': `${val.Sender}\n${val.SenderMobileNo}`,
                'SenderGSTN^^SenderEmailID': loginCountryId === 2 ? `${val.SenderEmailID}` : `${val.SenderGSTN}\n${val.SenderEmailID}`,
                'RecName^^RecMobileNo': `${val.RecName}\n${val.RecMobileNo}`,
                'ReceiverGSTN^^ReceiverEmailID': loginCountryId === 2 ? `${val.ReceiverEmailID}` : `${val.ReceiverGSTN}\n${val.ReceiverEmailID}`,
                TransferDateTime: moment(val.TransferDateTime).format("DD-MMM-YY"),
                TransferTime: moment(val.TransferDateTime).format("HH:mm"),
                dataType: 'entry'
            })
            totalRow.Units += +val.Units || 0
            totalRow.Freight += +val.Freight || 0
            totalRow.CartageAmount += +val.CartageAmount || 0
            totalRow.HamaliCharge += +val.HamaliCharge || 0
            totalRow.OtherCharges += +val.OtherCharges || 0
            totalRow.Valuation += +val.Valuation || 0
            totalRow.BookingGST += +val.BookingGST || 0
            totalRow.NetAmount += +val.NetAmount || 0
        })

        detailsData.sort(
            (a, b) =>
                moment(`${a.TransferDateTime} ${a.TransferTime}`).valueOf() -
                moment(`${b.TransferDateTime} ${b.TransferTime}`).valueOf()
        )
        detailsData = detailsData.map((val, i) => ({
            ...val,
            sno: i + 1
        }))

        // 🔹 Sub-heading rows
        const subHeadingRows = makeSubHeadingRows(headers, filterData)

        // 🔹 Total row colSpan dynamic
        const qtyIndex = headers.findIndex(h => h.field === "Units")
        const firstHeader = headers[0]?.field

        const totalDataRow = {
            ...totalRow,
            dataType: 'total',
            [firstHeader]: `Total: Transfer From Branch ${filterData.fromBranchName}`,
            colSpan: { [firstHeader]: qtyIndex > 0 ? qtyIndex : 1 },
            align: { [firstHeader]: 'right' }
        }

        return [
            ...subHeadingRows,
            ...detailsData,
            totalDataRow
        ]
    }
    const excelHeaders = headers.flatMap((col) => {
        if (typeof col.field === 'string' && col.field.includes('^^')) {
            const [field1, field2] = col.field.split('^^')
            const [header1, header2] = (col.exportHead || '').split('\n')
            return [
                { field: field1, header: header1, align: col.textAlign },
                { field: field2, header: header2, align: col.textAlign },
            ]
        }
        return { field: col.field, header: col.exportHead, align: col.textAlign }
    })
    const lengths = divideInNIntegers(excelHeaders.length, 3)
    let index = 0
    const pickedHeaders = []
    lengths.forEach((span) => {
        pickedHeaders.push(excelHeaders[index].field)
        index += span
    })
    const excelData = tableData.map((row, rowIndex) => {
        if (row.dataType === 'subHeader') {
            const colSpan = row.colSpan

            const orderedKeys = headers
                .map(c => c.field)
                .filter(key => key in colSpan)
                .map(key => row[key])

            return {
                sno: rowIndex + 1,   // ✅ SERIAL NUMBER
                ...row,
                ...Object.fromEntries(
                    pickedHeaders.map((key, i) => [key, orderedKeys[i]])
                ),
                colSpan: Object.fromEntries(
                    pickedHeaders.map((key, i) => [key, lengths[i] || 1])
                ),
            }
        }

        if (row.dataType === 'total') {
            return {
                sno: rowIndex + 1,   // ✅ SERIAL NUMBER
                ...row,
                colSpan: {
                    [pickedHeaders[0]]: excelHeaders.findIndex(
                        header => header.field === 'Units'
                    ),
                },
            }
        }

        return {
            sno: rowIndex + 1,   // ✅ SERIAL NUMBER
            ...row,
        }
    })
    const excelHeaderDetailed=[]
    const header1 = [
        [
            { header: `Report For: ${reportName}`, field: '', span: excelHeaderDetailed.length, mainHeader: true },
            { header: `Company Name: ${loginData.strCompanyName}`, field: '', span: excelHeaderDetailed.length, mainHeader: true }
        ],
    ]
    const printReport = (isSave = false) => {
        setState({ ...state, load: true, generatePDF: true })
        setIsPdfLoading(true);
        const widthCell = calculateTotalTableWidth(columnSummaryDefs)
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
        const doc = new jsPDF({ orientation: columnSummaryDefs.length > 12 ? 'l' : 'p', format: columnSummaryDefs.length > 12 ? calculateDynamicFormatLandscape((widthCell > 1122 ? widthCell : 1122) + 60) : calculateDynamicFormatPortrait((widthCell > 900 ? widthCell : 900) + 60), unit: 'px', compress: true })
        doc.setProperties({
            title: ` Branch Transfer Report.pdf`,
            subject: ' Branch Transfer Report',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, Branch Transfer Report',
            creator: 'MTLPL',
        })
        var pageSize = doc.internal.pageSize
        var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
        var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()
        var pdfFontSize = pageWidth / (columnSummaryDefs.length > 12 ? 1122 : 793);
        var totalPagesExp = '{total_pages_count_string}'
        const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
            const doc = data.doc
            var str = 'Page : ' + doc.internal.getNumberOfPages()
            if (typeof doc.putTotalPages === 'function') {
                str = str + ' of ' + totalPagesExp
            }
            doc.setFontSize(pdfFontSize * 14)
            doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, "right")
            doc.setFont('Roboto', 'bold')
            doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
            doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 5)
        }
        const HeaderColumns = [
            { header: 'Company', dataKey: 'CompanyName', xlCol: { dataType: 'string' } },
            { header: 'Transfer From Branch', dataKey: 'fromBranchName', xlCol: { dataType: 'string' } },
            { header: 'Transfer To Branch', dataKey: 'toBranchName', xlCol: { dataType: 'string' } },
        ]
        autoTable(doc, {
            margin: { top: 60, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns,
            body: [filterData],
            startY: 160,
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                font: 'Roboto',
                fontStyle: 'normal',
                fontSize: pdfFontSize * 14,
                lineWidth: 0.6,
            },
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: 'normal', halign: 'left' },
            },
            didDrawPage: function (data) {
                doc.setTextColor(pdfFontSize * 40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                doc.setFontSize(pdfFontSize * 20).setFont('Roboto', 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo System | Branch Transfer Reports', 30 + 60, 80)
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(pdfFontSize * 20).setFont('Roboto', 'bold')
                doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, 'right')
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(pdfFontSize * 16).setFont('Roboto', 'bold')
                doc.text(`Transfer Date: ${filterData?.FromDate} To ${filterData?.ToDate}`, data.settings.margin.left, 150)
                doc.text(`Report View: Detailed`, doc.internal.pageSize.width - data.settings.margin.left, 150, "right")
            },
            showHead: "firstPage",
        })
        const HeaderColumns1 = [
            { header: 'Select Vehicle Number', dataKey: 'VehicleNo', xlCol: { dataType: 'string' } },
            { header: 'Payment Type', dataKey: 'payment', xlCol: { dataType: 'string' } },
            { header: 'Report View', dataKey: 'Report', xlCol: { dataType: 'string' } },
        ]
        autoTable(doc, {
            margin: { top: 60, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns1,
            body: [filterData],
            startY: doc.lastAutoTable.finalY,
            theme: 'grid',
            headStyles: {
                fillColor: [191, 225, 255],
                textColor: [0, 0, 0],
                minCellHeight: 36,
                valign: 'middle',
                cellPadding: 12,
                fontSize: pdfFontSize * 14,
                lineWidth: 0.6,
                font: 'Roboto',
                fontStyle: 'normal',
            },
            columnStyles: {
                0: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                1: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
                2: { textColor: [0, 0, 0], fontSize: pdfFontSize * 14, cellPadding: 12, minCellHeight: 36, minCellWidth: 225, valign: 'middle', font: 'Roboto', fontStyle: "normal", halign: 'left' },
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
                if (val.raw.isTotalRow) {
                    let prevColSpan = 0;
                    for (let key in val.raw) {
                        if (key == 'caption') {
                            val.cells[prevColSpan].text = val.raw.caption.toString();
                            val.cells[prevColSpan].colSpan = Object.keys(matchFields).length;
                            val.cells[prevColSpan].styles.halign = val.raw.align
                            prevColSpan += Object.keys(matchFields).length;
                        }
                        else {
                            if (key !== 'isTotalRow' && key !== 'colSpan' && key !== 'align') {
                                if (selectedFields.hasOwnProperty(key)) {
                                    val.cells[prevColSpan].text = val.raw[key].toString();
                                    prevColSpan += 1;
                                }
                            }
                        }
                    }
                } else if (val.raw.isNoData) {
                    val.cells[0].text = val.raw.caption.toString();
                    val.cells[0].colSpan = columnSummaryDefs.length;
                    val.cells[0].styles.halign = 'center'
                }
            })
        }
        let pdfColumns = columnSummaryDefs.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        makeTable(doc, autoTable, pdfColumns, reportData, 1, 'Own Delivery', loginData, 'everyPage', () => {}, 120, false)
        doc.setFont('Roboto')
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp)
        }
        if (isSave) {
            doc.save(`BranchTransferReport ${currentDateTime}.pdf`)
        }
        setTimeout(() => {
            setState({ ...state, generatePDF: false, load: true })
            document.getElementById('output').data = doc.output('datauristring', ' BranchTransferReport.pdf')
            focusElemnt('backBtn')
        }, 2000)
    }
    const headerContent = () => {
        return (
          <>
            <TableRow>
              <TableCell
                className="reportTD"
                style={{
                  fontWeight: 'bold',
                  fontSize: '12px',
                  lineheight: '16px',
                  letterspacing: '0.24px',
                  fontWeight: '500',
                  textAlign: 'left',
                  color: '#444444',
                  backgroundColor: '#bfe1ff',
                  position: 'sticky',
                  top: '0px',
                  height: '36px',
                  padding: '10px 4px',
                }}
                colSpan={headers.length}
              >
                {reportName}
              </TableCell>
            </TableRow>
            <TableRow style={{ height: '47px' }}>
              {headers.map((item) => {
                return (
                  <TableCell
                    style={{
                      ...item?.headerSx,
                      backgroundColor: '#e5f3ff',
                      color: '#444',
                      fontSize: '12px',
                      lineheight: '16px',
                      letterspacing: '0.24px',
                      fontWeight: '600',
                      whiteSpace: 'pre-line',
                      padding: '10px 4px',
                    }}
                    colSpan={1}
                  >
                    {item?.header}
                  </TableCell>
                )
              })}
            </TableRow>
          </>
        )
      }
      const DeliveryBody = ({ row, index, tableHeaderColor, columnDefs }) => {
        if (!row?.dataType) return null
        const getStyles = (field, align) => {
          const common = {
            minHeight: '36px',
            fontSize: '12px',
            color: '#444',
            padding: '10px 4px',
            whiteSpace: 'pre',
          }
          if (row.dataType === 'entry') {
            return {
              ...common,
              fontWeight: '500',
              textAlign: align || 'left',
              height: '36px',
            }
          }
          if (row.dataType === 'subHeader') {
            return {
              ...common,
              fontWeight: '600',
              backgroundColor: tableHeaderColor?.isSubHeadingColor,
              textAlign: row.align?.[field] || 'left',
            }
          }
          if (row.dataType === 'total') {
            return {
              ...common,
              fontWeight: '600',
              backgroundColor: tableHeaderColor?.isTotalColor,
              textAlign: row.align?.[field] || 'right',
            }
          }
        }
    
        return (
          <>
            {(() => {
              let skip = 0
    
              return columnDefs.map((item, i) => {
                if (skip > 0) {
                  skip--
                  return null
                }
                const colSpan = row.colSpan?.[item.field] || 1
                skip = colSpan - 1
                return (
                  <TableCell className="reportTD" key={item.field + i + index} colSpan={colSpan} style={getStyles(item.field, item.textAlign)}>
                    {row[item.field]}
                  </TableCell>
                )
              })
            })()}
          </>
        )
      }
      const bodyContent = (index, obj) => {
        return <DeliveryBody row={obj} index={index} tableHeaderColor={tableHeaderColor} columnDefs={headers} />
      }
    const backToScreenView = () => {
        setIsPdfLoading(false)
        const data = document.getElementById('output')
        data.innerHTML = ''
    }
    return (
        <>
            <Box sx={{ ...sx.reportFlex, justifyContent: 'space-between', alignItems: 'center', marginTop: '10px',marginBottom:'10px' }} className="reportMainBox" id={id.reportmainButton}>
                <Box sx={{ display: 'flex', alignItems: 'center', }}>
                    <Typography variant="h5" display="block" sx={{ fontWeight: 600, color: '#444' }}>
                        Report For: Branch Transfer Report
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
                        onClick={() => updateModal(true, mdt.BrnhTransferMCol)}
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
                                <Button
                                    disabled={disableExcel} 
                                    variant="outlined"
                                    sx={{ width: '100%' }}
                                    className="receiveitembtn"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        exportToExcel({
                                            fileName: `${reportName} ${currentDateTime}.xlsx`,
                                            sheetName: 'Delivery',
                                            headersList: [header1, branchTransferFilterHeader, excelHeaders],
                                            dataList: [[], [filterData], excelData],
                                        })
                                    }}
                                >
                                    Export to Excel
                                </Button>
                            </Item>
                            <Item sx={sx.itemsx} className="disabled-wrapper">
                                <Button variant="outlined" id={"exportPdf"} sx={{ width: '100%' }} className="receiveitembtn"
                                    onKeyDown={(e) => {
                                        navigation3(e, "printBtn", disableExcel ? id.reportmainButton : "exportExcelBtn", () => printReport(true))
                                    }}
                                    onClick={() => {
                                        printReport(true)
                                    }}>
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
                                    navigation3(e, id.fromDate, id.reportmainButton, () => {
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
                    <VirtualizedTable
                        tableData={reportData}
                        headerContent={headerContent}
                        rowContent={bodyContent}
                        tableStyle={{ tableLayout: 'auto', width: '100%' }}
                        autoResize={true}
                    />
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

export default BranchTransfer