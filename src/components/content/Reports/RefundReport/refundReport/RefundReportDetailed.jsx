import React from 'react'
import { Stack, Table, TableBody, Grid, TableCell, TableContainer, TableHead, TableRow, Button, Box, Paper, Tooltip } from '@mui/material'
import moment from 'moment/moment'
import { useState } from 'react'
import { Item } from '../../../../common/snippets'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { calculateDynamicFormatLandscape, calculateDynamicFormatPortrait, calculateTotalTableWidth, excelHeader, filterHeaderColumn, filterHeaderColumn1, filterHeaderForOwnBooking, filterHeaderForOwnBooking1, generateDynamicColumnStyles, ownBookingDetailedColumn, ownBookingDetailedColumns, pdfHeaderColumn, refundReportDetailedColForExcel, refundReportDetailedColForExcelForBoth, refundReportDetailedColForExcelFormattedLRNO, refundReportDetailedColForExcelRemoveGST } from '../BookingConstants'
import { OwnBookingDetailedLargePdf } from '../LargePDF'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import { callAddFontRobotoBold } from '../../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../../common/font/Roboto-Medium-normal'
import { focusElemnt, navigation3 } from '../../../../common/helper'
import AppsIcon from '@mui/icons-material/Apps'
const OwnBookingDetailed = ({
  checkCrossinglr,
  cargoSettingFilterData,
  loginData,
  tableData,
  fromDate,
  toDate,
  sourceCity,
  sourceBranch,
  sourceBranchUser,
  destinationCity,
  destinationBranch,
  paymentType,
  transactionType,
  selReportView,
  status,
  disableExcel,
  headerData,
  manageColumn,
  updateModal,
  columnSummaryDefs,
  selectedFields,UseFormattedLRinReports,loginCountryId,RefundReportPortrait,refundDetailedColForExcel
}) => {
  const [state, setState] = useState({
    generatePDF: false,
    load: false,
  })
  const { generatePDF, load } = { ...state }
  const [showTable, setShowTable] = useState(true)
  const [largePDF, setLargePDF] = useState(false)
  const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
  const mainHeader = ['srNo', 'LRNO','SrcCityBranch', 'DstCityBranch', 'BkgDtTimeBy', 'SenderNameGSTN', 'recNameGstin', 'PayType', 'ItemDetails', 'STATUS','LastLRStatus', 'RecContEmail', 'SenderContEmail','RefDateTime']
  if (UseFormattedLRinReports === 3) {
    const lrIndex = mainHeader.indexOf('LRNO');
    if (lrIndex !== -1) {
      mainHeader.splice(lrIndex + 1, 0, 'FormattedLRNO');
    }
  }
  const matchFields = Object.fromEntries(Object.entries(selectedFields).filter(([key]) => mainHeader.includes(key)));
  const mainHeaderForExcel = ['srNo', 'LRNO','SrcCityBranch', 'DstCityBranch', 'BkgDtTimeBy', 'SenderNameGSTN', 'recNameGstin', 'PayType', 'ItemDetails', 'STATUS','LastLRStatus', 'RecContEmail', 'SenderContEmail','RefDateTime']
  const matchFieldsForExcel = refundDetailedColForExcel.filter(header => mainHeaderForExcel.includes(header.field));
  const filterData = {
    fromDate: moment(fromDate).format('DD/MM/YYYY'),
    toDate: moment(toDate).format('DD/MM/YYYY'),
    sourceCityName: sourceCity?.SourceCityName,
    sourceBranchName: sourceBranch?.SourceBranchName,
    SourceBranchUser: sourceBranchUser?.UserBooked,
    destinationCity: destinationCity?.DestCityName,
    destinationBranch: destinationBranch?.DestBranchName,
    paymentType: paymentType?.name,
    transactionType: transactionType?.TransType,
    selReportView: selReportView?.ReportView,
    status: status?.LrStatus
  }
  const generatepdf = (isSave) => {
    setShowTable(false)
    setState({ ...state, load: true, generatePDF: true })
    const widthCell = calculateTotalTableWidth(columnSummaryDefs)
    // var scaleFactor = (columnSummaryDefs.length > 12 ? (widthCell > 1122 ? widthCell : 1122) + 60 : (widthCell > 900 ? widthCell : 900) + 60) / (columnSummaryDefs.length > 12 ? 1122 : 793);

    jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
    jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
    const HeaderColumns = filterHeaderColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const HeaderColumns1 = filterHeaderColumn1.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const header = Object.keys(selectedFields)
    const pdfColumns = columnSummaryDefs.map((col) => {
      if (header.includes(col.field)) {
        return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol };
      }
      // Return null or any other value for elements that don't satisfy the condition
      return null;
    }).filter((col) => col !== null);
    // Now pdfColumns will only contain objects where the condition is met
    const HeaderData = [
      {
        sourceCity: sourceCity?.SourceCityName,
        sourceBranch: sourceBranch?.SourceBranchName,
        sourceBranchUser: sourceBranchUser?.UserBooked,
        destCity: destinationCity?.DestCityName,
      },
    ]
    const HeaderData1 = [
      {
        destBranch: destinationBranch?.DestBranchName,
        paymentType: paymentType?.name,
        trnsType: transactionType?.TransType,
        reportView: selReportView?.ReportView,
        status: status?.LrStatus,
      },
    ]
    const bodyData = tableData?.map((item) =>
      item.isTotal || item.isHeading || item.isSubHeading
        ? item
        : {
          srNo: item.SN,
          LRNO: UseFormattedLRinReports===2?item.FormattedLRNO:item.LRNO + '\n' + item.ManualLRNo,
          FormattedLRNO:item.FormattedLRNO,
          DstCityBranch: item.DestCityName + '\n' + item.DestBranchName,
          SrcCityBranch: item.SourceCityName + '\n' + item.SourceBranchName,
          BkgDtTimeBy: moment(item.BkgDtTime).format("DD-MMM-YY HH:mm") + '\n' + item.UserBooked,
          SenderNameGSTN: item.Sender + '\n' + item.SenderGSTN,
          recNameGstin: item.RecName + '\n' + item.RecGSTN,
          PayType: item.PayType,
          ItemDetails: item.ItemDetails,
          STATUS: item.STATUS,
          LastLRStatus: item.LastLRStatus,
          itemsUnits: item.itemsUnits,
          Freight: item.Freight,
          CartageAmount: item.CartageAmount,
          DocumentCharges:item.DocumentCharges,
          HamaliCharges: item.HamaliCharges,
          Valuation: item.Valuation,
          OtherCharges: item.OtherCharges,
          BookingGST: item.BookingGST,
          NetAmount: item.NetAmount,
          SenderContEmail: `${item.SenderMobileNo}\n${item.SenderEmailID}`,
          RecContEmail: `${item.RecMobileNo}\n${item.ReceiverEmailID}`,
          ReasonForRefund:item.ReasonForRefund,
          RefDateTime:`${item.CollDate }\n${item.UserName}`,
        }
    )
    bodyData?.unshift({ srNo: 'Refund Report', isSupHeading: true })
    // const doc = new jsPDF({ orientation: 'p', format: [1240, 1754], unit: 'px' })
    const doc = new jsPDF({ orientation: columnSummaryDefs.length > 14 ? 'l' : 'p', format: columnSummaryDefs.length > 14 ? calculateDynamicFormatLandscape((widthCell > 1122 ? widthCell : 1122) + 60) : calculateDynamicFormatPortrait((widthCell > 793 ? widthCell : 793) + 60), unit: 'px', compress: true })
    var pageSize = doc.internal.pageSize
    // var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
    var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()
    var scaleFactor = pageWidth / (columnSummaryDefs.length > 14 ? 1122 : 793);
    doc.autoTableSetDefaults({
      headStyles: { fontSize: 6, width: 'auto', halign: 'right', fillColor: [30, 89, 167] },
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
      doc.setFontSize(scaleFactor * 14)
      doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, 'right')
      doc.setFont('Roboto', 'bold')
      doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
      doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, doc.internal.pageSize.width / 2 -
        (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize()) / 2 + 90, pageHeight - 5
      )
    }
    let drawCell = function (data) {
      var rows = data.table.body
      rows.map((val) => {
        if (val.raw.isSupHeading) {
          val.cells[0].colSpan = pdfColumns.length
          val.cells[0].styles.font = 'Roboto'
          val.cells[0].styles.fontStyle = 'normal'
          val.cells[0].styles.fontSize = scaleFactor * 12
          val.cells[0].styles.halign = 'left'
          val.cells[0].styles.fillColor = [191, 225, 255]
          val.cells[0].styles.textColor = [0, 0, 0]
          val.cells[0].styles.cellPadding = 6
          val.cells[0].styles.minCellHeight = 36
          val.cells[0].styles.valign = 'middle'
        }
        if (val.raw.isTotal) {
          val.cells[0].colSpan = Object.keys(matchFields).length-1
          val.cells[0].text = val.raw.srNo
          val.cells[0].styles.font = 'Roboto'
          val.cells[0].styles.fontStyle = 'normal'
          val.cells[0].styles.fontSize = scaleFactor * 12
          val.cells[0].styles.halign = 'right'
          val.cells[0].styles.fillColor = [238, 238, 238]
          val.cells[0].styles.textColor = [0, 0, 0]
          val.cells[0].styles.cellPadding = 6
        }
        if (val.raw.isSubHeading) {
          let prevColSpan = 0;
          for (let key in val.raw) {
            if (key !== 'isSubHeading') {
              val.cells[prevColSpan].text = val.raw[key]
              val.cells[prevColSpan].styles.font = 'Roboto'
              val.cells[prevColSpan].styles.fontStyle = 'normal'
              val.cells[prevColSpan].styles.fontSize = scaleFactor * 12
              val.cells[prevColSpan].styles.halign = key == 'srNo' ? 'left' : key == 'Freight' ? 'center' : 'right'
              val.cells[prevColSpan].styles.fillColor = [241, 249, 255]
              val.cells[prevColSpan].styles.textColor = [0, 0, 0]
              val.cells[prevColSpan].styles.cellPadding = 6
              val.cells[prevColSpan].styles.minCellHeight = 36
              val.cells[prevColSpan].styles.valign = 'middle'
              val.cells[prevColSpan].colSpan = key === 'NetAmount' ? pdfColumns.length - (Math.floor(pdfColumns.length / 3) * 2) : Math.floor(pdfColumns.length / 3)
              prevColSpan += key === 'NetAmount' ? pdfColumns.length - (Math.floor(pdfColumns.length / 3) * 2) : Math.floor(pdfColumns.length / 3)
            }
          }
        }
      })
    }
    doc.setProperties({
      title: `Item List.pdf`,
      subject: 'Report',
      author: 'Maven Tech Labs Pvt. Ltd.',
      keywords: 'maven tech, Cargo system, Receive',
      creator: 'MTLPL',
    })

    autoTable(doc, {
      margin: { top: 180, left: 30, right: 30, bottom: 0 },
      alternateRowStyles: {
        fillColor: [255, 255, 255],
      },
      columns: HeaderColumns,
      body: HeaderData,
      columnStyles: {
        0: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        1: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        2: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        3: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
      },
      theme: 'grid',
      showHead: 'everyPage',
      headStyles: {
        halign: 'left',
        valign: 'middle',
        cellPadding: 12,
        fontSize: scaleFactor * 14,
        minCellHeight: 36,
        fillColor: [182, 222, 254],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        font: 'Roboto',
        lineWidth: 0.6,
      },
    })
    autoTable(doc, {
      margin: { top: 0, left: 30, right: 30, bottom: 0 },
      alternateRowStyles: {
        fillColor: [255, 255, 255],
      },
      columns: HeaderColumns1,
      body: HeaderData1,
      columnStyles: {
        0: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        1: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        2: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
        3: { fontSize: scaleFactor * 14, font: 'Roboto', valign: 'middle', minCellWidth: widthCell / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
      },
      theme: 'grid',
      showHead: 'everyPage',
      startY: doc.lastAutoTable.finalY,
      headStyles: {
        halign: 'left',
        valign: 'middle',
        cellPadding: 12,
        fontSize: scaleFactor * 14,
        minCellHeight: 36,
        fillColor: [182, 222, 254],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        font: 'Roboto',
        lineWidth: 0.6,
      },
    })
    autoTable(doc, {
      margin: { top: 180, left: 30, right: 30, bottom: 40 },
      alternateRowStyles: {
        fillColor: [255, 255, 255],
      },
      columns: pdfColumns,
      body: bodyData,
      columnStyles: generateDynamicColumnStyles(columnSummaryDefs, scaleFactor * 12),
      showHead: 'repeat',
      theme: 'grid',
      styles: {
        lineWidth: [0, 0.2, 0, 0.6],
      },
      tableLineWidth: 0.6,
      headStyles: {
        fontSize: scaleFactor * 12,
        fillColor: [182, 222, 254],
        textColor: [0, 0, 0],
        cellPadding: 6,
        valign: 'middle',
        fontStyle: 'normal',
        font: 'Roboto',
      },
      didParseCell: (data) => {
        drawCell(data)
      },
      willDrawCell: (data) => {
        if (data.row.raw.isHeading) {
          doc.setFillColor(218, 237, 254);
          doc.setTextColor(0, 0, 0);
          doc.setFontSize(scaleFactor * 12).setFont("Roboto", 'normal')
          data.cell.styles.valign = 'middle';
        } else if (data.row.raw.isTotal) {
          doc.setFillColor(238, 238, 238);
          doc.setTextColor(0, 0, 0);
          doc.setFontSize(scaleFactor * 12).setFont("Roboto", 'normal')
          data.cell.styles.valign = 'middle';
        }
      },
      didDrawPage: function (data) {
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(scaleFactor * 16)
        doc.setFont('Roboto', 'bold')
        doc.text(`Report View: Detailed`, 30, 170)
        doc.setFontSize(scaleFactor * 16)
        doc.setFont('Roboto', 'bold')
        doc.text(`Inclusive Crossing LRs: ${checkCrossinglr ? 'Yes' : 'No'}`, doc.internal.pageSize.width - data.settings.margin.left, 170, 'right')
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(scaleFactor * 16)
        doc.setFont('Roboto', 'bold')
        doc.text(`Booking Date : ${moment(fromDate).format('DD-MMM-YYYY')} To ${moment(toDate).format('DD-MMM-YYYY')}`, 30, 145)
        doc.setFontSize(scaleFactor * 16)
        doc.setFont('Roboto', 'bold')
        doc.text(`Report: Refund Report`, doc.internal.pageSize.width - data.settings.margin.left, 145, 'right')
        doc.setTextColor(scaleFactor * 40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
        doc.setFontSize(scaleFactor * 20).setFont('Roboto', 'bold')
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | Refund Report', 30 + 60, 80)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(scaleFactor * 20).setFont('Roboto', 'bold')
        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, 'right')
        jsPdfHeaderFooter(data, loginData, totalPagesExp)
      },
    })
    doc.setFont('Roboto')
    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }
    if (isSave) {
      doc.save(`Refund Report ${currentDateTime}.pdf`)
      setTimeout(() => {
        setState({ ...state, generatePDF: false, load: true })
        const pdfUrl = doc.output('bloburl')
        document.getElementById('ownBooingDetailed').data = pdfUrl
        // document.getElementById('ownBooingDetailed').data = doc.output('datauristring', 'Booking Report')
        focusElemnt('backBtn')
      }, 2000)
    } else {
      setTimeout(() => {
        setState({ ...state, generatePDF: false, load: true })
        const pdfUrl = doc.output('bloburl')
        document.getElementById('ownBooingDetailed').data = pdfUrl
        // document.getElementById('ownBooingDetailed').data = doc.output('datauristring', 'Item List.pdf')
        focusElemnt('backBtn')
      }, 2000)
    }
  }
  const printClick = (isSave) => {
    setShowTable(false)
    generatepdf(isSave)
  }
  const SecontInsideRowContentForExcel = ({ item, index, fontVal }) => {
    return (
      <>
        <TableRow>
          {item.isTotal ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={Object.keys(matchFieldsForExcel).length}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'left' }}
              >
                {item.Quantity}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.Freight}
              </TableCell>
              {selectedFields.hasOwnProperty('CartageAmount') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.CartageAmount}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('DocumentCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DocumentCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('HamaliCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('Valuation') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.Valuation}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('OtherCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.OtherCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('BookingGST') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.NetAmount}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={3}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >

              </TableCell>
            </>
          ) : item.isSubHeading ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={Math.floor(refundDetailedColForExcel.length / 3)}
                style={{
                  background: '#f1f9ff',
                  fontSize: fontVal,
                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  position: 'sticky',
                  top: '28px',
                  height: '36px',
                }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                // colSpan={cargoSettingFilterData == 1 ? 6 : 5}
                colSpan={Math.floor(refundDetailedColForExcel.length / 3)}
                style={{ background: '#f1f9ff', fontSize: fontVal, fontWeight: '500', textAlign: 'center', position: 'sticky', top: '28px' }}
              >
                {item.Freight}
              </TableCell>
              <TableCell
                className="reportTD"
                // colSpan={5}
                colSpan={refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 3) * 2}
                style={{ background: '#f1f9ff', fontSize: fontVal, fontWeight: '500', textAlign: 'right', position: 'sticky', top: '28px' }}
              >
                {item.NetAmount}
              </TableCell>
            </>
          ) : item.isHeading ? (
            <>
              {refundDetailedColForExcel.map((col, index) => (
                <TableCell
                  key={`THR-${index}`}
                  style={{
                    ...col.headerSx,
                    fontWeight: 'bold',
                    fontSize: fontVal,
                    lineheight: '16px',
                    letterspacing: '0.24px',
                    fontWeight: '500',
                    // textAlign: index > 9 ? 'right' : 'left',
                    color: '#444444',
                    backgroundColor: '#bfe1ff',
                    position: 'sticky',
                    top: '55px',
                    whiteSpace: 'pre',
                  }}

                >
                  {col.header}
                </TableCell>))}
            </>
          ) : (
            <>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}>{UseFormattedLRinReports === 2 ? item.FormattedLRNO : item.LRNO}</span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {
                UseFormattedLRinReports === 3 &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  <span style={{ color: '#0086ff' }}>{item.FormattedLRNO}</span>
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{item.SourceCityName}</span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{item.SourceBranchName}</span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                {item.DestCityName}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                {item.DestBranchName}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.BkgDtTime}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.UserBooked}
              </TableCell>
              {selectedFields.hasOwnProperty('SenderNameGSTN') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.Sender}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('SenderNameGSTN') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.SenderGSTN}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('SenderContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.SenderMobileNo}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('SenderContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.SenderEmailID}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('recNameGstin') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.RecName}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('recNameGstin') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.RecGSTN}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('RecContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.RecMobileNo}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('RecContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.ReceiverEmailID}
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.PayType}
              </TableCell>
              {selectedFields.hasOwnProperty('ItemDetails') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  {item.Description}
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.STATUS}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.LastLRStatus}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.ConsignmentType}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.Quantity}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
              >
                {item.Freight}
              </TableCell>
              {selectedFields.hasOwnProperty('CartageAmount') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.CartageAmount}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('DocumentCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DocumentCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('HamaliCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('Valuation') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.Valuation}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('OtherCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.OtherCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('BookingGST') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
              >
                {item.NetAmount}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.ReasonForRefund}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.CollDate}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.UserName}
              </TableCell>
            </>
          )}
        </TableRow>
      </>
    )
  }
  const SecontInsideRowContent = ({ item, index, fontVal }) => {
    return (
      <>
        <TableRow>
          {item.isTotal ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={Object.keys(matchFields).length - 1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'left' }}
              >
                {item.Quantity}
              </TableCell>
              {selectedFields.hasOwnProperty('Freight') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.Freight}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('CartageAmount') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.CartageAmount}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('DocumentCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DocumentCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('HamaliCharges') && cargoSettingFilterData == 1 && (
                // {cargoSettingFilterData == 1 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.Valuation}
                </TableCell>
              }

              {selectedFields.hasOwnProperty('OtherCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.OtherCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('BookingGST') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('NetAmount') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.NetAmount}
                </TableCell>
              } 
              {selectedFields.hasOwnProperty('ReasonForRefund') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                 
                </TableCell>
              }
              {selectedFields.hasOwnProperty('RefDateTime') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                 
                </TableCell>
              }
            </>
          ) : item.isSubHeading ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={Math.floor(columnSummaryDefs.length / 3)}
                style={{
                  background: '#f1f9ff',
                  fontSize: fontVal,
                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  position: 'sticky',
                  top: '28px',
                  height: '36px',
                }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                // colSpan={cargoSettingFilterData == 1 ? 6 : 5}
                colSpan={Math.floor(columnSummaryDefs.length / 3)}
                style={{ background: '#f1f9ff', fontSize: fontVal, fontWeight: '500', textAlign: 'center', position: 'sticky', top: '28px' }}
              >
                {item.Freight}
              </TableCell>
              <TableCell
                className="reportTD"
                // colSpan={5}
                colSpan={columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 3) * 2}
                style={{ background: '#f1f9ff', fontSize: fontVal, fontWeight: '500', textAlign: 'right', position: 'sticky', top: '28px' }}
              >
                {item.NetAmount}
              </TableCell>
            </>
          ) : item.isHeading ? (
            <>
              {columnSummaryDefs.map((col, index) => (
                <TableCell
                  key={`THR-${index}`}
                  style={{
                    ...col.headerSx,
                    fontWeight: 'bold',
                    fontSize: fontVal,
                    lineheight: '16px',
                    letterspacing: '0.24px',
                    fontWeight: '500',
                    // textAlign: index > 9 ? 'right' : 'left',
                    color: '#444444',
                    backgroundColor: '#bfe1ff',
                    position: 'sticky',
                    top: '55px',
                    whiteSpace: 'pre',
                  }}

                >
                  {col.header}
                </TableCell>))}
            </>
          ) : (
            <>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}>{UseFormattedLRinReports===2?item.FormattedLRNO:item.LRNO}</span> <br />
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {
                UseFormattedLRinReports===3&&
                <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.FormattedLRNO}
              </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                {item.SrcCityBranch}
                <Tooltip title={`${item.SourceCityName} , ${item.SourceBranchName}`} placement="top-start">
                  <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.SourceCityName}\n${item.SourceBranchName}`}</span>
                </Tooltip>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
              >
                {item.DestCityName}
                <Tooltip title={`${item.DestCityName} , ${item.DestBranchName}`} placement="top-start">
                  <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.DestCityName} ${item.DestBranchName}`}</span>
                </Tooltip>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.BkgDtTimeBy}
                {/* {item.UserBooked} */}
              </TableCell>
              {selectedFields.hasOwnProperty('SenderNameGSTN') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  <Tooltip title={`${item.SenderNameGSTN}`} placement="top-start">
                    <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.SenderNameGSTN}`}</span>
                  </Tooltip>
                </TableCell>
              }
              {selectedFields.hasOwnProperty('SenderContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  <Tooltip title={`${item.SenderContEmail}`} placement="top-start">
                    <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.SenderContEmail}`}</span>
                  </Tooltip>
                </TableCell>
              }
              {selectedFields.hasOwnProperty('recNameGstin') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  <Tooltip title={`${item.recNameGstin}`} placement="top-start">
                    <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.recNameGstin}`}</span>
                  </Tooltip>
                </TableCell>
              }
              {selectedFields.hasOwnProperty('RecContEmail') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  <Tooltip title={`${item.RecContEmail}`} placement="top-start">
                    <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.RecContEmail}`}</span>
                  </Tooltip>
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.PayType}
              </TableCell>
              {selectedFields.hasOwnProperty('ItemDetails') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ fontSize: fontVal, fontWeight: '500', textAlign: 'left', maxWidth: '150px' }}
                >
                  <Tooltip title={`${item.ItemDetails}`} placement="top-start">
                    <span style={{ display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'pre', textAlign: 'left' }}>{`${item.ItemDetails}`}</span>
                  </Tooltip>
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.STATUS}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
              >
                {item.LastLRStatus}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
                {item.itemsUnits}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
              >
                {item.Freight}
              </TableCell>
              {selectedFields.hasOwnProperty('CartageAmount') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.CartageAmount}
                </TableCell>
              }
              {/* {cargoSettingFilterData === 1 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              )} */}
              {selectedFields.hasOwnProperty('DocumentCharges') && cargoSettingFilterData === 1 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DocumentCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('HamaliCharges') && cargoSettingFilterData === 1 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.Valuation}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('OtherCharges') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.OtherCharges}
                </TableCell>
              }
              {selectedFields.hasOwnProperty('BookingGST') &&
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              }
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
              >
                {item.NetAmount}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
               {item.ReasonForRefund}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left', whiteSpace: 'pre' }}
              >
               {`${item.CollDate}\n${item.UserName}`}
              </TableCell>
            </>
          )}
        </TableRow>
      </>
    )
  }
  return (
    <>
      <Grid container className="itemButtons" style={{ paddingTop: '5px' }}>
        <Box style={{ display: 'flex', width: '50%', justifyContent: 'flex-start', alignItems: 'center', gap: '12px', fontSize: '14px' }}>
          <h2 style={{ paddingLeft: '15px' }}>Report For: Refund Report</h2>
          <Box
            style={{ height: '32px', display: 'flex', padding: '8px 12px', justifycontent: 'center', alignitems: 'center', gap: '6px' }}
            id="dispatchReportManageColumn"
            tabIndex={0}
            onClick={() => updateModal(true, 'ownBookingShowManageColumn')}
          >
            <span tabIndex={0} style={{ display: 'flex', margin: '-3px' }}>
              <AppsIcon />
            </span>
            <span tabIndex={0} style={{ fontWeight: 'bold' }}>
              MANAGE COLUMNS
            </span>
          </Box>
        </Box>
        {showTable ? (
          <>
            <Box style={{ display: 'flex', justifyContent: 'flex-end', width: '50%', paddingRight: '12px', alignItems: 'center' }}>
              <Box>
                <Item>
                  {disableExcel ? (
                    <Button variant="outlined" sx={{ width: '100%' }} className="receiveitembtn" disabled={true}>
                      Export to Excel
                    </Button>
                  ) : (
                    <Box onKeyDown={(e) => navigation3(e, 'exportAsPdfBtn', 'OwnSplitBtn', () => { })}>
                      <ReactHtmlTableToExcel
                        id="ExpToExlbtn"
                        className="receiveitemExcelBtn"
                        table="table-to-xls"
                        filename={`Refund report ${currentDateTime}`}
                        sheet="tablexls"
                        buttonText="Export to Excel"
                      />
                    </Box>
                  )}
                </Item>
              </Box>
              <Box>
                <Item>
                  <Button
                    variant="outlined"
                    sx={{ width: '100%' }}
                    className="receiveitembtn"
                    onClick={() => {
                      setShowTable(false)
                      if (tableData?.length > 5000) {
                        setLargePDF(true)
                      } else {
                        printClick(true)
                      }
                    }}
                    onKeyDown={(e) =>
                      navigation3(e, 'PrintBtn', disableExcel ? 'OwnSplitBtn' : 'ExpToExlbtn', () => {
                        generatepdf(true)
                      })
                    }
                    id="exportAsPdfBtn"
                  >
                    Export to Pdf
                  </Button>
                </Item>
              </Box>
              <Box>
                <Item>
                  <Button
                    variant="outlined"
                    sx={{ width: '100%' }}
                    className="receiveitembtn"
                    onClick={() => {
                      setShowTable(false)
                      if (tableData?.length > 5000) {
                        setLargePDF(true)
                      } else {
                        printClick(false)
                      }
                    }}
                    id="PrintBtn"
                    onKeyDown={(e) =>
                      navigation3(e, 'fromDate', 'exportAsPdfBtn', () => {
                        generatepdf(false)
                      })
                    }
                  >
                    Print
                  </Button>
                </Item>
              </Box>
            </Box>
          </>
        ) : (
          <>
            <Item style={{ textAlign: 'right', width: '50%', paddingRight: '22px' }}>
              <Button
                id="backBtn"
                variant="outlined"
                style={{
                  borderRadius: '5px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '15px',
                  color: '#fe5200',
                  background: 'white',
                  marginLeft: '620px',
                  border: '2px solid #fe5200',
                }}
                onClick={() => {
                  setShowTable(true)
                  setLargePDF(false)
                }}
                onKeyDown={(e) =>
                  navigation3(e, 'fromDate', 'OwnSplitBtn', () => {
                    setShowTable(true)
                    focusElemnt('OwnSplitBtn')
                  })
                }
              >
                Back
              </Button>
            </Item>
          </>
        )}
      </Grid>
      {showTable ? (
        <>
          <Stack sx={{ marginLeft: 2, marginRight: 2, height: 430 }}>
            <TableContainer className="scroll" style={{ border: '1px solid #aeaeae' }} component={Paper}>
              <Table style={{ display: 'none' }} id="table-to-xls" className="table1 table-Report" size="small" aria-label="a dense table">
                <TableHead style={{ display: 'none', fontWeight: 'bold' }}>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '24px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={Math.floor(refundDetailedColForExcel.length / 2)}
                    >
                      <h3 style={{ paddingLeft: '17px' }}>Report For: Refund Report -</h3>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '24px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 2)}
                    >
                      <h3 style={{ paddingLeft: '17px' }}>Company Name :{loginData.strCompanyName}</h3>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={refundDetailedColForExcel.length}></TableCell>
                  </TableRow>
                  <TableRow>
                    {filterHeaderForOwnBooking.map((val, index) => {
                      return (
                        <TableCell
                          key={`FTR-${index}`}
                          style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                          colSpan={
                            index !== 2
                              ? Math.floor(refundDetailedColForExcel.length / 6)
                              : refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 6) * 5
                          }
                        >
                          {val.headerName}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                  <TableRow>
                    {filterHeaderForOwnBooking.map((val, index) => {
                      return (
                        <TableCell
                          key={`FTR-${index}`}
                          style={{ fontSize: '24px', textAlign: 'left', fontWeight: '500', color: '#444' }}
                          colSpan={
                            index !== 2
                              ? Math.floor(refundDetailedColForExcel.length / 6)
                              : refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 6) * 5
                          }
                        >
                          {filterData[val.dataKey]}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                  <TableRow>
                    {filterHeaderForOwnBooking1.map((val, index) => {
                      return (
                        <TableCell
                          key={`FTR-${index}`}
                          style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                          colSpan={
                            index !== 2
                              ? Math.floor(refundDetailedColForExcel.length / 6)
                              : refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 6) * 5
                          }
                        >
                          {val.headerName}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                  <TableRow>
                    {filterHeaderForOwnBooking1.map((val, index) => {
                      return (
                        <TableCell
                          key={`FTR-${index}`}
                          style={{ fontSize: '24px', textAlign: 'left', fontWeight: '500', color: '#444' }}
                          colSpan={
                            index !== 2
                              ? Math.floor(refundDetailedColForExcel.length / 6)
                              : refundDetailedColForExcel.length - Math.floor(refundDetailedColForExcel.length / 6) * 5
                          }
                        >
                          {filterData[val.dataKey]}
                        </TableCell>
                      )
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={refundDetailedColForExcel.length}></TableCell>
                  </TableRow>
                </TableHead>
                <TableHead style={{ fontWeight: 'bold' }}>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '20px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '500',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#bfe1ff',
                        position: 'sticky',
                        top: '0px',
                        height: '36px',
                      }}
                      // colSpan={cargoSettingFilterData == 1 ? 17 : 16}
                      colSpan={refundDetailedColForExcel.length}
                    >
                      Refund Report
                    </TableCell>
                  </TableRow>
                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={17}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              marginTop: '20px',
                              marginBottom: '20px',
                              color: 'red',
                              fontSize: '20px',
                              lineheight: '16px',
                              letterspacing: '0.24px',
                            }}
                          >
                            <span>No results found. Please refine your search parameters and search again.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </>
                ) : tableData?.length >= 1 ? (
                  <TableBody
                    className="filter-data-row"
                    style={{
                      textAlign: 'center',
                      fontSize: '40px',
                      lineheight: '20px',
                      letterspacing: '0.24px',
                      fontWeight: '500',
                      marginLeft: '5px',
                    }}
                  >
                    {tableData?.map((item, index) => (
                      <SecontInsideRowContentForExcel item={item} index={index} key={index} fontVal={'20px'} />
                    ))}
                  </TableBody>
                ) : (
                  ''
                )}
              </Table>
              <Table className="table1 table-Report" size="small" aria-label="a dense table">
                <TableHead style={{ fontWeight: 'bold' }}>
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
                      }}
                      colSpan={columnSummaryDefs.length}
                    >
                      Refund Report
                    </TableCell>
                  </TableRow>
                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={17}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              marginTop: '20px',
                              marginBottom: '20px',
                              color: 'red',
                              fontSize: '12px',
                              lineheight: '16px',
                              letterspacing: '0.24px',
                            }}
                          >
                            <span>No results found. Please refine your search parameters and search again.</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </>
                ) : tableData?.length >= 1 ? (
                  <TableBody
                    className="filter-data-row"
                    style={{
                      textAlign: 'center',
                      fontSize: '12px',
                      lineheight: '16px',
                      letterspacing: '0.24px',
                      fontWeight: '500',
                      marginLeft: '5px',
                    }}
                  >
                    {tableData?.map((item, index) => (
                      <SecontInsideRowContent item={item} index={index} key={index} fontVal={'12px'} />
                    ))}
                  </TableBody>
                ) : (
                  ''
                )}
              </Table>
            </TableContainer>
          </Stack>
        </>
      ) : (
        <>
          {largePDF ? (
            <OwnBookingDetailedLargePdf
              headerData={headerData}
              tableData={tableData}
              cargoSettingFilterData={cargoSettingFilterData}
              fromDate={fromDate}
              toDate={toDate}
              selReportView={selReportView}
            />
          ) : (
            <>
              {generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
              {load ? (
                <Box sx={{ ...sx.reportFlex, justifyContent: 'center' }}>
                  <object
                    id="ownBooingDetailed"
                    type="application/pdf"
                    width="100%"
                    height="440"
                    title="MTLPL -Cargo System - After Transfer Summary Report"
                    aria-label="MTLPL -Cargo System - After Transfer Summary Report"
                  ></object>
                </Box>
              ) : (
                ''
              )}
            </>
          )}
        </>
      )}
    </>
  )
}
export default OwnBookingDetailed
