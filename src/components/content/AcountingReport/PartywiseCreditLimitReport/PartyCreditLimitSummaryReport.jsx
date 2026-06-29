import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Item } from '../../../common/snippets'
import * as sx from '../../../common/stylesInline/report_daily_branch'
import * as id from './../common/AcountingId'
import * as lb from './../common/AcountingLables'
import { Box, Button } from '@mui/material'
import DropDownOA from '../../../common/dropDownOA'
import Datepicker from '../../../common/datePicker'
import moment from 'moment'
import { RefreshSvg } from '../../../common/svg/refresh'
import { SplitButton } from '../../../common/SplitButton'
import { AcountingHeading } from './../common/AcountingHeading'
import { appendToUrl, focusElemnt, isEmpty, navigation3, removeDuplicatesFromArray } from '../../../common/helper'
import { getOwnChildBranches, getReportBranchList } from '../../../../store/reports/reports_action'
import { getPartyConfigTableData } from '../../../../store/generalSetting/GSAction'
import { useEffect } from 'react'
import * as URL from '../../Reports/oldReportsUrls'
import { getBranchConfigOrEwbillinfo, updateAlertError } from '../../../../store/common/common_action'
import { urls, xlCol, xlColq } from '../../../common/constants'
import { GetRequest } from '../../../common/api'
import { useSearchParams } from 'react-router-dom'
import useToken from '../../../helpers/useTokens'
import { CargoRoleRightsAtom } from '../../../common/jotaiState/commonStateAtoms'
import { useAtom } from 'jotai'
import { downloadPDF } from '../../Reports/analysisReport/pdfAutotable'

const criteriaHeaders = [
  { header: 'From Booking Date', field: 'fromDate' },
  { header: 'To Booking Date', field: 'toDate' },
  { header: 'Company', field: 'company' },
  { header: 'State', field: 'state' },
  { header: 'City', field: 'city' },
  { header: 'Party', field: 'party' },
]

const oldSummaryHeaders = [
  {
    header: 'Head',
    exportHead: 'Head',
    field: 'Head',
    align: 'left',
    xlCol: xlCol,
    weight:30,
  },
  {
    header: 'Transaction Type',
    exportHead: 'Transaction Type',
    field: 'TransactionType',
    align: 'left',
    xlCol: xlCol,
    weight:30,
  },
  {
    header: 'Transaction Amount',
    exportHead: 'Transaction Amount',
    field: 'TransactionAmount',
    align: 'right',
    xlCol: xlColq,
    weight:30,
  },
  {
    header: 'Total Amount',
    exportHead: 'Total Amount',
    field: 'TotalAmount',
    align: 'right',
    xlCol: xlColq,
    weight:30,
  },
]

const newSummaryHeaders = [
  {
    header: 'Details (Debit Transactions)',
    exportHead: 'Details (Debit Transactions)',
    field: 'Head',
    align: 'left',
    xlCol: xlCol,
    weight:30,
  },
  {
    header: 'Amount',
    exportHead: 'Amount',
    field: 'TransactionType',
    align: 'right',
    xlCol: xlColq,
    weight:30,
  },
  {
    header: 'Details (Credit Transactions)',
    exportHead: 'Details (Credit Transactions)',
    field: 'TransactionAmount',
    align: 'left',
    xlCol: xlCol,
    weight:30,
  },
  {
    header: 'Amount',
    exportHead: 'Amount',
    field: 'TotalAmount',
    align: 'right',
    xlCol: xlColq,
    weight:30,
  },
]

const buildOldSummaryRows = (summaryData) => {
  const summary = summaryData?.Table?.[0] || {}
  const openingBalance = summary?.OpeningBalance || 0
  const bookingCredit = summary?.BookingCredit || 0
  const bookingCreditRefund = summary?.BookingCreditRefund || 0
  const deliveryCredit = summary?.DeliveryCredit || 0
  const deliveryCreditRefund = summary?.DeliveryCreditRefund || 0
  const debit = summary?.Debit || 0
  const credit = summary?.Credit || 0
  const recharges = summary?.Recharges || 0
  const netbooking = bookingCredit - bookingCreditRefund
  const netReceivable = deliveryCredit - deliveryCreditRefund
  const netCollectable = debit - credit
  const closingBalance = openingBalance + netCollectable + netbooking + netReceivable - recharges

  return [
    {
      dataType: 'entry',
      Head: 'Opening Balance (A)',
      TransactionType: 'A = G (Closing of Prev. Day)',
      TransactionAmount: '',
      TotalAmount: openingBalance,
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Booking Credit (a)',
      TransactionAmount: bookingCredit,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Booking Credit Refund (b)',
      TransactionAmount: bookingCreditRefund,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: 'Net Booking (B)',
      TransactionType: 'B = ( a - b )',
      TransactionAmount: '',
      TotalAmount: netbooking,
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Delivery Credit (c)',
      TransactionAmount: deliveryCredit,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Delivery Credit Refund (d)',
      TransactionAmount: deliveryCreditRefund,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: 'Net Receivable (C)',
      TransactionType: 'C = ( c - d )',
      TransactionAmount: '',
      TotalAmount: netReceivable,
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Debit Note (e)',
      TransactionAmount: debit,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: 'Credit Note (f)',
      TransactionAmount: credit,
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: 'Net Collectable (D)',
      TransactionType: 'D = ( e - f )',
      TransactionAmount: '',
      TotalAmount: netCollectable,
    },
    {
      dataType: 'entry',
      Head: 'Payment Received (E)',
      TransactionType: 'F = Amount Received',
      TransactionAmount: '',
      TotalAmount: recharges,
    },
    {
      dataType: 'entry',
      Head: 'Closing Balance (F)',
      TransactionType: 'G = ( A + B + C + D - E )',
      TransactionAmount: '',
      TotalAmount: closingBalance,
      align: {
        Head: 'left',
        TransactionType: 'left',
        TransactionAmount: 'right',
        TotalAmount: 'right',
      },
    },
  ]
}

const buildNewSummaryRows = (summaryData) => {
  const summary = summaryData?.Table?.[0] || {}
  const openingBalance = summary?.OpeningBalance || 0
  const bookingCredit = summary?.BookingCredit || 0
  const bookingCreditRefund = summary?.BookingCreditRefund || 0
  const deliveryCredit = summary?.DeliveryCredit || 0
  const deliveryCreditRefund = summary?.DeliveryCreditRefund || 0
  const debit = summary?.Debit || 0
  const credit = summary?.Credit || 0
  const recharges = summary?.Recharges || 0
  const debitTotal = openingBalance + bookingCredit + deliveryCredit + debit
  const creditTotal = bookingCreditRefund + deliveryCreditRefund + credit + recharges
  const closingBalance = debitTotal - creditTotal

  return [
    {
      dataType: 'entry',
      Head: 'Opening Balance',
      TransactionType: openingBalance,
      TransactionAmount: '',
      TotalAmount: '',
    },
    {
      dataType: 'entry',
      Head: 'Booking Credit',
      TransactionType: bookingCredit,
      TransactionAmount: 'Booking Credit Refund',
      TotalAmount: bookingCreditRefund,
    },
    {
      dataType: 'entry',
      Head: 'Delivery Credit',
      TransactionType: deliveryCredit,
      TransactionAmount: 'Delivery Credit Refund',
      TotalAmount: deliveryCreditRefund,
    },
    {
      dataType: 'entry',
      Head: 'Debit Note',
      TransactionType: debit,
      TransactionAmount: 'Credit Note',
      TotalAmount: credit,
    },
    {
      dataType: 'entry',
      Head: '',
      TransactionType: '',
      TransactionAmount: 'Payment Received',
      TotalAmount: recharges,
    },
    {
      dataType: 'entry',
      Head: 'Total Amount',
      TransactionType: debitTotal,
      TransactionAmount: 'Total Amount',
      TotalAmount: creditTotal,
    },
    {
      dataType: 'total',
      Head: 'Closing Balance',
      TransactionType: closingBalance,
      TransactionAmount: '',
      TotalAmount: '',
      align: {
        Head: 'left',
        TransactionType: 'right',
        TransactionAmount: 'left',
        TotalAmount: 'right',
      },
    },
  ]
}

const openViewReport = (reportPayload) => {
  const rid = Date.now().toString()
  if (!window.generatedReports) {
    window.generatedReports = {}
  }
  window.generatedReports[rid] = reportPayload
  window.open(`/view-report?rid=${rid}`, '_blank')
}

const CreditSummaryReport = (props) => {
  const {
    data: { common, reports, generalSettingReducer },
    getPartyConfigTableData,
    updateAlertError,
    getOwnChildBranches,
  } = props
  const { partyConfigTableData } = generalSettingReducer
  const { ownChildBranches1 } = reports
  const reportName = 'Party Credit Limit Summary'
  const [stateList, setStateList] = useState([])
  const [sourceCityList, setSourceCityList] = useState([])
  const [selState, setSelState] = useState([])
  const [selSourceCity, setSelSourceCity] = useState([])
  const [selView, setSelView] = useState({ id: 0, name: 'Old Summary' })
  const [fromDate, setFromDate] = useState(moment(new Date()))
  const [toDate, setToDate] = useState(moment(new Date()))
  const [resetFlag, setResetFlag] = useState(false)
  const [filterSourceCityList, setFilterSourceCityList] = useState([])
  const [disableBtn, setDisableBtn] = useState(false)
  const [selParty, setSelParty] = useState([])

  const viewList = [
    { id: 0, name: 'Old Summary' },
    { id: 1, name: 'New Summary' },
  ]
  
  const [cargoRoleRights] = useAtom(CargoRoleRightsAtom)
  const { Table1: RoleRightTable1 = [] } = cargoRoleRights
  const [roleRightsData] = RoleRightTable1
  let { AllowViewAllBranchOfCityReport, AllowViewAllBranchReport, AllowBranchInchargeRights } = { ...roleRightsData }
  const [searchParams] = useSearchParams()

  let { loginData = {} } = useToken()
  let isFromUrl = false
  if (!loginData) {
    loginData = {}
    loginData.intCompanyID = +searchParams.get('C') || 0
    loginData.intBranchCityID = +searchParams.get('CT') || 0
    loginData.strCityName = searchParams.get('CTN') || 0
    loginData.intUserID = +searchParams.get('U') || 0    
    loginData.strUserName = searchParams.get('UN') || ''
    loginData.strCompanyName = searchParams.get('CN') || ''
    loginData.strBranchName = searchParams.get('BN') || ''
    AllowViewAllBranchOfCityReport = +searchParams.get('AllowViewAllBranchOfCityReport') || 0
    AllowViewAllBranchReport = +searchParams.get('AllowViewAllBranchReport') || 0
    AllowBranchInchargeRights = +searchParams.get('AllowBranchInchargeRights') || 0
    isFromUrl = true
  }

  const { intCompanyID, IsAdmin, intBranchCityID, intUserID, strCompanyName, strCityName, IsBranchAdmin, IsMTPLAdmin } = loginData

  useEffect(() => {
    focusElemnt(id.creditSummaryFromDate)
  }, [])
  useEffect(() => {
    if (!isEmpty(loginData)) {
      let object = {
        intPartyID: 0,
        intCompanyID: intCompanyID,
        strPartyName: "",
        strContactPerson: "",
        intCityID: 0,
        intIsCreditParty: -1,
        intIsActive: -1,
        intIsDeleted: -1
      }
      getPartyConfigTableData(object)
      const branchData = {
        intUserID: intUserID,
        intCompanyID: intCompanyID,
        intIsActive: 1,
      }
      getOwnChildBranches(branchData, true, 24 * 60 * 60 * 1000)
    }
  }, [intUserID])
  useEffect(() => {
    if (!isEmpty(roleRightsData) && !isEmpty(loginData)) {
      setDisableBtn(
        !(
          AllowViewAllBranchReport ||
          AllowBranchInchargeRights ||
          IsBranchAdmin ||
          IsMTPLAdmin ||
          IsAdmin
        )
      )
    }
  }, [roleRightsData])
  useEffect(() => {
    if (!isEmpty(ownChildBranches1)) {
      if (ownChildBranches1?.length > 0) {
        let data = []
        let data1 = []
        ownChildBranches1?.map((val, i) => {
          data.push({ StateID: val?.StateID, StateName: val?.StateName })
          data1.push({ CityName: val?.CityName, CityID: val?.CityID, StateID: val?.StateID })
        })
        setStateList(data)
        setSourceCityList(data1)
        setFilterSourceCityList(data1)
        setSelState({
          StateName: ownChildBranches1.filter((obj) => obj.CityID === intBranchCityID)[0]?.StateName,
          StateID: ownChildBranches1.filter((obj) => obj.CityID === intBranchCityID)[0]?.StateID,
        })
        setSelSourceCity({ CityName: strCityName, CityID: intBranchCityID })
      } else {
        setStateList([])
        setSourceCityList([])
        setSelState('')
        setSelSourceCity('')
      }
    }
  }, [ownChildBranches1])

  const handleClick1 = (isPdf = false) => {
    if (selState == '' || selState == ' ') {
      updateAlertError({ show: true, msg: 'Select State', nextId: '' })
    }
    else if (selSourceCity == '' || selSourceCity == ' ') {
      updateAlertError({ show: true, msg: 'Select City', nextId: '' })
    }
    else if (selParty == '' || selParty == ' ') {
      updateAlertError({ show: true, msg: 'Select Party', nextId: '' })
    }
    else if (Math.abs(toDate.diff(fromDate, 'days')) > 31) {
      updateAlertError({ show: true, msg: 'This report cannot be taken for more than 31 days', nextId: '' })
    } else {
      const obj = {
        CompanyID: intCompanyID,
        PartyID: selParty?.PartyID,
        dtFromDate: fromDate.format('YYYY-MM-DD'),
        dtToDate: toDate.format('YYYY-MM-DD'),
      }
      GetRequest(urls.getPartyCreditLimitSummaryData, obj).then((res) => {
        if (res.status !== 'Success') {
          updateAlertError({ show: true, msg: res?.ErrMessage || 'No Data Found', nextId: '' })
          return
        }
        if (!res?.Data?.Table?.length) {
          updateAlertError({ show: true, msg: 'No Data Found', nextId: '' })
          return
        }
        const reportData = res.Data
        const criteriaData = [
          {
            fromDate: moment(fromDate).format('DD-MMM-YYYY'),
            toDate: moment(toDate).format('DD-MMM-YYYY'),
            company: strCompanyName || '',
            state: selState?.StateName || '',
            city: selSourceCity?.CityName || '',
            party: selParty?.Party || '',
            dataType: 'entry'
          },
        ]
        //  Payload for New Summary
        const newReportPayload = {
          reportName: 'New Party Credit Limit Summary Report',
          criteriaHeaders,
          criteriaData,
          tableData: buildNewSummaryRows(reportData),
          excelTableData: buildNewSummaryRows(reportData),
          mainHeader: newSummaryHeaders,
        }

        //  Payload for Old Summary
        const oldReportPayload = {
          reportName: 'Party Credit Limit Summary Report',
          criteriaHeaders,
          criteriaData,
          tableData: buildOldSummaryRows(reportData),
          excelTableData: buildOldSummaryRows(reportData),
          mainHeader: oldSummaryHeaders,
        }

        const finalPayload = selView?.id === 1 ? newReportPayload : oldReportPayload

        if (isPdf === true) {
          downloadPDF({
            reportName: finalPayload.reportName,
            criteriaHeaders: finalPayload.criteriaHeaders,
            criteriaData: finalPayload.criteriaData,
            tableData: finalPayload.tableData,
            visibleColumns: finalPayload.mainHeader,
            loginData,
            hideHeader: false,
          })
          return
        }

        openViewReport(finalPayload)

      })
    }
  }
  const handleClick2 = () => {
    let url = URL.partyCreditLimitTransactionReport
    const urlData = URL.partyCreditLimitTransactionReportParams
    urlData.chk = loginData.BusCrsCheckSum
    urlData.intFromCityId = selSourceCity?.CityID
    urlData.intPartyId = selParty?.PartyID
    urlData.FromCity = selSourceCity?.CityName
    urlData.PartyName = selParty?.Party
    urlData.FromDate = fromDate.format('DD-MMM-YYYY')
    urlData.ToDate = toDate.format('DD-MMM-YYYY')
    urlData.intAllowExportToExcel = 1
    urlData.Mode = 5
    url = appendToUrl(url, urlData)
    window.open(url, '_blank')
  }
  const handleStateChange = (stateId) => {
    if (stateId !== 0) {
      const filteredCities = sourceCityList.filter((val) => val.StateID === stateId)
      setFilterSourceCityList(filteredCities)
      setSelSourceCity(filteredCities?.[0] || ' ')
    } else {
      setFilterSourceCityList(sourceCityList)
    }
  }
  function addDaysToDate(date, days) {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() + days)
    return newDate.toISOString().split('T')[0]
  }
  const selectedSourceCity = (obj) => {
    setSelSourceCity(obj)
  }
  return (
    <>
      <Item sx={{ padding: '0' }} className="reports">
        {isFromUrl && <style>{`.global-header { display: none; } #root { zoom: 1.2; }`}</style>}
        {!isFromUrl && <AcountingHeading reportName={reportName} />}
        <Box sx={{ ...sx.reportFlex, justifyContent: 'start', gap: isFromUrl ? '15px' : '10px' }}>
          {!isFromUrl && <>
            <Item sx={sx.itemsx}>
              <DropDownOA
                id={id.selectCompany}
                label={lb.select_company}
                defaultvalue={strCompanyName}
                disabled={true}
                minWidth="250px"
                width="300px"
              />
            </Item>
            <Item sx={sx.itemsx} className="disabled-wrapper">
              <Button variant="contained" disabled={true} style={{ ...sx.fullHeight, ...sx.novp }} className="btn btn-primary">
                GO
              </Button>
            </Item>
          </>}
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx} className="input--container bookingDatePicker">
            <Datepicker
              label={`From Booking Date`}
              id={id.creditSummaryFromDate}
              dateChange={(date) => {
                setFromDate(date)
                focusElemnt(id.toDate)
              }}
              startDate={'2022-01-01'}
              width='100%'
              endDate={addDaysToDate(moment().format('YYYY-MM-DD'), 0)}
            />
          </Item>
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx} className="input--container bookingDatePicker">
            <Datepicker
              label={'To Booking Date'}
              id={id.toDate}
              dateChange={(date) => {
                setToDate(date)
                focusElemnt(disableBtn ? id.creditSummarySplitButton : id.stateId)
              }}
              startDate={'2022-01-01'}
              width='100%'
              endDate={addDaysToDate(moment().format('YYYY-MM-DD'), 0)}
            />
          </Item>
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx}>
            <DropDownOA
              id={id.stateId}
              label={'Select State'}
              data={removeDuplicatesFromArray(stateList, 'StateID') || []}
              defaultvalue={selState?.StateName}
              idKey={`StateID`}
              dataKey={`StateName`}
              onSelect={(val) => {
                setSelState(val)
                handleStateChange(val.StateID)
              }}
              isObjArr={true}
              width={isFromUrl ? '100%' : '310px'}
              nextId={id.srcCity}
              prevId={id.toDate}
              resetFlag={resetFlag}
              disabled={disableBtn}
            />
          </Item>
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx}>
            <DropDownOA
              id={id.srcCity}
              label={'Select City'}
              data={removeDuplicatesFromArray(filterSourceCityList, 'CityID') || []}
              defaultvalue={selSourceCity?.CityName}
              idKey={`CityID`}
              dataKey={`CityName`}
              onSelect={(obj) => selectedSourceCity(obj)}
              isObjArr={true}
              searchPlaceholder={`Search By Report Type`}
              width={isFromUrl ? '100%' : '310px'}
              nextId={id.srcBranch}
              prevId={id.stateId}
              resetFlag={resetFlag}
              disabled={disableBtn}
            />
          </Item>
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx}>
            <DropDownOA
              id={id.srcBranch}
              label={'Select Party'}
              data={partyConfigTableData || []}
              defaultvalue={selParty?.Party || []}
              dataKey={`Party`}
              idKey={`PartyID`}
              onSelect={(val) => {
                setSelParty(val)
              }}
              isObjArr={true}
              searchPlaceholder={`Search By party`}
              width={isFromUrl ? '100%' : '310px'}
              nextId={id.summaryView}
              prevId={id.srcCity}
              resetFlag={resetFlag}
              disabled={disableBtn && AllowViewAllBranchOfCityReport == 0}
            />
          </Item>
          <Item sx={isFromUrl ? sx.itemsxGrow : sx.itemsx}>
            <DropDownOA
              id={id.summaryView}
              label={'Select View'}
              data={viewList || []}
              defaultvalue={selView?.name}
              idKey={`id`}
              dataKey={`name`}
              onSelect={(val) => {
                setSelView(val)
              }}
              isObjArr={true}
              searchPlaceholder={`Search By Report Type`}
              width={isFromUrl ? '100%' : '310px'}
              nextId={id.creditSummarySplitButton}
              prevId={id.srcBranch}
              resetFlag={resetFlag}
              disabled={disableBtn}
            />
          </Item>
          {isFromUrl ?
            <Button variant="contained" sx={{ width: '100%', height: '40px' }} className="btn btn-primary" onClick={() => handleClick1(true)} id1={id.creditSummarySplitButton}>
              DOWNLOAD PDF
            </Button> :
            <>
              <Item
                sx={sx.itemsx}
                onKeyDown={(e) => navigation3(e, id.creditSummaryFromDate, () => handleClick1())}
              >
                <SplitButton
                  options={['GENERATE NEW FORMAT', 'GENERATE OLD FORMAT']}                  
                  id1={id.creditSummarySplitButton}
                  prevID={disableBtn ? id.toDate : id.summaryView}
                  onClick1={handleClick1}
                  onClick2={handleClick2}
                />
              </Item>
              <Item
                sx={{ ...sx.itemsx }}
                onClick={() => {
                  setResetFlag(!resetFlag)
                }}
              >
                <RefreshSvg />
              </Item>
            </>}
        </Box>
      </Item>
    </>
  )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = {
  getOwnChildBranches,
  getBranchConfigOrEwbillinfo,
  getReportBranchList,
  getPartyConfigTableData,
  updateAlertError,
}
export default connect(mapStateToProps, mapDispatchToProps)(CreditSummaryReport)
