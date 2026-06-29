import React from 'react'
import { Stack, Table, TableBody, Grid, TableCell, TableContainer, TableHead, TableRow, Button } from '@mui/material'
import moment from 'moment/moment'
import { useState } from 'react'
import { Item } from '../../../common/snippets'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import jsPDF from 'jspdf'
import { callAddFontNirmalaBold } from '../../BranchTransfer/fonts/Nirmala-bold'
import { callAddFontNirmalaNormal } from '../../BranchTransfer/fonts/Nirmala-normal'
import autoTable from 'jspdf-autotable'
import {
  coloumnOnAccountDetails1,
  excelHeader,
  lrDetailPdfFooter,
  onAccountDetailedColumn,
  onAccountDetailedColumn1,
  onAccountDetailedColumn1Both,
  onAccountDetailedColumn1BothTwo,
  onAccountDetailedColumn1FormattedLrNo,
  onAccountDetailedColumn1FormattedLrNoTwo,
  onAccountDetailedColumn1Two,
  onAccountDetailedColumnBoth,
  onAccountDetailedColumnBothTwo,
  onAccountDetailedColumnFormattedLrNo,
  onAccountDetailedColumnFormattedLrNoTwo,
  onAccountDetailedColumnTwo,
  paymentWiseDrawCellDetail,
  pdfHeader,
  pdfHeaderColumn,
  pdfHeaderOne,
  pdfHeaders,
  pdfHeadersOne,
} from './const'
import { Box } from '@mui/system'
import { backGroundColor, focusElemnt, getStatusBackground, navigation3 } from '../../../common/helper'
import AppsIcon from '@mui/icons-material/Apps'
import { callAddFontRobotoBold } from '../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../common/font/Roboto-Medium-normal'
import * as id from '../../../../components/content/Reports/reportId'
import { useSelector } from 'react-redux'

const DetailedTable = ({
  loginData,
  tableData,
  tableDataCreditDelivery,
  tableDataRefund,
  fromDate,
  toDate,
  bookingBranch,
  user,
  partyAs,
  party,
  updateScreen,
  updateModal,
  columns,
  selectedFields,
  UseFormattedLRinReports
}) => {
  const [state, setState] = useState({
    generatePDF: false,
    load: false,
  })
  const currentDateTime = moment(window.getTime ? window.getTime() : new Date()).format('DD-MMM-YYYY HH:mm')
  const { generatePDF, load } = { ...state }
  const [showTable, setShowTable] = useState(true)
  const companySettings = useSelector((state) => state?.common?.companySettings[0])
  const loginCountryId = companySettings?.DefaultCurrencyID
  const [manageColumn, setManageColumn] = useState(coloumnOnAccountDetails1)
  const printClick = (isSave) => {
    setShowTable(false)
    setState({ ...state, load: true, generatePDF: true })
    jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
    jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])

    const pdfColumns = onAccountDetailedColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumnsTwo = onAccountDetailedColumnTwo.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumnsFormattedLrNo = onAccountDetailedColumnFormattedLrNo.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumnsFormattedLrNoTwo = onAccountDetailedColumnFormattedLrNoTwo.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumnsBoth = onAccountDetailedColumnBoth.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumnsBothTwo = onAccountDetailedColumnBothTwo.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })

    const pdfColumns1 = onAccountDetailedColumn1.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumns1FormattedLrNo = onAccountDetailedColumn1FormattedLrNo.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumns1Both = onAccountDetailedColumn1Both.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const HeaderColumns = pdfHeaderColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })

    const HeaderData = [
      {
        bookingBranch: bookingBranch?.BranchName,
        user: user?.UserName,
        party: party?.Party,
        partyAs: partyAs?.name,
      },
    ]
    //bodyData for credit Delivery
    const bodyData = tableDataCreditDelivery?.map((item) =>
      item.isTotal || item.isHeading1
        ? item
        : loginCountryId !== 2
        ? {
            srNo: item.SN,
            LRNO: item.LRNO + '\n' + item.ManualLRNo,
            FormattedLRNO: item.FormattedLRNO,
            BkgDtBkgTime: item.BookingDateTime,
            SrcCitySrcBranch: item.BookingCity + '\n' + item.BookingBranch,
            DstCityBranch: item.DestinationCity + '\n' + item.DestinationBranch,
            SendNameSendNo: item.Sender + '\n' + item.SenderMobileNo + '\n' + item.SenderGSTN + '\n' + item.SenderEmailID,
            RecNameRecNo: item.Receiver + '\n' + item.ReceiverMobileNo + '\n' + item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
            BkdByUser: item.BookedBy,
            ItemDetails: item.ItemDetails?.split('(')[0].trim(),
            Status: item.Status,
            Items: item.Items,
            Freight: item.Freight,
            DocumentCharges: item.DocumentCharges,
            CartageAmount: item.CartageAmount,
            HamaliCharges: item.HamaliCharges,
            OperatorHamaliChg: item.OperatorHamaliChg,
            Valuation: item.Valuation,
            OtherCharge: item.OtherCharge,
            BookingGST: item.BookingGST,
            NetAmount: item.NetAmount,
            DelHamali: item.DelHamali,
            DelCartage: item.DelCartage,
            DemurrageChg: item.DemurrageChg,
            DeliveryGST: item.DeliveryGST,
            Outstanding: item.Outstanding,
          }
        : {
            srNo: item.SN,
            LRNO: item.LRNO + '\n' + item.ManualLRNo,
            BkgDtBkgTime: item.BookingDateTime,
            SrcCitySrcBranch: item.BookingCity + '\n' + item.BookingBranch,
            DstCityBranch: item.DestinationCity + '\n' + item.DestinationBranch,
            SendNameSendNo: item.Sender + '\n' + item.SenderMobileNo + '\n' + item.SenderGSTN + '\n' + item.SenderEmailID,
            RecNameRecNo: item.Receiver + '\n' + item.ReceiverMobileNo + '\n' + item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
            BkdByUser: item.BookedBy,
            ItemDetails: item.ItemDetails?.split('(')[0].trim(),
            Status: item.Status,
            Items: item.Items,
            Freight: item.Freight,
            DocumentCharges: item.DocumentCharges,
            CartageAmount: item.CartageAmount,
            HamaliCharges: item.HamaliCharges,
            OperatorHamaliChg: item.OperatorHamaliChg,
            Valuation: item.Valuation,
            OtherCharge: item.OtherCharge,
            NetAmount: item.NetAmount,
            DelHamali: item.DelHamali,
            DelCartage: item.DelCartage,
            DemurrageChg: item.DemurrageChg,
            Outstanding: item.Outstanding,
          }
    )
    //header for credit delivery
    bodyData?.unshift(
      loginCountryId !== 2
        ? {
            srNo: 'SN',
            LRNO: 'LR No.\nMan LR No',
            FormattedLRNO: 'Formatted \nLRNO',
            BkgDtBkgTime: 'Bkg. Date\nBkg. Time',
            SrcCitySrcBranch: 'Src. City\nSrc. Br.',
            DstCityBranch: 'Dst. City\nDst. Br',
            SendNameSendNo: 'Sender\nDetails',
            RecNameRecNo: 'Receiver\nnDetails',
            BkdByUser: 'Bkg. By\nUser',
            ItemDetails: 'Item\nName',
            Status: 'LR\nStatus',
            Items: 'Item\nUnits',
            Freight: 'Frt.\nChrg',
            DocumentCharges: 'Doc.\nChrg',
            CartageAmount: 'Cart.\nChrg',
            HamaliCharges: 'Ham. Chrg',
            OperatorHamaliChg: 'op. Ham.',
            Valuation: loginCountryId === 2?'Insu. Chrg':'Val. Chrg',
            OtherCharge: 'oth. Chrg',
            BookingGST: 'Bkg. GST',
            NetAmount: 'Net Amt',
            DelHamali: 'Del. Ham',
            DelCartage: 'Del. Cart',
            DemurrageChg: 'Dem. Chrg',
            DeliveryGST: 'Del. Gst',
            Outstanding: 'NetO/S Amt',
            isHeading1: true,
          }
        : {
            srNo: 'SN',
            LRNO: 'LR No.\nMan LR No',
            // FormattedLRNO: 'Formatted \nLRNO',
            BkgDtBkgTime: 'Bkg. Date\nBkg. Time',
            SrcCitySrcBranch: 'Src. City\nSrc. Br.',
            DstCityBranch: 'Dst. City\nDst. Br',
            SendNameSendNo: 'Sender\nDetails',
            RecNameRecNo: 'Receiver\nnDetails',
            BkdByUser: 'Bkg. By\nUser',
            ItemDetails: 'Item\nName',
            Status: 'LR\nStatus',
            Items: 'Item\nUnits',
            Freight: 'Frt.\nChrg',
            DocumentCharges: 'Doc.\nChrg',
            CartageAmount: 'Cart.\nChrg',
            HamaliCharges: 'Ham. Chrg',
            OperatorHamaliChg: 'op. Ham.',
            Valuation: loginCountryId === 2?'Insu. Chrg':'Val. Chrg',
            OtherCharge: 'oth. Chrg',
            // BookingGST: 'Bkg. GST',
            NetAmount: 'Net Amt',
            DelHamali: 'Del. Ham',
            DelCartage: 'Del. Cart',
            DemurrageChg: 'Dem. Chrg',
            // DeliveryGST: 'Del. Gst',
            Outstanding: 'NetO/S Amt',
            isHeading1: true,
          }
    )
    bodyData?.unshift({
      srNo: 'Source Branch:' + bookingBranch?.BranchName,
      RecNameRecNo: 'Booked By User:' + user?.UserName,
      Freight: ' Show Party As:' + partyAs?.name,
      OtherCharge: 'Transactions: Credit Delivery',
      isSubHeading: true,
    })
    bodyData?.unshift({ srNo: 'On-Account Credit Report', isSupHeading: true })
    // bodyData for Refund
    const bodyData1 = tableDataRefund?.map((item) =>
      item.isHeading || item.isSubHeading || item.isTotalRefund
        ? item
        : loginCountryId !== 2
        ? {
            srNo: item.SN,
            LRNO: item.LRNO + '\n' + item.ManualLRNo,
            FormattedLRNO: item.FormattedLRNO,
            BkgDtBkgTime: item.BookingDateTime,
            SrcCitySrcBranch: item.BookingCity + '\n' + item.BookingBranch,
            DstCityBranch: item.DestinationCity + '\n' + item.DestinationBranch,
            SendNameSendNo: item.Sender + '\n' + item.SenderMobileNo,
            SendGstinSendEmail: item.SenderGSTN + '\n' + item.SenderEmailID,
            RecNameRecNo: item.Receiver + '\n' + item.ReceiverMobileNo,
            RecGstinRecEmail: item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
            BkdByUser: item.BookedBy,
            ItemDetails: item.ItemDetails?.split('(')[0].trim(),
            Status: item.Status,
            RefByRefByBr: item.RefundByUser + '\n' + item.RefundByBranch,
            RefDateRefTime:
              item.RefundDateTime !== ''
                ? moment(item.RefundDateTime).format('DD-MMM-YY') +
                  '\n' +
                  new Date(item.RefundDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : '',
            // RefDateRefTime: item.RefundDateTime,
            Items: item.Items,
            Freight: item.Freight,
            DocumentCharges: item.DocumentCharges,
            CartageAmount: item.CartageAmount,
            HamaliCharges: item.HamaliCharges,
            OperatorHamaliChg: item.OperatorHamaliChg,
            Valuation: item.Valuation,
            OtherCharge: item.OtherCharge,
            BookingGST: item.BookingGST,
            Outstanding: item.Outstanding,
            RefundAmount: item.RefundAmount,
          }
        : {
            srNo: item.SN,
            LRNO: item.LRNO + '\n' + item.ManualLRNo,
            // FormattedLRNO: item.FormattedLRNO,
            BkgDtBkgTime: item.BookingDateTime,
            SrcCitySrcBranch: item.BookingCity + '\n' + item.BookingBranch,
            DstCityBranch: item.DestinationCity + '\n' + item.DestinationBranch,
            SendNameSendNo: item.Sender + '\n' + item.SenderMobileNo,
            SendGstinSendEmail: item.SenderGSTN + '\n' + item.SenderEmailID,
            RecNameRecNo: item.Receiver + '\n' + item.ReceiverMobileNo,
            RecGstinRecEmail: item.ReceiverGSTN + '\n' + item.ReceiverEmailID,
            BkdByUser: item.BookedBy,
            ItemDetails: item.ItemDetails?.split('(')[0].trim(),
            Status: item.Status,
            RefByRefByBr: item.RefundByUser + '\n' + item.RefundByBranch,
            RefDateRefTime:
              item.RefundDateTime !== ''
                ? moment(item.RefundDateTime).format('DD-MMM-YY') +
                  '\n' +
                  new Date(item.RefundDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : '',
            // RefDateRefTime: item.RefundDateTime,
            Items: item.Items,
            Freight: item.Freight,
            DocumentCharges: item.DocumentCharges,
            CartageAmount: item.CartageAmount,
            HamaliCharges: item.HamaliCharges,
            OperatorHamaliChg: item.OperatorHamaliChg,
            Valuation: item.Valuation,
            OtherCharge: item.OtherCharge,
            // BookingGST: item.BookingGST,
            Outstanding: item.Outstanding,
            RefundAmount: item.RefundAmount,
          }
    )
    // const bodyData1 = tableDataRefund?.map((item) => item)
    const doc = new jsPDF({ orientation: 'L', format: [1754, 1240], unit: 'px', compress: true })
    var totalPagesExp = '{total_pages_count_string}'
    doc.setProperties({
      title: `On Account Credit Reports.pdf`,
      subject: 'On Account Credit Report',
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
      body: HeaderData,
      columnStyles: {
        0: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        1: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        2: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        3: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        4: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        5: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        6: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
        7: {
          fontSize: 18,
          valign: 'middle',
          font: 'Roboto',
          fontStyle: 'normal',
          cellPadding: 12,
          minCellHeight: 36,
          halign: 'left',
          textColor: [0, 0, 0],
        },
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
        doc.text(
          `Booking Date: ${moment(fromDate).format('DD-MMM-YYYY')}  To  ${moment(toDate).format('DD-MMM-YYYY')} `,
          data.settings.margin.left,
          150
        )
        doc.text(`Report View: Detailed`, doc.internal.pageSize.width - data.settings.margin.left, 150, 'right')
      },
    })
    let selectedPdfColumns 
    if (UseFormattedLRinReports === 0 || UseFormattedLRinReports === 1) {
      selectedPdfColumns = loginCountryId !== 2 ? pdfColumns : pdfColumnsTwo
    } else if (UseFormattedLRinReports === 2) {
      selectedPdfColumns = loginCountryId !== 2 ? pdfColumnsFormattedLrNo : pdfColumnsFormattedLrNoTwo
    } else {
      selectedPdfColumns = loginCountryId !== 2 ? pdfColumnsBoth : pdfColumnsBothTwo
    }
    if (loginCountryId === 2) {
      selectedPdfColumns = selectedPdfColumns.map(col =>
        col.header === 'Val. Chrg' ? { ...col, header: 'Insu. Chrg' } : col
      )
    }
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
        valign: 'middle',
        fontStyle: 'normal',
        font: 'Roboto',
        textColor: [0, 0, 0],
      },
      tableLineWidth: 0.6,
      columns:selectedPdfColumns,
      body: bodyData,
      styles: {
        lineWidth: [0, 0.2, 0, 0.2],
      },
      //---------------data of table-----------
      columnStyles: UseFormattedLRinReports === 3 ? pdfHeadersOne : pdfHeaders,
      theme: 'grid',
      didParseCell: (data) => {
        paymentWiseDrawCellDetail(data, UseFormattedLRinReports, loginCountryId)
      },
      didDrawPage: function (data) {
        doc.setTextColor(40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
        doc.setFontSize(26).setFont('Roboto', 'bold')
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | On Account Credit Report', 30 + 60, 80)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(22).setFont('Roboto', 'bold')
        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, 'right')
        lrDetailPdfFooter(data, loginData, totalPagesExp)
      },
      showHead: 'never',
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
        valign: 'middle',
        fontStyle: 'normal',
        font: 'Roboto',
        textColor: [0, 0, 0],
      },
      tableLineWidth: 0.6,
      columns:
        UseFormattedLRinReports === 0 || UseFormattedLRinReports === 1
          ? pdfColumns1
          : UseFormattedLRinReports === 2
          ? pdfColumns1FormattedLrNo
          : pdfColumns1Both,
      body: bodyData1,
      styles: {
        lineWidth: [0, 0.2, 0, 0.2],
      },
      //---------------data of table-----------
      columnStyles: UseFormattedLRinReports === 3 ? pdfHeaderOne : pdfHeader,
      theme: 'grid',
      startY: doc.lastAutoTable.finalY,
      didParseCell: (data) => {
        paymentWiseDrawCellDetail(data, UseFormattedLRinReports)
      },
      didDrawPage: function (data) {
        doc.setTextColor(40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
        doc.setFontSize(26).setFont('Roboto', 'bold')
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | On Account Credit Report', 30 + 60, 80)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(22).setFont('Roboto', 'bold')
        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, 'right')
        lrDetailPdfFooter(data, loginData, totalPagesExp)
      },
      showHead: 'never',
    })
    doc.setFont('Roboto')

    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }
    if (isSave) {
      doc.save(`On Account Report ${currentDateTime}.pdf`)
      setTimeout(() => {
        setState({ ...state, generatePDF: false, load: true })
        const pdfUrl = doc.output('bloburl')
        document.getElementById('ownBooingDetailed').data = pdfUrl
        // document.getElementById('ownBooingDetailed').data = doc.output('datauristring', ' On Account Credit Reports.pdf')
        focusElemnt('backBtn')
      }, 2000)
    } else {
      setTimeout(() => {
        setState({ ...state, generatePDF: false, load: true })
        const pdfUrl = doc.output('bloburl')
        document.getElementById('ownBooingDetailed').data = pdfUrl
        // document.getElementById('ownBooingDetailed').data = doc.output('datauristring', ' On Account Credit Reports.pdf')
        focusElemnt('backBtn')
      }, 2000)
    }
  }
  const SecontInsideRowContent = ({ item, index, selectedFields }) => {
    if (item?.isFullHeading) return null;
    return (
      <>
        <TableRow style={{ verticalAlign: 'top' }}>
          {item.isTotal ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 11 : 10}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Items}
              </TableCell>
              {selectedFields.hasOwnProperty('Freight') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.Freight.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DocumentCharges') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DocumentCharges.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('CartageAmount') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.CartageAmount.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('HamaliCharges') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.HamaliCharges.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OperatorHamaliChg') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.OperatorHamaliChg.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.Valuation.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OtherCharge') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.OtherCharge.toFixed(1)}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('BookingGST') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.BookingGST.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('NetAmount') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.NetAmount.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelHamali') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DelHamali.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelCartage') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DelCartage.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DemurrageChg') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DemurrageChg.toFixed(1)}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('DeliveryGST') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.DeliveryGST.toFixed(1)}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Outstanding.toFixed(1)}
              </TableCell>
            </>
          ) : item.isTotalRefund ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 15 : 14}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Items}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Freight.toFixed(1)}
              </TableCell>
              {/* {cargoSettingFilterData == 1 && ( */}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.DocumentCharges.toFixed(1)}
              </TableCell>
              {/* )} */}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.CartageAmount.toFixed(1)}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.HamaliCharges.toFixed(1)}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.OperatorHamaliChg.toFixed(1)}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Valuation.toFixed(1)}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.OtherCharge.toFixed(1)}
              </TableCell>
              {loginCountryId !== 2 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
                >
                  {item.BookingGST.toFixed(1)}
                </TableCell>
              )}
              {/* {cargoSettingFilterData == 1 && ( */}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.Outstanding.toFixed(1)}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: '#EEEEEE', fontSize: '12px', fontWeight: '700', textAlign: 'right' }}
              >
                {item.RefundAmount.toFixed(1)}
              </TableCell>
              {/* )} */}
            </>
          ) : item.isSubHeading ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 8 : 7}
                style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.srNo}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={5}
                style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.PayType}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={5}
                style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.Status}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={8}
                style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.CartageAmount}
              </TableCell>
            </>
          ) : item.isHeading ? (
            <>
              {Object.keys(item)
                .filter((val) => val !== 'isHeading')
                .map((i, index) => {
                  if (i === 'LRNO' && UseFormattedLRinReports === 2) return null
                  if (i === 'BookingGST' && loginCountryId === 2) return null
                  if (i === 'DeliveryGST' && loginCountryId === 2) return null
                  if (i === 'FormattedLRNO' && (UseFormattedLRinReports === 1 || UseFormattedLRinReports === 0)) return null

                  return (
                    <TableCell
                      key={i}
                      className="reportTD"
                      colSpan={1}
                      style={{
                        fontWeight: 'bold',
                        fontSize: '12px',
                        lineHeight: '16px',
                        letterSpacing: '0.24px',
                        fontWeight: '500',
                        textAlign: item.hasOwnProperty('RefundAmount') ? (index > 13 ? 'right' : 'left') : index > 9 ? 'right' : 'left',
                        color: '#444',
                        backgroundColor: '#bfe1ff',
                        position: 'sticky',
                        top: '55px',
                        whiteSpace: 'pre',
                      }}
                    >
                      {item[i]}
                    </TableCell>
                  )
                })}
            </>
          ) : item.IsRefund ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}>{UseFormattedLRinReports !== 2 ? item.LRNO : item.FormattedLRNO}</span> <br />
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {UseFormattedLRinReports === 3 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  {item.FormattedLRNO}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookingDateTime !== '' ? moment(item.BookingDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.BookingDateTime !== ''
                  ? new Date(item.BookingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{
                  // textDecoration: item?.BookingBranch?.length > 7 ? 'underline' : '',
                  background: 'F5FAFE',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  //  width: '6vw',
                }}
              >
                {item.BookingCity} <br />
                {item.BookingBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.DestinationCity} <br />
                {item.DestinationBranch}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Sender} <br />
                {item.SenderMobileNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.SenderGSTN} <br />
                {item.SenderEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Receiver} <br />
                {item.ReceiverMobileNo}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.ReceiverGSTN} <br />
                {item.ReceiverEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookedBy} <br />
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.ItemDetails?.split('(')[0].trim()}
              </TableCell>
              <TableCell className="userwiseTD" colSpan={1} style={{ fontSize: '12px' }} title={item.Status}>
                <span
                  className="status"
                  style={{
                    backgroundColor: backGroundColor[`${item.Status}`],
                    padding: '5px 10px 5px 10px',
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.Status}
                </span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.RefundByUser} <br />
                {item.RefundByBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.RefundDateTime !== '' ? moment(item.RefundDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.RefundDateTime !== ''
                  ? new Date(item.RefundDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Items}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Freight}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.DocumentCharges}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.CartageAmount}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.HamaliCharges}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.OperatorHamaliChg}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Valuation}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.OtherCharge}
              </TableCell>
              {loginCountryId !== 2 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Outstanding}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.RefundAmount}
              </TableCell>
            </>
          ) : (
            <>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}> {UseFormattedLRinReports !== 2 ? item.LRNO : item.FormattedLRNO}</span> <br />
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {UseFormattedLRinReports === 3 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  {item.FormattedLRNO}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookingDateTime !== '' ? moment(item.BookingDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.BookingDateTime !== ''
                  ? new Date(item.BookingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{
                  // textDecoration: item?.BookingBranch?.length > 7 ? 'underline' : '',
                  background: 'F5FAFE',
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  //  width: '6vw',
                }}
              >
                {item.BookingCity} <br />
                {item.BookingBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.DestinationCity} <br />
                {item.DestinationBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Sender} <br />
                {item.SenderMobileNo}
                <br />
                {item.SenderGSTN} <br />
                {item.SenderEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.Receiver} <br />
                {item.ReceiverMobileNo}
                <br />
                {item.ReceiverGSTN} <br />
                {item.ReceiverEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookedBy}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'left' }}
              >
                {item.ItemDetails?.split('(')[0].trim()}
              </TableCell>
              <TableCell className="userwiseTD" colSpan={1} style={{ fontSize: '12px' }} title={item.Status}>
                <span
                  className="status"
                  style={{
                    backgroundColor: backGroundColor[`${item.Status}`],
                    padding: '5px 10px 5px 10px',
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.Status}
                </span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Items}
              </TableCell>
              {selectedFields.hasOwnProperty('Freight') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.Freight}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DocumentCharges') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DocumentCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('CartageAmount') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.CartageAmount}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('HamaliCharges') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.HamaliCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OperatorHamaliChg') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.OperatorHamaliChg}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.Valuation}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OtherCharge') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.OtherCharge}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('BookingGST') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.BookingGST}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('NetAmount') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right', whiteSpace: 'nowrap' }}
                >
                  {item.NetAmount} <br />
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelHamali') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DelHamali}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelCartage') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DelCartage}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DemurrageChg') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DemurrageChg}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('DeliveryGST') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
                >
                  {item.DeliveryGST}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontSize: '12px', fontWeight: '500', textAlign: 'right' }}
              >
                {item.Outstanding}
              </TableCell>
            </>
          )}
        </TableRow>
      </>
    )
  }
  const SecontInsideRowContentForExcel = ({ item, index, selectedFields }) => {
     if (item?.isHeading) return null;
    return (
      <>
        <TableRow style={{ verticalAlign: 'top', fontSize: '16px' }}>
          {item.isTotal ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 11 : 10}
                style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Items}
              </TableCell>
              {selectedFields.hasOwnProperty('Freight') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.Freight.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DocumentCharges') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.DocumentCharges.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('CartageAmount') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.CartageAmount.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('HamaliCharges') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.HamaliCharges.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OperatorHamaliChg') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.OperatorHamaliChg.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.Valuation.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OtherCharge') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.OtherCharge.toFixed(1)}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('BookingGST') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.BookingGST.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('NetAmount') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.NetAmount.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelHamali') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.DelHamali.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelCartage') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.DelCartage.toFixed(1)}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DemurrageChg') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.DemurrageChg.toFixed(1)}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('DeliveryGST') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.DeliveryGST.toFixed(1)}
                </TableCell>
              )}
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Outstanding.toFixed(1)}
              </TableCell>
            </>
          ) : item.isTotalRefund ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 15 : 14}
                style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}
              >
                {item.srNo}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Items}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Freight.toFixed(1)}
              </TableCell>
              {/* {cargoSettingFilterData == 1 && ( */}
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.DocumentCharges.toFixed(1)}
              </TableCell>
              {/* )} */}
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.CartageAmount.toFixed(1)}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.HamaliCharges.toFixed(1)}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.OperatorHamaliChg.toFixed(1)}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Valuation.toFixed(1)}
              </TableCell>

              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.OtherCharge.toFixed(1)}
              </TableCell>
              {loginCountryId !== 2 && (
                <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                  {item.BookingGST.toFixed(1)}
                </TableCell>
              )}
              {/* {cargoSettingFilterData == 1 && ( */}
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.Outstanding.toFixed(1)}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: '#EEEEEE', fontWeight: '700', textAlign: 'right' }}>
                {item.RefundAmount.toFixed(1)}
              </TableCell>
              {/* )} */}
            </>
          ) : item.isSubHeading ? (
            <>
              <TableCell
                className="reportTD"
                colSpan={UseFormattedLRinReports === 3 ? 8 : 7}
                style={{ fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.srNo}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={5}
                style={{ fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.PayType}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={5}
                style={{ fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.Status}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={loginCountryId !== 2 ? 8 : 7}
                style={{ fontWeight: '500', textAlign: 'left', color: '#444', backgroundColor: '#e5f3ff' }}
              >
                {item.CartageAmount}
              </TableCell>
            </>
          ) : item.isFullHeading ? (
            <>
              {Object.keys(item).filter((val) => val !== 'isFullHeading').map((i, index) => {
                  if (i === 'LRNO' && UseFormattedLRinReports === 2) return null
                  if (i === 'BookingGST' && loginCountryId === 2) return null
                  if (i === 'FormattedLRNO' && (UseFormattedLRinReports === 1 || UseFormattedLRinReports === 0)) return null
                  return (
                    <TableCell
                      key={i}
                      className="reportTD"
                      colSpan={1}
                      style={{
                        fontWeight: 'bold',
                        fontSize: '12px',
                        lineHeight: '16px',
                        letterSpacing: '0.24px',
                        fontWeight: '500',
                        textAlign: item.hasOwnProperty('RefundAmount') ? (index > 13 ? 'right' : 'left') : index > 9 ? 'right' : 'left',
                        color: '#444',
                        backgroundColor: '#bfe1ff',
                        position: 'sticky',
                        top: '55px',
                        whiteSpace: 'pre',
                      }}
                    >
                      {item[i]}
                    </TableCell>
                  )
                })}
            </>
          ) : item.IsRefund ? (
            <>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}>{UseFormattedLRinReports !== 2 ? item.LRNO : item.FormattedLRNO}</span> <br />
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {UseFormattedLRinReports === 3 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap', fontSize: '16px' }}
                >
                  {item.FormattedLRNO}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookingDateTime !== '' ? moment(item.BookingDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.BookingDateTime !== ''
                  ? new Date(item.BookingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{
                  // textDecoration: item?.BookingBranch?.length > 7 ? 'underline' : '',
                  background: 'F5FAFE',

                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  //  width: '6vw',
                }}
              >
                {item.BookingCity} <br />
                {item.BookingBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.DestinationCity} <br />
                {item.DestinationBranch}
              </TableCell>

              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Sender} <br />
                {item.SenderMobileNo}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.SenderGSTN} <br />
                {item.SenderEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Receiver} <br />
                {item.ReceiverMobileNo}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.ReceiverGSTN} <br />
                {item.ReceiverEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookedBy} <br />
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.ItemDetails?.split('(')[0].trim()}
              </TableCell>
              <TableCell className="userwiseTD" colSpan={1} style={{ fontSize: '12px' }} title={item.Status}>
                <span
                  className="status"
                  style={{
                    backgroundColor: backGroundColor[`${item.Status}`],
                    padding: '5px 10px 5px 10px',
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.Status}
                </span>
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.RefundByUser} <br />
                {item.RefundByBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.RefundDateTime !== '' ? moment(item.RefundDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.RefundDateTime !== ''
                  ? new Date(item.RefundDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Items}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Freight}
              </TableCell>

              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.DocumentCharges}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.CartageAmount}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.HamaliCharges}
              </TableCell>

              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.OperatorHamaliChg}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Valuation}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.OtherCharge}
              </TableCell>
              {loginCountryId !== 2 && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.BookingGST}
                </TableCell>
              )}
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Outstanding}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.RefundAmount}
              </TableCell>
            </>
          ) : (
            <>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.SN}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                <span style={{ color: '#0086ff' }}>{UseFormattedLRinReports !== 2 ? item.LRNO : item.FormattedLRNO}</span> <br />
                <span>{item.ManualLRNo}</span>
              </TableCell>
              {UseFormattedLRinReports === 3 && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  {item.FormattedLRNO}
                </TableCell>
              )}
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookingDateTime !== '' ? moment(item.BookingDateTime).format('DD-MMM-YY') : ''}
                <br />
                {item.BookingDateTime !== ''
                  ? new Date(item.BookingDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{
                  // textDecoration: item?.BookingBranch?.length > 7 ? 'underline' : '',
                  background: 'F5FAFE',

                  fontWeight: '500',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  //  width: '6vw',
                }}
              >
                {item.BookingCity} <br />
                {item.BookingBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.DestinationCity} <br />
                {item.DestinationBranch}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.Sender} <br />
                {item.SenderMobileNo}
                <br />
                {item.SenderGSTN} <br />
                {item.SenderEmailID}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.Receiver} <br />
                {item.ReceiverMobileNo}
                <br />
                {item.ReceiverGSTN} <br />
                {item.ReceiverEmailID}
              </TableCell>
              <TableCell
                className="reportTD"
                colSpan={1}
                style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left', whiteSpace: 'nowrap' }}
              >
                {item.BookedBy}
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'left' }}>
                {item.ItemDetails?.split('(')[0].trim()}
              </TableCell>
              <TableCell className="userwiseTD" colSpan={1} style={{ fontSize: '12px' }} title={item.Status}>
                <span
                  className="status"
                  style={{
                    backgroundColor: backGroundColor[`${item.Status}`],
                    padding: '5px 10px 5px 10px',
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.Status}
                </span>
              </TableCell>
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Items}
              </TableCell>
              {selectedFields.hasOwnProperty('Freight') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.Freight}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DocumentCharges') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.DocumentCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('CartageAmount') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.CartageAmount}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('HamaliCharges') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.HamaliCharges}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OperatorHamaliChg') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.OperatorHamaliChg}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('Valuation') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.Valuation}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('OtherCharge') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.OtherCharge}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('BookingGST') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.BookingGST}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('NetAmount') && (
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right', whiteSpace: 'nowrap' }}
                >
                  {item.NetAmount} <br />
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelHamali') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.DelHamali}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DelCartage') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.DelCartage}
                </TableCell>
              )}
              {selectedFields.hasOwnProperty('DemurrageChg') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.DemurrageChg}
                </TableCell>
              )}
              {loginCountryId !== 2 && selectedFields.hasOwnProperty('DeliveryGST') && (
                <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                  {item.DeliveryGST}
                </TableCell>
              )}
              <TableCell className="reportTD" colSpan={1} style={{ background: 'F5FAFE', fontWeight: '500', textAlign: 'right' }}>
                {item.Outstanding}
              </TableCell>
            </>
          )}
        </TableRow>
      </>
    )
  }
  const hideFields = ['BookingGST', 'DeliveryGST', 'FormattedLRNO'];
  const visibleColumns = columns.filter(
    item => item.isSelected && !(hideFields.includes(item.field) && loginCountryId === 2)
  );
  return (
    <>
      <Box className="userReport" style={{ display: 'flex', width: '100%', height: '40px', padding: '12px 0px', marginRight: '0px' }}>
        <Box style={{ display: 'flex', width: '50%', justifyContent: 'flex-start', alignItems: 'center', gap: '12px', fontSize: '14px' }}>
          <h3 style={{ textAlign: 'left', color: '#444', paddingLeft: '16px' }}>Report For: On Account Credit Report</h3>
          <Box
            style={{
              height: '32px',
              display: 'flex',
              padding: '18px',
              justifycontent: 'center',
              alignitems: 'center',
              gap: '6px',
            }}
            id="dispatchReportManageColumn"
            tabIndex={0}
            onClick={() => updateModal(true, 'showManageColumn')}
          >
            <span tabIndex={0} style={{ display: 'flex', margin: '-3px' }}>
              <AppsIcon />
            </span>
            <span tabIndex={0} style={{ fontWeight: 'bold' }}>
              MANAGE COLUMNS
            </span>
          </Box>
        </Box>
        <Box
          className="userReport-buttons"
          style={{
            display: 'flex',
            width: '50%',
            justifyContent: 'end',
            alignItems: 'center',
            paddingRight: '16px',
          }}
        >
          {showTable ? (
            <>
              <Box onKeyDown={(e) => navigation3(e, 'onACPDFButton', id.onAcSplitButton, () => {})}>
                <ReactHtmlTableToExcel
                  id="onACExcelButton"
                  className="userWisereporttemExcelBtn"
                  table="table-to-xls1"
                  filename={`On Account Credit Report ${currentDateTime}`}
                  sheet="tablexls"
                  buttonText="Export to Excel"
                />
              </Box>
              <Box>
                <Button
                  variant="outlined"
                  onKeyDown={(e) =>
                    navigation3(e, 'onACPrintButton', 'onACExcelButton', () => {
                      printClick(true)
                    })
                  }
                  id="onACPDFButton"
                  className="userWisereporttembtn"
                  onClick={() => printClick(true)}
                >
                  Export to Pdf
                </Button>
              </Box>
              <Box>
                <Button
                  variant="outlined"
                  onKeyDown={(e) =>
                    navigation3(e, id.onAcFromDate, 'onACPDFButton', () => {
                      printClick(false)
                    })
                  }
                  id="onACPrintButton"
                  className="userWisereporttembtn"
                  onClick={() => printClick(false)}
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
                  onClick={() => (setShowTable(true), updateScreen())}
                >
                  Back
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Box>
      {showTable ? (
        <>
          <Stack
            sx={{ marginLeft: 2, marginRight: 2, height: 440, paddingTop: '10px', marginBottom: '16px' }}
            className="changeScrollColor"
          >
            <TableContainer className="scroll" style={{ borderRadius: '6px', border: '1px solid #aeaeae' }}>
              {/* ---------------Table For Excel--------------- */}
              <Table id="table-to-xls1" className="table1 table-Report" size="small" aria-label="a dense table" style={{ display: 'none' }}>
                <TableHead style={{ display: 'none', fontWeight: 'bold' }}>
                  <TableRow style={{ fontSize: '18px', fontWeight: '500', textAlign: 'left' }}>
                    <TableCell className="reportTD" colSpan={4}>
                      Report For: On-Account Credit Report
                    </TableCell>
                    <TableCell className="reportTD" colSpan={4}>
                      Company Name : {loginData.strCompanyName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={UseFormattedLRinReports === 3 ? 26 : 25}></TableCell>
                  </TableRow>
                  <TableRow style={{ color: 'white' }}>
                    {excelHeader?.map((item, i) => (
                      <TableCell
                        className="ReportItemHead"
                        style={{ backgroundColor: '#e5f3ff', color: '#454646', fontSize: '16px', fontWeight: '500', textAlign: 'left' }}
                        colSpan={item.col}
                        key={i}
                      >
                        {item.value}
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow style={{ fontSize: '16px', textAlign: 'left' }}>
                    <TableCell className="reportTD" colSpan={3} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{moment(fromDate).format('DD/MM/YYYY')}</span>
                    </TableCell>
                    <TableCell className="reportTD" colSpan={1} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{moment(toDate).format('DD/MM/YYYY')}</span>
                    </TableCell>
                    <TableCell className="reportTD" colSpan={1} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{bookingBranch?.BranchName}</span>
                    </TableCell>
                    <TableCell className="reportTD" colSpan={1} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{user?.UserName}</span>
                    </TableCell>
                    <TableCell className="reportTD" colSpan={1} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{party?.Party}</span>
                    </TableCell>
                    <TableCell className="reportTD" colSpan={1} style={{ textAlign: 'left', fontWeight: '200' }}>
                      <span>{partyAs?.name}</span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={UseFormattedLRinReports === 3 ? 26 : 25}></TableCell>
                  </TableRow>
                </TableHead>
                <TableHead style={{ fontWeight: 'bold', position: 'sticky', top: '0' }}>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        backgroundColor: '#bfe1ff',
                        color: '#444',
                        position: 'sticky',
                        fontSize: '16px',
                        fontWeight: '500',
                        textAlign: 'left',
                        border: '1px solid #bfe1ff',
                      }}
                      colSpan={UseFormattedLRinReports === 3 ? (loginCountryId !== 2 ? 26 : 24) : loginCountryId !== 2 ? 25 : 23}
                    >
                      On Account Credit Report
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell
                      className="reportTD"
                      colSpan={UseFormattedLRinReports === 3 ? 8 : 7}
                      style={{
                        color: '#444',
                        border: '1px solid #e5f3ff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textAlign: 'left',
                        backgroundColor: '#e5f3ff',
                      }}
                    >
                      Source Branch : {bookingBranch?.BranchName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      colSpan={5}
                      style={{
                        color: '#444',
                        border: '1px solid #e5f3ff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textAlign: 'left',
                        backgroundColor: '#e5f3ff',
                      }}
                    >
                      Booked By User: {user?.UserName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      colSpan={5}
                      style={{
                        color: '#444',
                        border: '1px solid #e5f3ff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textAlign: 'left',
                        backgroundColor: '#e5f3ff',
                      }}
                    >
                      Show Party As: {partyAs?.name}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      colSpan={loginCountryId !== 2 ? 8 : 6}
                      style={{
                        color: '#444',
                        border: '1px solid #e5f3ff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textAlign: 'left',
                        backgroundColor: '#e5f3ff',
                      }}
                    >
                      Transactions: Credit Delivery
                    </TableCell>
                  </TableRow>
                  {/* -------TableHeader--------- */}
                  <TableRow>
                    <TableCell
                      className="ReportItemHead"
                      style={{
                        backgroundColor: '#bfe1ff',
                        color: '#454646',
                        fontSize: '16px',
                        fontWeight: '500',
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                      }}
                      colSpan={1}
                    >
                      Serial Number
                    </TableCell>
                    {visibleColumns.map((item, index) => {
                        return (
                          <TableCell
                            className="ReportItemHead"
                            style={{
                              backgroundColor: '#bfe1ff',
                              color: '#454646',
                              fontSize: '16px',
                              fontWeight: '500',
                              textAlign: index < 9 ? 'left' : 'right',
                              whiteSpace: 'pre',
                            }}
                            colSpan={1}
                          >
                            {item.header}
                          </TableCell>
                        )
                      })}
                  </TableRow>
                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={25}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              marginTop: '20px',
                              marginBottom: '20px',
                              color: 'red',
                              fontSize: '16px',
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
                      fontSize: '16px',
                      lineheight: '16px',
                      letterspacing: '0.24px',
                      fontWeight: '500',
                      marginLeft: '5px',
                    }}
                  >
                    {tableData?.map((item, index) => (
                      <SecontInsideRowContentForExcel item={item} index={index} selectedFields={selectedFields} key={index} />
                    ))}
                  </TableBody>
                ) : (
                  ''
                )}
              </Table>
              <Table id="table-to-xls" className="table1 table-Report" size="small" aria-label="a dense table">
                <TableHead style={{ fontWeight: 'bold' }}>
                  <TableRow style={{ position: 'sticky', top: '0',height: '30px' }}>
                    <TableCell
                      className="reportTD"
                      style={{
                        fontWeight: 'bold',
                        backgroundColor: '#bfe1ff',
                        color: '#444',
                        position: 'sticky',
                        fontSize: '14px',
                        fontWeight: '500',
                        textAlign: 'left',
                        border: '1px solid #bfe1ff',
                      }}
                      colSpan={UseFormattedLRinReports === 3 ? (loginCountryId !== 2 ? 26 : 24) : loginCountryId !== 2 ? 25 : 23}
                    >
                      On Account Credit Report
                    </TableCell>
                  </TableRow>
                  <TableRow
                    style={{
                      backgroundColor: '#e5f3ff',
                      color: '#444',
                      border: 'none',
                      position: 'sticky',
                      top: '29px',
                    }}
                  >
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444' }}
                      colSpan={UseFormattedLRinReports === 3 ? 8 : 7}
                    >
                      Source Branch : {bookingBranch?.BranchName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444' }}
                      colSpan={5}
                    >
                      Booked By User: {user?.UserName}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444' }}
                      colSpan={5}
                    >
                      Show Party As: {partyAs?.name}
                    </TableCell>
                    <TableCell
                      className="reportTD"
                      style={{ fontSize: '14px', fontWeight: '500', textAlign: 'left', color: '#444' }}
                      colSpan={loginCountryId !== 2 ? 8 : 6}
                    >
                      Transactions: Credit Delivery
                    </TableCell>
                  </TableRow>
                  {/* -------TableHeader--------- */}
                  <TableRow
                    style={{
                      backgroundColor: '#bfe1ff',
                      position: 'sticky',
                      top: '58px',
                    }} //header color for excel
                  >
                    <TableCell
                      className="ReportItemHead"
                      style={{
                        backgroundColor: '#bfe1ff',
                        color: '#454646',
                        fontSize: '12px',
                        fontWeight: '500',
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                      }}
                      colSpan={1}
                    >
                      SN
                    </TableCell>
                    {columns
                      .filter((item) => item.isSelected)
                      .map((item, index) => {
                        if (
                          (item.field === 'BookingGST' || item.field === 'DeliveryGST' || item.field === 'FormattedLRNO') &&
                          loginCountryId === 2
                        )
                          return null
                        return (
                          <TableCell
                            key={index}
                            className="ReportItemHead"
                            sx={{
                              backgroundColor: '#bfe1ff',
                              color: '#454646',
                              fontSize: '12px',
                              fontWeight: '500',
                              textAlign: index <= 9 ? 'left' : 'right',
                              whiteSpace: 'pre',
                            }}
                            colSpan={1}
                          >
                            {item.pdfHead}
                          </TableCell>
                        )
                      })}
                  </TableRow>
                </TableHead>
                {tableData?.length < 1 ? (
                  <>
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={UseFormattedLRinReports === 3 ? 26 : 25}>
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
                      <SecontInsideRowContent item={item} index={index} selectedFields={selectedFields} key={index} />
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
          {generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
          {load ? (
            <object
              id="ownBooingDetailed"
              type="application/pdf"
              width={'100%'}
              height="440"
              title="MTLPL -Cargo System - After Transfer Summary Report"
              aria-label="MTLPL -Cargo System - After Transfer Summary Report"
              style={{ marginTop: '10px' }}
            ></object>
          ) : (
            ''
          )}
        </>
      )}
    </>
  )
}
export default DetailedTable
