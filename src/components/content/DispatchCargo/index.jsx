import * as React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import '../../../App.css'
import '../../../css/modal.scss'
import TopSection from './TopSection'
import MiddleSection from './MiddleSection'
import BottomSection from './BottomSection'
import { modeAllPayments } from '../../common/paymentsMode'
import { getBranchListDispatch, updateDestCity, updateDestBrnch, updateAlert, getDashBoardData } from '../../../store/common/common_action'
import { GetDestCitiesWithCrossingBranch, getupdateDispatchItemList } from '../../../store/cargoDispatch/dispatch_actions'
import { API_CACHE_DURATION, consignmentTypeAll, dispatchDateModes } from '../../common/constants'
import Dashboard from '../../common/DashBoard'
import moment from 'moment/moment'
import { isEmpty } from '../../common/helper'
import { useAtom } from 'jotai'
import { destinationBranchAtom, destinationCityAtom, fetchBranchesAtom, godownDispatchAtom } from '../../common/jotaiState/dispatchStateAtoms'
import { companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import { JAIN_NEW } from '../../../helper/companyIdhardcode'
const DispatchCargo = ({
  data,
  updateDestCity,
  updateDestBrnch,
  getBranchListDispatch,
  getupdateDispatchItemList,
  updateAlert,
  getDashBoardData,
  GetDestCitiesWithCrossingBranch,
}) => {
  const { common } = data
  const { strtCity, strtBrnch, cityList, destBrnchList, loginData, dispatchDashboard } = common
  const { intUserID, intCompanyID } = loginData
  const [cityDest,setCityDest] = useAtom(destinationCityAtom)
  const [branchDest,setBranchDest] = useAtom(destinationBranchAtom)
  const [, fetchBranches] = useAtom(fetchBranchesAtom)
  const [companySettings] = useAtom(companySettingsAtom)
  const { AllowMultiCityDispatch } = companySettings
  const [destCity = { CityID: 0 }] = [...cityDest]
  const [state, setState] = useState({
    showListTable: false,
    showListAllTable: false,
    defaultValueForTop: false,
  })
  const [dashboardOpen, setDashboardOpen] = useState(true)
  const [allSelected, setAllselected] = useState({
    selectDestCity: 'All',
    selectDestBranch: 'All',
    selectBookingtype: 'All',
    selectconsignmentType: 'All',
    selectedButtonType: 'Booking',
  })
  const [dispatchDateMode, setDispatchDateMode] = useState(dispatchDateModes[0])
  const [pendingDate, setPendingDate] = useState(moment(new Date()))
  const [sourceCity, setSourceCity] = useState(strtCity)
  const [selectedConsignment, setSelectedConsignment] = useState(consignmentTypeAll)
  const [bookingType, setBookingType] = useState(modeAllPayments)
  const [allDataTopSection, setAllDataTopsection] = useState({
    dispatchDateMode,
    setDispatchDateMode,
    setPendingDate,
    setSourceCity,
    setBookingType,
    setSelectedConsignment,
    cityList: [],
  })
  const [allMiddleSectionData, setAllMiddleSectionData] = useState({
    dispatchDateMode,
    pendingDate,
    sourceCity,
    selectedConsignment,
    bookingType,
  })

  const handleAlert = (msg = false) => {
    if (!(msg instanceof Event)) {
      if (msg) {
        updateAlert({ show: true, msg })
      } else {
        updateAlert({ show: false, msg: '' })
      }
    }
  }
  useEffect(() => {
    setAllDataTopsection({ ...allDataTopSection, dispatchDateMode })
    setAllMiddleSectionData({ ...allMiddleSectionData, dispatchDateMode })
  }, [dispatchDateMode])
  useEffect(() => {
    setAllDataTopsection({ ...allDataTopSection, pendingDate })
    setAllMiddleSectionData({ ...allMiddleSectionData, pendingDate })
  }, [pendingDate])
  useEffect(() => {
    setAllMiddleSectionData({ ...allMiddleSectionData, sourceCity })
  }, [sourceCity])
  useEffect(() => {
    setAllMiddleSectionData({ ...allMiddleSectionData, selectedConsignment })
  }, [selectedConsignment])
  useEffect(() => {
    setAllMiddleSectionData({ ...allMiddleSectionData, bookingType })
  }, [bookingType])
  const [selectedData, setSelectedData] = useState([])
  const { showListTable } = state
  const [editDispatch, setEditDispatch] = useState(false)
  const [editDispatchData, setEditDispatchData] = useState()
  useEffect(() => {
    if (destCity?.CityID) {
      const data = {
        intCityID: destCity.CityID,
        intBookingBranchID: -1,
        intCompanyID,
        intUserID,
      }
      getBranchListDispatch(data, 2, true, API_CACHE_DURATION)
    }
  }, [destCity?.CityID])
  useEffect(() => {
    if (cityDest.length) {
      const data = {
        CityIDs: cityDest.map(a=>a.CityID).join('^'),
        intBookingBranchID: -1,
        intCompanyID,
        intUserID,
      }
      fetchBranches({ data, isMultiple: AllowMultiCityDispatch })
    }
  }, [cityDest])
  const [godownDispatch] = useAtom(godownDispatchAtom)
  useEffect(() => {
    if (strtCity?.CityID && cityDest && !godownDispatch) {
      const obj = {
        UserID: loginData.intUserID,
        CompanyID: loginData.intCompanyID,
        BranchID: loginData.intBranchID,
        FromCityID: strtCity?.CityID,
        ToCityID: cityDest?.[0]?.CityID,
      }
      GetDestCitiesWithCrossingBranch(obj)
    }
  }, [strtCity?.CityID, cityDest])

  useEffect(() => {
    if (destBrnchList.length) {
      updateDestBrnch(destBrnchList[0])
    }
  }, [destBrnchList])
  const getDispatchItemList = () => {
    const object = {
      intFromCityID: strtCity?.CityID,
      intFromBranchID: strtBrnch?.BranchID,
      strToCityIDs: branchDest.map(a=>a.CityID).join('^'),
      strToBranchIDs: branchDest.map(a=>a.BranchID).join('^'),
      intConsignmentType: selectedConsignment?.ConsignmentSubTypeID,
      isLRNoAddSearch: 0,
      isManualLRNo: 0,
      strLRNo: '',
      intDateMode: dispatchDateModes.indexOf(dispatchDateMode),
      intDateDD: pendingDate && dispatchDateMode === dispatchDateModes[2] ? pendingDate.date() : 0,
      intDateMM: pendingDate ? pendingDate.month() + 1 : 0,
      intDateYYYY: pendingDate ? pendingDate.year() : 0,
      intPaymentTypeID: bookingType.typeId || 0,
      //intSourceCityID: allMiddleSectionData?.sourceCity.CityID,
      intSourceCityID: 0,
      intCompanyID,
    }
    getupdateDispatchItemList(object)
    setSelectedData([])
  }
  useEffect(() => {
    setState({ ...state, defaultValueForTop: false })
  }, [])
  useEffect(() => {
    if (!isEmpty(loginData)) {
      getDashBoardData(loginData, 'D')
    }
  }, [loginData])

  return (
    <>
      <TopSection
        buttonId="bkbutton"
        setState={setState}
        selelectedData={allSelected}
        allDataTopSection={allDataTopSection}
        setSelectedData={setAllselected}
        defaultValueForTop={state.defaultValueForTop}
        editDispatch={editDispatch}
        setEditDispatch={setEditDispatch}
        getDispatchItemList={getDispatchItemList}
        editDispatchData={editDispatchData}
        setEditDispatchData={setEditDispatchData}
        setDashboardOpen={setDashboardOpen}
      />
      {dashboardOpen && showListTable === false && intCompanyID!==JAIN_NEW ? (
        <Dashboard setDashboardOpen={setDashboardOpen} Type="Dispatch" DashboardData={dispatchDashboard} handleAlert={handleAlert} />
      ) : (
        ''
      )}
      {showListTable ? (
        <MiddleSection
          details={allSelected}
          inputCheck={state.showListAllTable}
          selectedData={selectedData}
          setSelectedData={setSelectedData}
          allMiddleSectionData={allMiddleSectionData}
          editDispatch={editDispatch}
          setEditDispatch={setEditDispatch}
          editDispatchData={editDispatchData}
        />
      ) : (
        ''
      )}

      <BottomSection
        selelectedData={selectedData}
        setSelectedData={setSelectedData}
        allSelected={allSelected}
        allState={state}
        setAllState={setState}
        allDataTopSection={allSelected}
        setAllDataTopsection={setAllselected}
        destinationCityOp={allDataTopSection.SelectDestCity}
        // cancelEdit={cancelEdit}
        // setCancelEdit={setCancelEdit}
        handleAlert={handleAlert}
        editDispatch={editDispatch}
        setEditDispatch={setEditDispatch}
        editDispatchData={editDispatchData}
        setEditDispatchData={setEditDispatchData}
        inputCheck={state.showListAllTable}
        selectedConsignment={selectedConsignment}
        bookingType={bookingType}
        allMiddleSectionData={allMiddleSectionData}

      />
    </>
  )
}

const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
  updateDestCity,
  getBranchListDispatch,
  updateDestBrnch,
  getupdateDispatchItemList,
  updateAlert,
  getDashBoardData,
  GetDestCitiesWithCrossingBranch,
}

export default connect(mapStateToProps, mapDispatchToProps)(DispatchCargo)
