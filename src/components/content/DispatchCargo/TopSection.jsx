import { useEffect } from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import { Stack, Box, Grid, Checkbox } from '@mui/material'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import '../../../App.css'
import '../../../css/modal.scss'
import Modal from '../../common/modal'
import { GetActivityUI } from '../../activity'
import { useSearchParams } from 'react-router-dom'
import { Item } from '../../common/snippets'
import {
  getBranchList,
  updateBrnchList,
  updateSendCityList,
  updateStrtBrnch,
  updateStrtCity,
  updateModal,
  getAllStates,
  getVehicleListV2,
} from '../../../store/common/common_action'
import DropDownOA from '../../common/dropDownOA'
import { paymentModesWithAll } from '../../common/paymentsMode'
import {
  Select_Destination_City,
  Select_Destination_Branch,
  Consignment_Type,
  STATE,
  From_Booking_Date,
  To_Booking_Date,
  From_Receiving_Date,
  To_Receiving_Date,
  Payment_Type,
} from '../BranchTransfer/Lables'
import Datepicker from '../../common/datePicker'
import SearchIcon from '@mui/icons-material/Search'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { callAddFontNirmalaNormal } from '../BranchTransfer/fonts/Nirmala-normal'
import { callAddFontNirmalaBold } from '../BranchTransfer/fonts/Nirmala-bold'
import autoTable from 'jspdf-autotable'

import jsPDF from 'jspdf'
import moment from 'moment/moment'
import { Dispatch_From_Branch, Dispatch_From_City } from '../BranchTransferReceive/Lables'
import { Pending_Dispatch_Date, SOURCE_CITY } from '../../common/labels/dispatchLabel'
import {
  API_CACHE_DURATION,
  consignmentTypeAll,
  dispatchDateModes,
  monthList,
  PARENT_COMPANY_MODE,
  SEL_DESTINATION_CITY,
  SEL_STARTING_BRANCH,
  SEL_STARTING_CITY,
  urls,
} from '../../common/constants'
import DropDown from '../../common/dropDown'
import { checkinReport } from '../../../store/cargoDispatch/dispatch_actions'
import { GetLuggageToDispatchCheckingReport } from '../../common/apiRequests/dispatchApiRequests'
import {  formatDate2, formatDate3, getLocalData, isEmpty, navigation3 } from '../../common/helper'
import AppsIcon from '@mui/icons-material/Apps'
import ManageColumns from '../../common/ManageColumnsUI'
import { checkingReportcolumnDefs } from './dispatchConstant'
import { useAtom, useSetAtom } from 'jotai'
import { DispatchBranchListAtom, crossingBranchAtom, crossingCityAtom, destinationBranchAtom, destinationCityAtom, godownDispatchAtom } from '../../common/jotaiState/dispatchStateAtoms'
import DropDownMultiSelectV2 from '../../common/dropDownMultiSelectV2'
import { bookingCityListAtom, CargoRoleRightsAtom, cityListAtom, companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import { GUJRAT_COMPANY_ID } from '../../../helper/companyIdhardcode'
import { GetRequest, GetRequestCachedV3 } from '../../common/api'
import { alertAtom, globalLoaderAtom } from '../../common/jotaiState/globalStateAtoms'

const TopSection = ({
  data,
  setState,
  updateSendCityList,
  updateStrtCity,
  updateBrnchList,
  updateStrtBrnch,
  getBranchList,
  updateModal,
  getAllStates,
  checkinReport,
  selelectedData,
  setSelectedData,
  allDataTopSection,
  editDispatch,
  getDispatchItemList,
  getVehicleListV2,
  setDashboardOpen,
}) => {
  const [searchParams] = useSearchParams()
  const [cargoRoleRights] = useAtom(CargoRoleRightsAtom)
  const [, setCrossingCity] = useAtom(crossingCityAtom)
  const [, setCrossingBranch] = useAtom(crossingBranchAtom)
  const { Table1 = [] } = cargoRoleRights
  const [CargoRights = {}] = Table1
  const { AllowDispatchGodown } = CargoRights
  const { common } = data
  const { parentCompnayData, companyBookingPermission } = { ...common }
  const OwnparentCompnayData = parentCompnayData.length ? parentCompnayData[PARENT_COMPANY_MODE] : {}
  const { ParentCompanyID } = OwnparentCompnayData
  const {
    showModal,
    modalType,
    strtCity,
    loginData,
    brnchList,
    strtBrnch,
    cnsgnmntTypes,
    citiesBranchList,
    allStates,
    checkingReport,
  } = { ...common }
  const [cityDest, setCityDest] = useAtom(destinationCityAtom)
  const [branchDest, setBranchDest] = useAtom(destinationBranchAtom)
  const [, setAlert] = useAtom(alertAtom)
  const [branchListA] = useAtom(DispatchBranchListAtom)
  const [companySettings] = useAtom(companySettingsAtom)
  const [cityList] = useAtom(cityListAtom)
  const [cityListV2] = useAtom(bookingCityListAtom)
  const { AllowMultiCityDispatch } = companySettings
  const UseToPayAsCOD=companySettings?.UseToPayAsCOD
  const { intCompanyID ,intUserID,intBranchID} = { ...loginData }
  const [destCityList,setDestCityList]=useState([])
  const [destCity = { CityID: 0 }] = [...cityDest]
  const [destinationBranchList, setDestinationBranchList] = useState([])
  const setLoader = useSetAtom(globalLoaderAtom)
  //for active class
  const [activeClass, setActiveClass] = useState({
    BkTransfer: false,
    delTransfer: false,
    bkButton: false,
    selectDestBranchActive: 1,
    whichbtnClick: '',
  })
  const [showmanageColoum, setShowManageColoumn] = useState(false)
  const [managedColumns, setManagedColumns] = useState()
  const { BkTransfer, delTransfer, bkButton, selectDestBranchActive, whichbtnClick } = activeClass
  const monthListData = monthList()
  //api data
  const [apiData, setApiData] = useState({
    senCNnST: '',
    isScUpdated: false,
  })
  const [allCities, setAllCities] = useState([])
  const [pdfData, setPdfData] = useState([])
  const [selectAll, setSelectAll] = useState(false)
  const { senCNnST, isScUpdated, AllState } = apiData
  const [godownDispatch, setGodownDispatch] = useAtom(godownDispatchAtom)

  // All states
  const [allState, setAllState] = useState({
    dateCheckBox: null,
    bookRadioChacked: null,
    ReceivRadioChacked: null,
    cities: [],
    citiesselectBranches: [],
    citiesselectedBranches: [],
    selectDestBranch: null,
    selectedState: null,
    searchValue: '',
    allSortedState: null,
    selectedCities: [],
    transferFor: '',
  })
  const {
    dateCheckBox,
    ReceivRadioChacked,
    bookRadioChacked,
    cities,
    citiesselectBranches,
    citiesselectedBranches,
    selectDestBranch,
    selectedState,
    searchValue,
    allSortedState,
    selectedCities,
    transferFor,
  } = allState
  const [load, setLoad] = useState(false)
  const [generatePDF, setGeneratePDF] = useState(false)
  const [date, setDate] = useState({
    fromdt: null,
    todt: null,
  })
  const { fromdt, todt } = date
  const [successModal, setSuccessModal] = useState({
    CHECKINGREPORT: { id: 'CHECKINGREPORT', lrListLabel: 'Checking Report Popup Model', isSaved: false },
    CHECKINGREPORTPrint: { id: 'CHECKINGREPORTPrint', lrListLabel: 'Checking Report Print Popup Model', isSaved: false },
  })
  const [destCityListData,setDestCityListData]=useState([])
  //get numeric months
  function getNumericMonth(monthAbbr) {
    return String(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthAbbr) + 1).padStart(
      2,
      '0'
    )
  }
  const onSaveColumns = (item) => {
    setManagedColumns(item)
    localStorage.setItem('checkinReportManageColumn', JSON.stringify(item))
  }
    useEffect(() => {
      if (branchListA.length && ParentCompanyID > 0 && !isEmpty(companyBookingPermission) && !isEmpty(companySettings)) {
        const branchPermisson = companyBookingPermission?.Table1.filter(
          (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
        )
        const HasOwnBookingRestricted = companySettings?.HasOwnBookingRestricted
        let filteredBranches = branchListA.filter((brnch) => brnch.CargoHasDelivery === 1)
        let IsSharedChildCompany = 0
        if (HasOwnBookingRestricted === 1) {
          filteredBranches = filteredBranches.filter((brnch) => brnch.CompanyID !== intCompanyID)
        }
        if (ParentCompanyID === GUJRAT_COMPANY_ID) {
          if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany
          if (IsSharedChildCompany === 0) {
            filteredBranches = filteredBranches.filter((brnch) => brnch.CargoHasDelivery_GT === 1)
          } else if (IsSharedChildCompany === 1) {
            filteredBranches = filteredBranches.filter((brnch) => brnch.IsOwnChildCompanyDel_GT === 1)
          }
        }
        
        setDestinationBranchList(filteredBranches)
      } else {
        setDestinationBranchList(branchListA)
      }
    }, [JSON.stringify(branchListA)])
  // All UseEffect
  const handleDestCuty = () => {
    const object = {
      UserID: loginData?.intUserID,
      CompanyID: loginData?.intCompanyID,
      StateID: 0,
      branchID: loginData?.intBranchID,
      LoginCityID:loginData?.intBranchCityID
    }
    setLoader(true)
    GetRequest(urls.getDispacthedCities, object)
      .then((res) => {
        if (!Array.isArray(res.Data.Table) || res.Data.Table.length === 0) {
          throw new Error('No Data Found')
        }
        setDestCityListData(res.Data.Table)
      })
      .catch((err) => {
        setDestCityListData([])
        setAlert({ show: true, msg: err.message, nextId: '' })
      })
      .finally(() => {
        setLoader(false)
      })
  }
  useEffect(() => {
    if (!isEmpty(loginData)) {
      handleDestCuty()
    }
  }, [loginData])
  useEffect(() => {
    if(godownDispatch){
      setCityDest(cityList.filter((el)=>el.CityID === loginData?.intBranchCityID))
      setDestinationBranchList(branchListA)
      setBranchDest(branchListA.filter((el)=>el.BranchID === loginData?.intBranchID))
    }
  }, [godownDispatch,destinationBranchList])
  useEffect(() => {
    const updateColumnDetails = async () => {
      try {
        const localBrnhTransfCol = await getLocalData('checkinReportManageColumn')
        // setManagedColumns(localBrnhTransfCol || checkingReportcolumnDefs)
        setManagedColumns(
          localBrnhTransfCol ||
          (loginData?.intCompanyID === 406
            ? checkingReportcolumnDefs
              .filter((val) => val.id !== 10 && val.id !== 11) // Remove Source Branch and Dest. Branch
              .map((val) =>
                val.id === 9
                  ? { ...val, header: 'Freight Amount', exportHead: 'Freight Amount', field: 'NetAmount' }
                  : val
              )
            : checkingReportcolumnDefs)
        );
      } catch (error) {
        // setManagedColumns(checkingReportcolumnDefs)
        setManagedColumns(
          // localBrnhTransfCol ||
          (loginData?.intCompanyID === 406
            ? checkingReportcolumnDefs
              .filter((val) => val.id !== 10 && val.id !== 11) // Remove Source Branch and Dest. Branch
              .map((val) =>
                val.id === 9
                  ? { ...val, header: 'Freight Amount', exportHead: 'Freight Amount', field: 'NetAmount' }
                  : val
              )
            : checkingReportcolumnDefs)
        );
        console.error(error)
      }
    }
    updateColumnDetails()
  }, [])
  useEffect(() => {
    const arry = cityListV2?.map((val) => ({ ...val, checked: false }))
    setAllCities(arry)
  }, [cityListV2])
  useEffect(() => {
    const todayDate = new Date().toString().split(' ')
    const year = todayDate[3]
    const day = todayDate[2]
    const month = getNumericMonth(todayDate[1])
    const currentDate = `${year}-${month}-${day}`
    const today = `${day}-${month}-${year}`
    setDate({ ...date, fromdt: currentDate, todt: currentDate })
  }, [])
  const getCitiesBranchList = (intCityID = 0,) => {
    setLoader(true)
    const data = {
      intUserID: loginData.intUserID,
      intCompanyID: loginData.intCompanyID,
      intCityID: intCityID,
      intBookingBranchID: -1,
    }
    GetRequestCachedV3(urls.getBranchList, data, true, API_CACHE_DURATION)
      .then((res) => {
        if (res.status !== 'Success') {
          throw new Error(res?.ErrMessage || 'Request Failed')
        }
        if (!Array.isArray(res.Data.Table) || res.Data.Table.length === 0) {
          throw new Error('No Data Found')
        }
        let citiesBranchListFiltered = res.Data.Table.filter(({ BranchID }) => BranchID != loginData.intBranchID)
        const data = citiesselectBranches.concat(citiesBranchListFiltered)
        setAllState({ ...allState, citiesselectBranches: data })
      })
      .catch((err) => {
        setAlert({ show: true, msg: err.message, nextId: '' })
      })
      .finally(() => {
        setLoader(false)
      })
  }

  useEffect(() => {
    if (loginData) {
      getAllStates(loginData)

      updateSendCityList()
      setActiveClass({ ...activeClass, BkTransfer: true })
      document.getElementById('selectDC').focus()
    }
  }, [loginData])

  useEffect(() => {
    const { Table: tableData = [] } = allStates
    const allStateSet = new Set(cityListV2.map((ele) => ele.StateID))
    const uniqueStates = tableData
      .filter((ele) => allStateSet.has(ele.StateID))
      .reduce(
        (acc, ele) => {
          if (!acc.set.has(ele.StateID)) {
            acc.set.add(ele.StateID)
            acc.array.push(ele)
          }
          return acc
        },
        { set: new Set(), array: [] }
      ).array
    const allSortedState = uniqueStates?.sort((a, b) => a.StateName.localeCompare(b.StateName))
    const selectedState = allSortedState ? allSortedState[0] : null
    let cities = []
    if (selectedState) {
      cities = allCities.filter((val) => val.StateID === selectedState?.StateID)
    }
    setAllState({ ...allState, allSortedState, selectedState, cities })
  }, [allStates, successModal.CHECKINGREPORT.id === modalType])

  //after
  useEffect(() => {
    if (selelectedData.selectDestCity?.CityID) {
      getBranchList(loginData, selelectedData.selectDestCity?.CityID, 2, true, API_CACHE_DURATION)
    }
  }, [selelectedData.selectDestCity?.CityID])

  useEffect(() => {
    if (cityList.length > 0) {
      const sC = cityList?.find(({ CityID }) => CityID == loginData.intBranchCityID)
      if (sC) {
        updateStrtCity(sC)
        if (!isScUpdated) {
          setApiData({ ...apiData, senCNnST: destCity.CityName + `, ${destCity.StateName}`, isScUpdated: true })
        }
        setApiData({ ...apiData, senCNnST: sC.CityName + `, ${sC.StateName}` })
      }
    }
  }, [cityList])

  useEffect(() => {
    if (brnchList.length > 0) {
      updateStrtBrnch(brnchList.find(({ BranchID }) => BranchID == loginData.intBranchID) || {})
      updateBrnchList(brnchList, 1)
    }
  }, [brnchList])
  useEffect(() => {
    if (showModal) {
      setSelectAll(false);
    }
  }, [showModal]);
  const GroupData = (array) => {
    var newData = {}
    array.forEach((item) => {
      if (!(item['ToBranch'] in newData)) {
        newData[item['ToBranch']] = []
      }
      newData[item['ToBranch']].push({
        FormattedLRNo: item['FormattedLRNo'],
        IsShortReceived: item['IsShortReceived'],
        ActualWeight: item['ActualWeight'],
        BookingDate: formatDate3(item['BookingDate']),
        FromBranch: item['FromBranch'],
        FromCity: item['FromCity'],
        FromCityCode: item['FromCityCode'],
        MOPName: item['MOPName'],
        Quantity: item['Quantity'],
        RecName: item['RecName'],
        Sender: item['Sender'],
        ToCity: item['ToCity'],
        ToCityCode: item['ToCityCode'],
        ToBranch: item['ToBranch'],
        NetAmount: item['NetAmount'],
      })
    })

    let quantityTotal = 0
    let actualweightTotal = 0
    let NetAmountTotal = 0

    Object.keys(newData).map((val) => {
      newData[val].forEach((val) => {
        quantityTotal += Number(val.Quantity)
        actualweightTotal += Number(val.ActualWeight)
        NetAmountTotal += Number(val.NetAmount)
      })
      newData[val].push({
        branchTotalRow: true,
        FormattedLRNo: `Total`,
        Quantity: Number(quantityTotal),
        ActualWeight: Number(actualweightTotal),
        NetAmount: Number(NetAmountTotal).toFixed(2),
        grossTotal: Number(NetAmountTotal).toFixed(2),
      })
      newData[val].unshift({
        cityRow: true,
        FormattedLRNo: `City Name:` + newData[val][0].ToCity,
        ActualWeight: ` Destination Branch Name : ` + newData[val][0].ToBranch,
      })
      quantityTotal = 0
      actualweightTotal = 0
      NetAmountTotal = 0
    })
    const mainData = { ...newData }
    let bodyData = []
    Object.keys(mainData)?.map((item) => {
      const data = [...bodyData]
      bodyData = [...data, ...mainData[item]]
    })
    return bodyData
  }
  const CityWiseGroupData = (array) => {
    if (array.length >= 1) {
      var newData = {};
      array?.forEach((item) => {
        if (!(item['ToCity'] in newData)) {
          newData[item['ToCity']] = [];
        }
        newData[item['ToCity']].push({
          FormattedLRNo: item['FormattedLRNo'],
          IsShortReceived: item['IsShortReceived'],
          ActualWeight: item['ActualWeight'],
          BookingDate: item['BookingDate'],
          FromBranch: item['FromBranch'],
          FromCity: item['FromCity'],
          FromCityCode: item['FromCityCode'],
          MOPName: item['MOPName'],
          Quantity: item['Quantity'],
          RecName: item['RecName'],
          Sender: item['Sender'],
          ToCity: item['ToCity'],
          ToCityCode: item['ToCityCode'],
          ToBranch: item['ToBranch'],
          ...(loginData?.intCompanyID === 406
            ? { NetAmount: item['Freight'] }  // Change NetAmount to Freight
            : { NetAmount: item['NetAmount'] }) // Keep NetAmount otherwise
        });
      });

      let data = [];
      let quantityTotal = 0;
      let actualweightTotal = 0;
      let totalAmount = 0;

      Object.keys(newData)?.forEach((val) => {
        const arr = GroupData(newData[val]);
        const dataFilter = arr?.filter((item) => item.branchTotalRow);
        dataFilter?.forEach((val) => {
          quantityTotal += Number(val.Quantity);
          actualweightTotal += Number(val.ActualWeight);
          totalAmount += Number(val.NetAmount);
        });

        arr.push({
          cityTotalRow: true,
          FormattedLRNo: `City: ${newData[val][0].ToCity} `,
          Quantity: quantityTotal,
          ActualWeight: actualweightTotal,
          NetAmount: totalAmount
        });

        quantityTotal = 0;
        actualweightTotal = 0;
        totalAmount = 0;
        data = [...data, ...arr];
      });

      const totalData = data?.filter((item) => item.cityTotalRow);
      let TotalquantityTotal = 0;
      let TotalNetAmount = 0;
      let TotalactualweightTotal = 0;

      totalData.forEach((item) => (TotalquantityTotal += Number(item?.Quantity)));
      totalData.forEach((item) => (TotalNetAmount += Number(item?.ActualWeight)));
      totalData.forEach((item) => (TotalactualweightTotal += Number(item?.NetAmount)));

      data.push({
        FormattedLRNo: 'Grand Total',
        Quantity: TotalquantityTotal,
        ActualWeight: TotalNetAmount,
        NetAmount: TotalactualweightTotal,
        totalRow: true
      });
      setPdfData(data);
    } else {
      setPdfData([]);
    }
  };

  useEffect(() => {
    if (checkingReport.status === 'Success') {
      CityWiseGroupData(checkingReport?.Data?.Table)
    }
  }, [checkingReport])
  //for all onClick
  const handleActive = (id, e) => {
    switch (id) {
      case 'showlist':
        getDispatchItemList()
        setState({ showListTable: true, showListAllTable: false })

        break
      case 'CHECKINGREPORT':
        const todayDate = new Date().toString().split(' ')
        const year = todayDate[3]
        const day = todayDate[2]
        const month = getNumericMonth(todayDate[1])
        const currentDate = `${year}-${month}-${day}`
        setDate({ ...date, fromdt: currentDate, todt: currentDate })
        const array = allCities?.map((val) => ({ ...val, checked: false }))
        setAllCities(array)
        setAllState({ ...allState, citiesselectedBranches: [], citiesBranchList: [], selectedCities: [], citiesselectBranches: [] })
        updateModal(true, 'CHECKINGREPORT')
        break
      case 'showListAll':
        getDispatchItemList()
        setState({ showListTable: true, showListAllTable: true })
        break
      case 'LeftIcon':
        if (selectDestBranch !== null) {
          const leftBranch = citiesselectBranches.filter((val) => val.BranchID !== selectDestBranch.BranchID)
          citiesselectedBranches.unshift(selectDestBranch)
          setAllState({ ...allState, citiesselectBranches: leftBranch, selectDestBranch: null })
          setActiveClass({ ...activeClass, selectDestBranchActive: null })
        }

        break
      case 'RightIcon':
        if (selectDestBranch !== null) {
          const RightBranch = citiesselectedBranches.filter((val) => val.BranchID !== selectDestBranch.BranchID)
          citiesselectBranches.unshift(selectDestBranch)
          setAllState({ ...allState, citiesselectedBranches: RightBranch, selectDestBranch: null })
          setActiveClass({ ...activeClass, selectDestBranchActive: null })
        }

        break
      case 'citiesBranch':
        setAllState({ ...allState, selectDestBranch: e })
        setActiveClass({ ...activeClass, selectDestBranchActive: e.BranchID })
        break
      case 'citiesSelBranch':
        setAllState({ ...allState, selectDestBranch: e })
        setActiveClass({ ...activeClass, selectDestBranchActive: e.BranchID })
        break
      case 'Generate':
        setAllState({ ...allState, selectedState: {} })
        setLoad(false)
        setGeneratePDF(false)
        const brnch = citiesselectedBranches.map((val) => val.BranchID)
        const selbrnch = brnch.join('^').toString()

        const data = GetLuggageToDispatchCheckingReport
        data.intFromCityID = strtCity?.CityID
        data.intFromBranchID = strtBrnch.BranchID
        data.strToCityIDs = 0
        data.strToBranchIDs = selbrnch
        data.intCompanyID = loginData.intCompanyID
        data.isDtWise = dateCheckBox === true ? 1 : 0
        data.isbkgDtwise = bookRadioChacked === true ? 1 : 0
        data.fromdt = fromdt
        data.todt = todt

        checkinReport(data)
        updateModal(true, 'CHECKINGREPORTPrint')
        break
      case 'GeneratePrint':
        printClick()
        break
      case 'GeneratePrintClose':
        updateModal(false, 'CHECKINGREPORTPrint')
        break
      default:
        break
    }
  }
  const printClick = () => {
    setLoad(true)
    setGeneratePDF(true)
    jsPDF.API.events.push(['addFonts', callAddFontNirmalaBold])
    jsPDF.API.events.push(['addFonts', callAddFontNirmalaNormal])
    const HeaderColumn = [
      {
        headerName: 'From Date',
        exportHead: 'From Date',
        field: 'FromDate',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'To Date',
        exportHead: 'To Date',
        field: 'ToDate',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Report For',
        exportHead: 'Report For',
        field: 'ReportFor',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Cities',
        exportHead: 'Cities',
        field: 'cities',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: ' Branches',
        exportHead: ' Branches',
        field: 'branch',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
    ]
    const secondColumn = [
      {
        headerName: 'City Name',
        exportHead: 'City Name',
        field: 'ToCity',
        xlCol: { dataType: 'number', dataFormatter: null },
      },
      {
        headerName: 'Quantity',
        exportHead: 'Unit',
        field: 'Quantity',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Actual Weight',
        exportHead: 'Actual Weight',
        field: 'ActualWeight',
        xlCol: { dataType: 'quantity', dataFormatter: null },
      },

      {
        headerName: 'Net Amount',
        exportHead: 'Net Amount',
        field: 'NetAmount',
        xlCol: { dataType: 'quantity', dataFormatter: null },
      },
    ]
    const HeaderData = [
      {
        FromDate: dateCheckBox == true ? formatDate2(fromdt) : 'All',
        ToDate: dateCheckBox == true ? formatDate2(todt) : 'All',
        cities: selectedCities?.length == 1 ? selectedCities[0]?.CityName : 'Multiple Cities',
        branch: citiesselectedBranches.length == 1 ? citiesselectedBranches[0]?.BranchName : 'Multiple Branches',
        ReportFor: transferFor === '' || dateCheckBox == false ? 'All' : transferFor,
      },
    ]

    const HeaderColumns = HeaderColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const cityWise = secondColumn.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    })
    const pdfColumns = managedColumns
      .filter((item) => item.isSelected)
      .map((col) => ({ header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }))
    const doc = new jsPDF()

    doc.setTextColor(40)
    doc.addImage('/images/logo-66.png', 'JPEG', 5, 9, 7, 7)
    doc.setFontSize(11)
    doc.setTextColor(16, 79, 162)
    doc.text('Cargo System', 15, 14)
    doc.setDrawColor(16, 79, 162)
    doc.setLineWidth(0.4)
    doc.line(46, 11, 46, 15)

    doc.setFontSize(11)
    doc.setTextColor(16, 79, 162)
    doc.text(`Check-in Report for Dispatch`, 48, 14)
    doc.setFontSize(10).setFont(undefined, 'bold')
    doc.setTextColor(0, 0, 0)
    doc.text('Company Name : ', 130, 14)
    doc.setFontSize(9).setFont(undefined, 'normal')
    doc.text(loginData?.strCompanyName, 160, 14)

    doc.autoTableSetDefaults({
      headStyles: { fontSize: 6, width: 'auto', halign: 'left', fillColor: [30, 89, 167] },
    })

    doc.setProperties({
      title: `Dispatch.pdf`,
      subject: 'Dispatch Summary Report',
      author: 'Maven Tech Labs Pvt. Ltd.',
      keywords: 'maven tech, Cargo system, Dispatch',
      creator: 'MTLPL',
    })

    autoTable(doc, {
      margin: { top: 19, left: 5, right: 5, bottom: 5 },
      alternateRowStyles: {
        fillColor: [255, 255, 255],
      },
      columns: HeaderColumns,
      body: HeaderData,
      columnStyles: {
        0: { halign: 'left', font: 'Nirmala', fontSize: 8 },
        1: { fontSize: 8, font: 'Nirmala', halign: 'left' },
        2: { fontSize: 8, font: 'Nirmala', halign: 'left' },
        3: { fontSize: 8, font: 'Nirmala', halign: 'left' },
        4: { fontSize: 8, font: 'Nirmala', halign: 'left' },
      },
      theme: 'grid',
      headStyles: {
        fillColor: [30, 89, 167],
      },
    })

    const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
      const doc = data.doc

      // Footer
      var pageSize = doc.internal.pageSize
      var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
      var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()
      doc.setDrawColor(0, 0, 0)
      doc.setLineWidth(0.2)
      doc.line(0, pageHeight - 7, pageWidth, pageHeight - 7)
      var str = 'Page : ' + doc.internal.getNumberOfPages()
      if (typeof doc.putTotalPages === 'function') {
        str = str + ' of ' + totalPagesExp
      }
      doc.setFontSize(9)
      doc.text(str, 5 + 260, pageHeight - 2)
      doc.setFont('Nirmala', 'normal')
      doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 5, pageHeight - 2)
      doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, 5 + 150, pageHeight - 2)
    }

    let drawCell = function (data) {
      const pdoc = data.doc
      var rows = data.table.body

      rows.map((val) => {
        if (val.raw?.cityRow) {
          Object.keys(val.cells).forEach((cellIndex) => {
            if (
              val.cells.RecName === undefined &&
              val.cells.Sender === undefined &&
              val.cells.NetAmount === undefined &&
              val.cells.ToBranch === undefined &&
              val.cells.FromBranch === undefined
            ) {
              if (val.cells[cellIndex]?.raw?.includes('Branch Name')) {
                val.cells[cellIndex].colSpan = 4
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
              if (val.cells[cellIndex]?.raw?.includes('City Name')) {
                val.cells[cellIndex].colSpan = 3
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
            } else if (val.cells.RecName === undefined && val.cells.Sender === undefined) {
              if (val.cells[cellIndex]?.raw?.includes('Branch Name')) {
                val.cells[cellIndex].colSpan = 7
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
              if (val.cells[cellIndex]?.raw?.includes('City Name')) {
                val.cells[cellIndex].colSpan = 3
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
            } else if (val.cells.RecName === undefined || val.cells.Sender === undefined) {
              if (val.cells[cellIndex]?.raw?.includes('Branch Name')) {
                val.cells[cellIndex].colSpan = 8
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
              if (val.cells[cellIndex]?.raw?.includes('City Name')) {
                val.cells[cellIndex].colSpan = 4
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
            } else {
              if (val.cells[cellIndex]?.raw?.includes('Branch Name')) {
                val.cells[cellIndex].colSpan = 7
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
              if (val.cells[cellIndex]?.raw?.includes('City Name')) {
                val.cells[cellIndex].colSpan = 5
                val.cells[cellIndex].styles.font = 'Nirmala'
                val.cells[cellIndex].styles.fontStyle = 'bold'
                val.cells[cellIndex].styles.fontSize = 7
                val.cells[cellIndex].styles.fillColor = [244, 250, 254]
                val.cells[cellIndex].styles.halign = 'left'
              }
            }
          })
        } else if (val.raw?.totalRow || val.raw?.cityTotalRow || val.raw?.branchTotalRow) {
          Object.keys(val.cells).forEach((cellIndex) => {
            val.cells[cellIndex].styles.font = 'Nirmala'
            val.cells[cellIndex].styles.fillColor = [208, 220, 238] // Set background color
            val.cells[cellIndex].styles.fontSize = 7
            val.cells[cellIndex].styles.halign = 'right'
            val.cells[cellIndex].styles.fontStyle = 'bold'
          })
        }
      })
    }

    var totalPagesExp = '{total_pages_count_string}'

    autoTable(doc, {
      margin: { top: 19, left: 5, right: 5, bottom: 5 },
      // alternateRowStyles: {
      //   fillColor: [255, 255, 255],
      //   0: { colspan: 8, minRowWidth: 60 },
      // },
      columns: pdfColumns,
      body: pdfData,
      columnStyles: {
        0: { halign: 'left', minCellWidth: 2, font: 'Nirmala', fontSize: 7 },
        1: { fontSize: 7, minCellWidth: 10, font: 'Nirmala', halign: 'right' },
        2: { minCellWidth: 12, fontSize: 7, font: 'Nirmala', halign: 'left' },
        3: { halign: 'left', minCellWidth: 12, font: 'Nirmala', fontSize: 7 },
        4: { halign: 'left', minCellWidth: 14, font: 'Nirmala', fontSize: 7 },
        5: { fontSize: 7, minCellWidth: 12, font: 'Nirmala', halign: 'right' },
        6: { minCellWidth: 15, fontSize: 7, font: 'Nirmala', halign: 'left' },
        7: { minCellWidth: 16, fontSize: 7, font: 'Nirmala', halign: 'left' },
        8: { minCellWidth: 15, fontSize: 7, font: 'Nirmala', halign: 'left' },
        9: { fontSize: 7, minCellWidth: 12, font: 'Nirmala', halign: 'right' },
        10: { fontSize: 7, font: 'Nirmala', minCellWidth: 29, halign: 'left' },
        11: { halign: 'left', minCellWidth: 23, font: 'Nirmala', fontSize: 7 },
      },
      theme: 'grid',
      headStyles: {
        fillColor: [30, 89, 167],
      },
      didParseCell: (data) => {
        drawCell(data)
      },
      didDrawPage: function (data) {
        jsPdfHeaderFooter(data, loginData, totalPagesExp)
      },
    })

    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }
    setTimeout(() => {
      setGeneratePDF(false)
      const outputElement = document.getElementById('output')
      const pdfUrl = doc.output('bloburl')
      document.getElementById('output').data = pdfUrl
      // document.getElementById('output').data = doc.output('datauristring', 'printGenerate.pdf')
      outputElement.width = '1230'
    }, 2000)
  }
  // for all onFocus

  const PopupClose = () => {
    updateModal(false)
  }

  //for all onKeyDown
  const onKeyDownn = (e) => {
    if (e.key === 'Escape') {
      document.getElementById('selectCT').focus()
    } else if (e.key === 'Enter') {
      setState({ showListTable: true })
      document.getElementById('TrToBranch').focus()
    }
  }
  //for All Onchange
  const onChange = (e, id) => {
    switch (id) {
      case 'DateWise':
        setAllState({ ...allState, dateCheckBox: e.target.checked })
        break
      case 'BookingDate':
        setAllState({ ...allState, bookRadioChacked: e.target.checked, ReceivRadioChacked: false, transferFor: e.target.name })
        break
      case 'ReceiveDate':
        setAllState({ ...allState, ReceivRadioChacked: e.target.checked, bookRadioChacked: false, transferFor: e.target.name })
        break
      case 'cities':
        if (e.target.checked == true) {
          allCities.map((val) => (val.CityID === Number(e.target.id) ? (val.checked = true) : ''))
          cities.map((val) => (val.CityID === Number(e.target.id) ? (val.checked = true) : ''))
          const selcity = cities.filter((val) => val.CityName === e.target.value)
          const city = [...selectedCities, ...selcity]
          setAllState({ ...allState, selectedCities: city })
          getCitiesBranchList(e.target.id)
        } else {
          allCities.map((val) => (val.CityID === Number(e.target.id) ? (val.checked = false) : ''))
          cities.map((val) => (val.CityID === Number(e.target.id) ? (val.checked = false) : ''))
          const selectBranch = citiesselectBranches.filter((val) => val.CityID != e.target.id)
          const selcity = selectedCities.filter((val) => val.CityName !== e.target.value)

          setAllState({ ...allState, citiesselectBranches: selectBranch, selectedCities: selcity })
        }

        break
      case 'serchCities':
        setAllState({ ...allState, searchValue: e.target.value })
        break
      case 'firstDate':
        const Todate = e._d.toString().split(' ')
        const year = Todate[3]
        const day = Todate[2]
        const month = getNumericMonth(e._d.toString().split(' ')[1])
        const currentDate = `${year}-${month}-${day}`
        setDate({ ...date, fromdt: currentDate })

        break
      case 'secondDate':
        const Todate2 = e._d.toString().split(' ')
        const year2 = Todate2[3]
        const day2 = Todate2[2]
        const month2 = getNumericMonth(e._d.toString().split(' ')[1])
        const currentDate2 = `${year2}-${month2}-${day2}`
        setDate({ ...date, todt: currentDate2 })

        break
      default:
        break
    }
  }
  //All Popup
  const [allBranches, setAllBranches] = useState(citiesselectBranches); // State for all branches

  const handleSelectAll = (e) => {
    setSelectAll(e.target.checked);
    if (e.target.checked) {
      // Move all branches to the selected list
      setAllState((prevState) => ({
        ...prevState,
        citiesselectedBranches: [...citiesselectBranches], // Move all to selected
        citiesselectBranches: [], // Clear the left side
      }));
    } else {
      // If unchecking, restore the selected branches back to the left side
      setAllState((prevState) => ({
        ...prevState,
        citiesselectedBranches: [], // Clear the selected
        citiesselectBranches: [...allBranches, ...prevState.citiesselectedBranches], // Restore the left side
      }));
    }
  };

  // Update the state when citiesselectBranches changes
  useEffect(() => {
    setAllBranches(citiesselectBranches);
  }, [citiesselectBranches])
  useEffect(() => {
    if (branchDest.length && !godownDispatch) {
      getVehicleListV2({
        intCompanyID: loginData.intCompanyID,
        intFromCityID: branchDest.length === 1 ? branchDest[0].BranchID : 0,
        intToCityID: 0,
        intMode: branchDest.length === 1 ? 400 : 700,
        ToCityIDs: branchDest.length === 1 ? '' : branchDest.map((item) => item.CityID).join('^'),
        ToBranchIDs: branchDest.length === 1 ? '' : branchDest.map((item) => item.BranchID).join('^'),
      })
    }
  }, [branchDest])
  useEffect(() => {
    if (strtCity.CityID) {
      const OthercityList = cityList.filter(({ CityID }) => strtCity.CityID !== CityID)
      setDestCityList(OthercityList)
    }
  }, [cityList, strtCity])
  const CheckingReport = (isRecve = false) => {
    return (
      <Modal headTxt={`Show Consignment in My Branch`} width={'920px'} updateModal={updateModal}>
        <Stack className="modalHeaderMenus">
          <Box className="headerWrapper">
            <Item className="checkingItem">
              <input type="checkbox" onChange={(e) => onChange(e, 'DateWise')} checked={dateCheckBox} />
              <span>Date Wise </span>
            </Item>
            {dateCheckBox ? (
              <>
                <Item className="checkingItem">
                  <input
                    type="radio"
                    checked={bookRadioChacked}
                    name="Booking Date"
                    disabled={dateCheckBox ? false : true}
                    onChange={(e) => onChange(e, 'BookingDate')}
                  />
                  <span>Booking Date </span>
                </Item>
                <Item className="checkingItem">
                  <input
                    type="radio"
                    checked={ReceivRadioChacked}
                    name="Receiving Date"
                    disabled={dateCheckBox ? false : true}
                    onChange={(e) => onChange(e, 'ReceiveDate')}
                  />
                  <span> Receiving Date </span>
                </Item>
                <Item sx={{ background: '#e1f2fe' }}>
                  <div className="input--container date-picker" style={{ width: '100%' }}>
                    <Datepicker
                      className="deliver-date-picker"
                      name={'filter_from_dt'}
                      type="filter_from_dt"
                      statusChecked={dateCheckBox ? false : true}
                      label={ReceivRadioChacked ? From_Receiving_Date : From_Booking_Date}
                      dateChange={(date) => {
                        onChange(date, 'firstDate')
                      }}
                    />
                  </div>
                </Item>
                <Item sx={{ background: '#e1f2fe' }}>
                  <div className="input--container date-picker" style={{ width: '100%' }}>
                    <Datepicker
                      className="deliver-date-picker"
                      name={'filter_from_dt'}
                      type="filter_from_dt"
                      statusChecked={dateCheckBox ? false : true}
                      label={ReceivRadioChacked ? To_Receiving_Date : To_Booking_Date}
                      dateChange={(date) => {
                        onChange(date, 'secondDate')
                      }}
                    />
                  </div>
                </Item>
              </>
            ) : (
              ''
            )}
          </Box>
        </Stack>
        <Stack className="checkingReportModal">
          <Grid container spacing={2}>
            <Grid item xs={6} md={3} className="destinationBorder">
              <Box className="filterBox">
                <Box>
                  <p className="filterHeading">Select Destination State & City</p>
                </Box>
                <Box>
                  <DropDownOA
                    key={`select_consigner`}
                    type={STATE}
                    label={'State '}
                    data={allSortedState || []}
                    width="100%"
                    searchPlaceholder={'Search State '}
                    isObjArr={true}
                    dataKey={`StateName`}
                    idKey={`StateName`}
                    id="AllStateofBranchTransfer"
                    setAllValue={setAllState}
                    allValues={allState}
                    defaultvalue={selectedState?.StateName}
                    onSelect={(selectedState) =>
                      setAllState({
                        ...allState,
                        selectedState,
                        cities: allCities.filter((val) => val.StateID == selectedState?.StateID),
                      })
                    }
                  />
                </Box>
                <Box className="searchWrapper">
                  <SearchIcon className="searchIcon" />
                  <input type="text" placeholder="Search Cities " onChange={(e) => onChange(e, 'serchCities')} value={searchValue} />
                </Box>

                <Box className="checkboxList">
                  {cities
                    .filter((val) => val.CityName.toLowerCase().includes(searchValue.toLowerCase()))
                    .map((val, i) => {
                      return (
                        <Box style={{ display: 'flex' }} className="checkboxWrapper" key={i}>
                          <input
                            type="checkbox"
                            name="cities"
                            id={val.CityID}
                            value={val.CityName}
                            checked={val.checked}
                            onChange={(e) => onChange(e, 'cities')}
                          />
                          <label htmlFor={val.CityID} style={{ marginLeft: '5px' }}>
                            {val.CityName}
                          </label>
                        </Box>
                      )
                    })}
                </Box>
              </Box>
            </Grid>
            {/* <hr/> */}
            <Grid item xs={6} md={9}>
              <Box className="filterBox branchFilterBox" style={{ display: 'flex' }}>
                <Item className="branchFilerWrapper" >
                  <Box style={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                    <p className="filterHeading" style={{ margin: 0 }}>Select Destination Branch</p>
                    <div style={{ display: 'flex', alignItems: 'flex-start', marginLeft: '15px' }}>
                      <Checkbox
                        id={`selectAllOption`}
                        checked={selectAll}
                        onChange={(e) => {
                          handleSelectAll(e)
                        }}
                        disabled={false}
                        onKeyDown={(e) => {
                        }}
                        style={{ verticalAlign: 'top',paddingTop:'0px', marginTop: '0px' }} // Adjust vertical alignment
                      />
                      <span style={{ marginLeft: '8px', alignSelf: 'flex-start' }}>Select All</span>
                    </div>
                  </Box>
                  <Box className="checkboxList branchList">
                    {citiesselectBranches?.map((val, i) => {
                      return (
                        <>
                          <Box
                            key={i}
                            style={{ display: 'flex' }}
                            className={`checkboxWrapper ${selectDestBranchActive == val.BranchID ? 'selectDeBranchActive' : ''}`}
                          >
                            <div style={{ cursor: 'pointer' }} onClick={() => handleActive('citiesBranch', val)}>
                              {val.BranchName}
                            </div>
                          </Box>
                        </>
                      )
                    })}
                  </Box>
                </Item>
                <Item className="branchShiftWrapper">
                  <div
                    style={{
                      position: 'relative',
                      border: '3px solid white',
                      height: '40px',
                      width: '40px',
                      background: '#0086ff',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '50%',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleActive('LeftIcon')}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '10px',
                        right: '10px',
                        top: '50%',
                        height: '2px',
                        zIndex: 1,
                      }}
                    />
                    <span
                      className="next-arr"
                      style={{
                        transform: 'rotate(0deg)',
                        color: '#fff',
                        right: '7px',
                        position: 'absolute',
                        top: '7px',
                      }}
                    >
                      <PlayArrowIcon />
                    </span>
                  </div>
                  <div
                    style={{
                      position: 'relative',
                      border: '3px solid white',
                      height: '40px',
                      width: '40px',
                      background: '#0086ff',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '50%',
                      cursor: 'pointer',
                    }}
                    onClick={() =>{ handleActive('RightIcon')}}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: '10px',
                        right: '10px',
                        top: '50%',
                        height: '2px',
                        zIndex: 1,
                      }}
                    />
                    <span
                      className="next-arr"
                      style={{
                        transform: 'rotate(180deg)',
                        color: '#fff',
                        right: '7px',
                        position: 'absolute',
                        top: '2px',
                      }}
                    >
                      <PlayArrowIcon />
                    </span>
                  </div>
                </Item>
                <Item className="branchFilerWrapper">
                  <p className="filterHeading">Selected Destination Branches</p>
                  <Box className="checkboxList branchList ">
                    {citiesselectedBranches?.map((val, i) => {
                      return (
                        <>
                          <Box
                            key={i}
                            style={{ display: 'flex' }}
                            className={`checkboxWrapper ${selectDestBranchActive == val.BranchID ? 'selectDeBranchActive' : ''}`}
                          >
                            <div style={{ cursor: 'pointer' }} onClick={() => handleActive('citiesSelBranch', val)}>
                              {val.BranchName}
                            </div>
                          </Box>
                        </>
                      )
                    })}
                  </Box>
                </Item>
              </Box>
            </Grid>
          </Grid>
        </Stack>
        <hr className="dividerWrapper" />
        <Stack>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingLeft: '18px' }}>
            <Box
              style={{
                height: '44px',
                display: 'flex',
                padding: '8px 12px',
                justifycontent: 'center',
                alignitems: 'center',
                gap: '6px',
              }}
              id="dispatchReportManageColumn"
              tabIndex={0}
              onClick={() => setShowManageColoumn(true)}
            >
              <span tabIndex={0} style={{ display: 'flex', margin: '-3px' }}>
                <AppsIcon />
              </span>
              <span tabIndex={0} style={{ fontWeight: 'bold', fontSize: '17px' }}>
                MANAGE COLUMNS
              </span>
            </Box>

            <div className="modal-btn-grp2">
              <Button
                className="select-lr-btn2"
                variant="outlined"
                color="error"
                style={{ cursor: 'pointer' }}
                onClick={() => PopupClose()}
              >
                Cancel
              </Button>
              <Button
                className="select-lr-btn3"
                disabled={citiesselectedBranches.length <= 0 ? true : false}
                variant="contained"
                color="error"
                style={{ cursor: 'pointer' }}
                onClick={() => handleActive('Generate')}
              >
                Generate
              </Button>
            </div>
          </div>
        </Stack>
      </Modal>
    )
  }
  const CheckingReportPrint = () => {
    return (
      <Modal
        headTxt={load ? `Check-in Report for Dispatch` : `Show Consignment in My Branch`}
        width={load ? '90%' : '25%'}
        updateModal={updateModal}
      >
        {load == true ? (
          ''
        ) : (
          <>
            <Stack>
              <Box style={{ margin: '20px', fontSize: '16px' }}>
                <div>Do you want to Generate Print ?</div>
              </Box>
            </Stack>
            <Stack>
              <div className="modal-btn-grp">
                <button
                  autoFocus
                  id="deliveryyes"
                  style={{ background: '#ff0000', cursor: 'pointer', color: 'white', padding: '7px 20px', fontSize: '12px' }}
                  onClick={() => handleActive('GeneratePrint')}
                >
                  YES
                </button>

                <Button
                  className="select-lr-btn"
                  variant="outlined"
                  color="error"
                  onClick={() => handleActive('GeneratePrintClose')}
                  style={{ cursor: 'pointer', fontSize: '12px' }}
                >
                  NO
                </Button>
              </div>
            </Stack>
          </>
        )}
        {generatePDF == true ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
        {load == true ? (
          <object
            id="output"
            type="application/pdf"
            width="1330"
            height="600"
            title="MTLPL -Cargo System - After Generate Summary Report"
            aria-label="MTLPL -Cargo System - After Generate Summary Report"
          ></object>
        ) : (
          ''
        )}
      </Modal>
    )
  }
  return (
    <>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '2px',
              margin: '14px -16px 0px 0px !important',
              backgroundColor: '#0086ff',
            }}
            flexItem
          />
        }
        spacing={2}
        sx={{ background: '#FFF' }}
      >
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '16px' }}>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            {GetActivityUI(searchParams.get('view') || common.selectedActvty)}
            <Item sx={{ width: '100%' }}>
              <DropDownOA
                type={SEL_STARTING_CITY}
                defaultvalue={strtCity?.CityName || ''}
                data={cityList || []}
                width="100%"
                searchPlaceholder={`Search ${Dispatch_From_City}`}
                label={Dispatch_From_City}
                disabled
                tabIndex="2"
              />
            </Item>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Item sx={{ width: AllowDispatchGodown ? '25%' : '50%', paddingBottom: '0px' }}>
              <DropDown
                type={Pending_Dispatch_Date}
                label={Pending_Dispatch_Date}
                data={dispatchDateModes}
                defaultvalue={dispatchDateModes[0]}
                width="100%"
                onSelect={(selectedValue) => allDataTopSection.setDispatchDateMode(selectedValue)}
                searchPlaceholder={`Search ${Pending_Dispatch_Date}`}
                tabIndex="3"
              />
            </Item>
            {AllowDispatchGodown ? (
              <Item sx={{ width: '25%', paddingBottom: '0px', display: 'flex', alignItems: 'center', paddingLeft: 0 }}>
                <Checkbox
                  id={`dispatchGodown`}
                  checked={godownDispatch}
                  onChange={(e) => {
                    if (!e.target.checked) {
                      setCrossingCity({})
                      setCrossingBranch({})
                      setBranchDest('')
                      setDestinationBranchList([])
                    }
                    setState({ showListTable: false, showListAllTable: false, defaultValueForTop: false })
                    setGodownDispatch(e.target.checked)
                  }}
                  disabled={false}
                />
                <div style={{ fontSize: '14px', color: '#000' }}>Godown Dispatch</div>
              </Item>
            ) : (
              <></>
            )}

            <Item sx={{ width: '50%', paddingBottom: '0px' }}>
              <DropDownOA
                type={SEL_STARTING_BRANCH}
                label={Dispatch_From_Branch}
                defaultvalue={strtBrnch?.BranchName}
                data={[]}
                width="100%"
                searchPlaceholder={`Search ${Dispatch_From_Branch}`}
                disabled
                tabIndex="3"
              />
            </Item>

            <Item
              sx={{
                width: '50px',
                display: 'inline-flex',
                padding: '0% 5px',
                height: '50px',
                marginLeft: '-48px !Important',
                marginRight: '0px !Important',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  top: '4px',
                  left: '45px',
                  border: '3px solid white',
                  height: '40px',
                  width: '40px',
                  background: '#0086ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  color: 'white',
                }}
              >
                <ArrowForwardIcon />
              </div>
            </Item>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Item sx={{ width: '50%', paddingBottom: '0px' }}>
              {allDataTopSection.dispatchDateMode === dispatchDateModes[1] ? (
                <DropDownOA
                  label={`Select Month`}
                  data={monthListData}
                  defaultvalue={monthListData[0].monthName}
                  width="100%"
                  idKey={`monthVal`}
                  dataKey={`monthName`}
                  onSelect={(selectedMonth) => {
                    allDataTopSection.setPendingDate(moment({ year: selectedMonth.yearVal, month: selectedMonth.monthVal, day: 1 }))
                  }}
                  searchPlaceholder={`Search Month`}
                  isObjArr={true}
                />
              ) : (
                <div className="input--container" style={{ width: '100%', position: 'relative', zIndex: '1' }}>
                  <Datepicker
                    name={'filter_from_dt'}
                    type="filter_from_dt"
                    width="100%"
                    statusChecked={allDataTopSection.dispatchDateMode === dispatchDateModes[0]}
                    label={allDataTopSection.dispatchDateMode === dispatchDateModes[0] ? 'Till Date' : 'Date'}
                    dateChange={(date) => {
                      allDataTopSection.setPendingDate(date)
                    }}
                  />
                </div>
              )}
            </Item>
            <Item sx={{ width: '50%', paddingBottom: '0px' }}>
              <DropDownOA
                type={SOURCE_CITY}
                label={SOURCE_CITY}
                disabled={true}
                defaultvalue={'All'}
                dataKey={`CityName`}
                idKey={`CityID`}
                data={allDataTopSection?.cityList || []}
                width="100%"
                onSelect={(selectedCity) => allDataTopSection.setSourceCity(selectedCity)}
                searchPlaceholder={`Search ${SOURCE_CITY}`}
                tabIndex="3"
                isObjArr={true}
              />
            </Item>
          </Box>
        </Item>
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '16px' }}>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Item sx={{ width: '100%' }}>
              <DropDownMultiSelectV2
                type={SEL_DESTINATION_CITY}
                label={Select_Destination_City}
                data={godownDispatch ? cityList : destCityListData}
                defaultvalue={cityDest}
                selectionLabel={'Multiple Cities'}
                width="100%"
                searchPlaceholder={`Search ${Select_Destination_City}`}
                onSelect={(val) => {
                  setCityDest(val)
                  setState((prevState) => ({ ...prevState, showListTable: false, showListAllTable: false }))
                  setDashboardOpen(true)
                }}
                limit={AllowMultiCityDispatch ? 32 : 1}
                dataKey={`CityName`}
                idKey={`CityID`}
                id={'selectDC'}
                tabIndex="4"
                nextId="selectBT"
                prevId={'activitytype'}
                setAllValue={setSelectedData}
                allValues={selelectedData}
                disabled={editDispatch === true || godownDispatch ? true : false}
              />
            </Item>
            <Item sx={{ width: '100%' }}>
              <DropDownOA
                defaultvalue={paymentModesWithAll[0].name}
                // data={paymentModesWithAll}
                data={(paymentModesWithAll || [])
                  .map((item) => {
                    if (UseToPayAsCOD === 1) {
                      if (item.typeId === 2) return { ...item, name: 'COD' }
                      if (item.typeId === 7) return { ...item, name: 'COD(MANUAL)' }
                      if (item.typeId === 9) return { ...item, name: 'COD(DDDV)' }
                    }
                    return item
                  })
                  .filter((item) => !(UseToPayAsCOD === 1 && item.typeId === 4))}
                width="100%"
                searchPlaceholder={` Search ${Payment_Type}`}
                label={Payment_Type}
                isObjArr={true}
                dataKey={`name`}
                idKey={`typeId`}
                tabIndex="5"
                onSelect={(bookingType) => allDataTopSection.setBookingType(bookingType)}
                id="selectBT"
                nextId="selectDB"
                prevId="selectDC"
                setAllValue={setSelectedData}
                allValues={selelectedData}
                disabled={editDispatch === true || godownDispatch ? true : false}
              />
            </Item>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Item sx={{ width: '100%', paddingBottom: '0px' }}>
              <DropDownMultiSelectV2
                label={Select_Destination_Branch}
                data={destinationBranchList || []}
                // defaultvalue={editDispatch ? editDispatchData?.DestinationBranch || '' : destBrnch?.BranchName || ''}
                defaultvalue={branchDest}
                width="100%"
                selectionLabel={'Multiple Branches'}
                searchPlaceholder={`Search ${Select_Destination_Branch}`}
                dataKey={`BranchName`}
                idKey={`BranchID`}
                tabIndex="6"
                id="selectDB"
                limit={AllowMultiCityDispatch ? 200 : 1}
                nextId="selectCT"
                prevId="selectBT"
                disabled={godownDispatch}
                // setAllValue={setSelectedData}
                // allValues={selelectedData}
                // disabled={editDispatch}
                onSelect={(val) => {
                  setBranchDest(val)
                  // getVehicleListV2({
                  //   intCompanyID: loginData.intCompanyID,
                  //   intFromCityID: val.BranchID,
                  //   intToCityID: destCity.CityID,
                  // })
                }}
              />
            </Item>
            <Item sx={{ width: '100%', paddingBottom: '0px' }}>
              <DropDownOA
                id="selectCT"
                nextId="show-btn"
                prevId="selectDB"
                defaultvalue={consignmentTypeAll.SubType}
                data={[consignmentTypeAll, ...cnsgnmntTypes]}
                width="100%"
                searchPlaceholder={`Search ${Consignment_Type}`}
                label={Consignment_Type}
                portal={true}
                idKey={`ConsignmentSubTypeID`}
                isObjArr={true}
                onSelect={(selectedCns) => allDataTopSection.setSelectedConsignment(selectedCns)}
                dataKey={`SubType`}
                setAllValue={setSelectedData}
                allValues={selelectedData}
                disabled={editDispatch == true ? true : false}
              />
            </Item>
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'flex',
              padding: '0% 10px',
            }}
          >
            <Item sx={{ width: '100%' }}>
              <Button
                variant="outlined"
                sx={{ width: '100%' }}
                style={{
                  borderColor: editDispatch == true ? '#cccccc' : '#ff0000',
                  color: '#f15a22',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  textTransform: 'Uppercase',
                }}
                onClick={() => handleActive('CHECKINGREPORT')}
                disabled={editDispatch == true ? true : false}
              >
                CHECKING REPORT
              </Button>
            </Item>
            <Item sx={{ width: '100%' }}>
              <Button
                onClick={(e) => handleActive('showlist', e)}
                id="show-btn"
                variant="contained"
                sx={{ width: '100%' }}
                style={{
                  backgroundColor: editDispatch == true ? '#cccccc' : '#ff0000',
                  fontSize: '15px',
                  textTransform: 'Uppercase',
                  color: '#fff',
                  fontWeight: 'bold',
                }}
                // onKeyDown={(e) => onKeyDownn(e)}
                onKeyDown={(e) => navigation3(e, 'checkbox_0', 'selectCT', () => {})}
                disabled={editDispatch == true ? true : false}
              >
                {' '}
                SHOW LIST
              </Button>
            </Item>
            <Item sx={{ width: '100%' }}>
              <Button
                variant="contained"
                id="CanceDeliveryCargo"
                sx={{ width: '100%' }}
                style={{
                  backgroundColor: editDispatch == true ? '#cccccc' : '#ff0000',
                  fontSize: '15px',
                  textTransform: 'Uppercase',
                  color: '#fff',
                  fontWeight: 'bold',
                }}
                onClick={() => handleActive('showListAll')}
                disabled={editDispatch == true ? true : false}
              >
                SHOW LIST ALL
              </Button>
            </Item>
          </Box>
        </Item>
      </Stack>
      {showModal && [successModal.CHECKINGREPORT.id].includes(modalType) && CheckingReport(modalType == successModal.CHECKINGREPORT.id)}
      {showModal &&
        [successModal.CHECKINGREPORTPrint.id].includes(modalType) &&
        CheckingReportPrint(modalType == successModal.CHECKINGREPORTPrint.id)}
      {showmanageColoum && (
        <ManageColumns
          headers={managedColumns}
          onSave={onSaveColumns}
          updateModal={setShowManageColoumn}
          headTxt={`Columns for Checking Report`}
        />
      )}
    </>
  )
}

const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
  updateSendCityList,
  updateStrtCity,
  updateBrnchList,
  updateStrtBrnch,
  getBranchList,
  updateModal,
  getAllStates,
  checkinReport,
  getVehicleListV2,
}

export default connect(mapStateToProps, mapDispatchToProps)(TopSection)
