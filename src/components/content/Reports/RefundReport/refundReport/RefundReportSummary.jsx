import React from 'react'
import { Stack, Table, TableBody, Grid, TableCell, TableContainer, TableHead, TableRow, Box, Button, TablePagination, Paper } from '@mui/material'
import moment from 'moment/moment'
import { useState } from 'react'
import { Item } from '../../../../common/snippets'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { excelHeader1, ownBookingSummaryColumn, pdfHeaderColumn } from '../BookingConstants'
import { OwnBookingSummaryLargePdf } from '../LargePDF'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import { callAddFontRobotoBold } from '../../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../../common/font/Roboto-Medium-normal'
import { focusElemnt, navigation3 } from '../../../../common/helper'

const OwnBookingSummary = ({UseToPayAsCOD,loginCountryId, checkCrossinglr, cargoSettingFilterData, loginData, tableData, fromDate, toDate, sourceCity, sourceBranch, sourceBranchUser, destinationCity, destinationBranch, paymentType, transactionType, selReportView, status, disableExcel, headerData }) => {
  const [state, setState] = useState({
    generatePDF: false,
    load: false,
  })
  const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm');
  const { generatePDF, load } = { ...state }
  const [showTable, setShowTable] = useState(true)
  const [largePDF, setLargePDF] = useState(false)
  const updatedCol=ownBookingSummaryColumn(UseToPayAsCOD)
  const generatepdf = (isSave) => {
    setState({ ...state, load: true, generatePDF: true })
    // jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
    // jsPDF.API.events.push(['addFonts', callAddFontRobotoNormal])
    jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
    jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
    const HeaderColumns = pdfHeaderColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })

    const pdfColumns = updatedCol?.filter(col => !(loginCountryId === 2 && col.field === 'BookingGST'))?.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const HeaderData = [
      {
        sourceCity: sourceCity?.SourceCityName,
        sourceBranch: sourceBranch?.SourceBranchName,
        sourceBranchUser: sourceBranchUser?.UserBooked,
        destCity: destinationCity?.DestCityName,
        destBranch: destinationBranch?.DestBranchName,
        paymentType: paymentType?.name,
        trnsType: transactionType?.TransType,
        status: status?.LrStatus,
      },
    ]

    const bodyData =
      tableData?.map((item) => ({
        srNo: item.SN,
        PayType: item.PayType,
        LRCount: item.LRCount,
        ItemUnits: item.ItemUnits,
        Freight: item.Freight,
        CartageAmount: item.CartageAmount,
        HamaliCharges: item.HamaliCharges,
        Valuation: item.Valuation,
        OtherCharges: item.OtherCharges,
        ...(loginCountryId !== 2 && {BookingGST: item.BookingGST}),
        Amount: item.Amount,
        RefundAmt: item.RefundAmt,
        NetAmount: item.NetAmount,
        ...item

      }))
    bodyData?.unshift({
      srNo: "SN",
      PayType: "Payment Type",
      LRCount: "LR Count",
      ItemUnits: "Item Units",
      MOP: "Item Units",
      Freight: "Frt. Chrg",
      CartageAmount: "Cart. Chrg",
      HamaliCharges: "Ham. Chrg",
      Valuation: "Val. Chrg",
      OtherCharges: "oth. Chrg",
      ...(loginCountryId !== 2 && {BookingGST: "Bkg. GST"}),
      Amount: "Amount",
      RefundAmt: "Ref.Amt",
      NetAmount: "Net Amt",
      isHeading: true
    })
    bodyData?.unshift({ srNo: "Booking Report", isSupHeading: true })
    const doc = new jsPDF({ orientation: 'p', format: [1080, 1528], unit: 'px', compress: true })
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
      doc.setFontSize(16)
      doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, 'right')
      doc.setFont('Roboto', 'bold')
      doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
      doc.text(
        `Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`,
        doc.internal.pageSize.width / 2 -
        (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize()) /
        2 +
        90,
        pageHeight - 5
      )
    }
    let drawCell = function (data) {
      var rows = data.table.body
      rows.map((val) => {
        if (val.raw.isSupHeading) {
          val.cells[0].colSpan = loginCountryId===2?12:13
          val.cells[0].styles.font = 'Roboto'
          val.cells[0].styles.fontStyle = 'normal'
          val.cells[0].styles.fontSize = '16'
          val.cells[0].styles.halign = 'left'
          val.cells[0].styles.fillColor = [191, 225, 255]
          val.cells[0].styles.textColor = [0, 0, 0]
        }
        if (val.raw.isHeading) {
          if (loginCountryId===2) {
            for (let i = 0; i <= 11; i++) {
              val.cells[i].colSpan = 1
              val.cells[i].styles.font = 'Roboto'
              val.cells[i].styles.fontStyle = 'normal'
              val.cells[i].styles.fontSize = '16'
              val.cells[i].styles.halign = i < 2 ? 'left' : 'right'
              val.cells[i].styles.fillColor = [218, 237, 254]
              val.cells[i].styles.textColor = [0, 0, 0]
            } 
          }else{
            for (let i = 0; i <= 12; i++) {
              val.cells[i].colSpan = 1
              val.cells[i].styles.font = 'Roboto'
              val.cells[i].styles.fontStyle = 'normal'
              val.cells[i].styles.fontSize = '16'
              val.cells[i].styles.halign = i < 2 ? 'left' : 'right'
              val.cells[i].styles.fillColor = [218, 237, 254]
              val.cells[i].styles.textColor = [0, 0, 0]
            }
          }
          
        }
        if (val.raw.isTotal) {
          val.cells[0].colSpan = 1
          val.cells[0].styles.font = 'Roboto'
          val.cells[0].styles.fontStyle = 'normal'
          val.cells[0].styles.fontSize = '16'
          val.cells[0].styles.halign = 'right'
          val.cells[0].styles.fillColor = [238, 238, 238]
          val.cells[0].styles.textColor = [0, 0, 0]
          val.cells[0].styles.cellPadding = 6
          val.cells[1].colSpan = 1
          val.cells[1].styles.font = 'Roboto'
          val.cells[1].styles.fontStyle = 'normal'
          val.cells[1].styles.fontSize = '16'
          val.cells[1].styles.halign = 'right'
          val.cells[1].styles.fillColor = [238, 238, 238]
          val.cells[1].styles.textColor = [0, 0, 0]
          val.cells[1].styles.cellPadding = 6
          if (loginCountryId===2) {
            for (let i = 2; i <= 11; i++) {
              val.cells[i].colSpan = 1
              val.cells[i].styles.font = 'Roboto'
              val.cells[i].styles.fontStyle = 'normal'
              val.cells[i].styles.fontSize = '16'
              val.cells[i].styles.halign = 'right'
              val.cells[i].styles.fillColor = [238, 238, 238]
              val.cells[i].styles.textColor = [0, 0, 0]
              val.cells[i].styles.cellPadding = 6
            }
          }else{
            for (let i = 2; i <= 12; i++) {
              val.cells[i].colSpan = 1
              val.cells[i].styles.font = 'Roboto'
              val.cells[i].styles.fontStyle = 'normal'
              val.cells[i].styles.fontSize = '16'
              val.cells[i].styles.halign = 'right'
              val.cells[i].styles.fillColor = [238, 238, 238]
              val.cells[i].styles.textColor = [0, 0, 0]
              val.cells[i].styles.cellPadding = 6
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
      margin: { top: 180, left: 30, right: 30, bottom: 40 },
      alternateRowStyles: {
        fillColor: [255, 255, 255],
      },
      columns: HeaderColumns,
      body: HeaderData,
      columnStyles: {
        0: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        1: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        2: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        3: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        4: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        5: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        6: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        7: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
        8: { fontSize: 18, font: 'Roboto', valign: 'middle', minCellHeight: 24, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0] },
      },
      // theme: 'grid',
      // headStyles: {
      //   fillColor: [182, 222, 254],
      //   textColor: [68, 68, 68],
      // },
      theme: 'grid',
      showHead: 'everyPage',
      headStyles: {
        halign: 'left',
        valign: 'middle',
        cellPadding: 12,
        fontSize: 18,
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
      columnStyles: {
        0: { halign: 'left', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        1: { halign: 'left', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        2: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        3: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        4: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        5: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        6: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        7: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        8: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        9: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        10: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        11: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        12: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        13: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        14: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        15: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
        16: { halign: 'right', fontSize: 14, minCellHeight: 36, cellPadding: 6, valign: 'middle', minCellWidth: 37, font: 'Roboto', textColor: [0, 0, 0], fontStyle: 'normal' },
      },
      showHead: 'never',
      theme: 'grid',
      styles: {
        lineWidth: [0, 0.2, 0, 0.6],
      },
      tableLineWidth: 0.6,
      headStyles: {
        fontSize: 16,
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
      didDrawPage: function (data) {
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(18)
        doc.setFont('Roboto', 'bold')
        doc.text(`Report View: Summary`, 30, 170)
        doc.setFontSize(18)
        doc.setFont('Roboto', 'bold')
        doc.text(`Inclusive Crossing LRs: ${checkCrossinglr ? 'Yes' : 'No'}`, doc.internal.pageSize.width - data.settings.margin.left, 170, 'right')
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(18)
        doc.setFont('Roboto', 'bold')
        doc.text(`Booking Date : ${moment(fromDate).format('DD-MMM-YYYY')} To ${moment(toDate).format('DD-MMM-YYYY')}`, 30, 145)
        doc.setFontSize(18)
        doc.setFont('Roboto', 'bold')
        doc.text(`Report: Refund Report`, doc.internal.pageSize.width - data.settings.margin.left, 145, 'right')
        doc.setTextColor(40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
        doc.setFontSize(26).setFont('Roboto', 'bold')
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | Refund Report', 30 + 60, 80)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(22).setFont('Roboto', 'bold')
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
    } setTimeout(() => {
      setState({ ...state, generatePDF: false, load: true })
      const pdfUrl = doc.output('bloburl')
      document.getElementById('ownBooingDetailed').data = pdfUrl
      // document.getElementById('ownBooingDetailed').data = doc.output('datauristring', 'Item List.pdf')
      focusElemnt('backBtn')
    }, 2000)

  }
  const printClick = (isSave) => {
    setShowTable(false)
    generatepdf(isSave)
  }
  const SecontInsideRowContent = ({ item, index, fontVal }) => {
    return (
      <>
        <TableRow>
          {item.isTotal ? <>
            <TableCell
              className="reportTD"
              colSpan={2}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.PayType}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.LRCount}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right', whiteSpace: 'nowrap', }}
            >
              {item.ItemUnits}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.Freight}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.CartageAmount}
            </TableCell>
            {
              cargoSettingFilterData == 1 &&

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.HamaliCharges}
              </TableCell>
            }
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.Valuation}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.OtherCharges}
            </TableCell>
            {loginCountryId!==2&&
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
              {item.Amount}
            </TableCell>

            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.RefundAmt}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: '#EEEEEE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
            >
              {item.NetAmount}
            </TableCell>
          </> : <>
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
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
            >
              {item.PayType}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.LRCount}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right', whiteSpace: 'nowrap', }}
            >
              {item.ItemUnits}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.Freight}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.CartageAmount}
            </TableCell>
            {
              cargoSettingFilterData == 1 &&

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
              >
                {item.HamaliCharges}
              </TableCell>
            }
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.Valuation}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.OtherCharges}
            </TableCell>
            {loginCountryId!==2&&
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
              {item.Amount}
            </TableCell>

            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.RefundAmt}
            </TableCell>
            <TableCell
              className="reportTD"
              colSpan={1}
              style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
            >
              {item.NetAmount}
            </TableCell>
          </>}

        </TableRow>
      </>
    )
  }
  return (
    <>
      <Item className="userReport">
        <Item style={{ padding: '8px 0 0 15px' }} className="userReport-heading">Report For: Refund</Item>
        <Item className="userReport-buttons">
          {showTable ? (
            <>
              {disableExcel ? (
                <Box>
                  <Button variant="outlined" className="userWisereporttembtn" disabled={true}>
                    Export to Excel
                  </Button>
                </Box>
              ) : (
                <Box onKeyDown={(e) => navigation3(e, 'exportAsPdfBtn', 'OwnSplitBtn', () => { })}>
                  <ReactHtmlTableToExcel
                    id="ExpToExlbtn"
                    className="userWisereporttemExcelBtn"
                    table="table-to-xls"
                    filename={`Refund report ${currentDateTime}`}
                    sheet="tablexls"
                    buttonText="Export to Excel"
                  />
                </Box>
              )}
              <Box>
                <Button
                  variant="outlined"
                  className="userWisereporttembtn"
                  onClick={() => {
                    setShowTable(false)
                    if (tableData?.length > 3000) {
                      setLargePDF(true)
                    } else {
                      printClick(true)
                    }
                  }}
                  onKeyDown={(e) => navigation3(e, 'PrintBtn', disableExcel ? 'OwnSplitBtn' : 'ExpToExlbtn', () => { generatepdf(true) })}
                  id="exportAsPdfBtn"
                >
                  Export to Pdf
                </Button>
              </Box>
              <Box>
                <Button
                  variant="outlined"
                  className="userWisereporttembtn"
                  onClick={() => {
                    setShowTable(false)
                    if (tableData?.length > 3000) {
                      setLargePDF(true)
                    } else {
                      printClick(false)
                    }
                  }}
                  id="PrintBtn"
                  onKeyDown={(e) => navigation3(e, 'fromDate', 'exportAsPdfBtn', () => { generatepdf(false) })}
                >
                  Print
                </Button>
              </Box>
            </>
          ) : (
            <>
              <Box>
                <Button
                  id="backBtn"
                  variant="outlined"
                  className="userWisereporttembtn"
                  onClick={() => { setShowTable(true); setLargePDF(false) }}
                  onKeyDown={(e) => navigation3(e, 'fromDate', 'OwnSplitBtn', () => { setShowTable(true); focusElemnt('OwnSplitBtn') })}
                >
                  Back
                </Button>
              </Box>
            </>
          )}
        </Item>
      </Item>
      {showTable ? (
        <>
          <Stack sx={{ marginLeft: 2, marginRight: 2, height: 430, paddingTop: '10px' }} >
            <TableContainer className="scroll" style={{ border: '1px solid #aeaeae' }} component={Paper}>
              <Table style={{display:'none'}} id="table-to-xls" className="table1 table-Report" size="small" aria-label="a dense table">
                <TableHead style={{ display: 'none', fontWeight: 'bold' }}>
                  <TableRow>
                    <TableCell className="reportTD" style={{ fontSize: '25px', fontWeight: '500', textAlign: 'left' }} colSpan={7}>
                      <h3 style={{ paddingLeft: '17px' }}>Report For: Booking Report -</h3>
                    </TableCell>
                    <TableCell className="reportTD" style={{ fontSize: '25px', fontWeight: '500', textAlign: 'left' }} colSpan={6}>
                      <h3 style={{ paddingLeft: '17px' }}>Company Name : _Maven Tech Services Pvt. Ltd.</h3>
                    </TableCell>
                  </TableRow>
                  <TableRow style={{ color: 'white' }}>
                    {excelHeader1?.map((item, i) => (
                      <TableCell
                        className="ReportItemHead"
                        style={{ backgroundColor: '#e5f3ff', color: '#454646', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                        colSpan={item.col}
                        key={i}
                      >
                        {item.value}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{moment(fromDate).format('MM/DD/YYYY')}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{moment(toDate).format('MM/DD/YYYY')}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={2}
                    >
                      <span>{sourceCity?.SourceCityName}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={2}
                    >
                      <span>{sourceBranch?.SourceBranchName}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{sourceBranchUser?.UserBooked}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{destinationCity?.DestCityName}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{destinationBranch?.DestBranchName}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{paymentType?.name}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{transactionType?.TransType}</span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{selReportView?.ReportView} </span>
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontWeight: 'bold', fontSize: '20px', fontWeight: '500', textAlign: 'left' }}
                      colSpan={1}
                    >
                      <span>{status?.LrStatus} </span>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableHead style={{ fontWeight: 'bold', position: 'sticky', top: '0' }}>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '20px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#bfe1ff',
                      }}
                      colSpan={loginCountryId === 2?12:13}
                    >
                      Booking Report
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '20px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#e5f3ff',
                      }}
                      colSpan={loginCountryId === 2?6:7}
                    >
                      Source City: {sourceCity?.SourceCityName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '20px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#e5f3ff',
                      }}
                      colSpan={6}
                    >
                      Destination City: {destinationCity?.DestCityName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    {updatedCol
                      .filter(col => !(loginCountryId === 2 && col.field === 'BookingGST'))
                      .map((i, index) =>
                        cargoSettingFilterData === 0 && i.headerName === 'Ham. Chrg' ? null : (
                          <TableCell
                            key={index}
                            className="ReportItemHead"
                            style={{
                              backgroundColor: '#bfe1ff',
                              color: '#444444',
                              fontSize: '20px',
                              lineHeight: '16px',
                              letterSpacing: '0.24px',
                              fontWeight: '700',
                              textAlign: i.align,
                            }}
                            colSpan={1}
                          >
                            {i.headerName}
                          </TableCell>
                        )
                      )}
                  </TableRow>
                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={13}>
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
                      fontSize: '20px',
                      lineheight: '16px',
                      letterspacing: '0.24px',
                      fontWeight: '500',
                      marginLeft: '5px',
                    }}
                  >
                    {tableData?.map((item, index) => (
                      <SecontInsideRowContent item={item} index={index} key={index} fontVal={'20px'}/>
                    ))}
                  </TableBody>
                ) : (
                  ''
                )}
              </Table>
              <Table className="table1 table-Report" size="small" aria-label="a dense table">
                <TableHead style={{ fontWeight: 'bold', position: 'sticky', top: '0' }}>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '14px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#bfe1ff',
                      }}
                      colSpan={loginCountryId===2?12:13}
                    >
                      Refund Report
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '14px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#e5f3ff',
                      }}
                      colSpan={loginCountryId===2?6:7}
                    >
                      Source City: {sourceCity?.SourceCityName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        fontSize: '14px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                        fontWeight: '700',
                        textAlign: 'left',
                        color: '#444444',
                        backgroundColor: '#e5f3ff',
                      }}
                      colSpan={6}
                    >
                      Destination City: {destinationCity?.DestCityName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    {updatedCol
                      .filter(col => !(loginCountryId === 2 && col.field === 'BookingGST'))
                      .map((i, index) =>
                        cargoSettingFilterData === 0 && i.headerName === 'Ham. Chrg' ? null : (
                          <TableCell
                            key={index}
                            className="ReportItemHead"
                            style={{
                              backgroundColor: '#bfe1ff',
                              color: '#444444',
                              fontSize: '12px',
                              lineHeight: '16px',
                              letterSpacing: '0.24px',
                              fontWeight: '500',
                              textAlign: i.align,
                            }}
                            colSpan={1}
                          >
                            {i.headerName}
                          </TableCell>
                        )
                      )}
                  </TableRow>

                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={13}>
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
          {
            largePDF ? <Box sx={{ ...sx.reportFlex, justifyContent: 'center' }}><OwnBookingSummaryLargePdf headerData={headerData} tableData={tableData} cargoSettingFilterData={cargoSettingFilterData} fromDate={fromDate} toDate={toDate} selReportView={selReportView} /></Box> :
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
          }
        </>
      )}
    </>
  )
}
export default OwnBookingSummary
