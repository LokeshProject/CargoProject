import * as React from 'react'
import { useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Stack, Box, Radio, useTheme, Typography } from '@mui/material'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { Grid, TableContainer, Table, TableHead, TableRow, TableCell, Paper, TableBody } from '@mui/material'
import Modal from '../../common/modal'
import '../../../App.css'
import '../../../css/modal.scss'
import LineInput from '../../common/lineinput'
import Datepicker from '../../common/datePicker'
import { Item, SuccessPopUp, TableRowTrips } from '../../common/snippets'
import { Driver_Name, SOURCE_CITY_OP, DESTOINATION_CITY_OP } from '../BranchTransfer/Lables'
import DropDownOA from '../../common/dropDownOA'
import { updateModal, getVehicleList, getDriverList, updateAlert } from '../../../store/common/common_action'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import EditIcon from '@mui/icons-material/Edit'
import { useEffect } from 'react'
import * as error from '../../common/error_strings'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import moment from 'moment'
import { callAddFontRobotoBold } from '../../common/font/Roboto-bold'
import { callAddFontRobotoNormal } from '../../common/font/Roboto-normal'
import {
  Change_Destination_Branch,
  Crossing_Branch,
  Crossing_City,
  Dispatch,
  Dispatch_Date,
  driverNumber,
  Edit_Dispatch,
  Last_Dispatch_print,
  phoneNumberLabel,
  sealNo,
  Vehicle,
} from '../../common/labels/dispatchLabel'
import {
  getDestinationBranchDispatch,
  insertDispatchData,
  dispatchMemo,
  getDispatchedLuggage,
  editDispatchAction,
  cancelDIspatch,
  getbusAndCargoTripMaping,
  updatebusAndCargoTripMaping,
  updateDispatch,
  insertDispatchAllV2Data,
  getFleetOpTripMaping,
} from '../../../store/cargoDispatch/dispatch_actions'
import {
  CancelDispatchInsertUpdate,
  DispatchInsertV2,
  GetBusAndCargoTripMaping,
  GetCargoCrossingBranches,
  GetDestinationBranch,
  GetDispatched,
  GetDispatchMemoData,
  UpdateDispatch,
} from '../../common/apiRequests/dispatchApiRequests'
import {
  calculateDynamicFormatLandscape,
  calculateDynamicFormatPortrait,
  calculateTotalTableWidth,
  focusElemnt,
  generateDynamicColumnStyles,
  groupByUniqueId,
  isEmpty,
  isNull,
  navigation3,
} from '../../common/helper'
import { API_CACHE_DURATION, cityObj, urls, vehicleTypeList } from '../../common/constants'
import LineInputV2 from '../../common/lineinputV2'
import {
  cancelDispatchModel,
  dispatchConfirmationModel,
  dispatchPrintModel,
  dispatchSuccessModel,
  lastDispatchPrintModel,
  printMemoInputModal,
  printMemoPopupModal,
  tripSelectionPopup,
} from '../../common/modaltypes'
import * as mdt from '../../common/modaltypes'
import ManageColumns from '../../common/ManageColumnsUI'
import { DispatchColoumn, DispatchColoumnEXE, DispatchColoumnForGajraj, DispatchColoumnSTA } from './dispatchConstant'
import { formatVehicleNoForFleetOp } from '../../common/bookingHelper'
import { useAtom } from 'jotai'
import { companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import { crossingBranchAtom, crossingCityAtom, destinationBranchAtom, destinationCityAtom, fetchInsertDispatchAllAtom, fetchInsertDispatchAtom, godownDispatchAtom, insertDispatchResultAtom, memoPrintPopupAtom } from '../../common/jotaiState/dispatchStateAtoms'
import { STA_COMPANY_ID, SHRI_BABU, HANDA_COMPANY_ID, SANJAY_INDORE, RISHABH_COMPANY_ID, VIJAYVARGIYA_CARGO, JAIN_NEW, RAMTOURS, RAMTTRAVEL_PUNE, ROYAL_TRAVELS, RAJESH_TRANSPORT, TEJAS, GAJRAJ, HANS_COMPANY_ID, TULSI_TRAVEL, URVASHI_TRAVELS, GUJRAT_COMPANY_ID, SAMAY_TRAVEL } from '../../../helper/companyIdhardcode'
import { CargoRoleRightsAtom } from '../../common/jotaiState/commonStateAtoms'
import { PostRequestCachedV3 } from '../../common/api'
const BottomSection = ({
  getVehicleList,
  getDriverList,
  updateModal,
  cancelDIspatch,
  dispatchMemo,
  data,
  selelectedData,
  allSelected,
  setAllState,
  allState,
  updateDispatch,
  setSelectedData,
  setAllDataTopsection,
  editDispatchAction,
  setEditDispatch,
  editDispatch,
  editDispatchData,
  setEditDispatchData,
  getDestinationBranchDispatch,
  insertDispatchData,
  insertDispatchAllV2Data,
  getDispatchedLuggage,
  getbusAndCargoTripMaping,
  updatebusAndCargoTripMaping,
  handleAlert,
  inputCheck,
  selectedConsignment,
  bookingType,
  allMiddleSectionData,
}) => {
  const { common, dispatchData } = data
  const {
    brnchList,
    cityList,
    strtCity,
    loginData,
    strtBrnch,
    showModal,
    modalType,
    vehicleList,
    driverInfo,
    branchTransfer,
    cancelBranchTransfer,
    updateTransfer,
    branchConfiguration,
    roleRights,
  } = {
    ...common,
  }
  const {
    dispatchInsertResult,
    destinationBranchList,
    dispatchMemoData,
    dispatchedLuggaged,
    tripMapingData,
    busmastertype,
    updateDispatchRes,
    editDispatchRes,
    crossingData,
  } = dispatchData
  const { crossingCities = [], crossingBranches = [] } = crossingData
  const { intUserID, intCompanyID, intBranchID, intBranchCityID, intStateID } = loginData
  const { IsMTPLAdmin, IsAdmin } = loginData
  const [cargoRoleRights] = useAtom(CargoRoleRightsAtom)
  const { Table1 = [] } = cargoRoleRights
  const [CargoRights = {}] = Table1
  const { AllowDispatchGodown } = CargoRights
  const [companySettings] = useAtom(companySettingsAtom)
  const { HasCrossingCity = 0, WebDispChallanInExeFormat } = companySettings
  const { UseToPayAsCOD = 0, HideHiredVehicle = 0, DispatchChallanPortrait } = companySettings
  const dispatch = useDispatch()
  //All api data res store
  const [cityDest] = useAtom(destinationCityAtom)
  const [destCity = { CityID: 0 }] = [...cityDest]
  const [branchDest, setBranchDest] = useAtom(destinationBranchAtom)
  const [destBrnch = { BranchID: 0 }] = [...branchDest]
  const [, fetchInsertDispatch] = useAtom(fetchInsertDispatchAtom);
  const [, fetchInsertDispatchAll] = useAtom(fetchInsertDispatchAllAtom);
  const [dispatchResultList] = useAtom(insertDispatchResultAtom)
  const [memoPrintPopup, setMemoPrintPopup] = useAtom(memoPrintPopupAtom)
  const [godownCities, setGodownCities] = useState([])
  const [godownBranches, setGodownBranches] = useState([])
  const [apiData, setApiData] = useState({
    vehicleno: [],
    driverInformation: [],
    TransferBranchList: [],
    CancelTransferListData: [],
  })
  const { vehicleno, driverInformation, CancelTransferListData } = apiData

  // All States Declare
  const [resetFlag, setResetFlag] = useState(false)
  const [godownDispatch] = useAtom(godownDispatchAtom)
  const [allSelectedState, setAllSelectedState] = useState({
    transferToBranch: '',
    remarks: '',
    selectedDriver: '',
    LrNo: [],
    BookingID: [],
    shortQtys: [],
    damageQtys: [],
    defaultValue: false,
    SourceCityOp: 0,
    DestinationCityOp: 0,
    cancelTransferList: false,
    selectedLrData: [],
    cancelBookingIds: [],
    cancelBranchTransferIDS: [],
    TableListData: null,
    challanNumber: '',
    load: false,
    generatePDF: false,
    cancelEditLrNo: '',
    sealNumber: '',
  })
  const {
    transferToBranch,
    defaultValue,
    selectedDriver,
    remarks,
    cancelTransferList,
    selectedLrData,
    cancelBookingIds,
    cancelBranchTransferIDS,
    TableListData,
    challanNumber,
    load,
    generatePDF,
    cancelEditLrNo,
    sealNumber,
  } = allSelectedState

  const [date, setDate] = useState({
    transferFromDate: null,
    transferToDate: null,
  })
  const [crossingCity, setCrossingCity] = useAtom(crossingCityAtom)
  const [crossingBranch, setCrossingBranch] = useAtom(crossingBranchAtom)
  const [todayDate, setTodayDate] = useState(null)
  const [isCrosssing, setIsCrossing] = useState(false)
  const [vehicleType, setVehicleType] = useState(vehicleTypeList[0])
  const { transferFromDate, transferToDate } = date
  const [successModal, setSuccessModal] = useState({
    CANCELTRANSFER: { id: 'CANCELTRANSFER', lrListLabel: 'cancel transfer popup modal', isSaved: false },
    SuccessTransfer: { id: 'SuccessTransfer', lrListLabel: 'cancel transfer popup modal', isSaved: false },
    SuccessTransferMessage: { id: 'SuccessTransferMessage', lrListLabel: 'cancel transfer popup modal', isSaved: false },
    CancelTransferMessage: { id: 'CancelTransferMessage', lrListLabel: 'for cancel transfer popup modal', isSaved: false },
    SuccessCancelTransferMessage: {
      id: 'SuccessCancelTransferMessage',
      lrListLabel: 'for Success cancel transfer popup modal',
      isSaved: false,
    },
    PrintMemo: { id: 'PrintMemo', lrListLabel: 'for Print Memo popup modal', isSaved: false },
    Print: { id: 'Print', lrListLabel: 'for Print popup modal', isSaved: false },
    LastTransferPrint: { id: 'LastTransferPrint', lrListLabel: 'successful transfer after', isSaved: false },
    UpdatePopUp: { id: 'UpdatePopUp', lrListLabel: 'for Update Transfer', isSaved: false },
    SuccessUpdatePopUp: { id: 'SuccessUpdatePopUp', lrListLabel: 'for success Update Transfer', isSaved: false },
  })

  const [selectedVehicle, setSelectedVehicle] = useState(false)
  const [selectedHVehicle, setSelectedHVehicle] = useState('')
  const [changedDestinationBranch, setChangedDestinationBranch] = useState(false)
  const [filtered, setFiltered] = useState([])
  const [searchStatus, setSearchStatus] = useState(false)
  const [manageColumn, setManageColumn] = useState([])
  const [cancelDispBtn, setCancelDispBtn] = useState(1)
  const [fleetOpData, setFleetOpData] = useState([])
  useEffect(() => {
    if (!isEmpty(roleRights)) {
      setCancelDispBtn(roleRights?.Table?.filter((val) => val.BookingRightsID == 5)?.[0]?.Allowed)
    }
  }, [roleRights])
  // All States Declare End
  const getPdfColumns = (columns, extraProps = () => ({})) => {
    return columns.map((col) => {
      return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol, ...extraProps(col) }
    })
  }
  const printClick = () => {
    setAllSelectedState({ ...allSelectedState, load: true, generatePDF: true })
    jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
    jsPDF.API.events.push(['addFonts', callAddFontRobotoNormal])
    const HeaderColoumn = [
      {
        headerName: 'Challan No',
        exportHead: 'Challan No',
        field: 'VoucherNo',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Dispatch To City',
        exportHead: 'Dispatch To City',
        field: 'DispatchToCity',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Dispatch To Branch',
        exportHead: 'Dispatch To Branch',
        field: 'DispatchToBranch',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Dispatched By Branch',
        exportHead: 'Dispatched By Branch',
        field: 'FromCityBranch',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Vehicle No ',
        exportHead: 'Vehicle No ',
        field: 'VehicleNo',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Consolidated EWB',
        exportHead: 'Consolidated EWB',
        field: 'CewbStatus',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
    ]

    const secondColumn = [
      {
        headerName: 'Payment Type',
        exportHead: 'Payment Type',
        field: 'PaymentType',
        xlCol: { dataType: 'string', dataFormatter: null },
      },
      {
        headerName: 'Total Quantity',
        exportHead: 'Total Quantity',
        field: 'ItemAndQuantity',
        xlCol: { dataType: 'number', dataFormatter: null },
      },
      {
        headerName: 'Total Amount',
        exportHead: 'Total Amount',
        field: 'total',
        xlCol: { dataType: 'number', dataFormatter: null },
      },
    ]
    const HeaderData = [
      {
        VoucherNo: dispatchMemoData?.Table[0]?.VoucherNo,
        DispatchToCity: dispatchMemoData?.Table[0]?.DispatchToCity,
        DispatchToBranch: dispatchMemoData?.Table[0]?.DispatchToBranch,
        FromCityBranch: loginData.strBranchName,
        VehicleNo: dispatchMemoData?.Table[0]?.VehicleNo,
        CewbStatus: dispatchMemoData?.Table[0]?.CewbStatus,
      },
    ]
    const ListData = []
    const paymentTypeWiseList = []
    let unitTotal = 0
    let AmountTotal = 0
    let FreightTotal = 0
    let TotalTotal = 0
    let TotalGst = 0
    let otherChargeTotal = 0
    let ActualWeightTotal = 0
    const { Table: DispatchItemsList = [] } = { ...dispatchMemoData }
    const groupedDispatchItemsList = [STA_COMPANY_ID, SHRI_BABU, VIJAYVARGIYA_CARGO, RAMTTRAVEL_PUNE, RAMTOURS, ROYAL_TRAVELS].includes(intCompanyID) && WebDispChallanInExeFormat ? DispatchItemsList.reduce((acc, curr) => {
      const { PaymentType } = curr;

      if (!acc[PaymentType]) {
        acc[PaymentType] = [];
      }

      acc[PaymentType].push(curr);
      return acc;
    }, {}) : { 'ALL': DispatchItemsList };
    dispatchMemoData?.Table?.forEach(function (a, i) {
      // let ItemAndQuantity = a.ItemAndQuantity
      if (intCompanyID === HANDA_COMPANY_ID) {
        a.NetAmount = +a.Freight
      }
      let otherCarge = parseInt(a.NetAmount) - (parseInt(a.GST) + parseInt(a.Freight))
      otherCarge = intCompanyID === 90 ? otherCarge - parseInt(a.HamaliCharges) : otherCarge
      // ItemAndQuantity = ItemAndQuantity.split(',')
      // ItemAndQuantity = ItemAndQuantity.map((val) => val.match(/\((\d+)\)$/).pop())
      // ItemAndQuantity = ItemAndQuantity.reduce((a, b) => parseInt(a) + parseInt(b), 0)
      unitTotal += Number(a.Quantity)
      TotalTotal += parseInt(a.NetAmount)

      AmountTotal += a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? parseInt(a.NetAmount) : +a.Freight
      FreightTotal += parseInt(a.Freight)
      ActualWeightTotal += +a.ActualWeight
      TotalGst += parseInt(a.GST)
      otherChargeTotal += otherCarge
      if (!this[a.PaymentType]) {
        this[a.PaymentType] = {
          PaymentType: a.PaymentType,
          ItemAndQuantity: a.Quantity,
          total: a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? a.NetAmount : a.Freight,
        }
        paymentTypeWiseList.push(this[a.PaymentType])
      } else {
        this[a.PaymentType].ItemAndQuantity += a.Quantity
        this[a.PaymentType].total += a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? a.NetAmount : a.Freight
      }
      ListData.push({
        srNo: i + 1,
        VoucherNo: a.VoucherNo,
        ToCity: a.ToCity,
        ToBranch: a.ToBranch,
        LRNoManualLRNO: a.LRNoManualLRNO,
        FromCityBranch: a.FromCityBranch,
        Sender: a.Sender,
        RecName: a.RecName,
        RecMobileNo: a.RecMobileNo,
        ItemAndQuantity: a.ItemAndQuantity,
        Freight: a.Freight,
        GST: a.GST,
        otherCarge: otherCarge,
        total: a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? parseInt(a.NetAmount) : +a.Freight,
        PaymentType: a.PaymentType,
        Description: a.Description,
        Comments: a.Remarks,
        EWayBillNo: a.EWayBillNo,
        EWayBillStatus2: a.EWayBillStatus2,
        DispatchDate: a.DispatchDate,
        Quantity: a.Quantity,
        ItemType: a.ItemType,
        ActualWeight: a.ActualWeight,
      })
    }, Object.create(null))
    ListData.push({
      srNo: 'Total',
      Freight: FreightTotal,
      total: TotalTotal,
      GST: TotalGst,
      otherCarge: otherChargeTotal,
      Quantity: unitTotal,
      ActualWeight: ActualWeightTotal,
    })
    paymentTypeWiseList.push({ PaymentType: 'Total', ItemAndQuantity: unitTotal, total: AmountTotal })
    const HeaderColoumns = getPdfColumns(HeaderColoumn)
    let selectedFields = manageColumn.filter((item) => item.isSelected).reduce((result, item) => ({ ...result, [item.field]: true }), {})
    const mainHeader = ['srNo', 'ToCity', 'ToBranch', 'LRNoManualLRNO', 'Sender', 'RecName', 'RecMobileNo', 'ItemAndQuantity']
    const matchFields = Object.fromEntries(Object.entries(selectedFields).filter(([key]) => mainHeader.includes(key)))
    const DataColoumn = manageColumn.filter((obj) => obj.isSelected)
    const extraColsForTejas = {
      id: 101,
      exportHead: "Hamali",
      field: "HamaliCharges",
      isSelected: true,
      isDefault: true,
      isMandatory: true,
      pdfColSx: {
        minCellHeight: 36, textColor: [0, 0, 0],
        cellPadding: 6, font: 'Roboto',
        valign: 'middle', halign: 'right',
        fontSize: 12, minCellWidth: 80
      },
      xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
    }
    const paymentTypeColumn = {
      id: 8,
      header: 'Payment Type',
      exportHead: 'Payment Type',
      field: 'PaymentType',
      isSelected: true,
      isDefault: true,
      isMandatory: true,
      pdfColSx: {
        minCellHeight: 36,
        textColor: [0, 0, 0],
        cellPadding: 6,
        font: 'Roboto',
        valign: 'middle',
        halign: 'left',
        fontSize: 12,
        minCellWidth: 80
      },
      xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    };
    const DispatchColoumnEXE2 = intCompanyID === TEJAS ? [...DispatchColoumnEXE.slice(0, 8), extraColsForTejas, ...DispatchColoumnEXE.slice(8)] : [TULSI_TRAVEL].includes(intCompanyID) ? DispatchColoumnEXE.map((col) => col.field === 'ActualWeight' ? paymentTypeColumn : col) : DispatchColoumnEXE;
    const DataColoumns = getPdfColumns(DataColoumn)
    const extraColsForBabu = [
      {
        id: 99,
        header: "Freight",
        exportHead: "Freight",
        field: "Freight",
        isSelected: true,
        isDefault: true,
        isMandatory: true,
        pdfColSx: {
          minCellHeight: 36, textColor: [0, 0, 0],
          cellPadding: 6, font: 'Roboto',
          valign: 'middle', halign: 'right',
          fontSize: 12, minCellWidth: 80
        },
        xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
      },
      {
        id: 100,
        header: "Cartage",
        exportHead: "Cartage",
        field: "CartageAmount",
        isSelected: true,
        isDefault: true,
        isMandatory: true,
        pdfColSx: {
          minCellHeight: 36, textColor: [0, 0, 0],
          cellPadding: 6, font: 'Roboto',
          valign: 'middle', halign: 'right',
          fontSize: 12, minCellWidth: 80
        },
        xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
      },
      {
        id: 101,
        header: "Hamali",
        exportHead: "Hamali",
        field: "HamaliCharges",
        isSelected: true,
        isDefault: true,
        isMandatory: true,
        pdfColSx: {
          minCellHeight: 36, textColor: [0, 0, 0],
          cellPadding: 6, font: 'Roboto',
          valign: 'middle', halign: 'right',
          fontSize: 12, minCellWidth: 80
        },
        xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
      }
    ];
    // const extraColsForGajraj= [
    //   {
    //     id: 99,
    //     header: "Freight",
    //     exportHead: "Freight",
    //     field: "Freight",
    //     isSelected: true,
    //     isDefault: true,
    //     isMandatory: true,
    //     pdfColSx: {
    //       minCellHeight: 36, textColor: [0, 0, 0],
    //       cellPadding: 6, font: 'Roboto',
    //       valign: 'middle', halign: 'right',
    //       fontSize: 12, minCellWidth: 80
    //     },
    //     xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
    //   },
    //   {
    //     id: 100,
    //     header: "Other Charges",
    //     exportHead: "Other Charges",
    //     field: "OtherCharges",
    //     isSelected: true,
    //     isDefault: true,
    //     isMandatory: true,
    //     pdfColSx: {
    //       minCellHeight: 36, textColor: [0, 0, 0],
    //       cellPadding: 6, font: 'Roboto',
    //       valign: 'middle', halign: 'right',
    //       fontSize: 12, minCellWidth: 80
    //     },
    //     xlCol: { dataType: "number", dataFormatter: null, fontSize: 5 },
    //   },
    // ];
    const actWeightIndex = DispatchColoumnSTA.findIndex(
      col => col.field === "ActualWeight"
    );
    let FinalDispatchColumns = [...DispatchColoumnSTA];

    if (intCompanyID === SHRI_BABU) {
      FinalDispatchColumns.splice(actWeightIndex + 1, 0, ...extraColsForBabu);
    }
    // if (intCompanyID === GAJRAJ) {
    //   FinalDispatchColumns.splice(actWeightIndex + 1, 0, ...extraColsForGajraj);
    // }

    const STADataColoumns = getPdfColumns(FinalDispatchColumns, (col) => ({ pdfColSx: col.pdfColSx, isSelected: col.isSelected }));
    // const STADataColoumns = DispatchColoumnSTA.map((col) => {
    //   return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
    // })
    const DispatchdataColoumnEXE = getPdfColumns(DispatchColoumnEXE2)
    const pdfColumns2 = getPdfColumns(secondColumn)

    // const doc = new jsPDF({
    //   orientation: 'l',
    //   format: 'a4',
    // })
    const widthCell = calculateTotalTableWidth(DataColoumn)
    const isExcludedCompany = [
      STA_COMPANY_ID,
      SHRI_BABU,
      SANJAY_INDORE,
      RISHABH_COMPANY_ID,
      VIJAYVARGIYA_CARGO,
      RAMTTRAVEL_PUNE,
      RAMTOURS,
      ROYAL_TRAVELS
    ].includes(intCompanyID);
    const isGajraj = [GAJRAJ].includes(intCompanyID);
    // const isLandscape = DataColoumn.length > 13 && !WebDispChallanInExeFormat;
    const isLandscape = isGajraj
      ? DataColoumn.length > 14 && !WebDispChallanInExeFormat
      : DataColoumn.length > 13 && !WebDispChallanInExeFormat
  //  const isLandscape = DataColoumn.length > 13 && !isExcludedCompany || isGajraj;
    const doc = new jsPDF({
      //  orientation: isLandscape && !DispatchChallanPortrait? 'l' : 'p',
      orientation: isLandscape ? 'l' : 'p',
      format: isLandscape ? calculateDynamicFormatLandscape((widthCell > 1122 ? widthCell : 1122) + 60) : calculateDynamicFormatPortrait((widthCell > 793 ? widthCell : 793) + 60),
      unit: 'px',
      compress: true,
    });
    doc.autoTableSetDefaults({
      headStyles: { fontSize: 6, width: 'auto', halign: 'left', fillColor: [30, 89, 167] },
    })
    var pageSize = doc.internal.pageSize
    var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
    // var scaleFactor = pageWidth / (DataColoumn.length > 12 ? 1122 : 793)
    var scaleFactor = 1
    const hasClearDispatchChallanPrint = [TULSI_TRAVEL,SAMAY_TRAVEL, URVASHI_TRAVELS, STA_COMPANY_ID].includes(intCompanyID)
    const dispatchChallanBodyFontSize = scaleFactor * (hasClearDispatchChallanPrint ? 20 : 15)
    const dispatchChallanHeaderFontSize = scaleFactor * (hasClearDispatchChallanPrint ? 22 : 16)
    const dispatchChallanFontStyle = hasClearDispatchChallanPrint ? 'bold' : 'normal'
    const getDispatchChallanColumnStyles = (columns, fontSize = dispatchChallanBodyFontSize) => {
      const columnStyles = generateDynamicColumnStyles(columns, fontSize)

      if (hasClearDispatchChallanPrint) {
        Object.keys(columnStyles).forEach((key) => {
          columnStyles[key] = { ...columnStyles[key], font: 'Roboto', fontStyle: 'bold' }
        })
      }

      return columnStyles
    }
    var totalPagesExp = '{total_pages_count_string}'
    const pdfBorderColor = [212, 219, 229]
    const drawPdfPageBorder = () => {
      const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight()
      const borderMargin = 3

      doc.setDrawColor(...pdfBorderColor)
      doc.setLineWidth(1)
      doc.rect(borderMargin, borderMargin, pageWidth - borderMargin * 2, pageHeight - borderMargin * 2)
    }
    const drawPdfPageBorders = () => {
      const pageCount = doc.internal.getNumberOfPages()

      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
        doc.setPage(pageNumber)
        drawPdfPageBorder()
      }
    }
    const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
      const doc = data.doc
      // Footer
      var str = 'Page : ' + doc.internal.getNumberOfPages()
      if (typeof doc.putTotalPages === 'function') {
        str = str + ' of ' + totalPagesExp
      }
      doc.setFontSize(scaleFactor * 16)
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
    const makePdfTable = (options) => {
      return autoTable(doc, {
        theme: 'grid',
        tableLineColor: pdfBorderColor,
        styles: {
          lineColor: pdfBorderColor,
          lineWidth: 0.6,
        },
        alternateRowStyles: {
          fillColor: [255, 255, 255],
        },
        ...options,
      })
    }
    let drawCell = function (data) {
      var rows = data.table.body
      if (data.row.section === 'head') {
        if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
          data.cell.styles.halign = 'right'
        } else {
          data.cell.styles.halign = 'left'
        }
      }
      rows.map((val) => {
        if (val.raw.PaymentType === 'Total') {
          val.cells[0].colSpan = 1
          val.cells[0].styles.font = 'Roboto'
          val.cells[0].styles.fontStyle = 'bold'
          val.cells[0].styles.fontSize = scaleFactor * 14
          val.cells[0].styles.fillColor = [238, 238, 238]

          val.cells[1].colSpan = 1
          val.cells[1].styles.font = 'Roboto'
          val.cells[1].styles.fontStyle = 'bold'
          val.cells[1].styles.fontSize = scaleFactor * 14
          val.cells[1].styles.fillColor = [238, 238, 238]

          val.cells[2].colSpan = 1
          val.cells[2].styles.font = 'Roboto'
          val.cells[2].styles.fontStyle = 'bold'
          val.cells[2].styles.fontSize = scaleFactor * 14
          val.cells[2].styles.fillColor = [238, 238, 238]
        }
      })
    }
    let drawCellData = function (data) {
      var rows = data.table.body
      if (data.row.section === 'head') {
        if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
          data.cell.styles.halign = 'right'
        } else {
          data.cell.styles.halign = 'left'
        }
      }
      rows.map((val) => {
        if (val.raw.srNo === 'Total') {
          let prevColSpan = 0
          for (let key in val.raw) {
            if (key === 'srNo') {
              val.cells[prevColSpan].text = val.raw.srNo.toString()
              val.cells[prevColSpan].colSpan = 6 //Object.keys(matchFields).length
              val.cells[prevColSpan].styles.font = 'Roboto'
              val.cells[prevColSpan].styles.fontStyle = 'bold'
              val.cells[prevColSpan].styles.fontSize = scaleFactor * 14
              prevColSpan += Object.keys(matchFields).length
            } else {
              if (selectedFields.hasOwnProperty(key)) {
                if (val.cells[prevColSpan]) {
                  val.cells[prevColSpan].styles.font = 'Roboto'
                  val.cells[prevColSpan].styles.fontStyle = 'bold'
                  val.cells[prevColSpan].styles.fontSize = scaleFactor * 14
                }
                prevColSpan += 1
              }
            }
          }
        }
      })
    }
    doc.setProperties({
      title: `print.pdf`,
      subject: `print`,
      author: 'Maven Tech Labs Pvt. Ltd.',
      keywords: 'maven tech, Cargo system, Dispatch',
      creator: 'MTLPL',
    })

    makePdfTable({
      margin: { top: 120, left: 30, right: 30, bottom: 40 },
      columns: HeaderColoumns,
      body: HeaderData,
      showHeader: 'firstPage',
      columnStyles: {
        0: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        },
        1: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        },
        2: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        },
        3: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        },
        4: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        },
        5: {
          halign: 'left',
          font: 'Roboto',
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          fontSize: dispatchChallanHeaderFontSize,
        }
      },
      theme: 'grid',
      headStyles: {
        fillColor: [191, 225, 255],
        textColor: [0, 0, 0],
        minCellHeight: 36,
        valign: 'middle',
        cellPadding: 6,
        fontSize: dispatchChallanHeaderFontSize,
        fontStyle: dispatchChallanFontStyle,
        font: 'Roboto',
        lineWidth: 0.6,
      },
      didDrawPage: function (data) {
        doc.setTextColor(scaleFactor * 40)
        doc.addImage('/images/logo-66.png', 'JPEG', 30, 30, 50, 50)
        doc.setFontSize(scaleFactor * 20)
        doc.setTextColor(16, 79, 162)
        doc.text('Cargo System | Dispatch Challan', 30 + 60, 60)
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(scaleFactor * 20).setFont('Roboto', 'bold')
        doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 60, 'right')
        jsPdfHeaderFooter(data, loginData, totalPagesExp)
      },
    })

    Object.entries(groupedDispatchItemsList).map((entry) => {
      const [paymentType, ListDataSource] = entry
      const ListData = []
      let unitTotal = 0
      let AmountTotal = 0
      let FreightTotal = 0
      let TotalTotal = 0
      let TotalGst = 0
      let otherChargeTotal = 0
      let ActualWeightTotal = 0
      let CartageAmountTotal = 0
      let HamaliChargesTotal = 0
      let OtherChargesTotal = 0
      let ItemAndQuantityTotal = 0
      ListDataSource.forEach(function (a, i) {
        // let ItemAndQuantity = a.ItemAndQuantity
        if (intCompanyID === HANDA_COMPANY_ID) {
          a.NetAmount = +a.Freight
        }
        let otherCarge = parseInt(a.NetAmount) - (parseInt(a.GST) + parseInt(a.Freight))
        otherCarge = intCompanyID === HANDA_COMPANY_ID ? otherCarge - parseInt(a.HamaliCharges) : otherCarge
        // ItemAndQuantity = ItemAndQuantity.split(',')
        // ItemAndQuantity = ItemAndQuantity.map((val) => val.match(/\((\d+)\)$/).pop())
        // ItemAndQuantity = ItemAndQuantity.reduce((a, b) => parseInt(a) + parseInt(b), 0)
        unitTotal += Number(a.Quantity)
        TotalTotal += a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? parseInt(a.NetAmount) : +a.Freight
        AmountTotal += parseInt(a.NetAmount)
        FreightTotal += parseInt(a.Freight)
        ActualWeightTotal += +a.ActualWeight
        CartageAmountTotal += +a.CartageAmount
        HamaliChargesTotal += +a.HamaliCharges
        OtherChargesTotal += +a.OtherCharges
        TotalGst += parseInt(a.GST)
        otherChargeTotal += otherCarge
        ItemAndQuantityTotal += a.Quantity
        if (!this[a.PaymentType]) {
          this[a.PaymentType] = {
            PaymentType: a.PaymentType,
            ItemAndQuantity: a.Quantity,
            total: a.NetAmount,
          }
        } else {
          this[a.PaymentType].ItemAndQuantity += a.Quantity
          this[a.PaymentType].total += a.NetAmount
        }
        ListData.push({
          srNo: i + 1,
          VoucherNo: a.VoucherNo,
          ToCity: a.ToCity,
          ToBranch: a.ToBranch,
          LRNoManualLRNO: a.LRNoManualLRNO,
          FromCityBranch: a.FromCityBranch,
          Sender: a.Sender,
          SenderMoNo: a.SenderMoNo,
          RecName: a.RecName,
          SenderMoNo: a.SenderMoNo,
          RecMobileNo: a.RecMobileNo,
          ItemAndQuantity: a.ItemAndQuantity,
          Freight: a.Freight,
          GST: a.GST,
          otherCarge: otherCarge,
          total: a.PaymentType === 'TO PAY' || intCompanyID !== STA_COMPANY_ID ? a.NetAmount : a.Freight,
          PaymentType: a.PaymentType,
          Description: a.Description,
          Comments: a.Remarks,
          EWayBillNo: a.EWayBillNo,
          EWayBillStatus2: a.EWayBillStatus2,
          DispatchDate: a.DispatchDate,
          Quantity: a.Quantity,
          ItemType: a.ItemType,
          ActualWeight: a.ActualWeight,
          LRNO: a.LRNO,
          CartageAmount: a.CartageAmount,
          HamaliCharges: a.HamaliCharges,
          OtherCharges: a.OtherCharges,
        })
      }, Object.create(null))
      ListData.push({
        srNo: 'Total',
        Freight: FreightTotal,
        total: TotalTotal,
        GST: TotalGst,
        otherCarge: otherChargeTotal,
        Quantity: unitTotal,
        ActualWeight: ActualWeightTotal,
        CartageAmount: CartageAmountTotal,
        HamaliCharges: HamaliChargesTotal,
        OtherCharges: OtherChargesTotal,
        ItemAndQuantity: ItemAndQuantityTotal,
      })
      if ([STA_COMPANY_ID, SHRI_BABU, VIJAYVARGIYA_CARGO, RAMTTRAVEL_PUNE, RAMTOURS, ROYAL_TRAVELS].includes(intCompanyID) || WebDispChallanInExeFormat) {
        makePdfTable({
          head: [['Payment Type: ' + paymentType]],
          theme: 'grid',
          headStyles: {
            fillColor: [120, 177, 216],
            textColor: [0, 0, 0],
            minCellHeight: 36,
            valign: 'middle',
            cellPadding: 6,
            fontSize: dispatchChallanHeaderFontSize,
            fontStyle: dispatchChallanFontStyle,
            font: 'Roboto',
          },
          columnStyles: { 0: { cellWidth: 'auto' } },
          margin: { top: 100 },
        })
      }
      makePdfTable({
        startY: doc.lastAutoTable.finalY + ([STA_COMPANY_ID, SHRI_BABU, VIJAYVARGIYA_CARGO, RAMTTRAVEL_PUNE, RAMTOURS, ROYAL_TRAVELS, GAJRAJ].includes(intCompanyID) || WebDispChallanInExeFormat ? 0 : 12),
        margin: { top: 10, left: 30, right: 30, bottom: 20 },
        tableLineWidth: 0.6,
        tableLineColor: pdfBorderColor,
        bodyStyles: {
          lineColor: pdfBorderColor,
          lineWidth: 0.6,
        },
        columns: [STA_COMPANY_ID, SHRI_BABU, VIJAYVARGIYA_CARGO, RAMTTRAVEL_PUNE, RAMTOURS, ROYAL_TRAVELS].includes(intCompanyID) ? STADataColoumns : WebDispChallanInExeFormat ? DispatchdataColoumnEXE : DataColoumns,
        body: ListData,
        columnStyles: getDispatchChallanColumnStyles(
          [STA_COMPANY_ID, SHRI_BABU, VIJAYVARGIYA_CARGO, RAMTTRAVEL_PUNE, RAMTOURS, ROYAL_TRAVELS].includes(intCompanyID) ? STADataColoumns : WebDispChallanInExeFormat ? DispatchColoumnEXE2 : DataColoumn,
          dispatchChallanBodyFontSize
        ),
        theme: 'grid',
        headStyles: {
          fillColor: [191, 225, 255],
          textColor: [0, 0, 0],
          minCellHeight: 36,
          valign: 'top',
          cellPadding: 6,
          fontSize: dispatchChallanBodyFontSize,
          fontStyle: dispatchChallanFontStyle,
          font: 'Roboto',
        },
        didParseCell: (data) => {
          drawCellData(data)
        },
        willDrawCell: (data) => {
          if (data.row.raw.srNo === 'Total') {
            doc.setFillColor(238, 238, 238)
            doc.setTextColor(0, 0, 0)
            data.cell.styles.valign = 'middle'
            doc.setFontSize(scaleFactor * 14).setFont('Roboto', 'bold')
          }
        },
        didDrawPage: function (data) {
          if (data.pageNumber === 1) {
            doc.setTextColor(scaleFactor * 40)
            doc.addImage('/images/logo-66.png', 'JPEG', 30, 30, 50, 50)
            doc.setFontSize(scaleFactor * 20)
            doc.setTextColor(16, 79, 162)
            doc.text('Cargo System | Dispatch Challan', 30 + 60, 60)
            doc.setTextColor(0, 0, 0)
            doc.setFontSize(scaleFactor * 20).setFont('Roboto', 'bold')
            doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 60, 'right')
            jsPdfHeaderFooter(data, loginData, totalPagesExp)
          }
        },
      })
    })
    doc.setFont('Roboto')
    makePdfTable({
      margin: { top: 20, left: 30, right: 30, bottom: 5 },
      tableLineWidth: 0.6,
      tableLineColor: pdfBorderColor,
      bodyStyles: {
        lineColor: pdfBorderColor,
        lineWidth: 0.6,
      },
      columns: pdfColumns2,
      body: paymentTypeWiseList,
      columnStyles: {
        0: {
          fontSize: dispatchChallanBodyFontSize,
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          font: 'Roboto',
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          halign: 'left',
        },
        1: {
          fontSize: dispatchChallanBodyFontSize,
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          font: 'Roboto',
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          halign: 'right',
        },
        2: {
          fontSize: dispatchChallanBodyFontSize,
          cellPadding: 6,
          minCellHeight: 36,
          textColor: [0, 0, 0],
          font: 'Roboto',
          valign: 'middle',
          fontStyle: dispatchChallanFontStyle,
          halign: 'right',
        },
      },

      theme: 'grid',
      headStyles: {
        fillColor: [191, 225, 255],
        textColor: [0, 0, 0],
        minCellHeight: 36,
        valign: 'middle',
        cellPadding: 6,
        fontSize: dispatchChallanBodyFontSize,
        fontStyle: dispatchChallanFontStyle,
        font: 'Roboto',
      },
      didParseCell: (data) => {
        drawCell(data)
      },
      didDrawPage: function (data) {
        // doc.setTextColor(scaleFactor * 40)
        // doc.addImage('/images/logo-66.png', 'JPEG', 30, 30, 50, 50)
        // doc.setFontSize(scaleFactor * 20)
        // doc.setTextColor(16, 79, 162)
        // doc.text('Cargo System | Dispatch Challan', 30 + 60, 60)
        // doc.setTextColor(0, 0, 0)
        // doc.setFontSize(scaleFactor * 20).setFont('Roboto', 'bold')
        // doc.text(`Company Name :${loginData.strCompanyName}`, doc.internal.pageSize.width - data.settings.margin.left, 60, 'right')
        jsPdfHeaderFooter(data, loginData, totalPagesExp)
      },
    })
    drawPdfPageBorders()
    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }
    setTimeout(() => {
      setAllSelectedState({ ...allSelectedState, generatePDF: false })
      const pdfUrl = doc.output('bloburl')
      document.getElementById('output').data = pdfUrl
      // document.getElementById('output').data = doc.output('datauristring', 'printMemo.pdf')
    }, 2000)
  }

  //get numeric months
  function getNumericMonth(monthAbbr) {
    return String(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthAbbr) + 1).padStart(
      2,
      '0'
    )
  }

  function dateFormat(date) {
    const day = date.toString().split('-')[0]
    const month = getNumericMonth(date.toString().split('-')[1])
    const year = date.toString().split('-')[2]
    return `${day}-${month}-${year}`
  }
  useEffect(() => {
    const getLocalData = (key) => {
      return new Promise((resolve) => {
        const localData = localStorage.getItem(key)
        resolve(localData ? JSON.parse(localData) : null)
      })
    }

    const updateColumnDetails = async () => {
      try {
        let localDispatchCol = await getLocalData('DispatchMemoManageCol881312')
        let finalCols = localDispatchCol || DispatchColoumn
        if (RAJESH_TRANSPORT === loginData.intCompanyID) {
          finalCols = finalCols.filter(col => col.id !== 13)
        }
        if (GAJRAJ === loginData.intCompanyID) {
          finalCols = DispatchColoumnForGajraj
        }
        setManageColumn(finalCols)
      } catch (error) {
        console.error(error)
        let fallback = DispatchColoumn
        if (RAJESH_TRANSPORT === loginData.intCompanyID) {
          fallback = fallback.filter(col => col.id !== 13)
        }
        setManageColumn(fallback)
      }
    }
    updateColumnDetails()
  }, [loginData.intCompanyID])

  useEffect(() => {
    if (updateDispatchRes.status == 'Success') {
      updateModal(true, 'SuccessUpdatePopUp')
      setEditDispatch(false)
      setAllState({ ...allState, showListTable: false, showListAllTable: false, defaultValueForTop: true })
      setAllSelectedState({
        ...allSelectedState,
        defaultValue: true,
        transferReason: '',
        remarks: '',
        transferToBranch: '',
        selectedDriver: '',
        LrNo: [],
        BookingID: [],
        shortQtys: [],
        damageQtys: [],
        sealNumber: '',
      })
      setSelectedData([])
      setAllDataTopsection({
        ...allSelected,
        selectDestCity: 'All',
        selectDestBranch: 'All',
        selectBookingtype: 'All',
        selectconsignmentType: 'All',
        selectedButtonType: 'Booking',
      })
    }
  }, [updateDispatchRes])

  useEffect(() => {
    const todayDate = new Date().toString().split(' ')
    const year = todayDate[3]
    const day = todayDate[2]
    const month = getNumericMonth(todayDate[1])
    const today = `${year}-${month}-${day}`
    setAllSelectedState({ ...allSelectedState, defaultValue: false })
    setTodayDate(today)
    setDate({ ...date, transferFromDate: today, transferToDate: today })
  }, [])

  useEffect(() => {
    if (dispatchedLuggaged?.Table?.length >= 1) {
      const arry = dispatchedLuggaged?.Table?.map((val) => ({ ...val, checked: false }))
      setApiData({ ...apiData, CancelTransferListData: arry })
      setAllSelectedState({ ...allSelectedState, TableListData: false })
    } else {
      setAllSelectedState({ ...allSelectedState, TableListData: true, CancelTransferListData: [], cancelTransferList: false })
    }
  }, [dispatchedLuggaged])

  // All UseEffects

  useEffect(() => {
    if (dispatchMemoData.hasOwnProperty('Table')) {
      setAllSelectedState({ ...allSelectedState, load: false })
      printClick()
    }
  }, [dispatchMemoData])

  useEffect(() => {
    const TransferBranchListt = brnchList.filter(
      ({ BranchID, BranchTypeID }) => strtBrnch?.BranchID != BranchID && (BranchTypeID == 2 || BranchTypeID == 3)
    )
    setApiData({ ...apiData, TransferBranchList: TransferBranchListt, vehicleno: vehicleList, driverInformation: driverInfo })
  }, [strtBrnch, vehicleList, driverInfo])

  useEffect(() => {
    if (selelectedData?.length >= 1) {
      const lr = selelectedData.map((item) => item.LRNO)
      const bookingid = selelectedData.map((item) => item.BookingID)
      const ShortQtys = selelectedData.map(() => 0)
      const DamageQtys = selelectedData.map(() => 0)
      setAllSelectedState({ ...allSelectedState, LrNo: lr, BookingID: bookingid, shortQtys: ShortQtys, damageQtys: DamageQtys })
    } else {
      setAllSelectedState({ ...allSelectedState, LrNo: [], BookingID: [], shortQtys: [], damageQtys: [] })
    }
  }, [selelectedData])
  useEffect(() => {
    if (selectedLrData?.length >= 1) {
      const bookingid = selectedLrData.map((item) => item.BookingID)
      const BranchTransferIDS = selectedLrData.map((item) => item.DispatchDetID)
      setAllSelectedState({ ...allSelectedState, cancelBookingIds: bookingid, cancelBranchTransferIDS: BranchTransferIDS })
    } else {
      setAllSelectedState({ ...allSelectedState, cancelBookingIds: [], cancelBranchTransferIDS: [] })
    }
  }, [selectedLrData])
  useEffect(() => {
    if (loginData) {
      getVehicleList(loginData, true, 24 * 60 * 60 * 1000)
      getDriverList(loginData, true, 24 * 60 * 60 * 1000)
    }
  }, [loginData])
  useEffect(() => {
    if (cancelBranchTransfer.status == true) {
      setAllSelectedState({ ...allSelectedState, selectedLrData: [] })
      setApiData({ ...apiData, CancelTransferListData: [] })
      updateModal(true, 'SuccessCancelTransferMessage')
    }
  }, [cancelBranchTransfer])

  useEffect(() => {
    const data = GetDestinationBranch
    if (!isEmpty(loginData) && !isEmpty(strtBrnch) && destCity?.CityID) {
      data.intCompanyID = intCompanyID
      data.intBranchID = intBranchID
      data.intUserID = intUserID
      data.intCityID = destCity?.CityID || 1
      data.intIsDestinationBranch = isCrosssing ? 0 : 1
      data.intMode = 1
      data.intBookingBranchID = 0
      getDestinationBranchDispatch(data)
    }
  }, [destCity?.CityID, isCrosssing, strtBrnch])
  const [isCargoAndBusMemo, setisCargoAndBusMemo] = useState(false)
  useEffect(() => {
    if (!isEmpty(branchConfiguration) && branchConfiguration.IsCargoAndBusMemo) {
      setisCargoAndBusMemo(true)
    }
  }, [branchConfiguration])
  useEffect(() => {
    if (busmastertype.data == 3) {
      const tripApiData = JSON.parse(JSON.stringify(GetBusAndCargoTripMaping))
      tripApiData.intVehicleID = selectedVehicle?.VehicleID
      tripApiData.intFromCityID = strtCity.CityID
      tripApiData.intToCityID = isUpdate ? editDispatchRes[0].DestinationCityID : isCrosssing ? crossingCity?.CityID : destCity?.CityID
      tripApiData.intMode = 1
      getbusAndCargoTripMaping(tripApiData)
    } else if (busmastertype) {
      if (editDispatch) {
        getUpdateDispatchConfirmation()
      } else {
        getDispatchConfirmation()
      }
    }
  }, [busmastertype])
  const [selectedTrip, setSelectedTrip] = useState(false)
  const [isUpdate, setIsUpdate] = useState(false)
  const [editDispatchItem, setEditDispatchItem] = useState(false)
  useEffect(() => {
    if (tripMapingData.length) {
      setSelectedTrip(tripMapingData[0])
      if (isUpdate) {
        if (tripMapingData.length == 1) {
          getUpdateDispatchConfirmation()
        } else if (tripMapingData.length > 1) {
          updateModal(true, tripSelectionPopup)
        }
      } else {
        updateModal(true, tripSelectionPopup)
        // if (tripMapingData.length == 1) {
        //   getDispatchConfirmation()
        // } else if (tripMapingData.length > 1) {
        //   updateModal(true, tripSelectionPopup)
        // }
      }
    }
  }, [tripMapingData])

  useEffect(() => {
    if (dispatchInsertResult.status === 'Success') {
      if (!isEmpty(dispatchInsertResult)) {
        updateModal(true, dispatchSuccessModel)
        setAllState({ ...allState, showListTable: false, showListAllTable: false, defaultValueForTop: true })
        setAllSelectedState({
          ...allSelectedState,
          defaultValue: true,
          transferReason: '',
          remarks: '',
          transferToBranch: '',
          selectedDriver: '',
          LrNo: [],
          BookingID: [],
          shortQtys: [],
          damageQtys: [],
          sealNumber: '',
        })
        setSelectedData([])
        setAllDataTopsection({
          ...allSelected,
          selectDestCity: 'All',
          selectDestBranch: 'All',
          selectBookingtype: 'All',
          selectconsignmentType: 'All',
          selectedButtonType: 'Booking',
        })
      }
    }
  }, [dispatchInsertResult])

  useEffect(() => {
    if (dispatchResultList.length) {
      updateModal()
      setAllState({ ...allState, showListTable: false, showListAllTable: false, defaultValueForTop: true })
      setAllSelectedState({
        ...allSelectedState,
        defaultValue: true,
        transferReason: '',
        remarks: '',
        transferToBranch: '',
        selectedDriver: '',
        LrNo: [],
        BookingID: [],
        shortQtys: [],
        damageQtys: [],
        sealNumber: '',
      })
      setSelectedData([])
      setAllDataTopsection({
        ...allSelected,
        selectDestCity: 'All',
        selectDestBranch: 'All',
        selectBookingtype: 'All',
        selectconsignmentType: 'All',
        selectedButtonType: 'Booking',
      })
    }
  }, [dispatchResultList])

  useEffect(() => {
    if (editDispatchRes.length) {
      dispatchEditHandle()
    }
  }, [editDispatchRes])

  const dispatchEditHandle = () => {
    setAllSelectedState({ ...allSelectedState, cancelEditLrNo: editDispatchItem.LRNO })
    setEditDispatchData(editDispatchItem)
    setAllState({ ...allState, showListTable: true })
    setEditDispatch(true)
    updateModal(false)
  }
  let repeatdata = [
    { id: 0, name: 'contains', colName: 'IsReceived' },
    { id: 1, name: 'contains', colName: 'LRNO' },
    { id: 2, name: 'contains', colName: 'BookingDateTime' },
    { id: 3, name: 'contains', colName: 'DispatchDateTime' },
    { id: 4, name: 'contains', colName: 'Sender' },
    { id: 5, name: 'contains', colName: 'RecName' },
    { id: 6, name: 'contains', colName: 'FromCity' },
    { id: 7, name: 'contains', colName: 'ToCity' },
    { id: 8, name: 'contains', colName: 'DispatchedTo' },
    { id: 9, name: 'contains', colName: 'VehicleNo' },
  ]
  const handleChangeContain = (id, name) => {
    var userInput = document.getElementsByName('cancelSearchInput')[id].value
    var count = 0
    const lData = []
    const data = CancelTransferListData
    if (userInput !== '') {
      var regex = new RegExp(userInput.trim().replace(/\\/g, "\\\\"), 'i')
      {
        data.map((val) => {
          if ((val[name] != null ? val[name].toString() : '').search(regex) !== -1) {
            const x = {
              BookingDateTime: val.BookingDateTime,
              BookingID: val.BookingID,
              DispatchDateTime: val.DispatchDateTime,
              DispatchDetID: val.DispatchDetID,
              DispatchID: val.DispatchID,
              DispatchedTo: val.DispatchedTo,
              FromCity: val.FromCity,
              IsReceived: val.IsReceived,
              LRNO: val.LRNO,
              RecName: val.RecName,
              Select: val.Select,
              Select1: val.Select1,
              Sender: val.Sender,
              ToCity: val.ToCity,
              VehicleNo: val.VehicleNo,
              checked: val.checked,
            }
            lData.push(x)
            count++
          }
        })
      }
      setFiltered(lData)
      setSearchStatus(true)
    } else {
      setFiltered([])
      setSearchStatus(false)
    }
  }
  // for show error
  // const handleAlert = (msg = false) => {
  //   if (!(msg instanceof Event)) {
  //     if (msg) {
  //       updateAlert({ show: true, msg })
  //     } else {
  //       updateAlert({ show: false, msg: '' })
  //     }
  //   }
  // }
  const onKeyDown = (id, e) => {
    switch (id) {
      case 'TransferReason':
        if (e.key === 'Enter') {
          document.getElementById('selectTV').focus()
        } else if (e.key === 'Escape') {
          document.getElementById('TrToBranch').focus()
        }
        break
      case 'remarks':
        if (e.key === 'Enter') {
          document.getElementById('Transferbtn').focus()
        } else if (e.key === 'Escape') {
          document.getElementById('selectDN').focus()
        }
        break
      default:
        break
    }
  }
  const getDispatchData = (selelectedData) => {
    const strBookingIDs = selelectedData.map((u) => u.BookingID).join('^')
    const lrNos = selelectedData.map((u) => u.LRNO).join('^')
    const voucherNo = selelectedData[0]?.VoucherNo
    const branchAndCityList = selelectedData.reduce(
      (acc, curr) => {
        if (!acc.tracker.has(curr.DestinationBranchID)) {
          acc.tracker.add(curr.DestinationBranchID)
          acc.list.push({
            DestinationBranchID: curr.DestinationBranchID,
            DestinationCityID: curr.DestinationCityID,
          })
        }
        return acc
      },
      { list: [], tracker: new Set() }
    ).list
    const firstData = dispatchData?.Table.find(item => item.BookingID === selelectedData[0].BookingID)
    const data = JSON.parse(JSON.stringify(DispatchInsertV2))
    data.intFromCityID = strtCity.CityID
    data.intToCityID = [HANS_COMPANY_ID].includes(intCompanyID) ? destCity?.CityID : (isCrosssing && HasCrossingCity) || godownDispatch ? crossingCity.CityID : firstData.DestinationCityID
    // data.intToCityID = (isCrosssing && HasCrossingCity) || godownDispatch ? crossingCity.CityID : firstData.DestinationCityID
    data.intFromBranchID = strtBrnch.BranchID
    // data.intToBranchID = (isCrosssing && HasCrossingCity) || godownDispatch ? crossingBranch.BranchID : firstData.DestinationBranchID
    data.intToBranchID = [HANS_COMPANY_ID].includes(intCompanyID) ? destBrnch?.BranchID : (isCrosssing && HasCrossingCity) || godownDispatch ? crossingBranch.BranchID : firstData.DestinationBranchID
    data.intCompanyID = intCompanyID
    data.strVehicleType = vehicleType
    data.strVehicleNo = vehicleType === vehicleTypeList[0] ? selectedVehicle?.VehicleNo || 0 : selectedHVehicle || 0
    data.strRemarks = remarks
    data.intUserID = intUserID
    data.strBookingIDs = strBookingIDs
    data.intVehicleID = selectedVehicle?.VehicleID || 0
    data.intDriverId = selectedDriver?.DriverConductorID || 0
    data.strLRNos = lrNos
    data.intVoucherNo = voucherNo
    data.strSealNo = sealNumber
    data.TripID = selectedTrip?.TripID || 0
    data.ChartDate = selectedTrip?.ChartDate || 0
    data.IsChangeDestinationBranch = isCrosssing ? (changedDestinationBranch && changedDestinationBranch.BranchID ? 1 : 0) : 0
    data.tripsheetvehicleno = formatVehicleNoForFleetOp(
      vehicleType === vehicleTypeList[0] ? selectedVehicle?.VehicleNo || 0 : selectedHVehicle || 0
    )
    data.tripsheetno = fleetOpData?.tripSheetNumber || ''
    data.tripsheetcreationdate = fleetOpData?.tripCreationDateTime || ''
    data.route = fleetOpData?.route || ''
    data.SourceCityID = 0
    if (inputCheck) {
      //delete data.strBookingIDs
      const selBookId = selelectedData.map(({ BookingID }) => BookingID)
      const currentBranchDispatch =
        isCrosssing && HasCrossingCity
          ? dispatchData?.Table
          : dispatchData?.Table.filter((a) => a.DestinationBranchID === selelectedData[0].DestinationBranchID)
      data.IsDispatchAllLrs = currentBranchDispatch.length === selelectedData?.length ? 1 : 0
      data.ExceptionLRIDs = currentBranchDispatch.filter((item) => !selBookId?.includes(item.BookingID))
        ?.map((obj) => obj?.BookingID)
        ?.join('^')
      data.strLRNos = ''
      data.ConsignmentType = selectedConsignment?.ConsignmentSubTypeID //All -0
      data.DateMode = allMiddleSectionData?.dispatchDateMode === 'All' ? 0 : 1
      data.DateFrom =
        allMiddleSectionData?.dispatchDateMode === 'All'
          ? ''
          : allMiddleSectionData?.dispatchDateMode === 'Date'
            ? moment(allMiddleSectionData?.pendingDate).format('YYYY-MM-DD')
            : moment(allMiddleSectionData?.pendingDate).format('YYYY-MM-01')
      data.DateTo =
        allMiddleSectionData?.dispatchDateMode === 'All'
          ? ''
          : allMiddleSectionData?.dispatchDateMode === 'Date'
            ? moment(allMiddleSectionData?.pendingDate).format('YYYY-MM-DD')
            : moment(allMiddleSectionData?.pendingDate).format('YYYY-MM-31')
      data.PaymentType = bookingType?.typeId //All 0
      //data.SourceCityID = strtCity?.CityID

      data.DestinationCityID = selelectedData[0].DestinationCityID
      data.DestinationBranchID = selelectedData[0].DestinationBranchID
      data.DestCityIDs = branchAndCityList.map(a => a.DestinationCityID).join('^')
      data.DestBranchIDs = branchAndCityList.map(a => a.DestinationBranchID).join('^')
      data.intToCityID = [HANS_COMPANY_ID].includes(intCompanyID) ? destCity?.CityID : (isCrosssing && HasCrossingCity) || godownDispatch ? crossingCity?.CityID : selelectedData[0].DestinationCityID
      data.intToBranchID = [HANS_COMPANY_ID].includes(intCompanyID) ? destBrnch?.BranchID : (isCrosssing && HasCrossingCity) || godownDispatch ? crossingBranch?.BranchID : selelectedData[0].DestinationBranchID
      data.VoucherNo = voucherNo
    }
    return data
  }
  const insertDispatch = () => {
    if ((isCrosssing && HasCrossingCity) || godownDispatch) {
      const data = getDispatchData(selelectedData)
      if (inputCheck) {
        insertDispatchAllV2Data(data)
      } else {
        insertDispatchData(data)
      }
      setResetFlag(!resetFlag)
      updateModal(false)
    } else {
      let DispatchDataList = [];
      if ([HANS_COMPANY_ID].includes(intCompanyID)) {
        DispatchDataList = [getDispatchData(selelectedData)];
      } else {
        const groupedSelelectedData = groupByUniqueId(selelectedData, 'DestinationBranchID');
        DispatchDataList = groupedSelelectedData.map((cityDispatch) => getDispatchData(cityDispatch));
      }
      // const groupedSelelectedData = groupByUniqueId(selelectedData, 'DestinationBranchID')
      // const DispatchDataList = groupedSelelectedData.map((cityDispatch) => getDispatchData(cityDispatch));
      if (inputCheck) {
        fetchInsertDispatchAll(DispatchDataList)
      } else {
        fetchInsertDispatch(DispatchDataList)
      }
    }
  }
  const updateInsertDispatch = () => {
    const dispatchApiData = UpdateDispatch
    dispatchApiData.intDispatchID = editDispatchData.DispatchDetID
    dispatchApiData.strVehicleNo = selectedVehicle?.VehicleNo || 0
    dispatchApiData.intToCityID = editDispatchRes[0].DestinationCityID
    dispatchApiData.intToBranchID = editDispatchRes[0].DispatchToBranch
    dispatchApiData.strRemarks = remarks
    dispatchApiData.intDriverID = selectedDriver?.DriverConductorID || 0
    dispatchApiData.intVehicleID = selectedVehicle?.VehicleID || 0
    dispatchApiData.strsealNo = sealNumber
    dispatchApiData.intTripID = selectedTrip?.TripID || 0
    dispatchApiData.dtChartDate = selectedTrip?.ChartDate || 0
    dispatchApiData.intUserID = intUserID
    updateDispatch(dispatchApiData)
    updateModal(false)
  }
  const isValidDispatch = () => {
    if (selelectedData.length < 1) {
      handleAlert(error.SELECT_LR)
      return false
    } else if (loginData?.intCompanyID === 406) {
      if (vehicleType === vehicleTypeList[1]) {
        //validation for if vehicleTypeList===HV
        //check payment type is TOPAY 2 or TOPAY(MANUAL)7 OR COD 4 then error should show
        const hasInvalidPaymentType = selelectedData.some(
          (obj) => obj.PaymentType === '2' || obj.PaymentType === '4' || obj.PaymentType === '7'
        )
        if (hasInvalidPaymentType) {
          handleAlert('Dispatch not allowed for ToPay/TopayManual/COD in Hired Vehicle')
          return false
        }
      }
    }
    if (vehicleType === vehicleTypeList[0]) {
      if (!selectedVehicle) {
        handleAlert(error.VEHICLE_NO);
        return false;
      }
    }
    if (vehicleType === vehicleTypeList[1]) {
      if (!selectedHVehicle) {
        handleAlert(error.VEHICLE_NO);
        return false;
      }
    }

    if (vehicleType === vehicleTypeList[0] && false) {
      const tempqw = selectedHVehicle.split('-');
      if (tempqw.length !== 4) {
        handleAlert(error.VEHICLE_NO_FORMAT);
        return false;
      }
    }
    if (loginData?.intCompanyID === HANS_COMPANY_ID) {
      if (selectedDriver === '') {
        handleAlert('Please select Driver Name');
        return false;
      }
    }
    if (isCrosssing) {
      if (!crossingCity && HasCrossingCity) {
        handleAlert(error.SELECT_CROSSING_CITY);
        return false;
      }
      if (!crossingBranch && HasCrossingCity) {
        handleAlert(error.SELECT_CROSSING_BRANCH);
        return false;
      }
    }

    return true;
  };

  const isValidDispatchUpdate = () => {
    if (vehicleType === vehicleTypeList[0]) {
      if (!selectedVehicle) {
        handleAlert(error.VEHICLE_NO)
        return false
      }
    }
    if (vehicleType === vehicleTypeList[1]) {
      if (!selectedHVehicle) {
        handleAlert(error.VEHICLE_NO);
        return false;
      }
    }
    if (vehicleType === vehicleTypeList[0] && false) {
      let tempqw = selectedHVehicle.split('-')
      if (tempqw.length != 4) {
        handleAlert(error.VEHICLE_NO_FORMAT)
      }
    }
    if (isCrosssing) {
      if (!crossingCity && HasCrossingCity) {
        handleAlert(error.SELECT_CROSSING_CITY)
        return false
      }
      if (!crossingBranch && HasCrossingCity) {
        handleAlert(error.SELECT_CROSSING_BRANCH)
        return false
      }
    }
    return true
  }
  const getDispatchConfirmation = () => {
    setAllSelectedState({ ...allSelectedState, load: false })
    updateModal(true, dispatchConfirmationModel)
  }
  const getUpdateDispatchConfirmation = () => {
    updateModal(true, 'UpdatePopUp')
  }
  const printMemoBychallanNumber = (challanNumber) => {
    setAllSelectedState({ ...allSelectedState, load: true })
    updateModal(true, printMemoPopupModal)
    let printObj = JSON.parse(JSON.stringify(GetDispatchMemoData))
    printObj.intCompanyID = intCompanyID
    printObj.intFromCityID = strtCity?.CityID
    printObj.intFromBranchID = strtBrnch?.BranchID
    printObj.intChallanNo = Number(challanNumber)
    printObj.intUserID = intUserID
    dispatchMemo(printObj, UseToPayAsCOD)
  }
  //for All Onclick
  const onClick = (id, item) => {
    switch (id) {
      case `confirmDispatch`:
        insertDispatch()
        break
      case 'UpdateDispatch':
        updateInsertDispatch()
      case 'CANCELTRANSFER':
        updateModal(true, cancelDispatchModel)
        const todayDate = new Date().toString().split(' ')
        const year = todayDate[3]
        const day = todayDate[2]
        const month = getNumericMonth(todayDate[1])
        const currentDate = `${year}-${month}-${day}`
        setDate({ ...date, transferFromDate: currentDate, transferToDate: currentDate })
        setAllSelectedState({
          ...allSelectedState,
          TableListData: null,
          SourceCityOp: 0,
          DestinationCityOp: 0,
        })

        break
      case 'CANCELTRANSFERCLOSE':
        updateModal(false, 'CANCELTRANSFER')
        break
      case 'Dispatch':
        if (isValidDispatch()) {
          if (intCompanyID === STA_COMPANY_ID && vehicleType === vehicleTypeList[0]) {
            dispatch(getFleetOpTripMaping({ vehicleNumber: formatVehicleNoForFleetOp(selectedVehicle?.VehicleNo) }))
              .then((res) => {
                const { ErrMessage, status, Data } = res
                if (status === 'Success') {
                  const { latestTripDetails = {} } = Data
                  setFleetOpData(latestTripDetails)
                  getDispatchConfirmation()
                } else {
                  handleAlert(ErrMessage)
                }
              })
              .catch((e) => console.log(e))
          } else if (isCargoAndBusMemo) {
            if (vehicleType === vehicleTypeList[0]) {
              const tripApiData = JSON.parse(JSON.stringify(GetBusAndCargoTripMaping))
              tripApiData.intVehicleID = selectedVehicle?.VehicleID
              tripApiData.intFromCityID = strtCity.CityID
              tripApiData.intToCityID = isCrosssing ? crossingCity?.CityID : destCity?.CityID
              getbusAndCargoTripMaping(tripApiData)
            } else {
              getDispatchConfirmation()
            }
          } else {
            getDispatchConfirmation()
          }
        }
        break
      case 'UpdateDispatchModal':
        if (isValidDispatchUpdate()) {
          //check valid dispatch update
          setIsUpdate(true)
          if (isCargoAndBusMemo) {
            if (vehicleType === vehicleTypeList[0]) {
              const tripApiData = JSON.parse(JSON.stringify(GetBusAndCargoTripMaping))
              tripApiData.intVehicleID = selectedVehicle?.VehicleID
              tripApiData.intFromCityID = strtCity.CityID
              tripApiData.intToCityID = editDispatchRes[0].DestinationCityID
              getbusAndCargoTripMaping(tripApiData)
            } else {
              getUpdateDispatchConfirmation()
            }
          } else {
            getUpdateDispatchConfirmation()
          }
        }
        break
      case 'CLosePopupTransfer':
        updateModal(false, 'SuccessTransfer')
        break
      case 'successfullTransferclose':
        updateModal(false, 'SuccessTransferMessage')
        break
      case 'cancelGenerate':
        const getDispatched = GetDispatched
        getDispatched.intFromCityID = strtCity?.CityID
        getDispatched.intFromBranchID = strtBrnch?.BranchID
        getDispatched.intToCityID = 0
        getDispatched.dtFromDate = date.transferFromDate
        getDispatched.dtToDate = date.transferToDate
        // getDispatched.SourceCityID = strtCity?.CityID
        getDispatched.SourceCityID = 0
        getDispatched.DestinationCityID = 0
        getDispatchedLuggage(GetDispatched)
        setAllSelectedState({ ...allSelectedState, cancelTransferList: true })
        break
      case 'CancelTransferPopup':
        if (selectedLrData.length < 1) {
          handleAlert(error.SELECT_LR)
        } else {
          updateModal(true, 'CancelTransferMessage')
        }
        break
      case 'cancelTransfer':
        const cancelBookingid = cancelBookingIds.join('^').toString()
        const cancelBranchIds = cancelBranchTransferIDS.join('^').toString()
        updateModal(false, 'CancelTransferMessage')
        const Canceldata = CancelDispatchInsertUpdate
        Canceldata.strBookingIDs = cancelBookingid
        Canceldata.strDispatchIDS = cancelBranchIds
        Canceldata.intIsShortReceipt = 0
        Canceldata.intUsreID = intUserID
        Canceldata.strComments = ''
        cancelDIspatch(Canceldata)
        break
      case 'closeCancelTransfer':
        updateModal(false, 'CancelTransferMessage')
        break
      case 'successfullTransferCancel':
        updateModal(false, 'SuccessCancelTransferMessage')
        break
      case 'successfullTransferCancelclose':
        updateModal(false, 'SuccessCancelTransferMessage')
        break
      case 'printMemoPopUp':
        setAllSelectedState({ ...allSelectedState, load: false, challanNumber: '' })
        updateModal(true, printMemoInputModal)
        break
      case 'printMemo':
        if (challanNumber === '') {
          handleAlert(error.ENTER_CHALLAN_NUMBER)
        } else {
          setAllSelectedState({ ...allSelectedState, load: true })
          updateModal(true, printMemoPopupModal)
          let printObj = JSON.parse(JSON.stringify(GetDispatchMemoData))
          printObj.intCompanyID = intCompanyID
          printObj.intFromCityID = strtCity?.CityID
          printObj.intFromBranchID = strtBrnch?.BranchID
          printObj.intChallanNo = Number(challanNumber)
          printObj.intUserID = intUserID
          dispatchMemo(printObj, UseToPayAsCOD)
        }
        break
      case 'LastTransferPrintBTN':
        setAllSelectedState({ ...allSelectedState, load: false })
        updateModal(true, lastDispatchPrintModel)
        break
      case 'LastDispatchPrint':
        setAllSelectedState({ ...allSelectedState, load: true })
        let getDispatchMemoData = JSON.parse(JSON.stringify(GetDispatchMemoData))
        getDispatchMemoData.intCompanyID = intCompanyID
        getDispatchMemoData.intFromCityID = strtCity?.CityID
        getDispatchMemoData.intFromBranchID = strtBrnch?.BranchID
        getDispatchMemoData.intChallanNo = dispatchInsertResult?.DispatchDetails?.[0]?.VoucherNo || 0
        getDispatchMemoData.intUserID = intUserID
        dispatchMemo(getDispatchMemoData, UseToPayAsCOD)
        break
      case 'printDispatch':
        setAllSelectedState({ ...allSelectedState, load: true })
        updateModal(true, dispatchPrintModel)
        let printObj2 = JSON.parse(JSON.stringify(GetDispatchMemoData))
        printObj2.intCompanyID = intCompanyID
        printObj2.intFromCityID = strtCity?.CityID
        printObj2.intFromBranchID = strtBrnch?.BranchID
        printObj2.intUserID = intUserID
        printObj2.strDispatchIDs = dispatchInsertResult?.DispatchDetails?.[0]?.DispatchID || 0
        dispatchMemo(printObj2, UseToPayAsCOD)
        break
      case 'LastDispatchPrintClose':
        updateModal(false, 'LastDispatchPrint')
        break
      case 'EditDispatch':
        const data = {}
        data.intCompanyID = intCompanyID
        data.intUserID = intUserID
        data.intDispatchDetID = item.DispatchDetID
        setEditDispatchItem(item)
        editDispatchAction(data)
        break
      case 'closeUpdateTransfer':
        updateModal(false, 'UpdatePopUp')
        break
      case 'successfullTransferUpdate':
        window.location.reload()
        break
      default:
        break
    }
  }
  //All handle Change
  const handleChange = (e, id) => {
    switch (id) {
      case 'TransferReason':
        setAllSelectedState({ ...allSelectedState, transferReason: e.target.value })
        break
      case 'remark':
        setAllSelectedState({ ...allSelectedState, remarks: e.target.value })
        break
      case 'sealno':
        setAllSelectedState({ ...allSelectedState, sealNumber: e.target.value })
        break
      case 'transferfromdate':
        const Fromdate = e._d.toString().split(' ')
        const fromyear = Fromdate[3]
        const fromday = Fromdate[2]
        const frommonth = getNumericMonth(e._d.toString().split(' ')[1])
        const fromcurrentDate = `${fromyear}-${frommonth}-${fromday}`
        setDate({ ...date, transferFromDate: fromcurrentDate })
        break
      case 'transferTodate':
        const Todate = e._d.toString().split(' ')
        const year = Todate[3]
        const day = Todate[2]
        const month = getNumericMonth(e._d.toString().split(' ')[1])
        const currentDate = `${year}-${month}-${day}`
        setDate({ ...date, transferToDate: currentDate })

        break
      case 'cancelListData':
        const { checked, id } = e.target
        if (checked) {
          const data = CancelTransferListData.map((val) => {
            if (val.BookingID === Number(id)) {
              val.checked = true
            }
            return val
          })
          setApiData({ ...allSelectedState, CancelTransferListData: data })
          const selecteddata = CancelTransferListData?.filter((val) => val.BookingID == Number(e.target.id))
          const selectedObject = [...selectedLrData, selecteddata[0]]
          setAllSelectedState({ ...allSelectedState, selectedLrData: selectedObject })
        } else {
          const data = CancelTransferListData.map((val) => {
            if (val.BookingID === Number(id)) {
              val.checked = false
            }
            return val
          })
          setApiData({ ...allSelectedState, CancelTransferListData: data })
          const selecteddata = selectedLrData.filter((item) => item.BookingID !== Number(id))
          setAllSelectedState({ ...allSelectedState, selectedLrData: selecteddata })
        }
        break
      case 'challanNO':
        setAllSelectedState({ ...allSelectedState, challanNumber: e.target.value })
        break
      default:
        break
    }
  }
  const CancelDispatchPopup = () => {
    return (
      <Modal headTxt={`Cancel Dispatch`} width={'95%'} updateModal={updateModal} sx={{ marginTop: '20px' }}>
        <Stack className="cancelDispatchHeader">
          <Grid container sx={{ background: '#e1f2fe' }}>
            <Grid item xs={6} md={2}>
              <Item sx={{ background: '#e1f2fe' }}>
                <div className="input--container date-picker" style={{ width: '100%' }}>
                  <Datepicker
                    className="deliver-date-picker"
                    name={'filter_from_dt'}
                    type="filter_from_dt"
                    // statusChecked={true}
                    dateChange={(date) => {
                      handleChange(date, 'transferfromdate')
                    }}
                    label={'Dispatch From Date'}
                    disabled={false}
                    star={true}
                  />
                </div>
              </Item>
            </Grid>
            <Grid item xs={6} md={2}>
              <Item sx={{ background: '#e1f2fe' }}>
                <div className="input--container date-picker" style={{ width: '100%' }}>
                  <Datepicker
                    className="deliver-date-picker"
                    name={'filter_from_dt'}
                    type="filter_from_dt"
                    // statusChecked={true}
                    dateChange={(date) => {
                      handleChange(date, 'transferTodate')
                    }}
                    label={'Dispatch To Date'}
                    disabled={false}
                    star={true}
                  />
                </div>
              </Item>
            </Grid>
            <Grid item xs={6} md={3}>
              <Item sx={{ background: '#e1f2fe' }}>
                <DropDownOA
                  type={SOURCE_CITY_OP}
                  //  field="compulsory"
                  defaultvalue={cityObj.CityName}
                  data={[cityObj, ...cityList] || []}
                  width="100%"
                  searchPlaceholder={`Search ${SOURCE_CITY_OP}`}
                  label={SOURCE_CITY_OP}
                  tabIndex="2"
                  dataKey={`CityName`}
                  idKey={`CityID`}
                  allValues={allSelectedState}
                  setAllValue={setAllSelectedState}
                />
              </Item>
            </Grid>
            <Grid item xs={6} md={3}>
              <Item sx={{ background: '#e1f2fe' }}>
                <DropDownOA
                  type={DESTOINATION_CITY_OP}
                  //  field="compulsory"
                  defaultvalue={'All'}
                  data={([cityObj, ...cityList] || []).filter(({ CityID }) => strtCity?.CityID != CityID)}
                  width="100%"
                  searchPlaceholder={`Search ${DESTOINATION_CITY_OP}`}
                  label={DESTOINATION_CITY_OP}
                  tabIndex="2"
                  dataKey={`CityName`}
                  idKey={`CityID`}
                  sx={{ background: 'white', color: 'white' }}
                  allValues={allSelectedState}
                  setAllValue={setAllSelectedState}
                />
              </Item>
            </Grid>
            <Grid item xs={6} md={2}>
              <Item sx={{ background: '#e1f2fe', marginLeft: '10px' }}>
                <Button
                  className="select-lr-btn3"
                  variant="contained"
                  color="error"
                  style={{ cursor: 'pointer', padding: '6px', fontSize: '15px', background: '#ff0000' }}
                  onClick={() => onClick('cancelGenerate')}
                >
                  Generate
                </Button>
              </Item>
            </Grid>
          </Grid>
        </Stack>
        <Stack sx={{ height: 450, minWidth: 700 }}>
          <TableContainer className="lr-popup-table lrModel cancelTransferTable" component={Paper}>
            <Table style={{}} className="table1 table-branch2" size="small" aria-label="a dense table">
              <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
                <TableRow>
                  <TableCell style={{ fontSize: '12px' }}>Select</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Is Received</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>LR No.</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>LR Date</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Dispatch Date</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Sender</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Receiver</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Source City</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Transfer City</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Dispatched To</TableCell>
                  <TableCell style={{ fontSize: '12px' }}>Vehicle No.</TableCell>
                  {/* <TableCell style={{ fontSize: '12px' }}>Action</TableCell> */}
                </TableRow>
                <TableRow>
                  <TableCell className="checkbox-ctrl"></TableCell>
                  {repeatdata.map((item, i) => (
                    <TableCell style={{ padding: '6px' }} key={i + '222w3'}>
                      <div className="filter-input" style={{ fontSize: '12px' }}>
                        {/* <span className="field">{item.name}</span> */}
                        <input
                          className="field"
                          name="cancelSearchInput"
                          placeholder={item.name}
                          onChange={() => {
                            handleChangeContain(item.id, item.colName)
                          }}
                          style={{ width: '75px' }}
                        />
                        <FilterAltIcon />
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody className="filter-data-row">
                {cancelTransferList &&
                  (searchStatus ? filtered : CancelTransferListData)?.map((item, index) => (
                    <TableRow key={index + 'eessw'}>
                      <TableCell className="checkbox-ctrl" style={{ paddingTop: '9px' }}>
                        <input
                          type="checkbox"
                          id={item.BookingID}
                          onChange={(e) => handleChange(e, 'cancelListData')}
                          checked={item.checked}
                        />
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.IsReceived}>
                          {item.IsReceived}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.IsReceived}>
                          {item.LRNO}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.BookingDateTime}>
                          {dateFormat(item.BookingDateTime)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.TransferDateTime}>
                          {dateFormat(item.DispatchDateTime)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.Sender}>
                          {item.Sender}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.RecName}>
                          {item.RecName}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.FromCity}>
                          {item.FromCity}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.ToCity}>
                          {item.ToCity}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.TransferedTo}>
                          {item.DispatchedTo}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span style={{ fontSize: '11px' }} title={item.VehicleNo}>
                          {item.VehicleNo}
                        </span>
                      </TableCell>

                      {/* <TableCell>
                        <span
                          style={{ display: 'flex', color: '#007bfd', fontSize: '13px', fontWeight: 'bold' }}
                          onClick={() => onClick('EditDispatch', item)}
                        >
                          <EditIcon sx={{ marginRight: '3px' }} />
                          Edit
                        </span>
                      </TableCell> */}
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
            {TableListData == true ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', color: 'red' }}>
                  <span>No results found. Please refine your search parameters and search again.</span>
                </div>
              </>
            ) : TableListData == false ? (
              ''
            ) : (
              ''
            )}
          </TableContainer>
        </Stack>
        <Stack>
          <div className="modal-btn-grp">
            <Button
              className="cancel-btn"
              sx={{ marginRight: '5px' }}
              variant="outlined"
              color="error"
              onClick={() => onClick('CANCELTRANSFERCLOSE')}
            >
              Cancel
            </Button>
            <Button className="select-lr-btn4" variant="contained" onClick={() => onClick('CancelTransferPopup')}>
              Cancel Dispatch
            </Button>
          </div>
        </Stack>
      </Modal>
    )
  }

  const CancelTransferModal = (isRecve = false) => {
    return (
      <Modal headTxt={`Confirm`} width={'35%'} updateModal={updateModal}>
        <Stack>
          <Box style={{ margin: '20px', fontSize: '19px' }}>
            <div>Please confirm you want to Cancel Dispatch of selected consignment/s</div>
          </Box>
        </Stack>
        <Stack>
          {/* background: '#f15a22' */}
          <div className="modal-btn-grp">
            <button
              autoFocus
              id="deliveryyes"
              style={{ background: '#ff0000', color: 'white', padding: '7px 20px', cursor: 'pointer' }}
              onClick={() => onClick('cancelTransfer')}
            >
              Yes
            </button>
            <Button
              className="select-lr-btn"
              variant="outlined"
              color="error"
              onClick={() => onClick('closeCancelTransfer')}
              style={{ cursor: 'pointer' }}
            >
              No
            </Button>
          </div>
        </Stack>
      </Modal>
    )
  }
  const CancelSuccessModal = (isRecve = false) => {
    return (
      <Modal headTxt={`Confirm`} width={'25%'} updateModal={updateModal}>
        <Stack>
          <Box style={{ margin: '10px', fontSize: '17px' }}>
            <div> Successfull Transfer Cancel of Selected LR</div>
          </Box>
        </Stack>
        <Stack>
          <div className="modal-btn-grp" style={{ marginRight: '10px' }}>
            <button
              autoFocus
              id="deliveryyes"
              style={{ background: '#ff0000', cursor: 'pointer', color: 'white', padding: '7px 20px' }}
              onClick={() => onClick('successfullTransferCancel')}
            >
              Ok
            </button>
          </div>
        </Stack>
      </Modal>
    )
  }
  const dispatchConfirmationPopup = () => {
    const data = {
      successMessage: 'Please confirm you want to Dispatch consignment/s',
      otherMessage: '',
      buttonId1: 'deliveryyes',
      buttonId2: '',
      yesAction: () => {
        onClick('confirmDispatch')
      },
      noAction: () => onClick('CLosePopupTransfer'),
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const UpdateDispatchConfirmationPopup = (isRecve = false) => {
    const data = {
      successMessage: 'Please confirm you want to Update Dispatch of selected consignment/s',
      otherMessage: '',
      buttonId1: '',
      buttonId2: '',
      yesAction: () => {
        onClick('UpdateDispatch')
      },
      noAction: () => onClick('closeUpdateTransfer'),
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }

  const MultiDispatchPrint = () => {
    return (
      <Modal showHeader={false} width={'50%'} updateModal={() => { }}>
        <div className={`model--header`}>
          <div>
            <div>Print Dispatch Memo</div>
            <div style={{ fontSize: '12px', lineHeight: 'initial' }}></div>
          </div>
        </div>
        <Stack>
          <Box style={{ margin: '20px', fontSize: '19px' }}>
            <Typography sx={{ fontSize: '14px', textAlign: 'center' }}>Luggage Dispatch Successful, Please Take Print</Typography>
          </Box>
          <Box style={{ margin: '20px', fontSize: '19px' }}>
            <Table>
              <TableHead>
                <TableRow style={{ fontSize: '19px' }}>
                  <TableCell sx={{ padding: 0, fontSize: '14px' }}>Voucher No</TableCell>
                  <TableCell sx={{ padding: 0, fontSize: '14px' }}>Dispatched To City</TableCell>
                  <TableCell sx={{ padding: 0, fontSize: '14px' }}>Dispatched To Branch</TableCell>
                  <TableCell sx={{ padding: 0, fontSize: '14px' }}></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dispatchResultList.map((dispatchData) => {
                  const { VoucherNo, DispatchedToCity, DispatchedToBranch } = dispatchData
                  return (
                    <TableRow style={{ fontSize: '14px' }}>
                      <TableCell sx={{ padding: 0, fontSize: '14px' }}>{VoucherNo}</TableCell>
                      <TableCell sx={{ padding: 0, fontSize: '14px' }}>{DispatchedToCity}</TableCell>
                      <TableCell sx={{ padding: 0, fontSize: '14px' }}>{DispatchedToBranch}</TableCell>
                      <TableCell sx={{ padding: 0, fontSize: '14px', textAlign: 'right' }}>
                        <Button
                          style={{
                            background: 'rgb(255, 0, 0)',
                            color: 'white',
                            padding: '7px 20px',
                            margin: '5px 0',
                            fontSize: '14px',
                            height: '30px'
                          }}
                          onClick={() => {
                            printMemoBychallanNumber(VoucherNo)
                          }}
                        >
                          Print Memo
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Box>
          <Box style={{ margin: '20px', fontSize: '19px', textAlign: 'center' }}>
            <Button
              style={{
                background: 'rgb(255, 0, 0)',
                color: 'white',
                padding: '7px 20px',
                margin: '5px 0',
                fontSize: '14px',
              }}
              onClick={() => { setMemoPrintPopup(false); window.location.reload() }}
            >
              Close
            </Button>
          </Box>
        </Stack>
      </Modal>
    )
  }
  const ShowDispatchSuccess = () => {
    const data = {
      successMessage: 'Luggage Dispatch Successful',
      otherMessage: 'Do you want to take a print',
      buttonId1: 'deliveryyes',
      headTxt: 'Success',
      buttonId2: 'deliveryNo',
      yesAction: () => {
        onClick('printDispatch')
      },
      noAction: () => onClick('successfullTransferclose'),
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const DispatchPrintPopup = (headTxt = 'Print') => {
    return (
      <Modal headTxt={headTxt} width={load ? '90%' : '25%'} updateModal={updateModal}>
        {load ? (
          ''
        ) : (
          <>
            <Stack>
              <Box style={{ margin: '20px', fontSize: '19px' }}>
                <div>Do you want to Last Dispatch Print ?</div>
              </Box>
            </Stack>
            <Stack>
              <div className="modal-btn-grp">
                <button
                  autoFocus
                  id="deliveryyes"
                  style={{ background: '#ff0000', cursor: 'pointer', color: 'white', padding: '7px 20px' }}
                  onClick={() => onClick('LastDispatchPrint')}
                >
                  Yes
                </button>

                <Button
                  className="select-lr-btn"
                  variant="outlined"
                  color="error"
                  onClick={() => onClick('LastDispatchPrintClose')}
                  style={{ cursor: 'pointer' }}
                >
                  No
                </Button>
              </div>
            </Stack>
          </>
        )}
        {generatePDF ? <div className={'generatePDF'}>Generating PDF....</div> : ''}
        {load && (dispatchInsertResult.hasOwnProperty('DispatchDetails') || dispatchMemoData.hasOwnProperty('Table')) ? (
          <object
            id="output"
            type="application/pdf"
            width="100%"
            height="600"
            title="MTLPL -Cargo System - After Transfer Summary Report"
            aria-label="MTLPL -Cargo System - After Transfer Summary Report"
          ></object>
        ) : (
          ''
        )}
      </Modal>
    )
  }
  const UpdateTransferSuccessModal = (isRecve = false) => {
    return (
      <Modal headTxt={`Confirm`} width={'25%'} updateModal={updateModal}>
        <Stack>
          <Box style={{ margin: '10px', fontSize: '17px' }}>
            <div> Successfull Dispatch Update of Selected LRNO:{cancelEditLrNo}</div>
          </Box>
        </Stack>
        <Stack>
          <div className="modal-btn-grp" style={{ marginRight: '10px' }}>
            <button
              autoFocus
              id="deliveryyes"
              style={{ background: '#ff0000', cursor: 'pointer', color: 'white', padding: '7px 20px' }}
              onClick={() => onClick('successfullTransferUpdate')}
            >
              Ok
            </button>
          </div>
        </Stack>
      </Modal>
    )
  }
  //for print memo enter chaallan no

  const printMemoModal = () => {
    return (
      <Modal headTxt={`Enter Challan Number`} width={load ? '90%' : '25%'} updateModal={updateModal}>
        <Stack>
          <Box sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px' }}>
            <div className={'input--wrapper'} style={{ width: '100%', marginLeft: '12px', marginRight: '8px', marginTop: '15px' }}>
              <LineInput
                id={`Enter_CHALLAN_NO`}
                label={`Enter Challan Number`}
                width="11%"
                type="number"
                name="Enter_CHALLAN_NO"
                value={challanNumber}
                onChange={(e) => handleChange(e, 'challanNO')}
                lg={{ margin: '8px', width: '100%' }}
              />
            </div>
          </Box>
        </Stack>
        <Stack>
          <div>
            <Box style={{ margin: '15px 0px', marginLeft: '12px', marginRight: '8px' }}>
              <Button
                variant="contained"
                style={{ backgroundColor: '#ff0000', width: '100%', padding: '10px', fontSize: '13px' }}
                onClick={() => onClick('printMemo')}
              >
                Print Memo
              </Button>
            </Box>
          </div>
        </Stack>
      </Modal>
    )
  }

  const handleCrossingRadio = (e) => {
    if (isCrosssing) {
      setCrossingCity(false)
      setCrossingBranch(false)
      setSelectedVehicle(false)
      setAllSelectedState({ ...allSelectedState, selectedDriver: '', sealNumber: '' })
    }
    setIsCrossing(!isCrosssing)
  }
  const handleKeyDown = (e, onCloseCallback) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onCloseCallback()
    }
  }
  useEffect(() => {
    const { crossingCities = [], crossingBranches = [] } = crossingData
    if (crossingCities.length && isCrosssing) {
      const [firstCrossingCity] = crossingCities
      if (HasCrossingCity) {
        setCrossingCity(firstCrossingCity)
      }
      const crossingBranchesOfCity = crossingBranches.filter((branch) => branch.CityID === firstCrossingCity.CityID) || []
      if (crossingBranchesOfCity.length && HasCrossingCity) {
        setCrossingBranch(crossingBranchesOfCity[0])
      }
    }
  }, [crossingData, HasCrossingCity, isCrosssing])
  const getGodownCities = async () => {
    const data = {
      intCompanyID,
      intBranchID,
      intUserID,
      intBranchCityID,
      intStateID,
      intFromCityID: strtCity?.CityID,
      intToCityID: destCity?.CityID,
      IsCrossing: false,
      IsGodown: true,
      intCargoParentCompanyID: 0,
      blnIsSTACargoCompany: false,
    }
    const res = await PostRequestCachedV3(urls.crossingCities, data, true, API_CACHE_DURATION)
    if (res?.status === 'Success') {
      const list = res?.Data || []
      setGodownCities(list)
      if (list.length) {
        setCrossingCity(list[0])
      }
    }
  }
  useEffect(() => {
    if (godownDispatch) {
      getGodownCities()
    }
  }, [godownDispatch])
  const getGodownBranches = async () => {
    const data = {
      intCompanyID,
      intBranchID,
      intUserID,
      intCrossingCityID: crossingCity?.CityID,
      intToBranchID: destBrnch?.BranchID,
      IsGodown: 1,
      intCargoParentCompanyID: 0,
      blnIsSTACargoCompany: false,
    }
    const res = await PostRequestCachedV3(urls.crossingBranches, data, true, API_CACHE_DURATION)
    if (res?.status === 'Success') {
      const list = res?.Data || []
      setGodownBranches(list)
      if (list.length) {
        setCrossingBranch(list[0])
      }
    }
  }
  useEffect(() => {
    if (godownDispatch && crossingCity?.CityID) {
      getGodownBranches()
    }
  }, [crossingCity, godownDispatch])
  const getCrossingBranchList = (branchlist) => {
    if (crossingCity?.CityID) {
      return branchlist.filter((branch) => branch.CityID === crossingCity.CityID) || []
    }
    return []
  }
  const SelectTrip = ({ data, selectedTrip, setSelectedTrip, onCloseCallback }) => {
    const radioRefs = React.useRef([])
    useEffect(() => {
      focusElemnt(data?.[0]?.TripID + 'radio')
    }, [radioRefs])
    const theme = useTheme();

    return (
      <Modal headTxt={`Select Trip in Vehicle`} width={'70%'} updateModal={updateModal} onCloseCallback={() => onCloseCallback()}>
        <Stack>
          <Table>
            <TableHead sx={{ background: theme.tableHeaderColor.tableHeadColor }}>
              <TableRow>
                <TableCell sx={{ fontSize: '14px', padding: '10px 5px' }}>Select</TableCell>
                <TableCell sx={{ fontSize: '14px', padding: '10px 5px' }}>Trip Details</TableCell>
                <TableCell sx={{ fontSize: '14px', padding: '10px 5px' }}>Chart Date</TableCell>
                <TableCell sx={{ fontSize: '14px', padding: '10px 5px' }}>Driver Name</TableCell>
                <TableCell sx={{ fontSize: '14px', padding: '10px 5px' }}>Driver No.</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((el, index) => (
                <TableRowTrips
                  key={'eefxa3' + index}
                  data={{ el, selectedTrip, radioRefs }}
                  functions={{
                    setSelectedTrip,
                    handleKeyDown,
                    onCloseCallback,
                  }}
                  index={index}
                />
              ))}
            </TableBody>
          </Table>
          {/* {data.map((el, index) => (
            <label
              htmlFor={el.TripID + 'radio'}
              key={'radiosews' + index}
              style={{ display: 'flex', alignItems: 'center', padding: '10px' }}
            >
              <Radio
                id={el.TripID + 'radio'}
                checked={selectedTrip.TripID === el.TripID}
                onChange={() => setSelectedTrip(el)}
                name={`isCrossingRadio`}
                size={'medium'}
                ref={(radio) => (radioRefs.current[index] = radio)}
                onKeyDown={(e) => handleKeyDown(e, onCloseCallback)}
              />
              <span>
                <div>{el.triptime}</div>
                <div>
                  {el.FromCityName} To {el.ToCityName}
                </div>
                <div>{`${el.BusmasterNumber} " | " ${el.TripID}`}</div>
              </span>
            </label>
          ))} */}
          <Box component="div" className="modal-btn-grp">
            <Button
              variant="contained"
              style={{ backgroundColor: '#ff0000', margin: '0 20px 0 0', fontSize: '14px' }}
              onClick={() => onCloseCallback()}
            >
              DISPATCH
            </Button>
          </Box>
        </Stack>
      </Modal>
    )
  }
  const onSaveColumns = (item) => {
    setManageColumn(item)
    localStorage.setItem('DispatchMemoManageCol881312', JSON.stringify(item))
  }
  const restrictedCompanies = [
    STA_COMPANY_ID,
    SANJAY_INDORE,
    RISHABH_COMPANY_ID,
    VIJAYVARGIYA_CARGO,
    RAMTTRAVEL_PUNE,
    RAMTOURS,
    ROYAL_TRAVELS
  ];
  return (
    <>
      <div className="bottom-section">
        <Stack
          direction="row"
          divider={
            <Divider
              orientation="vertical"
              sx={{
                width: '2px',
                margin: '14px -16px 0px 0px !important',
                //   backgroundColor: "#0086ff",
                backgroundColor: '#DDD',
              }}
              flexItem
            />
          }
          spacing={2}
          sx={{ background: '#f0fcf4' }}
          className={` dispatchBottomSec beachTransBottomSec`}
        >
          <Item sx={{ width: '100%', paddingTop: '16px', background: '#f0fcf4' }}>
            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'inline-flex',
                padding: '0% 10px',
                background: '#f0fcf4',
              }}
            >
              {HasCrossingCity === 1 && !godownDispatch ? (
                <div
                  style={{
                    padding: '0px 8px',
                    fontSize: '13px',
                    fontWeight: 'bold',
                  }}
                >
                  Is Crossing?
                  <label htmlFor={'isCrossingRadioYes'}>
                    <Radio
                      id={'isCrossingRadioYes'}
                      checked={isCrosssing === false}
                      onChange={handleCrossingRadio}
                      onKeyDown={(e) => navigation3(e, 'isCrossingRadioNo', 'checkbox_0', () => { })}
                      name={`isCrossingRadio`}
                      size={'medium'}
                    />
                    No
                  </label>
                  <label htmlFor={'isCrossingRadioNo'}>
                    <Radio
                      id={'isCrossingRadioNo'}
                      checked={isCrosssing === true}
                      onChange={handleCrossingRadio}
                      name={`isCrossingRadio`}
                      size={'medium'}
                      onKeyDown={(e) =>
                        navigation3(
                          e,
                          !isCrosssing == true ? 'dispatchChangeDesBranch' : 'dispatch_crossing_city',
                          'isCrossingRadioYes',
                          () => { }
                        )
                      }
                    />
                    Yes
                  </label>
                </div>
              ) : (
                <div style={{ padding: '22px 0px 8px 8px', fontSize: '13px', fontWeight: 'bold' }}></div>
              )}
            </Box>
            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'inline-flex',
                padding: '0% 10px',
                background: '#f0fcf4',
              }}
            >
              <Item sx={{ width: `${100}%`, background: '#f0fcf4', color: '#e0ffeefa' }}>
                <DropDownOA
                  type={'set_default'}
                  id={'dispatch_crossing_city'}
                  disabled={godownDispatch ? false : !isCrosssing || !HasCrossingCity}
                  label={godownDispatch ? 'Godown city' : Crossing_City}
                  data={godownDispatch ? godownCities : crossingCities}
                  dataKey={`CityName`}
                  defaultvalue={isCrosssing || godownDispatch ? crossingCity?.CityName || '' : ''}
                  value={isCrosssing || godownDispatch ? crossingCity?.CityName || '' : ''}
                  resetFlag={!isCrosssing}
                  idKey={`CityID`}
                  onSelect={(value) => {
                    setCrossingCity(value)
                    setCrossingBranch(null)
                  }}
                  width="100%"
                  searchPlaceholder={`Search ${Crossing_City}`}
                  nextId={'dispatch_crossing_branch'}
                  prevId={'isCrossingRadioNo'}
                />
              </Item>
              <Item sx={{ width: `${100}%`, background: '#f0fcf4', color: '#e0ffeefa' }}>
                <DropDownOA
                  type={'set_default'}
                  id={'dispatch_crossing_branch'}
                  disabled={godownDispatch ? false : !isCrosssing || !HasCrossingCity}
                  label={godownDispatch ? 'Godown Branch' : Crossing_Branch}
                  data={godownDispatch ? godownBranches : getCrossingBranchList(crossingBranches)}
                  dataKey={`BranchName`}
                  defaultvalue={isCrosssing || godownDispatch ? crossingBranch?.BranchName || '' : ''}
                  value={isCrosssing || godownDispatch ? crossingBranch?.BranchName || '' : ''}
                  resetFlag={!isCrosssing}
                  onSelect={(selectedBranch) => setCrossingBranch(selectedBranch)}
                  idKey={`BranchID`}
                  width="100%"
                  searchPlaceholder={`Search ${Crossing_Branch}`}
                  nextId={'specialVehicleRadioBtn'}
                  prevId={'dispatch_crossing_city'}
                />
              </Item>
              {![RAJESH_TRANSPORT, HANS_COMPANY_ID, GUJRAT_COMPANY_ID].includes(intCompanyID) ? (
                <Item sx={{ width: `${100}%`, background: '#f0fcf4', color: '#e0ffeefa' }}>
                  <DropDownOA
                    type={'set_default'}
                    id="dispatchChangeDesBranch"
                    disabled={isCrosssing || godownDispatch}
                    label={Change_Destination_Branch}
                    data={destinationBranchList || []}
                    resetFlag={resetFlag}
                    dataKey={`BranchName`}
                    idKey={`BranchID`}
                    onSelect={(selected) => setChangedDestinationBranch(selected)}
                    width="100%"
                    nextId={'specialVehicleRadioBtn'}
                    prevId={!isCrosssing == true ? 'isCrossingRadioNo' : 'dispatch_crossing_branch'}
                    searchPlaceholder={`Search ${Change_Destination_Branch}`}
                  />
                </Item>
              ) : null}
            </Box>

            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'inline-flex',
                padding: '0% 10px',
                background: '#f0fcf4',
              }}
            >
              <Item sx={{ width: '25%', background: '#f0fcf4' }}>
                <div className="input--container date-picker" style={{ width: '100%' }}>
                  <Datepicker
                    id="dtPicker"
                    className="deliver-date-picker"
                    name={'filter_from_dt'}
                    type="filter_from_dt"
                    statusChecked={true}
                    label={Dispatch_Date}
                    disabled
                  />
                </div>
              </Item>
              <Item sx={{ width: '25%', background: '#f0fcf4' }}>
                <div className={'input--wrapper'} style={{ marginBottom: 0 }}>
                  <LineInput
                    id="remarks"
                    type="text"
                    name={'SenGstnNo'}
                    label={`Remarks`}
                    value={remarks}
                    // icon={'chkActionGST'}
                    onKeyDown={(e) => navigation3(e, 'dispatchBtn', 'dispatch_seal_no')}
                    // onKeyDown={(e) => onKeyDown('remarks', e)}
                    onChange={(e) => handleChange(e, 'remark')}
                  // disabled={true}
                  />
                </div>
              </Item>
              <Item sx={{ width: '25%', background: '#f0fcf4' }}>
                {!restrictedCompanies.includes(intCompanyID) && (intCompanyID !== JAIN_NEW || IsMTPLAdmin || IsAdmin) ? (
                  <div className={'input--wrapper'} style={{ width: '100%' }}>
                    <Button
                      id="manageColumn"
                      variant="outlined"
                      sx={{ width: '100%' }}
                      disabled={WebDispChallanInExeFormat === 1 || [SHRI_BABU].includes(intCompanyID)}
                      style={{
                        borderColor: '#f15a22',
                        color: '#f15a22',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        textTransform: 'Uppercase',
                        padding: '5px 8px',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      onClick={() => updateModal(true, mdt.DispatchMemoManageCol)}
                    >
                      <span tabIndex={0} style={{ fontWeight: '600' }}>
                        MANAGE COLUMNS
                      </span>
                    </Button>
                  </div>
                ) : (
                  ''
                )}
              </Item>
              <Item sx={{ width: '25%', background: '#f0fcf4' }}>
                <div className={'input--wrapper'} style={{ width: '100%' }}>
                  <Button
                    variant="outlined"
                    sx={{ width: '100%', whiteSpace: 'nowrap' }}
                    style={{ borderColor: '#f15a22', color: '#f15a22', fontSize: '15px', fontWeight: 'bold', textTransform: 'Uppercase' }}
                    onClick={() => onClick('printMemoPopUp')}
                    disabled={editDispatch == true ? true : false}
                  >
                    {' '}
                    Print Memo
                  </Button>
                </div>
              </Item>
            </Box>
          </Item>
          <Item sx={{ width: '100%', paddingTop: '16px', background: '#f0fcf4' }}>
            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'inline-flex',
                padding: '0% 10px',
                background: '#f0fcf4',
              }}
            >
              <div
                style={{
                  padding: '0px 8px',
                  fontSize: '13px',
                  fontWeight: 'bold',
                }}
              >
                Send By:
                <span>
                  <Radio
                    id="specialVehicleRadioBtn"
                    checked={vehicleType === vehicleTypeList[0]}
                    onChange={() => setVehicleType(vehicleTypeList[0])}
                    onKeyDown={(e) =>
                      navigation3(
                        e,
                        'hiredVehicleRadioBtn',
                        !isCrosssing == true ? 'dispatchChangeDesBranch' : 'dispatch_crossing_branch',
                        () => { }
                      )
                    }
                    value={1}
                    name={`vehicleTypeRadio`}
                    size={'medium'}
                  />
                  Special Vehicle
                </span>
                {
                  !HideHiredVehicle &&
                  <span>
                    <Radio
                      id="hiredVehicleRadioBtn"
                      checked={vehicleType === vehicleTypeList[1]}
                      onChange={() => {
                        setVehicleType(vehicleTypeList[1])
                        setSelectedVehicle('')
                      }}
                      onKeyDown={(e) => navigation3(e, 'selectTV', 'specialVehicleRadioBtn', () => { })}
                      value={1}
                      name={`vehicleTypeRadio`}
                      size={'medium'}
                    />
                    Hired Vehicle
                  </span>
                }
              </div>
            </Box>
            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'inline-flex',
                padding: '0% 10px',
                background: '#f0fcf4',
              }}
            >
              <Item sx={{ background: '#f0fcf4' }}>
                {vehicleType === vehicleTypeList[0] ? (
                  <DropDownOA
                    id="selectTV"
                    label={Vehicle}
                    defaultvalue={defaultValue == true ? ' ' : ''}
                    onSelect={(vehicleSelected) => {
                      updatebusAndCargoTripMaping([])
                      setSelectedVehicle(vehicleSelected)
                      setTimeout(() => {
                        focusElemnt('selectDN')
                      }, 1)
                    }}
                    data={vehicleno || vehicleList || []}
                    dataKey={`VehicleNo`}
                    idKey={`VehicleID`}
                    width="100%"
                    searchPlaceholder={`Search ${Vehicle}`}
                    portal={true}
                    aligntOnTop={true}
                    nextId={'selectDN'}
                    resetFlag={resetFlag}
                    onSelResetVal={true}
                    prevId={'hiredVehicleRadioBtn'}
                    onReset={() => setSelectedVehicle(false)}
                  />
                ) : (
                  <div className={'input--wrapper'} style={{ marginBottom: '0px' }}>
                    <LineInputV2
                      id="selectTV"
                      disabled={false}
                      label={Vehicle}
                      name={Vehicle}
                      type="text"
                      value={selectedHVehicle}
                      onKeyDown={(e) => navigation3(e, 'selectDN', 'hiredVehicleRadioBtn')}
                      onBlur={(e) => setSelectedHVehicle(e.target.value)}
                      onReset={() => setSelectedHVehicle('')}
                    />
                  </div>
                )}
              </Item>
              {/* <Item sx={{ background: '#f0fcf4' }}>
                <div className={'input--wrapper'} style={{ marginBottom: 0 }}>
                  <LineInput
                    disabled={true}
                    id="remarks"
                    type="text"
                    value={selectedHVehicle?.BusMobileNo}
                    name={'SenGstnNo'}
                    label={phoneNumberLabel}
                    onKeyDown={(e) => onKeyDown('remarks', e)}
                    onChange={(e) => handleChange(e, 'remark')}
                  />
                </div>
              </Item> */}
              <Item sx={{ background: '#f0fcf4' }}>
                <DropDownOA
                  id="selectDN"
                  label={Driver_Name}
                  data={driverInformation || driverInfo || []}
                  width="100%"
                  searchPlaceholder={`Search ${Driver_Name}`}
                  portal={true}
                  aligntOnTop={true}
                  isObjArr={true}
                  resetFlag={resetFlag}
                  dataKey={`DriverConductorName`}
                  onSelect={(selectedDriver) => {
                    setAllSelectedState({ ...allSelectedState, selectedDriver })
                  }}
                  idKey={`DriverConductorID`}
                  allValues={allSelectedState}
                  setAllValue={setAllSelectedState}
                  defaultvalue={defaultValue == true ? ' ' : ''}
                  nextId="dispatch_seal_no"
                  prevId="selectTV"
                />
              </Item>
              <Item sx={{ background: '#f0fcf4' }}>
                <div className={'input--wrapper'} style={{ marginBottom: 0 }}>
                  <LineInputV2
                    disabled={true}
                    type="text"
                    label={driverNumber}
                    value={selectedDriver?.ContactNo || ''}
                    onKeyDown={(e) => onKeyDown('remarks', e)}
                    onChange={(e) => handleChange(e, 'remark')}
                  />
                </div>
              </Item>
              <Item sx={{ background: '#f0fcf4' }}>
                <div className={'input--wrapper'} style={{ marginBottom: 0 }}>
                  <LineInput
                    id="dispatch_seal_no"
                    type="text"
                    name={'SenGstnNo'}
                    label={sealNo}
                    value={sealNumber}
                    onKeyDown={(e) => navigation3(e, 'remarks', 'selectDN')}
                    onChange={(e) => handleChange(e, 'sealno')}
                  />
                </div>
              </Item>
            </Box>
            <Box
              sx={{
                flexGrow: 1,
                width: '100%',
                display: 'flex',
                padding: '0% 10px',
                // marginTop: "15px",
                background: '#f0fcf4',
              }}
            >
              <Item sx={{ width: '100%', background: '#f0fcf4' }}>
                <Button
                  variant="outlined"
                  sx={{ width: '100%' }}
                  style={{ borderColor: '#ff0000', color: '#f15a22', fontSize: '15px', fontWeight: 'bold', textTransform: 'Uppercase' }}
                  onClick={() => setMemoPrintPopup(true)}
                  disabled={dispatchResultList.length ? false : true}
                >
                  {Last_Dispatch_print}
                </Button>
              </Item>
              <Item sx={{ width: '100%', background: '#f0fcf4' }}>
                <Button
                  variant="outlined"
                  sx={{ width: '100%' }}
                  style={{ borderColor: '#ff0000', color: '#f15a22', fontSize: '15px', fontWeight: 'bold', textTransform: 'Uppercase' }}
                  onClick={() => onClick('CANCELTRANSFER')}
                  disabled={editDispatch == true || cancelDispBtn == 0 ? true : false}
                >
                  {Edit_Dispatch}
                </Button>
              </Item>
              {editDispatch == true ? (
                <Item sx={{ width: '100%', background: '#f0fcf4' }}>
                  <Button
                    variant="contained"
                    id="Transferbtn"
                    sx={{ width: '100%' }}
                    style={{ backgroundColor: '#ff0000', fontSize: '15px', textTransform: 'Uppercase', color: '#fff', fontWeight: 'bold' }}
                    onKeyDown={(e) => onKeyDown('Transferbtn', e)}
                    onClick={() => onClick('UpdateDispatchModal')}
                  >
                    Update
                  </Button>
                </Item>
              ) : (
                <Item sx={{ width: '100%', background: '#f0fcf4' }}>
                  <Button
                    variant="contained"
                    id="dispatchBtn"
                    sx={{ width: '100%' }}
                    style={{ backgroundColor: '#ff0000', fontSize: '15px', textTransform: 'Uppercase', color: '#fff', fontWeight: 'bold' }}
                    onKeyDown={(e) => navigation3(e, 'deliveryyes', 'remarks', () => { })}
                    onClick={() => {
                      onClick('Dispatch')
                      setTimeout(() => {
                        focusElemnt('deliveryyes')
                      }, 1000)
                    }}
                  >
                    {Dispatch}
                  </Button>
                </Item>
              )}
            </Box>
          </Item>
        </Stack>
      </div>
      {showModal && cancelDispatchModel === modalType && CancelDispatchPopup()}
      {showModal && dispatchConfirmationModel === modalType && dispatchConfirmationPopup()}
      {showModal && dispatchSuccessModel === modalType && ShowDispatchSuccess()}
      {memoPrintPopup && MultiDispatchPrint()}
      {showModal &&
        [successModal.CancelTransferMessage.id].includes(modalType) &&
        CancelTransferModal(successModal.CancelTransferMessage.id)}
      {showModal &&
        [successModal.SuccessCancelTransferMessage.id].includes(modalType) &&
        CancelSuccessModal(successModal.SuccessCancelTransferMessage.id)}
      {showModal && [successModal.UpdatePopUp.id].includes(modalType) && UpdateDispatchConfirmationPopup()}
      {showModal &&
        [successModal.SuccessUpdatePopUp.id].includes(modalType) &&
        UpdateTransferSuccessModal(successModal.SuccessUpdatePopUp.id)}
      {showModal && tripSelectionPopup === modalType && (
        <SelectTrip
          data={tripMapingData}
          selectedTrip={selectedTrip}
          setSelectedTrip={setSelectedTrip}
          onCloseCallback={isUpdate ? getUpdateDispatchConfirmation : getDispatchConfirmation}
        />
      )}
      {showModal && printMemoInputModal === modalType && printMemoModal()}
      {showModal && dispatchPrintModel === modalType && DispatchPrintPopup('Dispatch Print')}
      {showModal && printMemoPopupModal === modalType && DispatchPrintPopup('Dispatch Memo Print')}
      {showModal && lastDispatchPrintModel === modalType && DispatchPrintPopup('Last Dispatch Print')}
      {showModal && mdt.DispatchMemoManageCol === modalType ? (
        <ManageColumns headers={manageColumn} onSave={onSaveColumns} updateModal={updateModal} />
      ) : null}
    </>
  )
}

const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
  updateModal,
  getVehicleList,
  getDriverList,
  updateAlert,
  dispatchMemo,
  updateDispatch,
  getDestinationBranchDispatch,
  insertDispatchData,
  editDispatchAction,
  getDispatchedLuggage,
  cancelDIspatch,
  getbusAndCargoTripMaping,
  updatebusAndCargoTripMaping,
  insertDispatchAllV2Data,
}

export default connect(mapStateToProps, mapDispatchToProps)(BottomSection)
