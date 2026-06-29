import React, { useEffect } from 'react'
import Modal from '../../../../common/modal'
import { Box, Button, Checkbox, Divider, FormControlLabel, Grid, Stack, Typography } from '@mui/material'
import DropDownOA from '../../../../common/dropDownOA'
import { Item } from '../../../../common/snippets'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import { useState } from 'react'
import { bookingType1, chargeType1, fixedCharge } from '../../GSConstants'
import { PaymentTypesOptions } from '../../../../common/constants'
import Lineinput from '../../../../common/lineinput'
import { updateDemurrageChrg } from '../../../../../store/generalSetting/GSAction'
import * as mdt from '../../../../common/modaltypes'
import { connect } from 'react-redux'
import { updateAlertError, updateModal } from '../../../../../store/common/common_action'
import { calculateTotalTableWidth, focusElemnt, isNull, navigation1, navigation3 } from '../../../../common/helper'
import CorporateRateMatrixHistoryTable from './CorporateRateMatrixHistoryTable'
import { columnDefsCorporateRateMatrixHistoryTable, lrDetailPdfFooter, paymentWiseColumnsStyles, paymentWiseDrawCell, pdfHeaderColumn } from './constant'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { callAddFontRobotoBold } from '../../../../common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../../common/font/Roboto-Medium-normal'
import moment from 'moment/moment'
const CorporateRateMatrixHistoryModal = (props) => {
  const {
    data: { common },
    updateModal,
    updateAlertError,
    getDemurrageChrg,
    updateDemurrageChrg,
  } = props
  const { loginData, cnsgnmntTypes } = common
  const { propsData, getDemurrageChrgList } = props
  // const { headText, isUpdate, existingData } = propsData
  const [selConsignmentType, setSelConsignmentType] = useState({})
  const [selBookingType, setSelBookingType] = useState({})
  const [selChargeType, setSelChargeType] = useState({})
  const [selPaymentType, setSelPaymentType] = useState({})
  const [selFixChrg, setSelFixChrg] = useState({ id: 0, name: 'No' })
  const [afterDyas, setAfterDyas] = useState(0)
  const [demmurageChrg, setDemmurageChrg] = useState(0)
  const [isMaxDemurrageChrg, setIsMaxDemurrageChrg] = useState(true)
  const [isActive, setIsActive] = useState(false)
  const [maxDemmurageChrg, setMaxDemmurageChrg] = useState(0)
  const [tableData, setTableData] = useState([
    {
      sn: "Service Type: By Bus",
      partyName: 'Consignment Type - Bag (Per KG)',
      partyId: 'Cargo Service Type - Multiple Cargo Service',
      isSubHeading: true
    },
    {
      sn: '1',
      partyName: 'Party A',
      partyId: 'P001',
      consignType: 'Type A',
      consignId: 'C001',
      srcCity: 100,
      srcCityId: 200,
      destCity: 'City B',
      destCityId: 300,
      distance: '500 KM',
      price: '20.00',
      rate: '5%',
      modifyBy: 'User1',
      modifyTime: '2024-05-01 12:00:00',
      isDataRow: true
    },
    {
      sn: '2',
      partyName: 'Party B',
      partyId: 'P002',
      consignType: 'Type B',
      consignId: 'C002',
      srcCity: 110,
      srcCityId: 210,
      destCity: 'City C',
      destCityId: 310,
      distance: '600 KM',
      price: '25.00',
      rate: '5%',
      modifyBy: 'User2',
      modifyTime: '2024-05-02 13:00:00',
      isDataRow: true
    },
    {
      sn: "Service Type: By Cargo",
      partyName: 'Consignment Type - Bag (Per KG)',
      partyId: 'Cargo Service Type - Multiple Cargo Service',
      isSubHeading: true
    },
    {
      sn: '3',
      partyName: 'Party A',
      partyId: 'P001',
      consignType: 'Type A',
      consignId: 'C001',
      srcCity: 100,
      srcCityId: 200,
      destCity: 'City B',
      destCityId: 300,
      distance: '500 KM',
      price: '20.00',
      rate: '5%',
      modifyBy: 'User1',
      modifyTime: '2024-05-01 12:00:00',
      isDataRow: true
    },
    {
      sn: '4',
      partyName: 'Party B',
      partyId: 'P002',
      consignType: 'Type B',
      consignId: 'C002',
      srcCity: 110,
      srcCityId: 210,
      destCity: 'City C',
      destCityId: 310,
      distance: '600 KM',
      price: '25.00',
      rate: '5%',
      modifyBy: 'User2',
      modifyTime: '2024-05-02 13:00:00',
      isDataRow: true
    },

  ])
  const modalStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
  useEffect(() => {
    focusElemnt('select_party_modal')
  }, [])
  const handleSaveAndUpdateDemurrageChrg = () => {
    let allConsignmentIds, commaSeparatedConsignmentIds, allPaymentIds, commaSeparatedPaymentIds
    if (selConsignmentType?.ConsignmentSubTypeID === 0) {
      allConsignmentIds = cnsgnmntTypes?.map((item) => item.ConsignmentSubTypeID)
      commaSeparatedConsignmentIds = allConsignmentIds.join(', ')
    }
    if (selPaymentType?.id === 0) {
      allPaymentIds = PaymentTypesOptions?.map((item) => item.id)
      commaSeparatedPaymentIds = allPaymentIds.join(', ')
    }
    const body = {
      CompanyID: loginData?.intCompanyID,
      UserID: loginData?.intUserID,
      ConsignmentType:
        selConsignmentType?.ConsignmentSubTypeID === 0
          ? commaSeparatedConsignmentIds
          : (selConsignmentType?.ConsignmentSubTypeID).toString(),
      PayTypeID: selPaymentType?.id === 0 ? commaSeparatedPaymentIds : (selPaymentType?.id).toString(),
      DemurrageCharge: demmurageChrg,
      IsActive: isActive ? 1 : 0,
      DemChargeType: selChargeType?.id,
      Days: afterDyas,
      IsFixed: selFixChrg?.id,
      Mode: selBookingType?.id,
      IsMaxDemChgSet: isMaxDemurrageChrg ? 1 : 0,
      MaxDemurrageChg: maxDemmurageChrg,
    }
    updateDemurrageChrg(body)
      .then((res) => {
        if (res.status === 'Success') {
          updateModal(true, mdt.demurrageChrgConfModal)
          getDemurrageChrgList()
        } else {
          updateAlertError({ show: true, msg: res?.ErrMessage, nextId: '' })
        }
      })
      .catch((err) => {
        console.log('Error:', err)
      })
  }
  const headerDataPDF = {
    party: 'Party Name',
    cargoserviceType: 'Cargo Service Type',
    multiCargoserviceType: 'Multi Cargo Service Type',
    cnsgnmentType: 'Consignment Type',
  }
  const printClick = (isSave) => {
    //setState({ ...state, load: true, generatePDF: true })
    jsPDF.API.events.push(["addFonts", callAddFontRobotoBold]);
    jsPDF.API.events.push(["addFonts", callAddFontRobotoMedium]);
    const HeaderColumns = pdfHeaderColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumns = columnDefsCorporateRateMatrixHistoryTable.map((col) => {
      return { header: col.headerName, dataKey: col.field, xlCol: col.xlCol }
    })
    const doc = new jsPDF({ orientation: 'p', format: [1239, 1754], unit: 'px', compress: true })
    var totalPagesExp = '{total_pages_count_string}'
    doc.setProperties({
      title: `Corporate Rate Matrix History.pdf`,
      subject: 'Corporate Rate Matrix History',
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
      body: [headerDataPDF],
      columnStyles: {
        0: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
        1: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
        2: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
        3: { fontSize: 18, valign: "middle", font: 'Roboto', fontStyle: "normal", cellPadding: 12, minCellHeight: 36, halign: 'left', textColor: [0, 0, 0] },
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
        // doc.text(`Booking Date: ${moment(headerDataPDF.fromDate).format('DD-MMM-YYYY')}  To  ${moment(headerDataPDF.toDate).format('DD-MMM-YYYY')} `, data.settings.margin.left, 150)
        // doc.text(`Report View: Summary`, doc.internal.pageSize.width - data.settings.margin.left, 150, "right")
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
        valign: 'middle',
        fontStyle: 'normal',
        font: 'Roboto',
        textColor: [0, 0, 0]
      },
      tableLineWidth: 0.6,
      columns: pdfColumns,
      body: tableData,
      styles: {
        lineWidth: [0, 0.2, 0, 0.2]
      },
      columnStyles: paymentWiseColumnsStyles,
      theme: 'grid',
      didParseCell: (data) => {
        paymentWiseDrawCell(data)
      },
      didDrawPage: function (data) {
        doc.setTextColor(40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
        doc.setFontSize(26).setFont("Roboto", 'bold')
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | Corporate Rate Matrix History', 30 + 60, 80)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(22).setFont("Roboto", 'bold')
        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
        lrDetailPdfFooter(data, loginData, totalPagesExp)
      },
    })
    doc.setFont('Roboto')

    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }
    if (isSave) {
      doc.save(`Corporate Rate Matrix History ${new Date().getTime()}.pdf`)
      setTimeout(() => {
        // setState({ ...state, generatePDF: false, load: true })
        document.getElementById('anaCityWiseOutput').data = doc.output('datauristring', ' Corporate Rate Matrix History.pdf')
        focusElemnt("backBtn")
      }, 2000)
    } else {
      setTimeout(() => {
        // setState({ ...state, generatePDF: false, load: true })
        document.getElementById('anaCityWiseOutput').data = doc.output('datauristring', ' Corporate Rate Matrix History.pdf')
        focusElemnt("backBtn")
      }, 2000)
    }
  }
  return (
    <Modal
      headTxt={'Corporate Rate Matrix History'}
      width={'90%'}
      updateModal={updateModal}
      closeId={'closeButton'}
      modalClass={'booking-popup'}
      modalStyle={modalStyle}
    >
      <Box sx={{ marginTop: '10px', marginBottom: '10px', paddingLeft: '16px', paddingRight: '16px' }}>
        {/* <Box sx={{ display: 'flex' }} className="itemButtons"> */}
        <Grid container className="itemButtons" style={{ padding: '0px', justifyContent: 'space-between' }}>
          <Grid item md={2.4}>
            <DropDownOA
              id={'select_party_modal'}
              label={'Select Party'}
              // data={bookingType}
              defaultvalue={selBookingType?.name}
              idKey={`id`}
              dataKey={`name`}
              minWidth="150px"
              nextId={'cargo_service_type_modal'}
              onSelect={(val) => {
                setSelBookingType(val)
              }}
            />
          </Grid>
          <Grid item md={2.4}>
            <DropDownOA
              id={'cargo_service_type_modal'}
              label={'Cargo Service Type'}
              //data={chargeType}
              idKey={`id`}
              dataKey={`name`}
              defaultvalue={selChargeType?.name}
              minWidth="150px"
              nextId={'multi_cargo_service_type_modal'}
              prevId={`select_party_modal`}
              onSelect={(val) => {
                setSelChargeType(val)
              }}
            />
          </Grid>
          <Grid item md={2.4}>
            <DropDownOA
              id={'multi_cargo_service_type_modal'}
              label={'Multi Cargo Service Type'}
              data={[]}
              // data={cnsgnmntTypes.length > 0 ? [{ ConsignmentSubTypeID: 0, SubType: 'All' }, ...cnsgnmntTypes] : []}
              // defaultvalue={selConsignmentType?.SubType || selConsignmentType}
              onSelect={(val) => {
                setSelConsignmentType(val)
              }}
              idKey={`ConsignmentSubTypeID`}
              dataKey={`SubType`}
              minWidth="150px"
              prevId={`cargo_service_type_modal`}
              nextId={'consignment_type_modal'}
            />
          </Grid>
          <Grid item md={2.4}>
            <DropDownOA
              id={'consignment_type_modal'}
              label={'Consignment Type'}
              data={PaymentTypesOptions}
              defaultvalue={selPaymentType?.Name}
              dataKey={`Name`}
              idKey={`id`}
              minWidth="150px"
              nextId={'load_btn_modal'}
              prevId={`multi_cargo_service_type_modal`}
              onSelect={(val) => {
                setSelPaymentType(val)
              }}
            />
          </Grid>
          <Grid item md={0.5}>
            <Button
              variant="contained"
              id={'load_btn_modal'}
              //sx={{ height: '37px' }}
              sx={{ width: '100%', height: '37px' }}
              className="btn btn-primary"
              // className="receiveitembtn"
              onClick={getDemurrageChrgList}
              onKeyDown={(e) => navigation3(e, 'pdf_btn', 'consignment_type_modal', () => { })}
            >
              Load
            </Button>
          </Grid>
          <Grid item md={0.5}>
            <Button
              variant="outlined"
              id={'pdf_btn'}
              sx={{ width: '100%' }}
              className="receiveitembtn"
              onClick={() => {
                printClick(true)
                //  updateModal(true, mdt.deliveryChrgModal)
              }}
              onKeyDown={(e) => navigation3(e, 'franchToOwnExcelbtn', 'load_btn_modal', () => { })}
            >
              PDF
            </Button>
          </Grid>
          <Grid item md={0.8}>
            <Item className='userReport' style={{ padding: '0px' }}>
              <Item className="userReport-buttons userWisereporttemExcelBtn" style={{ padding: '0px' }}>
                <ReactHtmlTableToExcel
                  id="franchToOwnExcelbtn"
                  //id="test-table-xls-button"
                  className="userWisereporttemExcelBtn"
                  table="table-to-xls1"
                  filename="Corporate Rate Matrix History"
                  sheet="tablexls"
                  buttonText="Excel"
                />
              </Item>
            </Item>
          </Grid>
        </Grid>
      </Box>

      <Divider />
      <Box sx={{ padding: '16px' }}>
        <CorporateRateMatrixHistoryTable
          updateModal={updateModal}
          // reportData={reportData}
          // showModal={showModal}
          // modalType={modalType}
          cnsgnmntTypes={cnsgnmntTypes}
          loginData={loginData}
          updateAlertError={updateAlertError}
          getDemurrageChrgList={getDemurrageChrgList}
        />
      </Box>
    </Modal>
  )
}

//export default CorporateRateMatrixHistoryModal
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = {
  updateModal,
  updateAlertError,
  updateDemurrageChrg,
}

export default connect(mapStateToProps, mapDispatchToProps)(CorporateRateMatrixHistoryModal)
