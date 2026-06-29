import * as React from 'react'
import { useState, useEffect, useRef } from 'react'
import S3 from 'react-aws-s3'
import { connect } from 'react-redux'
import * as error from '../../common/error_strings'
import * as iid from '../../common/bookingElementId'
import * as mdt from '../../common/modaltypes'
import * as strs from '../../common/commonStrings'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import DropDown from '../../common/dropDown'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import DropDownOA from '../../common/dropDownOA'
import plusLogo from '../../../assests/icons/plus.svg'
import minusLogo from '../../../assests/icons/minus.svg'
import Modal from '../../common/modal'
import LineInput from '../../common/lineinput'
import Datepicker from '../../common/datePicker'
import { GetActivityUI } from '../../activity'
import { useSearchParams } from 'react-router-dom'
import { ReactS3ClientConfig } from '../../../Utils/ReactS3Client'
import { Stack, Box, Tab, Tabs, FormControlLabel, Checkbox, Typography } from '@mui/material'
import {
  API_CACHE_DURATION,
  CCRlblTxt,
  GSTPayerInfo,
  gstRegex,
  LIMIT_FOR_NON_EWAYBILLL_BOOKING,
  PARENT_COMPANY_MODE,
  STA_COVER_C_ID,
  STA_DOC_CHARGE_TABLE,
  STA_PACKET_C_ID,
  STA_TWO_WHEELER_C_ID,
  urls,
} from '../../common/constants'
import { SELECT, SEL_BOOKING_TYPE } from '../../common/constants'
import { WEIGHT_BILLED, UNIT_BILLED } from '../../common/constants'
import {
  updateModal,
  getPartyList,
  getAddresWithLatLong,
  validateGSTN,
  getGstConfig,
  GetMOFPaymentUpdate,
  GetBankAccountDetailUpdate,
  getPolicies,
  getWeightChrg,
  updateLoader,
} from '../../../store/common/common_action'
import { getCargoCitiesWithPaymentTypeRights, updateBookingType } from '../../../store/common/common_action'
import { removeEWaybill, updateAlert } from '../../../store/common/common_action'
import { getIDProofList, updateDestBrnch, focSMSOTP } from '../../../store/common/common_action'
import {
  bookingSave,
  rePrintCargoBooking,
  getNearestStates,
  nearestBranches,
  getBranchOwnParentCompany,
  selectedNearestBrnch,
} from '../../../store/booking/booking_action'
import { updatePriceSectData } from '../../../store/booking/booking_action'
import { paytypes, toPayIds } from '../../common/paymentsMode'
import { paymentModes, getPaymentMode } from '../../common/paymentsMode'
import { clickElement, float, getOfflineBookingData } from '../../common/helper'
import {
  colors,
  floatFilter,
  getCollectableValue,
  invalidMinWeight,
  navigation3,
  validateConsignments,
  validateGoodsValue,
} from '../../common/helper'
import { isNull, isEmpty, focusElemnt, navigation1, disableInput } from '../../common/helper'
import { saveRecentSearches } from '../../common/helper'
import { getText, getInt, getFloat, getGSTNAddress, getNum } from '../../common/helper'
import { navigation2 } from '../../common/helper'
import { handleIdSaveButton, addRemoveKeydown, getReverseFreight } from '../../common/bookingHelper'
import {
  SuccessPopUp,
  Item,
  TableUI,
  requiredLabelTxt,
} from '../../common/snippets'
import { getPriceSection, getConsignmentSection, getmodalData, NavyaDishaBranchCodes } from '../../common/constantsBooking'
import { senderTabIds, receiverTabIds } from '../../common/constantsBooking'
import LineInputV2 from '../../common/lineinputV2'
import { BookingConfirm } from '../../common/bookingConfirm'
import { findAndSelectPartyWithID, findAndSelectPartyWithNumber, inputChange, phonefilter } from '../../common/bookingInputHandleChange'
import ShowFocOtpUi from './ShowFocOtpUi'
import SelfBookingPnrUI from './SelfBookingPnrUI'
import VolumetricWeightUI from './VolumetricWeightUI'
import EwayBillUI from './EwayBillUI'
import moment from 'moment'
import { NewRowData, STANewRowData } from '../../../store/booking/booking_reducer'
import { getUserMasterTableData } from '../../../store/branchAndUserMaster/BUMAction'
import { bookingError } from '../Reports/BookingReports/BookingConstants'
import { useAtom, useSetAtom } from 'jotai'
import { companySettingsAtom, fetchkenyaCountryCodesAtom, kenyaCountryCodesAtom } from '../../common/jotaiState/commonStateAtoms'
import {
  addNewConsignmentRowAtom,
  cargoGetRateForConsignmentAtom,
  companyTaxAtom,
  consigneeCheckAtom,
  consignerCheckAtom,
  consignmntDataAtom,
  destinationBranchAtom,
  destinationCityAtom,
  ewayBillNoListAtom,
  exemptedReasonAtom,
  getProfileByNameNumberAtom,
  gstPaidByAtom,
  insuranceChargeAtom,
  rateWisePriceDataAtom,
  receiver_ISD_Code,
  receiverFlagsAtom,
  receiverSavedDataAtom,
  receiverSectContentAtom,
  recGstnNoAtom,
  recMailIdAtom,
  recMobNo2Atom,
  removeConsignmentRowAtom,
  replaceConsignmentRowAtom,
  sender_ISD_Code,
  senderBranchAtom,
  senderCityAtom,
  senderFlagsAtom,
  senderGSTNoAtom,
  senderSavedDataAtom,
  senderSectContentAtom,
  sendMailIdAtom,
  sendMobNo2Atom,
  slctdRcvrPartyAtom,
  slctdSndPartyAtom,
  updateConsignmentRowFieldAtom,
  updatedReceiverSectAtom,
  updatedSenderTabsAtom,
  vehicleNoAtom,
} from '../../common/jotaiState/bookingStateAtoms'
import { BookingConfirmMpesa } from '../../common/bookingConfirmMpesa'
import LastLRDisplay from '../../common/lastLR'
import { GSTSec } from './gstSec'
import { OtherInfo } from './otherInfo'
import { nextID, prevID } from '../../../helper/arrayHelpers'
import { CLASSIC_BUS, GUJRAT_COMPANY_ID, INTERCITY, JAIN_COMPANY_ID, JAIN_NEW, NARMADA_TRAVELS, RAJ_SHILA, RAMTTRAVEL_PUNE, SANGITAM_TRAVEL, STA_COMPANY_ID, VISHWA_COMPANY_ID } from '../../../helper/companyIdhardcode'
import { useMemo } from 'react'
import { getBranches, getCityDistance, getUserList } from './apiCalls'
import { GetRequest, GetRequestCachedV3, PostRequestCachedV3 } from '../../common/api'
import { enabelBookingHistoryAtom, globalLoaderAtom } from '../../common/jotaiState/globalStateAtoms'
const SenderfocusIDS = {
  0: iid.senGstnNo,
  1: iid.senderIdControl,
  2: iid.sendMobNo2,
  3: iid.billNumber,
  4: iid.pickupAddress,
}
const receiverfocusIDS = {
  0: iid.recGstnNo,
  1: iid.recMobNo2,
  2: iid.deliveryAddress,
}
const BookingOfflineActivity = (props) => {
  //getting search params for defining activity
  const [searchParams] = useSearchParams()
  //destructuring props for data variables
  const { rePrintCargoBooking, updatePriceSectData, getUserMasterTableData } = { ...props }
  const {
    data,
    getCargoCitiesWithPaymentTypeRights,
    GetMOFPaymentUpdate,
    GetBankAccountDetailUpdate,
    getPolicies,
    getBranchOwnParentCompany,
    updateLoader
  } = { ...props }
  const {  updateBookingType } = { ...props }
  const { updateModal, bookingSave, updateAlert, getPartyList, focSMSOTP } = { ...props }
  const { getIDProofList } = { ...props }
  const { getNearestStates, nearestBranches, getGstConfig } = props
  const { selectedNearestBrnch } = props
  const { common, booking , reports, branchAndUserMasterReducer } = data
  const { userMasterTableData } = branchAndUserMasterReducer
  const { priceSectionData, cargoBookingResponse } = booking || {}
  const [,setLoader] = useAtom(globalLoaderAtom)
  const [enableBookingHistory] = useAtom(enabelBookingHistoryAtom)
  const [consignmntData] = useAtom(consignmntDataAtom)
  const addNewRow = useSetAtom(addNewConsignmentRowAtom)
  const RemoveRow = useSetAtom(removeConsignmentRowAtom)
  const updateRow = useSetAtom(replaceConsignmentRowAtom)
  const updateField = useSetAtom(updateConsignmentRowFieldAtom)
  const updateConsignmentRowData = (index, newRow) => {
    updateRow({ index, newRow })
  }
  const updateConsignmentData = (index, key, value) => {
    if (+value) {
      value = float(value)
    }
    updateField({ index, key, value })
  }
  const getRateAtom = useSetAtom(cargoGetRateForConsignmentAtom)
  let { ewayBillDetailsList } = { ...common }
  let { showModal } = { ...common }
  let { cnsgnmntTypes, roleRights, modalType } = { ...common }
  let { selBookingType, loginData } = common
  let { currentAddress, gstnValidationData, parentCompnayData, companyBookingPermission, branchConfiguration } = common
  let { methodOfPckgTypes, receiverPartyList, senderPartyList, getIdProof: idProofRes, methodOfPayment, bankAccountDetail } = { ...common }
  const { senderGSTNdata, receiverGSTNdata, gstConfig, gmapKey, weightChrgData = {}, getPolicyData } = common
  const { citywiseBranchList } = common
  const { intCompanyID, intBranchCityID, intBranchID, intUserID, MobileNoULimit, IsAdmin } = loginData
  const { cargoSettingFilterData } = reports
  const [companySettings] = useAtom(companySettingsAtom)
  const { SetDefaultYesOnPrint = 0 , IsPaymentModeDisable } = companySettings
  const { IsParty, IsBookingWithEwayBill: ewflag = 0, IsMultipleConsignment = 0 } = companySettings || {}
  const { DefaultPaymentType, IsSenderNoCompulsory, IsRecvNoCompulsory, IsFocOtp } = companySettings
  const { IsServiceTax } = companySettings
  const { DefaultCurrencyID } = companySettings
  const { RemoveCartageremark, IsCartageRemark } = companySettings
  const { RemoveComment } = companySettings
  const { RemovePaymentMode } = companySettings
  const { RemoveAccountnumber } = companySettings
  const { RemoveReferenceID } = companySettings
  const { RemoveSenderGSTINEwayBill, RemoveReceiverGSTIN } = companySettings
  const { RemoveSenderID = 0 } = companySettings
  const { IsRemoveSenderOtherInfo = 0, IsRemoveReceiverOtherInfo = 0 } = companySettings
  const { RemoveBillInfo = 0 } = companySettings
  const { RemoveHomePickup = 0, RemoveHomeDelivery = 0 } = companySettings
  const { IsLoggedInUserForOfflineBooking  = 0, IsBookingBranchUserForOfflineBkng  = 1,UseToPayAsCOD } = companySettings
  const OwnparentCompnayData = parentCompnayData.length ? parentCompnayData[PARENT_COMPANY_MODE] : {}
  const { ParentCompanyID } = OwnparentCompnayData
  const [{ slctdCnsgnmntType: { ConsignmentSubTypeID } = {} } = {}] = consignmntData
  const [, getProfile] = useAtom(getProfileByNameNumberAtom)
  const [senderSavedData] = useAtom(senderSavedDataAtom)
  const [receiverSavedData] = useAtom(receiverSavedDataAtom)
  const [InsuranceCharges] = useAtom(insuranceChargeAtom)
  const [rateWisePriceData, setRateWisePriceData] = useAtom(rateWisePriceDataAtom)
  const [branchCreditLimit,setBranchCreditLimit] = useState([])
  const [destBranchCreditLimit,setDestBranchCreditLimit] = useState([])
  const removeRateWisePriceByIndex = (removeIndex) => {
    setRateWisePriceData((prevData) => {
      const entries = Object.entries(prevData).filter(([key]) => Number(key) !== removeIndex)
      const reIndexed = Object.fromEntries(entries.map(([_, value], index) => [index, value]))
      return reIndexed
    })
  }
  const { typeId = 0 } = selBookingType || {}
  const { Table1: RoleRightTable = [], Table: ActivityRights = [] } = roleRights
  const [roleRightsData = {}] = RoleRightTable
  const { AllowPartyBooking, AllowFareChange } = { ...roleRightsData }
  const BookinRight = ActivityRights.find((item) => item.BookingRightsID === 1)
  const newConsignmentRowData = intCompanyID === STA_COMPANY_ID ? STANewRowData : NewRowData
  const [cmpnyTax] = useAtom(companyTaxAtom)
  const [paymentTypes, setPaymentTypes] = useState(paymentModes)
  const [priceSection, priceSectIds = []] = getPriceSection(
    companySettings,
    roleRightsData,
    ParentCompanyID,
    citywiseBranchList,
    intCompanyID,
    ConsignmentSubTypeID
  )
  const cnsgnmntSection = getConsignmentSection(intCompanyID, companySettings)
  const [senderSectContent, setSenderSectContent] = useAtom(senderSectContentAtom)
  const [receiverSectContent, setReceiverSectContent] = useAtom(receiverSectContentAtom)
  const [idProofList, setIdProofList] = useState([])
  const [methodOfPaymentData, setMethodOfPaymentData] = useState([])
  const [bankAccountDetailData, setBankAccountDetailData] = useState([])
  const [slctdSndParty, setSlctdSndParty] = useAtom(slctdSndPartyAtom)
  const [slctdRcvrParty, setSlctdRcvrParty] = useAtom(slctdRcvrPartyAtom)
  const IsRateIncludeAllCharge = slctdSndParty?.IsRateIncludeAllCharge ?? (slctdRcvrParty?.IsRateIncludeAllCharge || 0)

  const initialModalData = getmodalData(idProofList)
  const [ModalData, setModalData] = useState(initialModalData)

  const [currentView] = useState(searchParams.get('view') || common.selectedActvty)
  const [senderCityList, setSenderCityList] = useState([])
  const [senderCity, setSenderCity] = useAtom(senderCityAtom)
  const [destCitiesList, setDestCityList] = useState([])
  const [destCity, setDestCity] = useAtom(destinationCityAtom)
  const [destBrnchList, setDestinationBranchList] = useState([])
  const [destBrnch, setDestBrnch] = useAtom(destinationBranchAtom)

  const [senderBranchList, setSenderBranchList] = useState([])
  const [senderBranch, setSenderBranch] = useAtom(senderBranchAtom)
  const [cityDistance, setCityDistance] = useState(0)
  const [senderUserList, setSenderUserList] = useState([])
  const [senderUser, setSenderUser] = useState({})
  const [senderUserKey, setSenderUserKey] = useState(0)
  const [gstPaidBy, setGstPaidBy] = useAtom(gstPaidByAtom)

  const [billNo, setBillNo] = useState('')
  const [billAmount, setBillAmount] = useState('')
  const [manualLR, setManualLR] = useState('')
  const [selectedRowIndex, setSelectedRowIndex] = useState(0)

  const [CCR, setCCR] = useState('')
  const [cmnt, setCmnt] = useState('')
  const [refrenceId, setRefrenceId] = useState('')
  const [additionalChrg, setAdditionalChrg] = useState('')
  const [accountNo, setAcountNo] = useState('')
  const [selectedMethod, setSelectedMethod] = useState()
  const [customerPNR, setCustomerPNR] = useState('')
  const [focSmsOTPValid, setFocsSmsOtpValid] = useState(false)
  const [focApprovers, setFocApprovers] = useState([])
  const [focApproverUser, setFocApproverUser] = useState(false)
  const [sendMobNo, setSendMobNo] = useState('')
  const [sendName, setSendName] = useState('')
  const [senCNnST, setSenCNnST] = useState('')
  const [consignerCheck, setConsignerCheck] = useAtom(consignerCheckAtom)
  const [senGstnNo, setSenGstnNo] = useAtom(senderGSTNoAtom)
  const [ewayBillNoList, setEwayBillNoList] = useAtom(ewayBillNoListAtom)
  const [isExmpted, setIsExempted] = useState(false)
  const [exemptedReason, setExemptedReason] = useAtom(exemptedReasonAtom)
  const [sendMobNo2] = useAtom(sendMobNo2Atom)
  const [sendMailId, setSendMailId] = useAtom(sendMailIdAtom)
  //receiver details
  const [recMobNo, setRecMobNo] = useState('')
  const [recName, setRecName] = useState('')
  const [recCNnST, setRecCNnST] = useState('')
  const [consigneeCheck, setConsigneeCheck] = useAtom(consigneeCheckAtom)
  const [recGstnNo, setRecGstnNo] = useAtom(recGstnNoAtom)
  const [recMobNo2] = useAtom(recMobNo2Atom)
  const [recMailId, setRecMailId] = useAtom(recMailIdAtom)
  // other details
  const [IsValidSendGST, setIsValidSendGST] = useState(false)
  const [IsValidRecGST, setIsValidRecGST] = useState(false)
  const [billDate, setBillDate] = useState(moment(new Date()))
  const [removeIndex, setRemoveIndex] = useState(-1)
  //image files
  const [senderIdImage, setSenderIdImage] = useState(null)
  const [senderImage, setSenderImage] = useState(null)
  const [setReceiverIdImage] = useState(null)
  const [receiverImage, setReceiverImage] = useState(null)
  const [isManualLr, setIsManualLr] = useState(false)
  const [pickupAddressObj, setPickupAddressObj] = useState('')
  const [deliveryAddressObj, setDeliveryAddressObj] = useState('')

  const [showRCM, setShowRCM] = useState(false)
  const [isRCM, setIsRCM] = useState(false)
  const [RCMdisabled, setRCMdisabled] = useState(false)
  const [showNearestBrnchModal, setShowNearBrnchModal] = useState(false)
  const [taxableAmount, setTaxableAmount] = useState(0)
  const [openCamera, setOpenCamera] = useState(false)
  const [tooltipVisible, setTooltipVisible] = useState(false)
  const [getOwnCompany, setGetOwnCompany] = useState({})
  const [isFTLbooking, setFTLbooking] = useState(false)
  const [ftlDeatils, setFtlDeatils] = useState(null)
  const [paytypeDisabled, setPayTypeDisabled] = useState(false)
  const [vauationCheck, setvaluationCheck] = useState(true)
  const [enableBookButton, setEnableButton] = useState(true)
  const [kenyaISDCodes] = useAtom(kenyaCountryCodesAtom)
  const [sendISDCode, setSendISDCode] = useAtom(sender_ISD_Code)
  const [RecISDCode, setRecISDCode] = useAtom(receiver_ISD_Code)
  const [, fetchKenyaCodes] = useAtom(fetchkenyaCountryCodesAtom)
  const [updatedSenderSect] = useAtom(updatedSenderTabsAtom)
  const [updatedReceiverSect] = useAtom(updatedReceiverSectAtom)
  const [, setSenderFlags] = useAtom(senderFlagsAtom)
  const [, setReciverFlags] = useAtom(receiverFlagsAtom)
  const [showMpesa, setShowMpesa] = useState(false)
  const lastCnsngnInput = useRef(null)
  const [selectedVehicle, setSelectedVehicle] = useAtom(vehicleNoAtom)
  const [vehicleList, setVehicleList] = useState([])
  const [resetBranch, setResetBranch] = useState(false)
  const visibleInputIds = useMemo(() => {
    const inputConfig = [
      { id: iid.cCartageRemark, removeFlag: 'RemoveCartageremark' },
      { id: iid.comment, removeFlag: 'RemoveComment' },
      { id: 'isRcmCheckBox', customCondition: () => showRCM },
      {
        id: iid.paymentMethod,
        customCondition: () => !([paytypes.FOC, paytypes.ON_ACCOUNT, paytypes.ONACCOUNT_MANUAL].includes(typeId) || RemovePaymentMode),
      },
      {
        id: iid.accountNo,
        customCondition: () =>
          !(
            [1, 2].includes(selectedMethod?.ModeID) ||
            [paytypes.ON_ACCOUNT, paytypes.ONACCOUNT_MANUAL].includes(typeId) ||
            RemoveAccountnumber
          ),
      },
      {
        id: iid.referanceID,
        customCondition: () => ![1, 2].includes(selectedMethod?.ModeID),
      },
      { id: iid.focApprovSelect, customCondition: () => typeId === paytypes.FOC },
      { id: iid.additionalChrg, customCondition: () => cargoSettingFilterData?.[0]?.IsConvCharge === 1 },
      { id: 'vehicleNo' },
      { id: iid.bookCargo },
    ]

    return inputConfig
      .filter(({ removeFlag, customCondition }) => {
        if (typeof customCondition === 'function') return customCondition()
        const flagValue = companySettings[removeFlag]
        return !flagValue
      })
      .map((input) => input.id)
  }, [companySettings, typeId, cargoSettingFilterData, showRCM, selectedMethod])

  useEffect(() => {
    if (kenyaISDCodes.length) {
      setSendISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
      setRecISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
    }
  }, [kenyaISDCodes])
  useEffect(() => {
    if (DefaultCurrencyID === 2) {
      fetchKenyaCodes({ intBranchID: 0 })
    } else {
      setSendISDCode({ id: 0, name: '+91' })
      setRecISDCode({ id: 0, name: '+91' })
    }
  }, [DefaultCurrencyID])
  const fetchSenderBranches = async (data) => {
    const senderBranches = await getBranches(data)
    let filteredBranches = senderBranches?.filter((item)=>item.CargoHasDeliveryManual===1)
   if(filteredBranches?.length>0){
    setSenderBranchList(filteredBranches)
    setSenderBranch(filteredBranches?.[0])
   }else{
     setSenderBranchList([])
     setSenderBranch({})
     setTimeout(() => {
       setResetBranch(true)
     }, 0);
     setResetBranch(false)
   }
    
  }
  useEffect(() => {
    if (senderCity?.CityID) {
      setSenderBranch({})
      setSenderUser({})
      setSenderUserKey(senderUserKey + 1)
      const data = {
        intUserID,
        intCompanyID,
        intCityID: senderCity.CityID,
        intBookingBranchID: intBranchID,
        IsOfflineBooking:1,
      }
      fetchSenderBranches(data) 
      setSenCNnST(senderCity?.CityName + `, ${senderCity?.StateName}`)
      const obj = {
        intPartyID: 0,
        intCompanyID,
        strPartyName: '',
        strContactPerson: '',
        intCityID: senderCity.CityID,
        intIsCreditParty: 0,
        intIsActive: 1,
        intIsDeleted: 0,
      }
      getPartyList(obj, false, true,API_CACHE_DURATION)
    }
  }, [senderCity])
  const fetchUsers = async (data) => {
    const users = await getUserList(data)
    const actveUsers = users?.filter((item)=>item.IsActive)
    setSenderUserList(actveUsers)
    if(IsLoggedInUserForOfflineBooking === 1 ){
      setSenderUser({})
    }else{
      setSenderUser(actveUsers?.[0] || {})
    }
  }
  useEffect(() => {
    if (senderBranch?.BranchID) {
      const data = {
        intUserID: 0,
        intCompanyID: senderBranch.CompanyID,
        intBranchID: senderBranch.BranchID,
        strUserName: '',
        strLoginID: '',
        strPassword: '',
        strContactNo: '',
        intRoleID: 0,
        intIsActive: -1,
      }
      fetchUsers(data)
      setLoader(true)
      GetRequest(urls.branchCreditLimit, {
        intCompanyID: data.intCompanyID,
        intBranchID: data.intBranchID,
      })
        .then((res) => {
          setLoader(false)
          const branchCreditLimit = res.status == 'Success' ? res?.Data?.Table[0] || [] : []
          if (res.status == 'Success') {
            setBranchCreditLimit(branchCreditLimit)
          } else {
            setBranchCreditLimit({})
          }
        })
        .catch(() => {
          setLoader(false)
          setBranchCreditLimit({})
        })
    }
  }, [senderBranch])
  useEffect(() => {
    if (destBrnch?.BranchID) {
      GetRequest(urls.branchCreditLimit, {
        intCompanyID,
        intBranchID: destBrnch.BranchID,
      })
        .then((res) => {
          const branchCreditLimit = res.status == 'Success' ? res?.Data?.Table[0] || [] : []
          if (res.status == 'Success') {
            setDestBranchCreditLimit(branchCreditLimit)
          } else {
            setDestBranchCreditLimit({})
          }
        })
        .catch(() => {
          setDestBranchCreditLimit({})
        })
    }
  }, [destBrnch])
  const fetchReceiverBranches = async (data) => {
    const receiverBranches = await getBranches(data)
    setDestinationBranchList(receiverBranches)
    if(!destBrnch.BranchID){
      const loginBranch= receiverBranches.find(a=>a.BranchID===intBranchID)
      if(loginBranch){
        setDestBrnch(loginBranch)
      }else{
        setDestBrnch(receiverBranches?.[0]||{})
      }
    }
  }
  useEffect(() => {
    if (destCity?.CityID) {
      const data = {
        intUserID,
        intCompanyID,
        intCityID: destCity.CityID,
        intBookingBranchID: intBranchID,
        IsOfflineBooking:1
      }
      fetchReceiverBranches(data) 
      setRecCNnST(destCity.CityName + `, ${destCity.StateName}`)
      const obj = {
        intPartyID: 0,
        intCompanyID,
        strPartyName: '',
        strContactPerson: '',
        intCityID: destCity.CityID,
        intIsCreditParty: 0,
        intIsActive: 1,
        intIsDeleted: 0,
      }
      getPartyList(obj, true, true,API_CACHE_DURATION)
    }
  }, [destCity])
  const getDistance = async (distanceApiData) => {
    const distance = await getCityDistance(distanceApiData,true)
    setCityDistance(distance)
  }
  useEffect(()=>{
    if (senderCity?.CityID && destCity?.CityID) {
      const distanceApiData = {
        FromCityID: senderCity.CityID,
        ToCityID: destCity.CityID,
      }
      getDistance(distanceApiData)
    }
  },[senderCity,destCity])
  useEffect(() => {
    setSenderFlags({
      RemoveSenderGSTINEwayBill,
      RemoveSenderID:1,
      IsRemoveSenderOtherInfo:1,
      RemoveBillInfo,
      RemoveHomePickup:1,
      DefaultCurrencyID,
      intCompanyID,
    })
  }, [
    RemoveSenderGSTINEwayBill,
    RemoveSenderID,
    IsRemoveSenderOtherInfo,
    RemoveBillInfo,
    RemoveHomePickup,
    DefaultCurrencyID,
    intCompanyID,
  ])
  useEffect(() => {
    setReciverFlags({
      RemoveReceiverGSTIN,
      IsRemoveReceiverOtherInfo:1,
      RemoveHomeDelivery:1,
      DefaultCurrencyID,
      intCompanyID,
    })
  }, [RemoveReceiverGSTIN, IsRemoveReceiverOtherInfo, RemoveHomeDelivery, DefaultCurrencyID, intCompanyID])
  useEffect(() => {
    if (roleRights?.length !== 0) {
      if (roleRights?.Table?.[0]?.BookingRightsID == 1) {
        const obj = roleRights?.Table.filter((val) => val.BookingRightsID == 1)?.[0] || {}
        const payTypeData = paymentModes.filter((val) => obj[val.roleRightsId] === 1)
        updateBookingType(payTypeData?.[0])
        setPaymentTypes(payTypeData)
      } else {
        setPaymentTypes([])
        updateBookingType({})
      }
    }
  }, [roleRights, getPolicyData, destBrnch, senderCity])
  useEffect(() => {
    if (loginData) {
      getVehicleListData(loginData, true, 24 * 60 * 60 * 1000)
    }
  }, [loginData])
  const getVehicleListData = async (loginData, isCache = false, cacheDuration = 0) => {
    try {
      const date = new Date()
      let day = date.getDate()
      let month = date.getMonth() + 1
      let year = date.getFullYear()
      updateLoader(true)
      let res = await PostRequestCachedV3(urls.getVehilceList, {
        intCompanyID: loginData.intCompanyID,
        intFromCityID: 298,
        intToCityID: 298,
        dtJdate: `${year}-${month}-${day}`,
        intMode: 1,
      }, isCache, cacheDuration)
      updateLoader(false)
      if (res.status == 'Success') {
        setVehicleList(res.Data)
      } else {
        setVehicleList([])
      }
    } catch (err) {
      updateLoader(false)
      setVehicleList([])
    }
  }
  useEffect(() => {
    if (Object.keys(rateWisePriceData).length) {
      if (typeId === 3) {
        updatePriceSectData('coll_cartage', 0)
        updatePriceSectData('coll_cartage2', 0)
        updatePriceSectData('CCBrkup_pckp', 0)
        updatePriceSectData('del_cartage', 0)
        updatePriceSectData('del_cartage2', 0)
        updatePriceSectData('hamali', 0)
        updatePriceSectData('hamali3', 0)
        updatePriceSectData('op_hamali', 0)
        updatePriceSectData('op_hamali3', 0)
        updatePriceSectData('doc_fee', 0)
        updatePriceSectData('doc_fee2', 0)
        updatePriceSectData('pickup_fee', 0)
        updatePriceSectData('pickup_fee2', 0)
        updatePriceSectData('dropoff_fee', 0)
        updatePriceSectData('dropoff_fee2', 0)
        updatePriceSectData('valuation', 0)
        updatePriceSectData('valuation2', 0)
        return
      }
      let Cartagec = 0
      let CartageDelc = 0
      let Hamalic = 0
      let OpHamalic = 0
      let docCharge = 0
      let PickupChgc = 0
      let DropoffChgc = 0
      let ConvFeec = 0
      const IsCorporateParty = slctdSndParty?.PartyID ? slctdSndParty?.IsCorporateParty || 0 : slctdRcvrParty?.IsCorporateParty || 0
      Object.keys(rateWisePriceData).map((index) => {
        const dataObj = rateWisePriceData[index]
        let { data, Type, data2, wtCharge, unit } = dataObj
        wtCharge = +wtCharge
        unit = +unit
        switch (Type) {
          case 1:
          case 3:
          case 4: {
            const [otherCharges = {}] = data2
            const { BookingCharge, OptHamaliCharge, DocumentCharge, PickupCharge, DropoffCharge } = otherCharges
            Hamalic += +BookingCharge
            OpHamalic += +OptHamaliCharge
            docCharge += +DocumentCharge
            PickupChgc += +PickupCharge
            DropoffChgc += +DropoffCharge
            break
          }
          case 2: {
            const [standardRate = {}] = data
            const { Cartage, CartageDel, ConvFee, DocChg, DropoffChg, Hamali, OpHamali, PickupChg } = standardRate
            const {
              CartageBillUnit,
              CartageDelBillUnit,
              ConvFeeBillUnit,
              DocChgBillUnit,
              DropoffChgBillUnit,
              HamaliBillUnit,
              OpHamaliBillUnit,
            } = standardRate
            const { PickupChgBillUnit } = standardRate
            let tempc = CartageBillUnit === 1 ? Cartage * wtCharge : CartageBillUnit === 2 ? Cartage * unit : Cartage
            Cartagec += +tempc
            let tempCartageDelc =
              CartageDelBillUnit === 1 ? CartageDel * wtCharge : CartageDelBillUnit === 2 ? CartageDel * unit : CartageDel
            CartageDelc += +tempCartageDelc
            let tempHamali = HamaliBillUnit === 1 ? Hamali * wtCharge : HamaliBillUnit === 2 ? Hamali * unit : Hamali
            Hamalic += +tempHamali
            let tempOpHamali = OpHamaliBillUnit === 1 ? OpHamali * wtCharge : OpHamaliBillUnit === 2 ? OpHamali * unit : OpHamali
            OpHamalic += +tempOpHamali
            let tempDocChg = DocChgBillUnit === 1 ? DocChg * wtCharge : DocChgBillUnit === 2 ? DocChg * unit : DocChg
            docCharge += +tempDocChg
            let tempPickupChg = PickupChgBillUnit === 1 ? PickupChg * wtCharge : PickupChgBillUnit === 2 ? PickupChg * unit : PickupChg
            PickupChgc += +tempPickupChg
            let tempDropoffChg =
              DropoffChgBillUnit === 1 ? DropoffChg * wtCharge : DropoffChgBillUnit === 2 ? DropoffChg * unit : DropoffChg
            DropoffChgc += +tempDropoffChg
            let tempConvFee = ConvFeeBillUnit === 1 ? ConvFee * wtCharge : ConvFeeBillUnit === 2 ? ConvFee * unit : ConvFee
            ConvFeec += +tempConvFee
            break
          }
          default:
            break
        }
      })
      const [
        {
          slctdCnsgnmntType: { ConsignmentSubTypeID },
        },
      ] = consignmntData
      if (intCompanyID === STA_COMPANY_ID && ![2534, 11126].includes(ConsignmentSubTypeID) && IsCorporateParty !== 1) {
        let hardcodeDvalue = 0
        if ([STA_COVER_C_ID, STA_PACKET_C_ID].includes(ConsignmentSubTypeID)) {
          hardcodeDvalue += 10
        } else if (ConsignmentSubTypeID === STA_TWO_WHEELER_C_ID) {
          hardcodeDvalue += 200
        } else {
          const distance = Number(cityDistance) || 0
          const chargeInfo = STA_DOC_CHARGE_TABLE.find(({ from, to }) => distance >= from && distance <= to)
          const firstUnitCharge = chargeInfo?.charge || 0
          const totalUnit = consignmntData.reduce((acc, curr) => {
            const unit = parseInt(curr.unit) || 0
            return acc + unit
          }, 0)
          if (totalUnit === 0) {
            hardcodeDvalue = 0
          } else if (totalUnit === 1 || NavyaDishaBranchCodes.includes(intBranchID)) {
            hardcodeDvalue = firstUnitCharge
          } else {
            hardcodeDvalue = firstUnitCharge + (totalUnit - 1) * 10
          }
        }
        docCharge = hardcodeDvalue
      }
      if (intCompanyID === STA_COMPANY_ID && [2534, 11126].includes(ConsignmentSubTypeID)) {
        docCharge = 200
      }
      if ([JAIN_NEW, JAIN_COMPANY_ID].includes(intCompanyID)) {
        docCharge = 0
        Hamalic = 0
      }
      setTimeout(() => {
        if (Cartagec) {
          updatePriceSectData('coll_cartage', Cartagec)
          updatePriceSectData('coll_cartage2', Cartagec)
          updatePriceSectData('CCBrkup_pckp', Cartagec)
        }
        if (CartageDelc) {
          updatePriceSectData('del_cartage', CartageDelc)
          updatePriceSectData('del_cartage2', CartageDelc)
        }
        updatePriceSectData('hamali', Hamalic)
        updatePriceSectData('hamali3', Hamalic)
        updatePriceSectData('op_hamali', OpHamalic)
        updatePriceSectData('op_hamali3', OpHamalic)
        updatePriceSectData('doc_fee', docCharge)
        updatePriceSectData('doc_fee2', docCharge)
        updatePriceSectData('pickup_fee', PickupChgc)
        updatePriceSectData('pickup_fee2', PickupChgc)
        updatePriceSectData('dropoff_fee', DropoffChgc)
        updatePriceSectData('dropoff_fee2', DropoffChgc)
        updatePriceSectData('valuation', vauationCheck ? InsuranceCharges : 0)
        updatePriceSectData('valuation2', vauationCheck ? InsuranceCharges : 0)
      }, 0)
    }
  }, [rateWisePriceData])

  useEffect(() => {
    if (companySettings?.IsMinimumGoodsValue) {
      if (consignmntData && Array.isArray(consignmntData)) {
        // Create a new consignment data array with updated values
        const updatedConsignmentData = consignmntData.map((val, index) => ({
          ...val,
          index,
          goods_value: vauationCheck ? val.goods_value2 : companySettings?.MinGoodsValue / consignmntData.length,
        }))
        updatedConsignmentData.forEach((data, idx) => {
          const newGoodsValue = vauationCheck ? data.goods_value2 : companySettings?.MinGoodsValue / updatedConsignmentData.length
          if (consignmntData[idx].goods_value !== newGoodsValue) {
            updateConsignmentData(idx, 'goods_value', newGoodsValue)
          }
        })
      }
    }
    // if (vauationCheck) {
    //   setBillAmount(billAmt);
    // } else {
    //   setBillAmount(2000);
    // }
    if (!vauationCheck) {
      updatePriceSectData('valuation', 0)
      updatePriceSectData('valuation2', 0)
    } else {
      updatePriceSectData('valuation', InsuranceCharges || 0)
      updatePriceSectData('valuation2', InsuranceCharges || 0)
    }
    // }
  }, [vauationCheck])
  const validateBooking = () => {
    const [currConsignment = {}] = consignmntData
    const { slctdCnsgnmntType = {} } = currConsignment
    const { HasStax, ConsignmentSubTypeID } = slctdCnsgnmntType
    const totalGoodsValue = consignmntData.reduce((accumulator, current) => {
      const value = Number(current.goods_value) || 0
      return accumulator + value
    }, 0)
    const IsEmptyActucalWeight = consignmntData.some((item) => !item.wt_actual || item.wt_actual === '0')
    const emptyActucalWeightindex = consignmntData.findIndex((item) => !item.wt_actual || item.wt_actual === '0')
    const IsEmptyUnit = consignmntData.some((item) => !item.unit || item.unit === '0')
    const emptyUnitindex = consignmntData.findIndex((item) => !item.unit || item.unit === '0')
    const checkCityPairRate = consignmntData.some((item) => {
      const { slctdCnsgnmntType, rate: rateVal } = item
      const { IsCityPairRate = 0 } = slctdCnsgnmntType || {}
      const rate = Number(rateVal) || 0
      return rate === 0 && IsCityPairRate === 1
    })

    if (intCompanyID === STA_COMPANY_ID && IsEmptyUnit) {
      handleAlert(`Please Enter Unit`, iid.unit + emptyUnitindex)
      return false
    }
    if (intCompanyID === STA_COMPANY_ID && IsEmptyActucalWeight) {
      handleAlert(`Please Enter Actual Weight`, iid.weightActual + emptyActucalWeightindex)
      return false
    }
    if (!billNo) {
      if ((intCompanyID === STA_COMPANY_ID && [9163, 1637, 11126, 2534].includes(ConsignmentSubTypeID)) || DefaultCurrencyID === 2) {
        setSenderSectContent(updatedSenderSect.findIndex((a) => a.id == 3))
        handleAlert(`Please Enter Bill No`, 'billNumber')
        return false
      }
    }
    if (
      intCompanyID === STA_COMPANY_ID &&
      [9163, 1637, 11126, 2534].includes(ConsignmentSubTypeID) &&
      !billAmount &&
      updatedSenderSect.some((a) => a.id == 3)
    ) {
      setSenderSectContent(updatedSenderSect.findIndex((a) => a.id == 3))
      handleAlert(`Please Enter Bill Amount`, iid.billAmount)
      return false
    }
    if (
      isFTLbooking &&
      ftlDeatils === null &&
      (currConsignment?.slctdCnsgnmntType?.SubType === 'PTL' || currConsignment?.slctdCnsgnmntType?.SubType === 'FTL')
    ) {
      handleAlert(`Please Enter The Pick up and DropOff branch details`)
      return false
    }
    if (
      (currConsignment?.slctdCnsgnmntType?.SubType === 'PTL' || currConsignment?.slctdCnsgnmntType?.SubType === 'FTL') &&
      ftlDeatils === null &&
      !isFTLbooking
    ) {
      handleAlert(`Please Check The PTL/FTL Checkbox And Enter Relevent Details`)
      return false
    }
    if (
      isFTLbooking &&
      currConsignment?.slctdCnsgnmntType?.SubType === 'PTL' &&
      Number(currConsignment?.unit) < companySettings?.MinPTLUnits &&
      Number(currConsignment?.freight) < companySettings?.MinPTLFreight &&
      Number(currConsignment?.wt_actual) < companySettings?.MinPTLWeight
    ) {
      if (Number(currConsignment?.unit) !== 0 && Number(currConsignment?.freight) !== 0 && Number(currConsignment?.wt_actual) !== 0) {
        handleAlert(
          `Your Order Is Below The Minimum PTL Quantity, Weight And Freight (${companySettings?.MinPTLUnits} Units, ${companySettings?.MinPTLWeight} Kg, Rs. ${companySettings?.MinPTLFreight})`
        )
        return false
      }
    }
    if (
      isFTLbooking &&
      currConsignment?.slctdCnsgnmntType?.SubType === 'FTL' &&
      currConsignment?.slctdCnsgnmntType?.SubType !== 'PTL' &&
      Number(currConsignment?.wt_actual) !== 0 &&
      Number(currConsignment?.wt_actual) < companySettings?.FTLMinActWeight
    ) {
      handleAlert(`Your Order Is Below The Minimum FTL Weight ( ${companySettings?.FTLMinActWeight} Kg)`)
      return false
    }
    if (checkCityPairRate && selBookingType?.typeId !== 3) {
      handleAlert('City Pair Rate can not be 0')
      return false
    }
    if (
      (totalGoodsValue >= LIMIT_FOR_NON_EWAYBILLL_BOOKING || billAmount >= LIMIT_FOR_NON_EWAYBILLL_BOOKING) &&
      !ewayBillNoList.length &&
      !exemptedReason?.ID
    ) {
      handleAlert('E-Way Bill is mandatory for goods worth more then ' + LIMIT_FOR_NON_EWAYBILLL_BOOKING)
      return false
    }
    // if (totalGoodsValue > billAmount && DefaultCurrencyID !== 2 && updatedSenderSect.some((a) => a.id == 3)) {
    //   if (!billAmount) {
    //     setSenderSectContent(updatedSenderSect.findIndex((a) => a.id == 3))
    //     handleAlert('Please enter Bill amount', iid.billAmount)
    //     return false
    //   } else {
    //     handleAlert('Goods value can not be greater then Bill amount. Please refine Bill amount.', iid.billAmount)
    //     return false
    //   }
    // }
    // if (branchConfiguration?.IsSenderIDProof && !(senderIdImage instanceof File)) {
    //   handleAlert('Sender ID Proof Mandatory..!')
    //   return false
    // } else if (branchConfiguration?.IsPhotoIDProofCompulsory && !(senderImage instanceof File)) {
    //   handleAlert('Sender Photo Mandatory..!')
    //   return false
    // } else
     if (isEmpty(destCity)) {
      handleAlert(error.DESTINATION_CITY, iid.destcity)
      return false
    } else if (isEmpty(destBrnch)) {
      handleAlert(error.DESTINATION_BRANCH, iid.destbranch)
      return false
    } else if ( manualLR.length === 0) {
      handleAlert(error.MANUAL_LR, iid.manualLR)
      return false
    } else if (!selBookingType?.typeId) {
      handleAlert('Invalid Payment Type', iid.bkgType)
      return false
    } else if (!consignerCheck && IsSenderNoCompulsory === 1 && isNull(sendMobNo)) {
      handleAlert(error.SENDER_MOBILE, iid.sendMobNo)
      return false
    } else if (!consignerCheck && isNull(sendName)) {
      handleAlert(error.SENDER_NAME, iid.sendName)
      return false
    } else if (consignerCheck && isEmpty(slctdSndParty)) {
      handleAlert(error.SENDER_PARTY, iid.consignerAt)
      return false
    } else if (!consigneeCheck && !recMobNo && (IsRecvNoCompulsory || typeId === paytypes.COD)) {
      handleAlert(error.RECEIVER_MOBILE, iid.recMobNo)
      return false
    } else if (!consigneeCheck && isNull(recName)) {
      handleAlert(error.RECEIVER_NAME, iid.recName)
      return false
    } else if (consigneeCheck && isEmpty(slctdRcvrParty)) {
      handleAlert(error.RECEIVER_PARTY, iid.consigneeAt)
      return false
    } else if (isNull(recCNnST)) {
      handleAlert(error.RECEIVER_ADDRESS)
      return false
    } else if (false && isNull(senGstnNo)) {
      handleAlert(error.SENDER_GST)
      return false
    } else if (false && ewayBillNoList == []) {
      handleAlert(error.EWAY_BILL)
      return false
    } else if (false && isNull(sendMobNo2)) {
      handleAlert(error.SENDER_MOBILE)
      return false
    } else if (false && isNull(recMobNo2)) {
      handleAlert(error.RECEIVER_MOBILE)
      return false
    } else if (false && isNull(billNo)) {
      handleAlert(error.BILL_NUMBER)
      return false
    } else if (false && isNull(billAmount)) {
      handleAlert(error.BILL_AMOUNT)
      return false
    } else if (selBookingType?.typeId !== 3 && !validateConsignments(consignmntData)) {
      handleAlert(error.CONSIGNMENT_DATA, 'idForConsignmentType0')
      return false
    } else if (companySettings.IsGoodsValueCompulsory && !validateGoodsValue(consignmntData)) {
      handleAlert(error.GOOGS_VALUE, iid.goodsValue + '0')
      return false
      // focApprovSelect
    } else if (isFocInvalid(selBookingType, focApproverUser, focApprovers)) {
      handleAlert('Please Select FOC Approval Authority', iid.focApprovSelect)
      return false
    } else if (selBookingType?.typeId === 3 && !focSmsOTPValid && IsFocOtp) {
      handleAlert('FOC OTP not validated, Please select Approver and enter OTP', iid.focApprovSelect)
      return false
    }
    if (
      !(intCompanyID === STA_COMPANY_ID && [STA_COVER_C_ID, STA_PACKET_C_ID].includes(ConsignmentSubTypeID)) &&
      selBookingType?.typeId !== 3 &&
      companySettings?.MinCargoFrightAmt
    ) {
      if (priceSectionData.gross_amount < companySettings.MinCargoFrightAmt) {
        handleAlert('Freight should be at least ' + companySettings.MinCargoFrightAmt, iid.freight + 0)
        return false
      }
    }
    if (invalidMinWeight(consignmntData, companySettings.MinWeightPerLR)) {
      if (intCompanyID === STA_COMPANY_ID && ConsignmentSubTypeID !== STA_COVER_C_ID && ConsignmentSubTypeID !== STA_PACKET_C_ID) {
        handleAlert('Minimum Weight for LR  should be at least ' + companySettings.MinWeightPerLR + ' KG', iid.weightActual + 0)
        return false
      } else if (intCompanyID !== STA_COMPANY_ID) {
        handleAlert('Minimum Weight for LR  should be at least ' + companySettings.MinWeightPerLR + ' KG', iid.weightActual + 0)
        return false
      }
    }
    if (intCompanyID === STA_COMPANY_ID) {
      if (+priceSectionData.CCBrkup_pckp + +priceSectionData.del_cartage > priceSectionData.freight * 2) {
        handleAlert('Pickup and drop cartage should not be greater than twice the freight')
        return false
      }
      if (
        (priceSectionData.CCBrkup_pckp || priceSectionData.del_cartage) &&
        consignmntData?.[0].slctdCnsgnmntType?.ConsignmentSubTypeID !== STA_PACKET_C_ID &&
        !CCR &&
        selBookingType?.typeId !== 3
      ) {
        handleAlert('Please enter Cartage Remark', iid.cCartageRemark)
        return false
      }
    } else {
      if (IsCartageRemark && priceSectionData.coll_cartage > 0 && !CCR) {
        handleAlert('Please Enter Cartage Remark', iid.cCartageRemark)
        return false
      }
    }

    if (isRCM) {
      if ([1, 6, 8].includes(selBookingType?.typeId) && !senGstnNo) {
        handleAlert(error.SENDER_GST, iid.senGstnNo)
        return false
      }
      if ([5, 10].includes(selBookingType?.typeId) && !senGstnNo && !recGstnNo) {
        if (!senGstnNo) {
          handleAlert(error.SENDER_GST, iid.senGstnNo)
        } else {
          handleAlert(error.RECEIVER_GST, iid.recGstnNo)
        }
        return false
      }
      if ([2, 4, 7, 9].includes(selBookingType?.typeId) && !recGstnNo) {
        handleAlert(error.RECEIVER_GST, iid.recGstnNo)
        return false
      }
    }
    if (!selectedVehicle?.VehicleNo) {
      handleAlert('Please Select Vehicle Number', 'vehicleNo')
      return false
    }
    if (selBookingType?.typeId === 3) {
      return true
    } else {
      if (IsServiceTax === 1 && senderBranch?.CargoHasSTax === 1 && HasStax == 1 && isRCM == false) {
        if (priceSectionData.gross_amount >= cmpnyTax?.MinTaxAmount) {
          if (priceSectionData.gst < 1 || priceSectionData.gst == undefined) {
             handleAlert('GST Amount Can not be 0')
             return false
          }
        } else {
          return true
        }
      } else if (IsServiceTax === 1 && senderBranch?.CargoHasSTax === 1 && HasStax == 0 && consignmntData?.length === 1) {
        if (+priceSectionData.gst) {
          handleAlert('GST Amount Should be 0 for Selected Consignment')
          return false
        }
      }
    }

    return true
  }
  const getProfileByNameNumber = (data) => {
    if (![JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID)) {
      getProfile(data)
    }
  }
  const isFocInvalid = (selBookingType, focApproverUser, focApprovers) => {
    if (Array.isArray(focApprovers) && focApprovers.length > 0 && selBookingType?.typeId === 3) {
      if (!focApproverUser) {
        return true
      }
    }
    return false
  }


  const validateGSTnUpdatePaidBy = (selBookingType, recGstnNo, senGstnNo, gstnValidationData) => {
    const isValid = gstRegex.test(senGstnNo)
    const isValid2 = gstRegex.test(recGstnNo)
    const isRcv = gstnValidationData?.isRecve || false
    !isRcv ? setIsValidSendGST(isValid) : setIsValidRecGST(isValid)
    const minTaxAmt = cmpnyTax?.MinTaxAmount || 0
    const typeId = selBookingType?.typeId
    const noGSTPayer = GSTPayerInfo.find(({ stpId }) => stpId === 1)
    const transporterPayer = GSTPayerInfo.find(({ stpId }) => stpId === 2)
    const consignerPayer = GSTPayerInfo.find(({ stpId }) => stpId === 3)
    const consigneePayer = GSTPayerInfo.find(({ stpId }) => stpId === 4)
    const defaultPayer = GSTPayerInfo.find(({ isDefault = false }) => isDefault)
    if (typeId === 3) {
      setGstPaidBy(noGSTPayer)
      return true
    }
    if (isRCM) {
      if ([1, 6, 8].includes(typeId)) {
        if (isValid) {
          setGstPaidBy(consignerPayer)
        } else {
          setGstPaidBy(transporterPayer)
        }
        return true
      }

      if ([5, 10].includes(typeId)) {
        if (isValid) {
          setGstPaidBy(consignerPayer)
          return true
        }
        if (isValid2) {
          setGstPaidBy(consigneePayer)
          return true
        }
        setGstPaidBy(transporterPayer)
        return true
      }

      if ([2, 4, 7, 9].includes(typeId)) {
        if (isValid2) {
          setGstPaidBy(consigneePayer)
        } else {
          setGstPaidBy(transporterPayer)
        }
        return true
      }
    }
    setGstPaidBy(defaultPayer)

    if (isRCM) {
      if (isValid && minTaxAmt >= 0) {
        if (!isRcv) {
          //min Tax amt > 0, payment type : PAID 1, PAId Manual 6, On ACC 5 ,On ACC Manual 10 & if its sender valid gstin then consignor
          if (isManualLr) {
            setGstPaidBy(GSTPayerInfo.find(({ stpId }) => stpId == 3))
            return true
          }
        } else {
          if ([2, 4, 7].includes(typeId)) {
            setGstPaidBy(GSTPayerInfo.find(({ stpId }) => stpId == 4))
            return true
          }
        }
      }
    }
    return false
  }

  const uploadToS3 = async (file, type) => {
    const ReactS3Client = new S3(ReactS3ClientConfig)
    const timestamp = new Date().getTime()
    const fileType = file.name.split('.').pop()
    const fileName = `bkg_sen_${type}_${timestamp}.${fileType}`
    const rs = await ReactS3Client.uploadFile(file, fileName)
      .then((data) => {
        return data.location
      })
      .catch((err) => console.error(err))
    return rs
  }
  const updateImageDisplay = (file, key) => {
    let ModalDataL = Object.assign({}, ModalData)
    switch (key) {
      case 'senIdProof':
        setSenderIdImage(file)
        ModalDataL.send = {
          ...ModalDataL.send,
          IdProofFile: file,
        }
        break
      case 'senPic':
        updateModal(true, ModalDataL.sendPic.id)
        setSenderImage(file)
        ModalDataL.sendPic = { ...ModalDataL.sendPic, IdProofFile: file }
        //setFile(URL.createObjectURL(file))
        break
      case 'recIdProof':
        setReceiverIdImage(file)
        ModalDataL.rec = { ...ModalDataL.rec, IdProofFile: file }
        //setFile(URL.createObjectURL(file))
        break
      case 'recPic':
        updateModal(true, ModalDataL.recPic.id)
        setReceiverImage(file)
        ModalDataL.recPic = { ...ModalDataL.recPic, IdProofFile: file }
        //setFile(URL.createObjectURL(file))
        break
      default:
        break
    }
    setModalData(ModalDataL)
  }
  const handleChange = (e, type, index = false) => {
    let ModalDataL = Object.assign({}, ModalData)
    let val = e.target.value
    switch (type) {
      case 'recMobNo':
        val = val.replace(/[^0-9]/gi, '')
        setRecMobNo(val)
        break
      case 'sendName':
        val = val.replace(/[^a-zA-Z0-9\s]/gi, '')
        setSendName(val)
        break
      case 'recName':
        val = val.replace(/[^a-zA-Z0-9\s]/gi, '')
        setRecName(val)
        break
      case 'senCNnST':
        setSenCNnST(val)
        break
      case 'recCNnST':
        setRecCNnST(val)
        break
      case 'senIdProof':
        val = val.replace(/[^a-zA-Z0-9\s]/gi, '')
        ModalDataL.send = { ...ModalDataL.send, IdProof: val }
        break
      case 'recIdProof':
        val = val.replace(/[^a-zA-Z0-9\s]/gi, '')
        ModalDataL.rec = { ...ModalDataL.rec, IdProof: val }
        break
      case `CCR`: {
        if (
          STA_COMPANY_ID === intCompanyID &&
          (priceSectionData.CCBrkup_pckp || priceSectionData.del_cartage) &&
          consignmntData?.[0].slctdCnsgnmntType?.ConsignmentSubTypeID !== STA_PACKET_C_ID &&
          !val
        ) {
          handleAlert('Please enter Cartage Remark', iid.cCartageRemark)
          break
        }
        setCCR(val)
        break
      }
      case `cmnt`:
        setCmnt(val)
        break
      case 'RID':
        setRefrenceId(val)
        break
      case 'addChrg':
        setAdditionalChrg(val)
        updatePriceSectData('addiTionalChrg', cf(val))
        break
      case `billNo`:
        // val = val.replace(/[^0-9]/gi, '')
        setBillNo(val)
        break
      case `billAmount`:
        val = val.replace(/\D/g, '')
        setBillAmount(val)
        break
      default:
        break
    }
    setModalData(ModalDataL)
    return
  }
  const handleOtpApiCall = (focApproverUser) => {
    if (IsFocOtp) {
      const intConsignmentID = consignmntData[0].slctdCnsgnmntType?.ConsignmentSubTypeID || 0
      const obj = {
        intFromCityID: senderCity.CityID,
        intToCityID: destCity.CityID || 0,
        intConsignmentID: intConsignmentID,
        intCompanyID,
        intBranchID,
        intUserID,
      }
      focSMSOTP(obj) //apicall
      updateModal(true, 'focOTP')
    }
    setFocApproverUser(focApproverUser)
  }
  const handleIdReset = (isRecve = false) => {
    const initialModalData = getmodalData(idProofList)
    let ModalDataL = Object.assign({}, ModalData)
    if (isRecve) {
      ModalDataL.rec = { ...initialModalData.rec }
      setReceiverIdImage('')
    } else {
      ModalDataL.send = { ...initialModalData.send }
      setSenderIdImage('')
    }
    setModalData(ModalDataL)
  }
  const handleResetPic = (isRecve = false) => {
    setSenderImage(null) //remove sender img
    const initialModalData = getmodalData(idProofList)
    let ModalDataL = Object.assign({}, ModalData)
    if (isRecve) {
      ModalDataL.sendPic = { ...initialModalData.sendPic }
    } else {
      ModalDataL.sendPic = { ...initialModalData.sendPic }
    }
    setModalData(ModalDataL)
    focusElemnt(iid.senderIdControl)
  }
  const IDProof = (isRecve = false) => {
    const ModalTemp = ModalData[!isRecve ? `send` : `rec`]
    const ModalTempPic = ModalData[!isRecve ? `sendPic` : `recPic`]
    const handleKeydownSId = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.stopPropagation()
        updateModal(true, isRecve ? ModalTemp.id : ModalTemp.id)
      }
      if (e.key === 'Escape') {
        if (branchConfiguration?.IsSenderIDProof && ModalTemp?.IdProofFile === '' && !ModalTemp?.isSaved) {
          handleAlert('Sender ID Proof Mandatory..!', iid.senderIdControl)
          return
        }
        focusElemnt('sender-tab-1')
      }
      if (e.key === 'Enter') {
        if (branchConfiguration?.IsSenderIDProof && ModalTemp?.IdProofFile === '' && !ModalTemp?.isSaved) {
          handleAlert('Sender ID Proof Mandatory..!', iid.senderIdControl)
          return
        } else if (ModalTempPic.isSaved) {
          focusElemnt('idImageViewLink')
        } else {
          focusElemnt(iid.imageUploadcontrol)
        }
      }
    }
    const handleKeydownImage = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        e.stopPropagation()
        updateModal(true, mdt.imageSource)
      }
      if (e.key === 'Escape') {
        if (branchConfiguration?.IsPhotoIDProofCompulsory && ModalTempPic?.IdProofFile === undefined && !ModalTempPic.isSaved) {
          handleAlert('Sender Photo Mandatory..!', iid.imageUploadcontrol)
          return
        }
        focusElemnt(iid.senderIdControl)
      }
      if (e.key === 'Enter') {
        if (branchConfiguration?.IsPhotoIDProofCompulsory && ModalTempPic?.IdProofFile === undefined && !ModalTempPic.isSaved) {
          handleAlert('Sender Photo Mandatory..!', iid.imageUploadcontrol)
          return
        }
        if (1 + +senderSectContent < updatedSenderSect.length) {
          setSenderSectContent((a) => a + 1)
        } else {
          if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
          else focusElemnt(iid.recMobNo)
        }
      }
    }
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          width: '100%',
          color: 'black',
        }}
      >
        <Item sx={{ width: '50%' }}>
          <DropDown
            disabled={false}
            type="file"
            defaultvalue={ModalTemp.isSaved ? ModalTemp.IdProofType.IDProof + ' | ' + ModalTemp.IdProof : '-Select-'}
            value={ModalTemp.isSaved ? ModalTemp.IdProofType.IDProof + ' | ' + ModalTemp.IdProof : '-Select-'}
            data={[]}
            actnTxt={`Edit`}
            showActn={ModalTemp.isSaved}
            label={isRecve ? ModalTemp.idProofLabel : ModalTemp.idProofLabel}
            id={iid.senderIdControl}
            reset={() => handleIdReset()}
            onClick={() => {
              updateModal(true, isRecve ? ModalTemp.id : ModalTemp.id)
            }}
            onKeyDown={handleKeydownSId}
            field={branchConfiguration?.IsSenderIDProof === 1 ? 'compulsory' : ''}
          />
        </Item>
        {ModalTempPic.isSaved ? (
          <Item sx={{ width: '50%', paddingLeft: '8px' }}>
            <p
              style={{
                display: 'flex',
                alignItems: 'center',
                maxWidth: '800px',
                fontSize: '13px',
                color: 'black',
                margin: '0px',
              }}
            >
              <span>{isRecve ? 'Receiver ' : ' Sender '} Image:</span>
              <img
                src={isRecve ? URL.createObjectURL(receiverImage) : URL.createObjectURL(senderImage)}
                width="100px"
                height="66px"
                style={{
                  height: '50px',
                  width: '50px',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  margin: '0px 10px',
                }}
                border="0"
              />

              <a
                href=""
                id="idImageViewLink"
                onKeyDown={(e) => navigation1(e, 'editIdImageLink', iid.senderIdControl)}
                className="thumbnail blue-color-txt"
                onClick={(e) => e.preventDefault()}
              >
                View
                <span>
                  <img
                    className={isRecve ? 'right' : 'left'}
                    src={isRecve ? URL.createObjectURL(receiverImage) : URL.createObjectURL(senderImage)}
                  />
                </span>
              </a>
              <span className="blue-color-txt" style={{ margin: '0px 10px' }}>
                |
              </span>
              <a
                href=""
                className="blue-color-txt"
                id="editIdImageLink"
                onKeyDown={(e) =>
                  navigation3(e, 'removeIdimagelink', 'idImageViewLink', () =>
                    isRecve ? updateModal(true, ModalTempPic.id) : updateModal(true, ModalTempPic.id)
                  )
                }
                onClick={(e) => {
                  e.preventDefault()
                  isRecve ? updateModal(true, ModalTempPic.id) : updateModal(true, ModalTempPic.id)
                }}
              >
                Edit
              </a>
              <span className="blue-color-txt" style={{ margin: '0px 10px' }}>
                |
              </span>
              <a
                href=""
                className="blue-color-txt"
                id="removeIdimagelink"
                onKeyDown={(e) => {
                  e.preventDefault()
                  if (e.key === 'Escape') {
                    focusElemnt('editIdImageLink')
                  }
                  if (e.key === 'Enter') {
                    setSenderSectContent(2)
                  }
                  if (e.key === ' ') {
                    handleResetPic(isRecve)
                  }
                }}
                onClick={(e) => {
                  e.preventDefault()
                  handleResetPic(isRecve)
                }}
              >
                remove
              </a>
            </p>
          </Item>
        ) : (
          <Item sx={{ width: '50%', paddingLeft: '8px' }}>
            <div
              htmlFor="upload-photo1"
              onClick={() => {
                updateModal(true, mdt.imageSource)
              }}
            >
              <input
                style={{ display: 'none' }}
                id="upload-photo1"
                name="upload-photo1"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => {
                  updateImageDisplay(e.target.files[0], isRecve ? 'recPic' : 'senPic')
                }}
              />
              <DropDown
                id={iid.imageUploadcontrol}
                disabled={false}
                listenClick={false}
                type="file"
                defaultvalue={ModalTempPic.isSaved ? ModalTempPic.PicFile : '-Select-'}
                data={[]}
                label={isRecve ? ModalTempPic.label : ModalTempPic.label}
                onKeyDown={handleKeydownImage}
                field={branchConfiguration?.IsPhotoIDProofCompulsory === 1 ? 'compulsory' : ''}
              />
            </div>
          </Item>
        )}
      </Box>
    )
  }

  const getbillnoLabel = () => {
    if (intCompanyID === STA_COMPANY_ID) {
      const [
        {
          slctdCnsgnmntType: { ConsignmentSubTypeID },
        },
      ] = consignmntData
      if ([9163, 1637, 11126, 2534].includes(ConsignmentSubTypeID)) {
        return requiredLabelTxt(`Bill No`)
      }
    }
    if (DefaultCurrencyID === 2) return requiredLabelTxt(`Bill No`)
    return `Bill No`
  }
  const getbillAmountLabel = () => {
    if (intCompanyID === STA_COMPANY_ID) {
      const [
        {
          slctdCnsgnmntType: { ConsignmentSubTypeID },
        },
      ] = consignmntData
      if ([9163, 1637, 11126, 2534].includes(ConsignmentSubTypeID)) {
        return requiredLabelTxt(`Bill Amount`)
      }
    }
    return `Bill Amount`
  }
  const BillInfo = () => {
    return (
      <Box
        sx={{
          flexGrow: 1,
          width: '100%',
          display: 'inline-flex',
          padding: '0% 10px',
        }}
      >
        <Item sx={{ width: '50%' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInput
              id={iid.billNumber}
              label={getbillnoLabel()}
              width="11%"
              type="text"
              name="bill_no_input"
              value={billNo}
              onChange={(e) => handleChange(e, 'billNo')}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation1(e, iid.BillDate, 'sender-tab-3')}
            />
          </div>
        </Item>
        <Item sx={{ width: '25%' }}>
          <div className="input--container bookingDatePicker" style={{ width: '100%' }}>
            <Datepicker
              name={'filter_from_dt'}
              className=""
              type="filter_from_dt"
              label="Bill Date"
              id={iid.BillDate}
              dateDiff={31}
              dateChange={(date) => {
                setBillDate(date)
                focusElemnt(iid.billAmount)
              }}
            />
          </div>
        </Item>
        <Item sx={{ width: '25%' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInput
              id={iid.billAmount}
              label={getbillAmountLabel()}
              width="11%"
              type="text"
              name="S_code"
              value={billAmount}
              onChange={(e) => handleChange(e, 'billAmount')}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation1(e, IsParty && AllowPartyBooking ? iid.consigneeCheck : iid.recMobNo, iid.billNumber)}
            />
          </div>
        </Item>
      </Box>
    )
  }
  const pickupAddressKeydown = (e) => {
    e.preventDefault()
    if (e.key === 'Escape') senderSectContent ? setSenderSectContent((a) => a - 1) : focusElemnt(iid.secAddress)
    else if (e.key === 'Enter') focusElemnt(iid.senderpinCode)
    else updateModal(true, mdt.pickupAddress)
  }
  const HomePickup = () => {
    return (
      <Box
        sx={{
          flexGrow: 1,
          width: '100%',
          display: 'inline-flex',
          padding: '0% 10px',
        }}
      >
        <Item sx={{ width: '50%' }} className="capitalise">
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInputV2
              id={iid.pickupAddress}
              label={strs.pickupAddress}
              type="text"
              name={iid.pickupAddress}
              value={pickupAddressObj?.formatted_address || ''}
              onMouseDown={(e) => {
                e.preventDefault()
                updateModal(true, mdt.pickupAddress)
              }}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={pickupAddressKeydown}
              resetCallback={() => setPickupAddressObj('')}
              icon={`crossIcon`}
            />
          </div>
        </Item>
        <Item sx={{ width: '50%' }} className="capitalise">
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInputV2
              id={iid.senderpinCode}
              label={strs.pincode}
              type="number"
              name={iid.senderpinCode}
              value={pickupAddressObj?.pincode || ''}
              maxLength={6}
              onBlur={(e) => setPickupAddressObj({ ...pickupAddressObj, pincode: e.target.value })}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation2(e, AllowPartyBooking && IsParty ? iid.consigneeCheck : iid.recMobNo, iid.pickupAddress)}
            />
          </div>
        </Item>
      </Box>
    )
  }
  const deliveryAddressKeydown = (e) => {
    e.preventDefault()
    if (e.key === 'Escape') receiverSectContent ? setReceiverSectContent((a) => a - 1) : focusElemnt(iid.recAddress)
    else if (e.key === 'Enter') focusElemnt(iid.receiverPincode)
    else updateModal(true, mdt.deliveryAddress)
  }
  const HomeDelvery = () => {
    return (
      <Box
        sx={{
          flexGrow: 1,
          width: '100%',
          display: 'inline-flex',
          padding: '0% 10px',
        }}
      >
        <Item sx={{ width: '50%' }} className="capitalise">
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInputV2
              id={iid.deliveryAddress}
              label={strs.deliveryAddress}
              type="text"
              name={iid.deliveryAddress}
              value={deliveryAddressObj?.formatted_address || ''}
              onMouseDown={(e) => {
                e.preventDefault()
                updateModal(true, mdt.deliveryAddress)
              }}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={deliveryAddressKeydown}
              resetCallback={() => setDeliveryAddressObj('')}
              icon={`crossIcon`}
            />
          </div>
        </Item>
        <Item sx={{ width: '50%' }} className="capitalise">
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInputV2
              id={iid.receiverPincode}
              label={strs.receiver + ' ' + strs.pincode}
              type="number"
              name={iid.receiverPincode}
              value={deliveryAddressObj?.pincode || ''}
              maxLength={6}
              onBlur={(e) => setDeliveryAddressObj({ ...deliveryAddressObj, pincode: e.target.value })}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation2(e, iid.consignmentType + '0', iid.deliveryAddress)}
            />
          </div>
        </Item>
      </Box>
    )
  }
  const handleSenderSect = (event, newValue) => {
    setSenderSectContent(newValue)
  }
  const handleReceiverSectContent = (event, newValue) => {
    setReceiverSectContent(newValue)
  }

  const getSenderContent = (typeInd, label) => {
    switch (typeInd) {
      case 0:
        return <GSTSec removeEWaybillField={true}/>
      case 1:
        return IDProof()
      case 2:
        return <OtherInfo />
      case 3:
        return BillInfo()
      case 4:
        return HomePickup()
      default:
        return label
    }
  }

  const getReceiverContent = (typeInd, label) => {
    switch (typeInd) {
      case 0:
        return <GSTSec isRecve={true} removeEWaybillField={true}/>
      case 1:
        return <OtherInfo isRecve={true} />
      case 2:
        return HomeDelvery()
      default:
        return label
    }
  }
  const saveGSTN = (gst) => {
    if (gst.data.Status === 'Active') {
      if (gst.isRecve) {
        const isRemove = IsRemoveSenderOtherInfo === 1
        if (isRemove) {
          focusElemnt(iid.consignmentType + 0)
        } else {
          focusElemnt(iid.recMobNo2)
        }
        setRecGstnNo(gst.GSTN)
      } else {
        setSenGstnNo(gst.GSTN)
        focusElemnt(iid.eWayBillNo)
      }
    }
  }
  const GstnValidationUI = () => {
    const gst = gstnValidationData
    const gstd = gst.data
    const buttonRef = useRef(null)
    useEffect(() => {
      buttonRef.current.focus()
    }, [])
    return (
      <Modal
        headTxt={`GSTIN Status`}
        width={'30%'}
        updateModal={() => {
          updateModal()
        }}
      >
        <Stack direction="column" sx={{ padding: '15px 0px' }} className="booking-confirmation-section">
          <Box sx={{ width: '100%', padding: '12px 15px' }} className="sender-receiver">
            <Box className="sr-row">
              <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                GSTN
              </Typography>
              :
              <Typography className="sr-value" sx={{ alignItems: 'left' }}>
                {gst?.GSTN}
              </Typography>
            </Box>
            <Box className="sr-row">
              <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                Company Name
              </Typography>
              :
              <Typography className="sr-value" sx={{ alignItems: 'left' }}>
                {gstd?.CompanyName}
              </Typography>
            </Box>
            <Box className="sr-row">
              <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                Trade Name
              </Typography>
              :
              <Typography className="sr-value" sx={{ alignItems: 'left' }}>
                {gstd?.Tradename}
              </Typography>
            </Box>
            <Box className="sr-row">
              <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                Address
              </Typography>
              :
              <Typography className="sr-value" style={{ alignItems: 'left', whiteSpace: 'initial' }}>
                {getGSTNAddress(gstd)}
              </Typography>
            </Box>
            <Box className="sr-row">
              <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                Status
              </Typography>
              :
              <Typography className="sr-value" sx={{ alignItems: 'left' }}>
                {gstd.Status}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ width: '100%', padding: '12px 15px' }}>
            <Button
              ref={buttonRef}
              variant="contained"
              className="btn btn-primary"
              onClick={() => {
                saveGSTN(gst)
                updateModal()
              }}
              sx={{
                width: '100%',
              }}
            >
              OK
            </Button>
          </Box>
        </Stack>
      </Modal>
    )
  }

  const getPriceSectUI = () => {
    return priceSection.map((data, i, { length }) => {
      const { label, type = 'text', id, readOnly = false } = { ...data }
      const lastIndex = i === length - 1
      return (
        <div className="priceSection" key={`price_sec_${id}_${label}`}>
          {id === 'valuation' && (
            <>
              <Box
                sx={{
                  width: '12%',
                  height: '40px',
                  display: 'inline-flex',
                  padding: '0% 0px',
                  marginRight: '10px',
                }}
              >
                <FormControlLabel
                  value="end"
                  sx={{ '& .MuiTypography-root': { backgroundColor: 'transparent !important' } }}
                  control={
                    <Checkbox
                      id="isValuationCheckBox"
                      checked={vauationCheck}
                      onChange={() => {
                        setvaluationCheck(!vauationCheck)
                      }}
                      onKeyDown={(e) => navigation1(e, iid.paymentMethod, iid.comment)}
                    />
                  }
                  labelPlacement="end"
                />
              </Box>
            </>
          )}
          <div className={'input--wrapper btmSpaceNotRequired'}>
            <LineInputV2
              id={id}
              type={type}
              name={id}
              label={label}
              value={priceSectionData[id]}
              onBlur={(e) => {
                handlePriceSect(e, id)
              }}
              filter={readOnly ? disableInput : getInt}
              disabled={readOnly || typeId === 3}
              onKeyDown={(e) => {
                navigation1(e, nextID(priceSectIds, id, '', visibleInputIds?.[0]), prevID(priceSectIds, id, '', lastCnsngnInput.current))
              }}
              color={true}
            />
          </div>
          <div className="plusSymbl">{lastIndex ? `=` : `+`}</div>
        </div>
      )
    })
  }
  const onClose = () => {
    handleAlert()
    setEnableButton(true)
  }
  const bookFunction = (data) => {
    let PickupBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcBranch?.BranchID : 0
    let DropOffBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destBranch?.BranchID : 0
    let PickupCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcCity?.CityID : 0
    let DropOffCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destCity?.CityID : 0
    let IsFTLOrPTL =
      consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'PTL' ? 1 : consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'FTL' ? 2 : 0
    let bookingData = getOfflineBookingData(
      senderCity,
      senderBranch,
      destCity,
      destBrnch,
      selBookingType,
      slctdSndParty,
      slctdRcvrParty,
      sendName,
      senCNnST,
      sendMobNo,
      recName,
      recCNnST,
      recMobNo,
      consignmntData,
      priceSectionData,
      gstPaidBy,
      CCR,
      refrenceId,
      accountNo,
      selectedMethod,
      sendMailId,
      recMailId,
      senGstnNo,
      recGstnNo,
      billNo,
      billAmount,
      pickupAddressObj,
      deliveryAddressObj,
      focApproverUser,
      loginData,
      manualLR,
      ewayBillNoList,
      ModalData.send,
      ModalData.rec,
      customerPNR,
      sendMobNo2,
      recMobNo2,
      senderGSTNdata,
      receiverGSTNdata,
      isRCM,
      taxableAmount,
      additionalChrg,
      PickupBranchID,
      DropOffBranchID,
      PickupCityID,
      DropOffCityID,
      IsFTLOrPTL,
      isExmpted,
      exemptedReason,
      cmnt,
      sendISDCode,
      RecISDCode,
      selectedVehicle,
      IsBookingBranchUserForOfflineBkng,
      senderUser
    )
    bookingData = { ...bookingData, ...data,CurrentBranchID:intBranchID,CurrentCityID:intBranchCityID }
    if (senderIdImage instanceof File) {
      uploadToS3(senderIdImage, '1').then((res) => {
        bookingData.IDProofImageName = res
        if (senderImage instanceof File) {
          uploadToS3(senderImage, '2').then((res1) => {
            bookingData.IDProofImageName = res
            bookingData.SenderImageName = res1
            bookingSave(bookingData,onClose)
          })
        } else {
          bookingSave(bookingData,onClose)
        }
      })
    } else if (senderImage instanceof File) {
      uploadToS3(senderImage, 'senderPerson').then((res) => {
        bookingData.SenderImageName = res
        bookingSave(bookingData,onClose)
      })
    } else {
      bookingSave(bookingData,onClose)
    }
    updateModal()
  }
  const ShowconfirmPopup = () => {
    let PickupBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcBranch?.BranchID : 0
    let DropOffBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destBranch?.BranchID : 0
    let PickupCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcCity?.CityID : 0
    let DropOffCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destCity?.CityID : 0
    let IsFTLOrPTL =
      consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'PTL' ? 1 : consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'FTL' ? 2 : 0
    const data = {
      billNo,
      billDate,
      billAmount,
      ModalData,
      sendMobNo2,
      sendMailId,
      recMobNo2,
      pickupAddressObj,
      deliveryAddressObj,
      recMailId,
      ewayBillNoList,
      CCR,
      refrenceId,
      accountNo,
      selectedMethod,
      cmnt,
      senderCity,
      senderBranch,
      sendMobNo,
      sendName,
      senGstnNo,
      senCNnST,
      destCity,
      destBrnch,
      recMobNo,
      recName,
      recGstnNo,
      recCNnST,
      consignerCheck,
      consigneeCheck,
      selBookingType,
      slctdSndParty,
      slctdRcvrParty,
      consignmntData,
      priceSectionData,
      ewayBillDetailsList,
      additionalChrg,
      PickupBranchID,
      DropOffBranchID,
      PickupCityID,
      DropOffCityID,
      intCompanyID,
      IsFTLOrPTL,
      focApproverUser,
      DefaultCurrencyID,
      strtCity:senderCity,
      strtBrnch:senderBranch,
      showMpesa: () => {
        setShowMpesa(true)
      },
      yesAction: bookFunction,
      noAction: () => {
        updateModal()
        setEnableButton(true)
      },
    }
    return (
      <>
        <BookingConfirm data={data} updateModal={() => {}} />
        {showMpesa ? <BookingConfirmMpesa data={data} updateModal={setShowMpesa} /> : <></>}
      </>
    )
  }
  
  const getcurrentLocation = () => {
    setPickupAddressObj('')
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(getAddressbyPosition)
    } else {
      console.log('Geolocation is not supported by this browser.')
    }
  }
  const getAddressbyPosition = (position) => {
    var latlong = position.coords.latitude + ',' + position.coords.longitude
    getAddresWithLatLong(latlong)
  }
  const ShowBookingSuccess = () => {
    const data = {
      successMessage: 'Booking Successful',
      otherMessage: [JAIN_NEW, JAIN_COMPANY_ID].includes(intCompanyID) ? '' : 'Do you want to take a print',
      buttonId1: '',
      buttonId2: '',
      yesDefault: SetDefaultYesOnPrint,
      yesAction: () => {
        if ([JAIN_NEW, JAIN_COMPANY_ID].includes(intCompanyID)) {
          window.location.reload(false)
        } else {
          bookingPrint()
          updateModal()
        }
      },
      noAction: () => window.location.reload(false),
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const bookingPrint = () => {
    const BookingID = cargoBookingResponse?.Data?.Table[0]?.BookingID
    rePrintCargoBooking({
      intBookingID: BookingID,
      intBranchID: intBranchID,
      intUserID: intUserID,
      strLRNO: '',
      intmode: 0,
    })
  }
  const ShowConsignmentAddPopUp = () => {
    const data = {
      successMessage: 'Do you want to add a consginment',
      otherMessage: '',
      buttonId1: '',
      buttonId2: '',
      yesAction: () => {
        addNewRow()
        updateModal()
        setvaluationCheck(true)
      },
      noAction: () => {
        updateModal()
        focusElemnt(priceSectIds[0] || visibleInputIds[0])
        setvaluationCheck(true)
      },
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const ShowConsignmentDeletePopUp = () => {
    const data = {
      successMessage: 'do you want to remove consignment',
      otherMessage: '',
      buttonId1: '',
      buttonId2: '',
      yesAction: () => {
        RemoveRow(removeIndex)
        removeRateWisePriceByIndex(removeIndex)
        updateModal()
        focusElemnt(iid.addRemove + (removeIndex - 1 || 0))
      },
      noAction: () => {
        updateModal()
        focusElemnt(
          removeIndex + 1 === consignmntData.length ? priceSectIds[0] || visibleInputIds[0] : iid.consignmentType + (removeIndex + 1)
        )
      },
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const calNupdateWtCharge = (consignmentRow, slctdRowIndex, updateCharge = false) => {
    const { slctdCnsgnmntType = {}, unit = 0, wt_actual = 0, wt_volume = 0 } = consignmentRow
    const { MinWeightAllUnits = 0, MinWeightPerUnit = 0, IsVolumetricWeight = 0 } = slctdCnsgnmntType
    const { BillingUnit = 0, IsMinWeightCharge = 0, IsKgKm = 0 } = slctdCnsgnmntType
    const { weightType, inputWeight = 0 } = consignmentRow
    let intQty = Number(unit) || 0
    let intActWeight = Number(wt_actual) || 0
    let MinimumWeightCharge = ''
    const weightChrgDataForIndex = weightChrgData?.[slctdRowIndex] || []
    const tempConsignmentData = consignmntData.map((item, index) => (index === slctdRowIndex ? { ...consignmentRow } : item))
    const totalUnits = tempConsignmentData.reduce((acc, curr) => acc + Number(curr.unit) || 0, 0)
    const MinimumWeightChargeData =
      intCompanyID === STA_COMPANY_ID
        ? weightChrgDataForIndex.find((val) => totalUnits >= val.FromNOP && totalUnits <= val.ToNOP)
        : weightChrgDataForIndex.find((val) => intQty >= val.FromNOP && intQty <= val.ToNOP)
    if (MinimumWeightChargeData) {
      MinimumWeightCharge = MinimumWeightChargeData.MinimumWeightCharge
    }

    let wtCharge = 0
    if (BillingUnit === WEIGHT_BILLED) {
      if (MinimumWeightChargeData?.IsActive === 1) {
        wtCharge = intQty * MinimumWeightCharge
      } else {
        if (!MinimumWeightChargeData?.IsActive) {
          if (MinWeightPerUnit > 0) {
            wtCharge = intQty * MinWeightPerUnit
          } else {
            wtCharge = MinWeightAllUnits
          }
        }
      }
    } else {
      wtCharge = intActWeight
    }
    if (IsVolumetricWeight === 1) {
      let volumetricWeightForUnit = +wt_volume
      let volumetricWeightForAllUnits = volumetricWeightForUnit * (intQty || 1)
      if (IsMinWeightCharge === 1) {
        if (wtCharge < volumetricWeightForAllUnits) wtCharge = volumetricWeightForAllUnits
      } else if (BillingUnit === WEIGHT_BILLED) {
        wtCharge = volumetricWeightForAllUnits
        intActWeight = +wt_volume
        updateConsignmentData(slctdRowIndex, 'wt_actual', intActWeight)
      }
    }
    if (intActWeight >= wtCharge) {
      wtCharge = intActWeight
    }
    const isPartySlab = slctdSndParty?.PartyID ? slctdSndParty?.PartyID || 0 : slctdRcvrParty?.PartyID || 0
    if (isPartySlab && intCompanyID !== STA_COMPANY_ID) {
      return 0
    } else if (weightType !== 2) {
      updateConsignmentData(slctdRowIndex, 'wt_charge', wtCharge)
      updateConsignmentData(slctdRowIndex, 'wt_charge2', wtCharge)
    } else {
      wtCharge = inputWeight
      updateConsignmentData(slctdRowIndex, 'wt_charge', inputWeight)
    }
    let bU = BillingUnit
    let IsSharedChildCompany = 0
    const branchPermisson = (companyBookingPermission?.Table1 || []).filter(
      (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
    )
    if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany
    if (ParentCompanyID === 10 && IsSharedChildCompany === 0 && IsKgKm === 1) {
      bU = UNIT_BILLED
    }
    // if (updateCharge) {
    //   if (bU && [WEIGHT_BILLED, UNIT_BILLED].includes(bU)) {
    //     updateConsignmentData(slctdRowIndex, 'freight', bU == UNIT_BILLED ? intQty * rate : rate * wtCharge)
    //     updateConsignmentData(slctdRowIndex, 'freight2', bU == UNIT_BILLED ? intQty * rate : rate * wtCharge)
    //   }
    // }
    return wtCharge
  }
  const handleConsignmentSelect = (data, index) => {
    const { DefaultMOPId = 0 } = data
    const slctdMethodOfPckgType = methodOfPckgTypes.find(({ MOPID }) => MOPID == DefaultMOPId)
    const { DisallowMultipleCons = 0, PaidOnly = 0 } = data
    if (consignmntData.length > 1 && DisallowMultipleCons === 1) {
      updateConsignmentRowData(index, newConsignmentRowData)
      handleAlert('Selected consignment can not be booked with multiple consignment')
    } else {
      let goodsValue = 0
      if (companySettings.IsMinimumGoodsValue && index === 0) {
        goodsValue = companySettings.MinGoodsValue
      }
      // if (intCompanyID === STA_COMPANY_ID && [STA_COVER_C_ID, STA_PACKET_C_ID].includes(data.ConsignmentSubTypeID)) {
      //   goodsValue = 100
      // }
      if (slctdMethodOfPckgType) {
        updateConsignmentRowData(index, {
          ...newConsignmentRowData,
          slctdCnsgnmntType: data,
          slctdMethodOfPckgType: slctdMethodOfPckgType,
          goods_value: goodsValue,
          goods_value2: goodsValue,
        })
      } else {
        updateConsignmentRowData(index, {
          ...newConsignmentRowData,
          slctdCnsgnmntType: data,
          goods_value: goodsValue,
          goods_value2: goodsValue,
        })
      }
    }
    if (PaidOnly === 1) {
      updateBookingType(paymentModes[0])
      setPayTypeDisabled(true)
    } else {
      setPayTypeDisabled(false)
    }
  }

  const handleCloseTopay = () => {
    updateBookingType(paymentTypes[0])
    updateAlert({ show: false, msg: '', nextId: '' })
  }
  const handlePaymentTypeChange = (val) => {
    const { typeId = 0 } = val
    if (destBranchCreditLimit?.UsableBalance > 0 && toPayIds.includes(typeId) && intCompanyID === STA_COMPANY_ID) {
      updateAlert({
        show: true,
        msg: bookingError.topayLowBalance,
        nextId: iid.bkgType,
        close: handleCloseTopay,
      })
      return
    }
    if (typeId === 3) {
      const [a] = methodOfPaymentData
      setSelectedMethod(a)
    }
    if (![6, 7, 10].includes(typeId)) {
      setManualLR('')
    }
  }

  const hndlCnsgnmntSectChange = async (e, index, key) => {
    const val = key === 'description' ? e.target.value : +e.target.value
    updateConsignmentData(index, key, val)
    const currentConsignment = { ...consignmntData[index], [key]: val }
    const { slctdCnsgnmntType = {} } = currentConsignment || {}
    const { BillingUnit = 0, IsKgKm = 0 } = slctdCnsgnmntType
    const { unit = 0,wt_charge = 0,rate = 0,freight = 0 } = currentConsignment
    let bU = BillingUnit
    let IsSharedChildCompany = 0
    const branchPermisson = companyBookingPermission?.Table1.filter(
      (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
    )
    if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany
    if (ParentCompanyID === GUJRAT_COMPANY_ID && IsSharedChildCompany === 0 && IsKgKm === 1) {
      bU = UNIT_BILLED
    }
    if (key === 'unit' && +rate && bU === UNIT_BILLED) {
      updateConsignmentData(index, 'freight', rate * unit)
    }
    if ([`wt_actual`, `wt_charge`].includes(key) && +rate && bU === WEIGHT_BILLED) {
      updateConsignmentData(index, 'freight', rate * wt_charge)
    }
    if (key === 'rate') {
      if (bU === UNIT_BILLED && +unit) {
        updateConsignmentData(index, 'freight', rate * unit)
      }
      if (bU === WEIGHT_BILLED && +wt_charge) {
        updateConsignmentData(index, 'freight', rate * wt_charge)
      }
    }
    if (key === 'freight') {
      if (bU === UNIT_BILLED && +unit) {
        updateConsignmentData(index, 'rate', freight / unit)
      }
      if (bU === WEIGHT_BILLED && +wt_charge) {
        updateConsignmentData(index, 'rate', freight / wt_charge)
      }
    }
  }
  const validatehamali = (e, key) => {
    if (IsAdmin != 1) {
      const val = e.target.value
      if (key === iid.hamali && roleRightsData?.AllowHamaliEdit === 1) {
        const MaxHamaliPerUnit = roleRightsData?.MaxHamaliPerUnit
        const MaxHamaliPerLR = roleRightsData?.MaxHamaliPerLR
        const HamaliPerLR = MaxHamaliPerLR > MaxHamaliPerUnit
        const HamaliPerUnit = MaxHamaliPerLR < MaxHamaliPerUnit
        const totalunit = consignmntData.reduce((accumulator, currentValue) => accumulator + +currentValue.unit, 0)
        let diff2 = 0
        if (priceSectionData.hamali3) {
          diff2 = priceSectionData.hamali3 > val ? priceSectionData.hamali3 - val : val - priceSectionData.hamali3
        }
        const lowerUpperLimit = MaxHamaliPerUnit * totalunit
        if (HamaliPerLR) {
          // Check for lower cap and upper cap together for LR
          if (val < priceSectionData.hamali3 && diff2 > MaxHamaliPerLR) {
            handleAlert(`Limited Rights : Minimum allowed hamali is ₹${MaxHamaliPerLR} for LR`, iid.hamali)
            return false
          }
          if (diff2 > MaxHamaliPerLR) {
            handleAlert(`Limited Rights : Maximum allowed hamali is ₹${MaxHamaliPerLR} for LR`, iid.hamali)
            return false
          }
        }

        if (HamaliPerUnit) {
          // Check for lower cap and upper cap together for unit-based calculation
          if (val < priceSectionData.hamali3 && diff2 > lowerUpperLimit) {
            handleAlert(`Limited Rights : Minimum allowed hamali is ₹${lowerUpperLimit} per unit`, iid.hamali)
            return false
          }
          if (val > priceSectionData.hamali3 && diff2 > lowerUpperLimit) {
            handleAlert(`Limited Rights : Maximum allowed hamali is ₹${lowerUpperLimit} per unit`, iid.hamali)
            return false
          }
        }
      }
      if (key === iid.opHamali && roleRightsData?.AllowOperatorHamaliEdit === 1) {
        const MaxHamaliPerUnit = roleRightsData?.MaxOperatorHamaliPerUnit
        const MaxHamaliPerLR = roleRightsData?.MaxOperatorHamaliPerLR
        const HamaliPerLR = MaxHamaliPerLR > MaxHamaliPerUnit
        const HamaliPerUnit = MaxHamaliPerLR < MaxHamaliPerUnit
        const totalunit = consignmntData.reduce((accumulator, currentValue) => accumulator + +currentValue.unit, 0)
        let diff = 0
        if (priceSectionData.op_hamali3) {
          diff = priceSectionData.op_hamali3 > val ? priceSectionData.op_hamali3 - val : val - priceSectionData.op_hamali3
        }
        const lowerUpperLimit = MaxHamaliPerUnit * totalunit
        if (HamaliPerLR) {
          if (val < priceSectionData.op_hamali3 && diff > MaxHamaliPerLR) {
            handleAlert(`Limited Rights : Minimum allowed operator hamali is ₹${MaxHamaliPerLR} for LR`, iid.opHamali)
            return false
          }
          if (diff > MaxHamaliPerLR) {
            handleAlert(`Limited Rights : Maximum allowed operator hamali is ₹${MaxHamaliPerLR} for LR`, iid.opHamali)
            return false
          }
        }
        if (HamaliPerUnit) {
          if (val < priceSectionData.op_hamali3 && diff > lowerUpperLimit) {
            handleAlert(`Limited Rights : Minimum allowed operator hamali is ₹${lowerUpperLimit} for LR`, iid.opHamali)
          }
          if (val > priceSectionData.op_hamali3 && diff > lowerUpperLimit) {
            handleAlert(`Limited Rights : Maximum allowed operator hamali is ₹${lowerUpperLimit} per unit`, iid.opHamali)
            return false
          }
        }
      }
    }
    return true
  }
  const validatePriceSection = (e, key) => {
    if (IsAdmin != 1) {
      let val = e.target.value
      if (val < priceSectionData?.coll_cartage2 && key === 'coll_cartage') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, 'CCBrkup_pckp')
        return false
      } else if (val < priceSectionData?.del_cartage2 && key === 'del_cartage') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.delCartage)
        return false
      } else if (val < priceSectionData?.hamali3 && key === 'hamali') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.hamali)
        return false
      } else if (val < priceSectionData?.op_hamali3 && key === 'op_hamali') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.opHamali)
        return false
      } else if (val < priceSectionData?.valuation2 && key === 'valuation') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.valuation)
        return false
      } else if (val < priceSectionData?.doc_fee2 && key === 'doc_fee') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.docFee)
        return false
      } else if (val < priceSectionData?.pickup_fee2 && key === 'pickup_fee') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.pickupFee)
        return false
      } else if (val < priceSectionData?.dropoff_fee2 && key === 'dropoff_fee') {
        handleAlert(`Limited Rights : Fare reduction is not allowed for logged in user. `, iid.dropoffFee)
        return false
      }
    }
    return true
  }
  const handlePriceSect = (e, key) => {
    if (roleRightsData?.DisallowFareReduction === 1) {
      if (validatePriceSection(e, key)) {
        updatePriceSectData(key, e.target.value)
      }
    } else {
      if ([iid.hamali, iid.opHamali].includes(key)) {
        if (validatehamali(e, key)) {
          const value = selBookingType?.typeId === 3 ? 0 : e.target.value
          if (key === 'hamali') {
            updatePriceSectData('hamali', value)
          } else if (key === 'op_hamali') {
            updatePriceSectData('op_hamali', value)
          } else {
            updatePriceSectData(key, value)
          }
        }
      } else {
        updatePriceSectData(key, e.target.value)
      }
      // }
    }
  }

  const getvolumeWeight = (row) => {
    if (intCompanyID === STA_COMPANY_ID) {
      return `${row.wt_vlm_len || 0} X ${row.wt_vlm_wid || 0} X ${row.wt_vlm_ht || 0}`
    } else {
      return row.wt_volume
    }
  }
  const cnsgnmntUI = (row, i, lastIndex = false) => {
    const { slctdCnsgnmntType = {}, slctdMethodOfPckgType = {} } = row
    const { IsMOPEditable = 1, IsVolumetricWeight = 0 } = slctdCnsgnmntType
    const { DisallowMultipleCons = 0, SubType = '' } = slctdCnsgnmntType
    const { MOPName } = slctdMethodOfPckgType
    const disableFrieght = typeId === 3 || ![1, 2].includes(AllowFareChange)
    const showAddRemove = IsMultipleConsignment === 1 && DisallowMultipleCons !== 1
    const cc = [...cnsgnmntSection]
    cc[2].disabled = cc[2].disabled || !IsMOPEditable
    cc[4].disabled = cc[4].disabled || (intCompanyID === STA_COMPANY_ID && !vauationCheck)
    cc[6].disabled = cc[6].disabled || IsVolumetricWeight !== 1
    cc[8].disabled = cc[8].disabled || disableFrieght
    cc[9].disabled = cc[9].disabled || !!(disableFrieght || IsRateIncludeAllCharge)
    cc[10].disabled = cc[10].disabled || !!DisallowMultipleCons
    const [c, d, p, u, g, wa, wv, wc, r, f, a] = cc
    const activeField = cc.filter((a) => a.sF && !a.disabled).map((a) => a.id)
    if (lastIndex) {
      lastCnsngnInput.current = activeField[activeField.length - 1] + i
    }
    const defaultEndId = showAddRemove ? a.id : lastIndex ? priceSectIds[0] || visibleInputIds[0] : c.id + (i + 1)
    return (
      <TableRow key={`datasasa_${i}`}>
        {c.sF && (
          <TableCell>
            <DropDownOA
              id={c.id + i}
              defaultvalue={SubType || SELECT}
              value={SubType || SELECT}
              data={cnsgnmntTypes || []}
              width="100%"
              searchPlaceholder={'Search Consignment Type'}
              label={``}
              portal={true}
              isObjArr={true}
              slctdRowData={row}
              slctdRowIndex={i}
              dataKey={`SubType`}
              idKey={`ConsignmentSubTypeID`}
              onSelect={(data) => {
                handleConsignmentSelect(data, i, row)
              }}
              autoFocus={i > 0 && lastIndex}
              nextId={nextID(activeField, c.id, i)}
              prevId={
                i === 0 ? (updatedReceiverSect.length ? 'receiver-tab-0' : iid.recAddress) : activeField[activeField.length - 1] + (i - 1)
              }
              disabled={c.disabled}
            />
          </TableCell>
        )}
        {d.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={d.id + i}
                type="text"
                name="description"
                label="Write Description"
                value={row.description}
                onBlur={(e) => {
                  updateConsignmentData(i, 'description', e.target.value || '')
                }}
                filter={getText}
                disabled={d.disabled}
                onKeyDown={(e) => navigation1(e, nextID(activeField, d.id, i), prevID(activeField, d.id, i))}
              />
            </div>
          </TableCell>
        )}
        {p.sF && (
          <TableCell>
            <DropDownOA
              id={p.id + i}
              defaultvalue={MOPName || SELECT}
              value={consignmntData[i]?.slctdMethodOfPckgType?.MOPName || ''}
              data={methodOfPckgTypes || []}
              width="100%"
              searchPlaceholder={'Search Pack Method'}
              label={``}
              portal={true}
              disabled={p.disabled}
              isObjArr={true}
              slctdRowData={row}
              slctdRowIndex={i}
              dataKey={`MOPName`}
              onSelect={(data) => {
                updateConsignmentData(i, `slctdMethodOfPckgType`, data)
              }}
              idKey={`MOPID`}
              nextId={nextID(activeField, p.id, i)}
              prevId={prevID(activeField, p.id, i)}
            />
          </TableCell>
        )}
        {u.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={u.id + i}
                type="text"
                typeAs="number"
                name="unit"
                value={row.unit}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'unit')}
                filter={getInt}
                onKeyDown={(e) => navigation1(e, nextID(activeField, u.id, i, defaultEndId), prevID(activeField, u.id, i))}
              />
            </div>
          </TableCell>
        )}
        {g.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={g.id + i}
                type="text"
                name="goods_value"
                value={row.goods_value}
                filter={getFloat}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'goods_value')}
                disabled={g.disabled}
                onKeyDown={(e) => navigation1(e, nextID(activeField, g.id, i, defaultEndId), prevID(activeField, g.id, i))}
              />
            </div>
          </TableCell>
        )}
        {wa.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={wa.id + i}
                type="text"
                name="wt_actual"
                value={row.wt_actual}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'wt_actual', row)}
                slctdRowData={row}
                slctdRowIndex={i}
                filter={(a) => floatFilter(a, 2)}
                disabled={wa.disabled}
                onKeyDown={(e) => navigation1(e, nextID(activeField, wa.id, i, defaultEndId), prevID(activeField, wa.id, i))}
              />
            </div>
          </TableCell>
        )}
        {wv.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={wv.id + i}
                type="text"
                name="wt_volume"
                value={getvolumeWeight(row)}
                filter={getInt}
                onFocus={() => {
                  if (!wv.disabled) {
                    setSelectedRowIndex(i)
                    updateModal(true, `vlmtrcWtUi`)
                  }
                }}
                disabled={wv.disabled}
                onKeyDown={(e) => navigation1(e, nextID(activeField, wv.id, i, defaultEndId), prevID(activeField, wv.id, i))}
              />
            </div>
          </TableCell>
        )}
        {wc.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={wc.id + i}
                type="text"
                name="wt_charge"
                value={row.wt_charge}
                filter={(w) => floatFilter(w, 2)}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'wt_charge')}
                disabled={wc.disabled}
                onKeyDown={(e) => navigation1(e, nextID(activeField, wc.id, i, defaultEndId), prevID(activeField, wc.id, i))}
              />
            </div>
          </TableCell>
        )}
        {r.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={r.id + i}
                type="text"
                name="rate"
                value={row.rate}
                filter={(w) => floatFilter(w, 2)}
                onFocusExtra={(e) => e.target.select()}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'rate')}
                onKeyDown={(e) => {
                  navigation1(e, nextID(activeField, r.id, i, defaultEndId), prevID(activeField, r.id, i))
                }}
                disabled={r.disabled}
              />
            </div>
          </TableCell>
        )}
        {f.sF && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInputV2
                id={f.id + i}
                type="text"
                name="freight"
                value={getReverseFreight(consignmntData, i, priceSectionData, IsRateIncludeAllCharge) || row.freight}
                filter={getFloat}
                onBlur={(e) => hndlCnsgnmntSectChange(e, i, 'freight')}
                disabled={f.disabled}
                onKeyDown={(e) => {
                  navigation1(e, nextID(activeField, f.id, i, defaultEndId), prevID(activeField, f.id, i))
                }}
              />
            </div>
          </TableCell>
        )}
        {showAddRemove && (
          <TableCell>
            <div style={{ display: 'flex' }}>
              <button
                onKeyDown={(e) =>
                  addRemoveKeydown(
                    e,
                    lastIndex ? 'last_remove' : iid.consignmentType + (i + 1),
                    activeField[activeField.length - 2] + i,
                    i,
                    lastIndex,
                    updateModal,
                    setRemoveIndex
                  )
                }
                id={iid.addRemove + i}
                style={{ display: 'flex', alignItems: 'center' }}
                onClick={
                  lastIndex
                    ? () => updateModal(true, mdt.consignmentAddPopUp)
                    : () => {
                        setRemoveIndex(i)
                        updateModal(true, mdt.consignmentDelPopUp)
                      }
                }
                // disabled={consignmntData[i]?.slctdCnsgnmntType?.SubType === 'FTL' || isFTLbooking}
              >
                <img
                  src={lastIndex ? plusLogo : minusLogo}
                  alt=""
                  style={{
                    height: '20px',
                    width: '20px',
                    fill: '#0086ff',
                    marginRight: '10px',
                  }}
                />
                <span className="blue-color-txt" style={{ textDecoration: 'underline', fontWeight: 'bold' }}>
                  {lastIndex ? 'Add' : 'Remove'}
                </span>
              </button>
              {lastIndex && i > 0 ? (
                <button
                  onKeyDown={(e) => addRemoveKeydown(e, 'coll_cartage', iid.addRemove + i, i, lastIndex, updateModal, setRemoveIndex, true)}
                  id={'last_remove'}
                  style={{ display: 'flex', alignItems: 'center' }}
                  onClick={() => {
                    setRemoveIndex(i)
                    updateModal(true, mdt.consignmentDelPopUp)
                  }}
                  disabled={consignmntData[i]?.slctdCnsgnmntType?.SubType === 'FTL' || isFTLbooking}
                >
                  <img
                    src={lastIndex ? plusLogo : minusLogo}
                    alt=""
                    style={{
                      height: '20px',
                      width: '20px',
                      fill: '#0086ff',
                      marginRight: '10px',
                    }}
                  />
                  <span className="blue-color-txt" style={{ textDecoration: 'underline', fontWeight: 'bold' }}>
                    {'Remove'}
                  </span>
                </button>
              ) : (
                ''
              )}
            </div>
          </TableCell>
        )}
      </TableRow>
    )
  }
  const usePrevious = (value) => {
    const ref = useRef()
    useEffect(() => {
      ref.current = value
    })
    return ref.current
  }
  useEffect(() => {
    if (destCity?.CityID && senderBranch?.BranchID && destBrnch?.BranchID) {
      const policyObj = {
        CompanyID: intCompanyID,
        FromBranchID: senderBranch.BranchID,
        ToCityID: destCity.CityID,
        ToBranchID: destBrnch.BranchID,
        ToStateID: destCity.StateID,
      }
      getPolicies(policyObj)
    }
  }, [destCity, senderBranch, destBrnch])
  useEffect(() => {
    if (destBrnch?.BranchID) {
      const ownCompany = {
        intBranchID: destBrnch?.BranchID,
      }
      getBranchOwnParentCompany(ownCompany)
        .then((res) => {
          if (res?.Success) {
            if (res?.Data?.Table?.length > 0) {
              setGetOwnCompany(res?.Data?.Table?.[0])
            } else {
              setGetOwnCompany({})
            }
          }
        })
        .catch((error) => {
          console.log('Error: ', error)
        })
    }
  }, [destBrnch])

  //  for method of payment
  const getCityList = async (loginData) => {
    const data = {
      intUserID: loginData.intUserID,
      intCompanyID: loginData.intCompanyID,
      intStateID: 0,
      intIsOfflineBooking: 1,
    }
    const res = await GetRequestCachedV3(urls.getCityList, data, true, API_CACHE_DURATION)
    const cityList = res?.Data?.Table || []
    const senderCityList = cityList.filter(({ CityID }) => intBranchCityID !== CityID) || []
    const recCity = cityList.find(({ CityID }) => CityID == intBranchCityID)
    setSenderCityList(senderCityList)
    setDestCityList(cityList)
    if (senderCityList.length && !senderCity.CityID) {
      const firstCity = senderCityList?.[0] || {}
      setSenderCity(firstCity)
    }
    if (recCity && !destCity.CityID) {
      setDestCity(recCity)
    }
  }
  useEffect(() => {
    if (loginData?.intBranchID) {
      GetMOFPaymentUpdate({ intBranchID })
      GetBankAccountDetailUpdate({ CompanyID: intCompanyID, BranchID: intBranchID })
      getCityList(loginData)
    }
  }, [loginData])
  useEffect(() => {
    if (methodOfPayment?.status === 'Success') {
      const filteredData = methodOfPayment?.Data?.Table?.filter((val) => val.ModeName !== 'Credit')
      setMethodOfPaymentData(filteredData)
      setSelectedMethod(methodOfPayment?.Data?.Table?.[0])
    } else {
      setMethodOfPaymentData([])
      setSelectedMethod('')
    }
  }, [methodOfPayment])
  useEffect(() => {
    if (bankAccountDetail?.status === 'Success') {
      setBankAccountDetailData(bankAccountDetail?.Data?.Table)
    } else {
      setBankAccountDetailData([])
    }
  }, [bankAccountDetail])




  useEffect(() => {
    if (!isEmpty(loginData)) {
      const body = {
        intUserID: 0,
        intCompanyID: loginData.intCompanyID,
        intBranchID: 0,
        strUserName: '',
        strLoginID: '',
        strPassword: '',
        strContactNo: '',
        intRoleID: 0,
        intIsActive: 1,
      }
      getUserMasterTableData(body)
      getCargoCitiesWithPaymentTypeRights(loginData, 1)
      getCargoCitiesWithPaymentTypeRights(loginData, 2)
      // getFocApproversList(loginData)
      getIDProofList(loginData)
      getGstConfig({ CompanyID: intCompanyID, PaymentType: '1' })
    }
  }, [loginData])

  useEffect(() => {
    setIdProofList(idProofRes)
    const initialModalData = getmodalData(idProofRes)
    setModalData(initialModalData)
  }, [idProofRes])

  useEffect(() => {
    if (selBookingType?.typeId === 3) {
      setTimeout(() => {
        consignmntData?.map((rowData, i) => {
          updateConsignmentData(i, 'rate', 0)
          updateConsignmentData(i, 'freight', 0)
        })
        updatePriceSectData('freight', 0)
        updatePriceSectData('coll_cartage', 0)
        updatePriceSectData('del_cartage', 0)
        updatePriceSectData('hamali', 0)
        updatePriceSectData('hamali2', 0)
        updatePriceSectData('op_hamali', 0)
        updatePriceSectData('op_hamali2', 0)
        updatePriceSectData('valuation', 0)
        updatePriceSectData('doc_fee', 0)
        updatePriceSectData('pickup_fee', 0)
        updatePriceSectData('dropoff_fee', 0)
        updatePriceSectData('gst', 0)
        updatePriceSectData('gross_amount', 0)
        updatePriceSectData('CCBrkup_pckp', 0)
        updatePriceSectData('CCBrkup_cmsn', 0)
        updatePriceSectData('CCBrkup_rtrn', 0)
        updatePriceSectData('addiTionalChrg', 0)
        setAdditionalChrg(0)
      }, 100)
    }
    if (selBookingType?.typeId === 8) {
      updateModal(true, 'selfPNR')
    }
    if (!isEmpty(selBookingType)) {
      setIsManualLr([6, 7, 10].includes(selBookingType?.typeId))
    }
    if (selBookingType?.typeId === 5 || selBookingType?.typeId === 10) {
      setSelectedMethod({ ModeID: 2, ModeName: 'Credit' })
      setAcountNo('')
      setRefrenceId('')
    } else {
      setSelectedMethod(methodOfPaymentData?.[0])
    }
    if (selBookingType?.typeId === 5) {
      setConsignerCheck(true)
    } else {
      setConsignerCheck(false)
    }
  }, [selBookingType])
  useEffect(() => {
    if (selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1) {
      setAcountNo('')
      setRefrenceId('')
    }
  }, [selectedMethod])
  useEffect(() => {
    validateGSTnUpdatePaidBy(selBookingType, recGstnNo, senGstnNo, gstnValidationData)
  }, [selBookingType, recGstnNo, senGstnNo, gstnValidationData])
  useEffect(() => {
    if (slctdSndParty?.IsRCM === 1 || slctdRcvrParty?.IsRCM === 1) {
      setIsRCM(true)
    } else {
      setIsRCM(false)
    }
    if ((slctdSndParty?.Party && slctdSndParty?.IsRCM === 0) || (slctdRcvrParty?.Party && slctdRcvrParty?.IsRCM === 0)) {
      setRCMdisabled(true)
    } else {
      setRCMdisabled(false)
    }
  }, [slctdSndParty, slctdRcvrParty])
  const prevcoll_cartage = usePrevious(priceSectionData.coll_cartage)
  const prevdel_cartage = usePrevious(priceSectionData.del_cartage)
  const prevhamali = usePrevious(priceSectionData.hamali)
  const prevop_hamali = usePrevious(priceSectionData.op_hamali)
  const prevvaluation = usePrevious(priceSectionData.valuation)
  const prevdoc_fee = usePrevious(priceSectionData.doc_fee)
  const prevpickup_fee = usePrevious(priceSectionData.pickup_fee)
  const prevdropoff_fee = usePrevious(priceSectionData.dropoff_fee)
  const prevgst = usePrevious(priceSectionData.gst)
  const otherChargedUpdated = () => {
    if (getNum(prevcoll_cartage) !== getNum(priceSectionData.coll_cartage)) {
      return true
    } else if (getNum(prevdel_cartage) !== getNum(priceSectionData.del_cartage)) {
      return true
    } else if (getNum(prevhamali) !== getNum(priceSectionData.hamali)) {
      return true
    } else if (getNum(prevop_hamali) !== getNum(priceSectionData.op_hamali)) {
      return true
    } else if (getNum(prevvaluation) !== getNum(priceSectionData.valuation)) {
      return true
    } else if (getNum(prevdoc_fee) !== getNum(priceSectionData.doc_fee)) {
      return true
    } else if (getNum(prevpickup_fee) !== getNum(priceSectionData.pickup_fee)) {
      return true
    } else if (getNum(prevdropoff_fee) !== getNum(priceSectionData.dropoff_fee)) {
      return true
    } else if (getNum(prevgst) !== getNum(priceSectionData.gst)) {
      return true
    }
    return false
  }
  useEffect(() => {
    if (+priceSectionData.freight > 0 || otherChargedUpdated()) {
      const psd = priceSectionData
      let taxableFrieght = 0
      consignmntData?.map((val) => {
        if (val.slctdCnsgnmntType.HasStax == 1) {
          taxableFrieght += cf(val.freight)
        }
      })
      let totalAmount = cf(psd.coll_cartage) + cf(psd.del_cartage) + cf(psd.hamali) + cf(psd.op_hamali)
      totalAmount += cf(psd.valuation) + cf(psd.doc_fee) + cf(psd.pickup_fee) + cf(psd.dropoff_fee) + cf(psd.freight)
      const FreightCartageOptHamali = companySettings?.FreightCartageOptHamali
      if (FreightCartageOptHamali) {
        totalAmount = cf(psd.freight) + cf(psd.coll_cartage) + cf(psd.del_cartage) + cf(psd.hamali) + cf(psd.op_hamali)
      }
      let taxableAmount = 0
      if (gstConfig?.IsEnableConfig) {
        if (gstConfig.IsFreight) {
          taxableAmount += taxableFrieght
        }
        if (cf(psd.CCBrkup_cmsn) || cf(psd.CCBrkup_pckp) || cf(psd.CCBrkup_rtrn)) {
          if (gstConfig.IsPickupCart) {
            taxableAmount += cf(psd.CCBrkup_pckp)
          }
          if (gstConfig.IsCommCart) {
            taxableAmount += cf(psd.CCBrkup_cmsn)
          }
          if (gstConfig.IsReturnCart) {
            taxableAmount += cf(psd.CCBrkup_rtrn)
          }
        } else {
          taxableAmount += cf(psd.coll_cartage)
        }
        if (gstConfig.IsDelCart || gstConfig.IsCartDel) {
          taxableAmount += cf(psd.del_cartage)
        }
        if (gstConfig.IsOptHam) {
          taxableAmount += cf(psd.op_hamali)
        }
        if (gstConfig.IsHam) {
          taxableAmount += cf(psd.hamali)
        }
        if (gstConfig.IsVal) {
          taxableAmount += cf(psd.valuation)
        }
        if (gstConfig.IsDocChg) {
          taxableAmount += cf(psd.doc_fee)
        }
        if (gstConfig.IsPickupChg) {
          taxableAmount += cf(psd.pickup_fee)
        }
        if (gstConfig.IsDropoffChg) {
          taxableAmount += cf(psd.dropoff_fee)
        }
        // if (gstConfig.IsCartDel) {
        //   taxableAmount += cf(psd.del_cartage)
        // }
      } else {
        taxableAmount = totalAmount - cf(psd.freight) + taxableFrieght
      }
      setTaxableAmount(taxableAmount)
      const taxgst = getTax(taxableAmount, gstConfig.BookingGSTRate)
      if (
        isRCM ||
        companySettings?.IsServiceTax == 0 ||
        senderBranch?.CargoHasSTax == 0 ||
        (consignmntData?.[0]?.slctdCnsgnmntType.HasStax == 0 && consignmntData?.length === 1 && !gstConfig?.IsEnableConfig)
      ) {
        updatePriceSectData('gst', 0)
        updatePriceSectData('gross_amount', cf(totalAmount))
      } else {
        updatePriceSectData('gst', taxgst)
        updatePriceSectData('gross_amount', cf(totalAmount) + cf(taxgst))
      }
    }
  }, [
    priceSectionData.freight,
    priceSectionData.coll_cartage,
    priceSectionData.del_cartage,
    priceSectionData.hamali,
    priceSectionData.op_hamali,
    priceSectionData.valuation,
    priceSectionData.doc_fee,
    priceSectionData.pickup_fee,
    priceSectionData.dropoff_fee,
    isRCM,
  ])
  useEffect(() => {
    let pickup = Number(priceSectionData.CCBrkup_pckp) || 0
    let misc = Number(priceSectionData.CCBrkup_cmsn) || 0
    updatePriceSectData('coll_cartage', pickup + misc)
  }, [priceSectionData.CCBrkup_pckp, priceSectionData.CCBrkup_cmsn])
  function getTax(Amount, taxrate) {
    try {
      if (Amount >= cmpnyTax?.MinTaxAmount && cmpnyTax?.TaxPct > 0) {
        return Math.round((Amount * taxrate) / 100)
      } else {
        return 0
      }
    } catch (e) {}
  }
  function cf(x) {
    //convert to float
    var floatValue = +x
    return floatValue
  }
  useEffect(() => {
    if (userMasterTableData?.Table?.length > 0) {
      const newFocArrList = userMasterTableData?.Table?.filter((item) => item.IsFocApprovalAuth === 1)
      const uniqueFocApprList = newFocArrList.reduce(
        (acc, obj) => {
          if (!acc.set.has(obj.UserID)) {
            acc.set.add(obj.UserID)
            acc.list.push(obj)
          }
          return acc
        },
        { set: new Set(), list: [] }
      ).list
      if (uniqueFocApprList.length) setFocApprovers(uniqueFocApprList)
    }
  }, [userMasterTableData])
  useEffect(() => {
    if (cargoBookingResponse.status === 'Success') {
      updateModal(true, mdt.bookingDone)
    }
  }, [cargoBookingResponse.status])

  const prevsendTab = usePrevious(senderSectContent)
  const prevRecTab = usePrevious(receiverSectContent)
  useEffect(() => {
    if ((prevsendTab > 0 && senderSectContent == 0) || senderSectContent > 0) {
      focusElemnt(SenderfocusIDS[updatedSenderSect[senderSectContent].id])
    }
  }, [senderSectContent])
  useEffect(() => {
    if ((prevRecTab > 0 && receiverSectContent == 0) || receiverSectContent > 0) {
      focusElemnt(receiverfocusIDS[updatedReceiverSect[receiverSectContent].id])
    }
  }, [receiverSectContent])

  useEffect(() => {
    if (currentAddress && pickupAddressObj == '') {
      let locality = currentAddress?.results?.[0].address_components.find((o) => o.types.includes('sublocality_level_2'))
      let addressName = ''
      if (!isEmpty(locality)) {
        addressName = locality?.short_name
      } else {
        locality = currentAddress?.results?.[0].address_components.find((o) => o.types.includes('sublocality'))
        addressName = locality.short_name
      }
      const postalCode = currentAddress?.results?.[0].address_components.find((o) => o.types.includes('postal_code'))
      const addressObj = {
        isd: sendISDCode?.name,
        name: addressName,
        formatted_address: currentAddress?.results?.[0].formatted_address,
        pincode: postalCode?.long_name || '',
      }
      setPickupAddressObj(addressObj)
      saveRecentSearches(addressObj)
    }
  }, [JSON.stringify(currentAddress), pickupAddressObj])
  useEffect(() => {
    if (gstnValidationData.showPopup) {
      updateModal(true, mdt.gstValidationPopup)
    } else {
      updateModal()
    }
  }, [gstnValidationData])
  useEffect(() => {
    if (gstnValidationData.showPopup) {
      updateModal(false)
    }
    getNearestStates()
    const handleShortcut = (event) => {
      const key = [event.ctrlKey ? 'ctrl' : '', event.altKey ? 'alt' : '', event.shiftKey ? 'shift' : '', event.key.toLowerCase()]
        .filter(Boolean)
        .join('+')
      if ('shift+b' === key) {
        focusElemnt(iid.bookCargo)
      }
      if ('shift+c' === key) {
        focusElemnt(iid.consignmentType + 0)
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => {
      document.removeEventListener('keydown', handleShortcut)
    }
  }, [])


  useEffect(() => {
    if (Object.keys(senderSavedData).length) {
      if (senderSavedData.SenderAddress) setSenCNnST(senderSavedData.SenderAddress)
      if (senderSavedData.sender) setSendName(senderSavedData.sender)
      if (senderSavedData.SenderEmailID) setSendMailId(senderSavedData.SenderEmailID)
      if (senderSavedData.SenderGSTN) setSenGstnNo(senderSavedData.SenderGSTN)
    }
  }, [senderSavedData])
  useEffect(() => {
    if (Object.keys(receiverSavedData).length) {
      if (receiverSavedData.RecAddress) setRecCNnST(receiverSavedData.RecAddress)
      if (receiverSavedData.recname) setRecName(receiverSavedData.recname)
      if (receiverSavedData.ReceiverEmailID) setRecMailId(receiverSavedData.ReceiverEmailID)
      if (receiverSavedData.SenderGSTN) setRecGstnNo(receiverSavedData.SenderGSTN)
    }
  }, [receiverSavedData])
  const [IsSharedChildCompany, setIsSharedChildCompany] = useState(0)
  useEffect(() => {
    const branchPermisson = (companyBookingPermission?.Table1 || []).filter(
      (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
    )
    let IsSharedChildCompany = 0
    if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany
    setIsSharedChildCompany(IsSharedChildCompany)
  }, [companyBookingPermission])
  useEffect(() => {
    if (companySettings?.IsBookingRCM === 1 && roleRights?.Table1?.[0]?.IsBookingRCM === 1) {
      setShowRCM(true)
    }
    if (companySettings?.IsInforceBookingRCM) {
      setRCMdisabled(true)
      if ([2, 7, 4, 9].includes(selBookingType?.typeId)) {
        if (IsValidRecGST) {
          setIsRCM(true)
        } else {
          setIsRCM(false)
        }
      }
      if ([1, 3, 6, 8].includes(selBookingType?.typeId)) {
        if (IsValidSendGST) {
          setIsRCM(true)
        } else {
          setIsRCM(false)
        }
      }
    }
  }, [companySettings, roleRights, IsValidSendGST, IsValidRecGST, selBookingType])
  //for nearest states

  const [firstObject] = consignmntData
  const { slctdCnsgnmntType = {}, unit: unitValue = 0, wt_actual: actualWeight = 0, freight: freightValue = 0 } = firstObject
  useEffect(() => {
    const currConsignment = consignmntData[0]
    let isPtlPresent = cnsgnmntTypes.some(({SubType}) => SubType === 'PTL')
    if (companySettings?.IsForcePTL === 1 && isPtlPresent && currConsignment?.slctdCnsgnmntType?.SubType !== 'FTL') {
      if (currConsignment?.freight >= companySettings?.MinPTLFreight) {
        if (!isFTLbooking && ftlDeatils === null) {
          setFTLbooking(!isFTLbooking)
          updateModal(true, 'FTLBookingModal')
        }
      }
    }
  }, [JSON.stringify(consignmntData.map(({ freight }) => ({ freight }))), companySettings?.IsForcePTL])
  useEffect(() => {
    let totalFreight = consignmntData.reduce((acc, { freight }) => acc + +freight, 0)
    if (IsRateIncludeAllCharge && totalFreight) totalFreight = totalFreight - (priceSectionData.doc_fee || 0)
    updatePriceSectData('freight', totalFreight)
  }, [JSON.stringify(consignmntData.map((a) => a.freight)), priceSectionData.doc_fee, IsRateIncludeAllCharge])
  useEffect(() => {
    const currConsignment = consignmntData[0]
    if (!currConsignment || !slctdCnsgnmntType || !companySettings) return

    const { SubType } = slctdCnsgnmntType
    const { MinPTLUnits, MinPTLFreight, MinPTLWeight, IsForcePTL } = companySettings
    const { unit, freight, wt_actual } = currConsignment

    // Check for PTL minimums
    if (SubType === 'PTL' && IsForcePTL === 1) {
      const isBelowPTLMinimums = unit < MinPTLUnits && freight < MinPTLFreight && wt_actual < MinPTLWeight

      const hasValidFTLBooking =
        // isFTLbooking &&
        Number(unit) !== 0 && Number(freight) !== 0 && Number(wt_actual) !== 0

      if (isBelowPTLMinimums && hasValidFTLBooking && modalType !== 'FTLBookingModal') {
        handleAlert(
          `Your Order Is Below The Minimum PTL Quantity, Weight, And Freight (${MinPTLUnits} Units, ${MinPTLWeight} Kg, Rs. ${MinPTLFreight}).`
        )
      }
    }
  }, [
    // slctdCnsgnmntType,
    // companySettings,
    // isFTLbooking,
    unitValue,
    actualWeight,
    freightValue,
  ])

  useEffect(() => {
    setTimeout(() => {
      if (ewflag === 1 && window.location.hostname !== 'localhost') {
        updateModal(true, `ewayBillUi`)
      } else {
        focusElemnt(iid.destcity)
      }
    }, 0)
  }, [ewflag])

  const closeEwaybillPopup = () => {
    saveEwayBill([])
    if (ewflag === 1) {
      focusElemnt(iid.destcity)
    }
  }
  const saveEwayBill = (list) => {
    const [fistEwaybill = {}] = list || []
    const { FromTrdName = '', ToTrdName = '', FromGstin = '', ToGstin = '' } = fistEwaybill
    setSendName(FromTrdName)
    setRecName(ToTrdName)
    setSenGstnNo(FromGstin)
    setRecGstnNo(ToGstin)
    const tempEWBList = list.reduce((acc, item) => {
      if (!acc.includes(item.EWBNo)) {
        acc.push(item.EWBNo)
      }
      return acc
    }, [])
    setEwayBillNoList(tempEWBList)
    if (mdt.ewayBill === modalType && ewflag === 1) {
      focusElemnt(iid.destcity)
    } else if (mdt.ewayBill === modalType) {
      focusElemnt(iid.ewaybillNoInput)
    }
  }
  const handleKeyDownSenderCity = (e) => {
    if (ewflag && ewayBillNoList.length && 1 + +senderSectContent < updatedSenderSect.length) {
      setSenderSectContent((a) => a + 1)
    } else {
      if (updatedSenderSect.length) {
        setSenderSectContent(0)
        navigation2(e, SenderfocusIDS[updatedSenderSect[0].id], !consignerCheck ? iid.sendName : iid.consignerAt)
      } else {
        if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
        else focusElemnt(iid.recMobNo)
      }
    }
  }
  const handleKeyDownReceiverCity = (e) => {
    if (ewflag && ewayBillNoList.length && 1 + +receiverSectContent < updatedReceiverSect.length) {
      setSenderSectContent((a) => a + 1)
    } else {
      if (updatedReceiverSect.length) {
        setReceiverSectContent(0)
        navigation2(e, receiverfocusIDS[updatedReceiverSect[0].id], consigneeCheck ? iid.consigneeAt : iid.recName)
      } else {
        clickElement(iid.consignmentType + '0')
      }
    }
  }
  const handlePartySelect = (party, isRcv) => {
    if (isRcv) {
      setConsigneeCheck(true)
      setTimeout(() => {
        focusElemnt(iid.consigneeAt)
      }, 0)
    } else {
      setConsignerCheck(true)
      setTimeout(() => {
        // console.log('focus on '+iid.consignerAt)
        focusElemnt(iid.consignerAt)
      }, 0)
    }
    if (isRcv) setSlctdRcvrParty(party)
    else setSlctdSndParty(party)
  }
  const handleBookCargo = () => {
    // updateModal(true, mdt.areYouSureForBooking)
    // return
    if (validateBooking()) {
      setEnableButton(false)
      if (intCompanyID === RAJ_SHILA) {
        bookFunction()
      } else {
        updateModal(true, mdt.areYouSureForBooking)
      }
    }
  }
  const handleAlert = (msg = false, nextId = '', close = undefined) => {
    if (typeof msg === 'string' && !isNull(msg)) {
      updateAlert({ show: true, msg, nextId, close })
    } else {
      updateAlert({ show: false, msg: '', nextId: '' })
      focusElemnt(nextId)
    }
  }
  const onUploadClick = () => {
    document.getElementById('upload-photo1').click()
  }
  const onCaptureClick = () => {
    setOpenCamera(true)
  }
  const showModalNearestBranch = () => {
    if (
      gmapKey?.APIKey === undefined ||
      gmapKey?.APIKey == '' ||
      JSON.parse(sessionStorage.getItem('APIKEY')) == undefined ||
      JSON.parse(sessionStorage.getItem('APIKEY')) === ''
    ) {
      updateModal(true, 'APIKEYUPDATEMODAL')
    } else {
      setShowNearBrnchModal(true)
      nearestBranches([])
    }
  }
  const handleCitySelect = (city) => {
    setDestCity(city)
    updateDestBrnch({})
    setTimeout(() => {
      selectedNearestBrnch('')
    }, 0)
  }
  const handleSaveExemptedReason = (e) => {
    const {
      target: { id },
    } = e
    if (id === 'exempted-save') {
      if (exemptedReason) {
        updateModal()
        focusElemnt(iid.eWayBillNo)
      } else {
        handleAlert('Please Select Type of Exempted Itme', 'exempted-dropdown')
      }
    } else {
      updateModal()
      focusElemnt(iid.eWayBillNo)
      setIsExempted(false)
      setExemptedReason('')
    }
  }
  const getCartageRemarkLabel = () => {
    const isSTACartage =
      intCompanyID === STA_COMPANY_ID && (priceSectionData.CCBrkup_pckp || priceSectionData.del_cartage) && selBookingType?.typeId !== 3
    const isCartageRemarkEnabled = IsCartageRemark && priceSectionData.coll_cartage && intCompanyID !== STA_COMPANY_ID
    return requiredLabelTxt(CCRlblTxt, isSTACartage || isCartageRemarkEnabled)
  }
  return (
    <>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '1.6px',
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
            {GetActivityUI(currentView)}
            <Item sx={{ width: '100%' }}>
              <DropDownOA
                id={'senderCityId'}
                defaultvalue={senderCity?.CityName || ''}
                data={senderCityList || []}
                width="100%"
                searchPlaceholder={'Search Starting City'}
                label={`Starting City`}
                dataKey={`CityName`}
                idKey={`CityID`}
                onSelect={(value) => setSenderCity(value)}
                nextId={'senderBranchId'}
                prevId={iid.activityType}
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
            <Item sx={{ display: 'flex', width: '50%', paddingBottom: '0px' }}>
              <LastLRDisplay />
            </Item>

            <Item sx={{ width: '50%', paddingBottom: '0px', position: 'relative' }}>
              <DropDownOA
                id={'senderBranchId'}
                label={'Starting Branch'}
                defaultvalue={senderBranch?.BranchName || ''}
                data={senderBranchList || []}
                width="100%"
                searchPlaceholder={'Search Starting Branch'}
                dataKey={`BranchName`}
                idKey={`BranchID`}
                onSelect={(branch) => setSenderBranch(branch)}
                resetFlag={resetBranch}
                prevId={'senderCityId'}
                nextId={[JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID) ? iid.bkgType : iid.destcity}
              />
              {branchCreditLimit.IsCargoCreditLimit ? (
                <Box
                  sx={{
                    position: 'absolute',
                    padding: '0 8px',
                    left: '0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  {intCompanyID === STA_COMPANY_ID ? (
                    <>
                      <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                        Balance:{' '}
                        <span style={{ color: +branchCreditLimit?.RemainingBalance < 0 ? 'green' : 'red' }}>
                          {-1 * (branchCreditLimit?.RemainingBalance || 0)}
                        </span>
                      </Typography>
                      <>
                        {branchCreditLimit.HasParentBranch ? (
                          <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                            Parent Balance:{' '}
                            <span style={{ color: +branchCreditLimit?.ParentBranchBalance < 0 ? 'green' : 'red' }}>
                              {-1 * (branchCreditLimit?.ParentBranchBalance || 0)}
                            </span>
                          </Typography>
                        ) : (
                          ''
                        )}
                      </>
                    </>
                  ) : (
                    <>
                      <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                        Balance:{' '}
                        <span style={{ color: +branchCreditLimit?.CargoBalance < 0 ? 'green' : 'red' }}>
                          {-1 * (branchCreditLimit?.CargoBalance || 0)}
                        </span>
                      </Typography>
                      <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                        Credit Limit:{' '}
                        <span style={{ color: +branchCreditLimit?.CargoCreditLimit > 0 ? 'blue' : 'red' }}>
                          {branchCreditLimit?.CargoCreditLimit || 0}
                        </span>
                      </Typography>
                    </>
                  )}
                </Box>
              ) : (
                ''
              )}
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
              <DropDownOA
                label={'Destination City'}
                data={destCitiesList}
                defaultvalue={destCity?.CityName}
                width="100%"
                searchPlaceholder={'Search Destination City'}
                typeOf={1}
                isObjArr={true}
                dataKey={`CityName`}
                idKey={`CityID`}
                id={iid.destcity}
                tabIndex="4"
                nextId={iid.destbranch}
                prevId={'senderBranchId'}
                disabled={[JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID)}
                onSelect={handleCitySelect}
              />
            </Item>
            <Item sx={{ width: '100%' }}>
              <DropDownOA
                type={SEL_BOOKING_TYPE}
                // defaultvalue={getPaymentMode(companySettings?.DefaultPaymentType)?.name || ''}
                defaultvalue={(paymentTypes?.length > 0 && selBookingType?.name) || ' '}
                // data={paymentTypes || []}
                data={
                  (paymentTypes || []).map(item => {
                    if (UseToPayAsCOD === 1) {
                      if (item.typeId === 2) return { ...item, name: 'COD' };      
                      if (item.typeId === 7) return { ...item, name: 'COD(MANUAL)' };
                      if (item.typeId === 9) return { ...item, name: 'COD(DDDV)' };
                    }
                    return item;
                  }).filter(item => !(UseToPayAsCOD === 1 && item.typeId === 4)) // Remove original COD
                }
                width="100%"
                searchPlaceholder={'Search Payment Type'}
                label={`Payment Type`}
                isObjArr={true}
                dataKey={`name`}
                onSelect={handlePaymentTypeChange}
                idKey={`typeId`}
                tabIndex="5"
                id={iid.bkgType}
                nextId={iid.manualLR}
                prevId={[JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID) ? 'senderCityId' : iid.destcity}
                color={true}
                disabled={paytypeDisabled}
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
            <Item sx={{ width: '50%', paddingBottom: '0px', display: 'flex' }}>
              <Box style={{ width: '86%', position: 'relative' }}>
                <DropDownOA
                  label={'Destination Branch'}
                  data={destBrnchList}
                  width="100%"
                  searchPlaceholder={'Search Destination Branch'}
                  defaultvalue={(destBrnchList?.length > 0 && destBrnch?.BranchName) || ''}
                  value={destBrnch?.BranchName || ''}
                  isObjArr={true}
                  dataKey={`BranchName`}
                  idKey={`BranchID`}
                  tabIndex="6"
                  id={iid.destbranch}
                  nextId={iid.bkgType}
                  prevId="bookingTypeInput"
                  disabled={[JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID)}
                  onSelect={(branch) => setDestBrnch(branch)}
                />
                {destBranchCreditLimit.IsCargoCreditLimit ? (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: '0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    {intCompanyID === STA_COMPANY_ID ? (
                      <>
                        <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                          Balance:{' '}
                          <span style={{ color: +destBranchCreditLimit?.RemainingBalance < 0 ? 'green' : 'red' }}>
                            {destBranchCreditLimit?.RemainingBalance ? -1 * (+destBranchCreditLimit?.RemainingBalance || 0) : 'NA'}
                          </span>
                        </Typography>
                        <>
                          {destBranchCreditLimit?.HasParentBranch ? (
                            <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                              Parent Balance:{' '}
                              <span style={{ color: +destBranchCreditLimit?.ParentBranchBalance < 0 ? 'green' : 'red' }}>
                                {-1 * (destBranchCreditLimit?.ParentBranchBalance || 0)}
                              </span>
                            </Typography>
                          ) : (
                            ''
                          )}
                        </>
                      </>
                    ) : (
                      <>
                        <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                          Balance:{' '}
                          <span style={{ color: +destBranchCreditLimit?.CargoBalance < 0 ? 'green' : 'red' }}>
                            {destBranchCreditLimit?.CargoBalance ? -1 * (+destBranchCreditLimit?.CargoBalance || 0) : 'NA'}
                          </span>
                        </Typography>
                        <Typography sx={{ color: '#444', fontSize: '15px', fontWeight: 500 }}>
                          Credit Limit:{' '}
                          <span style={{ color: +destBranchCreditLimit?.CargoCreditLimit > 0 ? 'blue' : 'red' }}>
                            {destBranchCreditLimit?.CargoCreditLimit || 0}
                          </span>
                        </Typography>
                      </>
                    )}
                  </Box>
                ) : (
                  ''
                )}
              </Box>
              <Box style={{ width: '14%', position: 'relative' }}>
                <div
                  style={{
                    width: '39px',
                    height: '38px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginLeft: '7px',
                    background: '#0086ff',
                    cursor: 'pointer',
                    borderRadius: '5px',
                  }}
                  onClick={() => showModalNearestBranch()}
                  onMouseEnter={() => setTooltipVisible(true)}
                  onMouseLeave={() => setTooltipVisible(false)}
                >
                  <img src="/images/location.png" alt="image" style={{ height: '20px', width: '20px' }} />
                </div>
                {tooltipVisible && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '42px',
                      left: '6px',
                      background: '#0086ff',
                      color: '#fff',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '14px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Get nearest branch
                  </div>
                )}
              </Box>
            </Item>
            <Item sx={{ width: '25%', paddingBottom: '0px' }}>
              <div className={'input--wrapper'} style={{ width: '100%' }}>
                <LineInputV2
                  // disabled={!isManualLr}
                  label={requiredLabelTxt(`Manual LR`)}
                  type="text"
                  name="manualLR"
                  value={manualLR}
                  onBlur={(e) => inputChange(e, iid.manualLR, setManualLR)}
                  // onChange={(e)=>handleChange(e,"manualLr")}
                  // filter={manualLr}
                  id={iid.manualLR}
                  onKeyDown={(e) =>
                    navigation1(e, 'bookingUserId', [JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID) ? iid.bkgType : iid.destbranch)
                  }
                />
              </div>
            </Item>
            <Item sx={{ width: '25%', paddingBottom: '0px', position: 'relative' }}>
              <DropDownOA
                id="bookingUserId"
                key={senderUserKey}
                label={'Booking User'}
                defaultvalue={senderUser?.UserName || ''}
                data={senderUserList || []}
                width="100%"
                searchPlaceholder={'Search Booking User'}
                dataKey={`UserName`}
                idKey={`UserID`}
                onSelect={(user) => setSenderUser(user)}
                disabled={IsLoggedInUserForOfflineBooking === 1}
                nextId={iid.consignerCheck}
                prevId={iid.manualLR}
              />
            </Item>
          </Box>
        </Item>
      </Stack>
      <Stack direction="row" spacing={2}>
        <Item
          style={{
            flexGrow: 1,
            width: '100%',
            display: 'inline-flex',
            padding: '0px',
            marginLeft: '20px',
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              width: '100%',
              color: 'black',
            }}
          >
            <div
              style={{
                padding: '0px 8px',
                fontSize: '13px',
                fontWeight: 'bold',
              }}
            >
              Sender Details
            </div>
            {IsParty == 1 && (
              <Box display={'flex'} alignItems={'center'} gap={'10px'} marginRight={'15px'} marginLeft={'5px'}>
                <Checkbox
                  id={iid.consignerCheck}
                  checked={consignerCheck}
                  onChange={() => {
                    setConsignerCheck(!consignerCheck)
                    consignerCheck && setSlctdSndParty({})
                    consignerCheck && setSenGstnNo('')
                    !consignerCheck && setSendMobNo('')
                    !consignerCheck && setSendName('')
                  }}
                  sx={{ padding: '0', borderRadius: '0', '&.Mui-disabled': { border: 'none !important' } }}
                  onKeyDown={(e) =>
                    navigation1(e, consignerCheck ? iid.consignerAt : iid.sendMobNo, isManualLr ? iid.manualLR : iid.destbranch)
                  }
                  disabled={!AllowPartyBooking}
                />
                <label htmlFor={iid.consignerCheck} style={{ fontSize: '13px', cursor: 'pointer' }}>
                  Consigner
                </label>
              </Box>
            )}
            <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
          </Box>
        </Item>
        <Item
          style={{
            width: '50px',
            display: 'inline-flex',
            padding: '0% 5px',
            height: '50px',
            marginLeft: '-15px',
            marginRight: '4px',
          }}
        >
          <div
            style={{
              position: 'relative',
              top: '4px',
              height: '40px',
              width: '40px',
              background: '#0086ff',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '50%',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '10px',
                right: '10px',
                top: '50%',
                height: '2px',
                background: 'rgb(255 255 255)',
                zIndex: 1,
              }}
            />
            <span
              className="next-arr"
              style={{
                display: 'inline-block',
                width: '10px',
                height: '10px',
                borderWidth: '2px 2px 0px 0px',
                borderStyle: 'solid',
                borderColor: 'rgb(255 255 255)',
                borderImage: 'initial',
                transform: 'rotate(45deg)',
                background: '#0086ff',
                right: '10px',
                position: 'absolute',
                top: '38%',
              }}
            />
          </div>
        </Item>
        <Item
          style={{
            flexGrow: 1,
            width: '100%',
            display: 'inline-flex',
            padding: '0% 0px',
            marginLeft: '0px',
            marginRight: '10px !Important',
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              width: '100%',
              color: 'black',
              marginLeft: '0px !important',
            }}
          >
            <div
              style={{
                padding: '0px 0px',
                fontSize: '13px',
                fontWeight: 'bold',
                paddingRight: '8px',
              }}
            >
              Receiver Details
            </div>
            {IsParty == 1 && (
              <Box display={'flex'} alignItems={'center'} gap={'10px'} marginRight={'15px'} marginLeft={'5px'}>
                <Checkbox
                  id={iid.consigneeCheck}
                  checked={consigneeCheck}
                  sx={{ padding: '0', borderRadius: '0', '&.Mui-disabled': { border: 'none !important' } }}
                  // onChange={() => {
                  //   setConsigneeCheck(!consigneeCheck)
                  //   !consigneeCheck && setRecMobNo('')
                  //   !consigneeCheck && setRecName('')
                  // }}
                  onChange={() => {
                    if (receiverPartyList?.length == 0) {
                      handleAlert('No Party found for Selected City', iid.consigneeCheck)
                    } else {
                      setConsigneeCheck(!consigneeCheck)
                      consigneeCheck && setSlctdRcvrParty({})
                      consigneeCheck && setRecGstnNo('')
                      !consigneeCheck && setRecMobNo('')
                      !consigneeCheck && setRecName('')
                    }
                  }}
                  // sx={{ marginLeft: '8px' }}
                  onKeyDown={(e) =>
                    navigation1(e, consigneeCheck ? iid.consigneeAt : iid.recMobNo, consignerCheck ? iid.consignerAt : iid.sendName)
                  }
                  disabled={!AllowPartyBooking}
                />
                <label htmlFor={iid.consigneeCheck} style={{ fontSize: '13px', cursor: 'pointer' }}>
                  Consignee
                </label>
              </Box>
            )}
            <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '17px' }}></Divider>
          </Box>
        </Item>
      </Stack>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '1.6px',
              margin: '0px -16px 0px 0px !important',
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
            <Box sx={{ width: '15%', minWidth: '130px', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '12px', width: '100%' }}>
                <DropDownOA
                  id={`S_code`}
                  label={'ISD'}
                  defaultvalue={sendISDCode?.name || ''}
                  data={kenyaISDCodes || []}
                  isObjArr={true}
                  dataKey={`name`}
                  idKey={`id`}
                  name="S_code"
                  minWidth="115px"
                  disabled={DefaultCurrencyID !== 2}
                  searchPlaceholder={'Search ISD Code'}
                  onSelect={(val) => setSendISDCode(val)}
                />
              </div>
            </Box>
            <Box sx={{ width: '33%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
                <LineInputV2
                  disabled={consignerCheck && !isEmpty(slctdSndParty)}
                  id={iid.sendMobNo}
                  label={requiredLabelTxt(`${consignerCheck ? 'Consignor' : 'Sender'} Mobile No.`, IsSenderNoCompulsory === 1)}
                  type="phone"
                  name="sendMobNo"
                  maxLength={MobileNoULimit}
                  value={consignerCheck ? slctdSndParty?.MobileNo || '' : sendMobNo || ''}
                  filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                  isSuggestion={enableBookingHistory ? (consignerCheck ? 2 : 1) : 0}
                  suggestKey="UserDetails"
                  suggestSearchKey="MobileNo"
                  onBlur={(e) => {
                    inputChange(
                      e,
                      iid.sendMobNo,
                      setSendMobNo,
                      consignerCheck
                        ? () => {}
                        : (msg, id) => {
                            handleAlert(msg, id)
                            setSendMobNo('')
                          },
                      loginData,
                      getProfileByNameNumber,
                      consigneeCheck ? slctdRcvrParty?.MobileNo || '' : recMobNo,
                      STA_COMPANY_ID === intCompanyID ? typeId : 8
                    )
                    findAndSelectPartyWithNumber(e.target.value, senderPartyList, handlePartySelect)
                  }}
                  handleSuggest={(e, val) => {
                    if (consignerCheck) {
                      findAndSelectPartyWithID(val?.PartyID, senderPartyList, handlePartySelect)
                    } else {
                      setSendMobNo(val.MobileNo)
                      setSendName(val?.UserName)
                      setSenGstnNo(val.GSTIN)
                      if (val.EmailID) setSendMailId(val.EmailID)
                    }
                  }}
                  onKeyDown={(e) =>
                    navigation1(
                      e,
                      consignerCheck ? iid.consignerAt : iid.sendName,
                      IsParty && AllowPartyBooking ? iid.consignerCheck : iid.bkgType
                    )
                  }
                />
              </div>
            </Box>

            {!consignerCheck ? (
              <Box sx={{ width: '52%', display: 'inline-flex', padding: '0% 0px' }}>
                <div
                  className={'input--wrapper'}
                  style={{
                    marginRight: '20px',
                    marginLeft: '16px',
                    width: '100%',
                  }}
                >
                  <LineInput
                    disabled={false}
                    id={iid.sendName}
                    label={requiredLabelTxt(`Sender Name`)}
                    type="text"
                    name="sendName"
                    value={sendName || ''}
                    onChange={(e) => handleChange(e, 'sendName')}
                    sx={{ margin: '8px', width: '100%' }}
                    // onKeyDown={(e) => navigation1(e, iid.consigneeCheck, iid.sendMobNo)}
                    onKeyDown={(e) =>
                      navigation1(
                        e,
                        [VISHWA_COMPANY_ID, SANGITAM_TRAVEL, INTERCITY, RAMTTRAVEL_PUNE, NARMADA_TRAVELS, CLASSIC_BUS].includes(intCompanyID) ? iid.recMobNo : iid.secAddress,
                        iid.sendMobNo
                      )
                    }
                  />
                </div>
              </Box>
            ) : (
              <Box
                sx={{
                  width: '50%',
                  display: 'inline-flex',
                  padding: '0% 0px',
                  paddingLeft: '8px',
                }}
              >
                <Item sx={{ width: '100%', paddingTop: '0px' }}>
                  <DropDownOA
                    key={`select_consigner`}
                    label={'Select Consignor'}
                    data={senderPartyList || []}
                    defaultvalue={slctdSndParty?.MobileNo ? slctdSndParty?.Party : ''}
                    onSelect={(party) => {
                      setSenGstnNo(party.GSTN)
                      setSlctdSndParty(party)
                    }}
                    width="100%"
                    searchPlaceholder={'Search Consignor'}
                    isObjArr={true}
                    dataKey={`Party`}
                    idKey={`PartyID`}
                    id={iid.consignerAt}
                    nextId={[VISHWA_COMPANY_ID, SANGITAM_TRAVEL, INTERCITY, RAMTTRAVEL_PUNE, NARMADA_TRAVELS, CLASSIC_BUS].includes(intCompanyID) ? iid.recMobNo : iid.secAddress}
                    prevId={iid.consignerCheck}
                    disabled={false}
                  />
                </Item>
              </Box>
            )}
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
            <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '12px', width: '100%' }}>
                <DropDownOA
                  id={`R_code`}
                  label={'ISD'}
                  defaultvalue={RecISDCode?.name || ''}
                  data={kenyaISDCodes || []}
                  isObjArr={true}
                  dataKey={`name`}
                  idKey={`id`}
                  disabled={DefaultCurrencyID !== 2}
                  searchPlaceholder={'Search ISD Code'}
                  onSelect={(val) => setRecISDCode(val)}
                />
              </div>
            </Box>
            <Box sx={{ width: '32%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
                <LineInputV2
                  disabled={consigneeCheck && !isEmpty(slctdRcvrParty)}
                  id={iid.recMobNo}
                  label={requiredLabelTxt(
                    `${consigneeCheck ? 'Consignee' : 'Receiver'} Mobile No.`,
                    IsRecvNoCompulsory === 1 || typeId === paytypes.COD
                  )}
                  type="phone"
                  name="recMobNo"
                  value={consigneeCheck ? slctdRcvrParty?.MobileNo || '' : recMobNo}
                  filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                  maxLength={MobileNoULimit}
                  isSuggestion={enableBookingHistory ? (consignerCheck ? 2 : 1) : 0}
                  suggestKey="UserDetails"
                  suggestSearchKey="MobileNo"
                  onBlur={(e) => {
                    inputChange(
                      e,
                      iid.recMobNo,
                      setRecMobNo,
                      consigneeCheck
                        ? () => {}
                        : (msg, id) => {
                            handleAlert(msg, id)
                            setRecMobNo('')
                          },
                      loginData,
                      getProfileByNameNumber,
                      consignerCheck ? slctdSndParty?.MobileNo || '' : sendMobNo || '',
                      STA_COMPANY_ID === intCompanyID ? typeId : 8
                    )
                    findAndSelectPartyWithNumber(e.target.value, receiverPartyList, handlePartySelect, true)
                  }}
                  handleSuggest={(e, val) => {
                    if (consigneeCheck) {
                      findAndSelectPartyWithID(val?.PartyID, receiverPartyList, handlePartySelect, true)
                    } else {
                      setRecMobNo(val.MobileNo)
                      setRecName(val?.UserName)
                      setRecGstnNo(val.GSTIN)
                      if (val.EmailID) setRecMailId(val.EmailID)
                    }
                  }}
                  onKeyDown={(e) => navigation1(e, iid.recName, IsParty && AllowPartyBooking ? iid.consigneeCheck : iid.billAmount)}
                />
              </div>
            </Box>

            {!consigneeCheck ? (
              <Box sx={{ width: '53%', display: 'inline-flex', padding: '0% 0px' }}>
                <div
                  className={'input--wrapper'}
                  style={{
                    marginRight: '25px',
                    marginLeft: '16px',
                    width: '100%',
                  }}
                >
                  <LineInput
                    disabled={false}
                    id={iid.recName}
                    label={requiredLabelTxt(`Receiver Name`)}
                    type="text"
                    name="recName"
                    value={recName}
                    onChange={(e) => handleChange(e, 'recName')}
                    sx={{ margin: '8px', width: '100%' }}
                    onKeyDown={(e) =>
                      navigation1(
                        e,
                        [VISHWA_COMPANY_ID, SANGITAM_TRAVEL, INTERCITY,RAMTTRAVEL_PUNE, NARMADA_TRAVELS, CLASSIC_BUS].includes(intCompanyID) ? iid.consignmentType + 0 : iid.recAddress,
                        iid.recMobNo
                      )
                    }
                  />
                </div>
              </Box>
            ) : (
              <Box
                sx={{
                  width: '50%',
                  display: 'inline-flex',
                  padding: '0% 0px',
                  paddingLeft: '8px',
                }}
              >
                <Item sx={{ width: '100%', paddingTop: '0px' }}>
                  <DropDownOA
                    label={requiredLabelTxt(`Select Consignee`)}
                    defaultvalue={slctdRcvrParty?.Party}
                    data={receiverPartyList || []}
                    width="100%"
                    onSelect={(party) => {
                      setRecGstnNo(party.GSTN)
                      setSlctdRcvrParty(party)
                    }}
                    searchPlaceholder={'Search Consignee'}
                    isObjArr={true}
                    dataKey={`Party`}
                    idKey={`PartyID`}
                    id={iid.consigneeAt}
                    nextId={
                      [VISHWA_COMPANY_ID, SANGITAM_TRAVEL, INTERCITY,RAMTTRAVEL_PUNE, NARMADA_TRAVELS, CLASSIC_BUS].includes(intCompanyID) ? iid.consignmentType + 0 : iid.recAddress
                    }
                    prevId={iid.consigneeCheck}
                    disabled={false}
                  />
                </Item>
              </Box>
            )}
          </Box>
        </Item>
      </Stack>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '1.6px',
              margin: '0px -16px 0px 0px !important',
              backgroundColor: '#0086ff',
            }}
            flexItem
          />
        }
        spacing={2}
        sx={{ background: '#FFF' }}
      >
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '0px' }}>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Box sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px' }}>
              <div
                className={'input--wrapper'}
                style={{
                  width: '100%',
                  marginLeft: '12px',
                  marginRight: '20px',
                }}
              >
                <LineInput
                  id={iid.secAddress}
                  label={`Sender City & State`}
                  // value={'+91'}
                  width="11%"
                  type="tel"
                  name="senCNnST"
                  value={senCNnST}
                  onChange={(e) => handleChange(e, 'senCNnST')}
                  sx={{ margin: '8px', width: '100%' }}
                  icon={'chkcirle'}
                  // onKeyDown={(e) => navigation1(e, iid.secAddress, iid.sendName)} iid.consignerAt
                  onKeyDown={handleKeyDownSenderCity}
                />
              </div>
            </Box>
          </Box>
        </Item>
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '0px' }}>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 10px',
            }}
          >
            <Box sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px' }}>
              <div
                className={'input--wrapper'}
                style={{
                  width: '100%',
                  marginLeft: '12px',
                  marginRight: '25px',
                }}
              >
                <LineInput
                  id={iid.recAddress}
                  label={`Receiver City & State`}
                  width="11%"
                  type="tel"
                  name="recCNnST"
                  value={recCNnST}
                  onChange={(e) => handleChange(e, 'recCNnST')}
                  sx={{ margin: '8px', width: '100%' }}
                  onKeyDown={handleKeyDownReceiverCity}
                  icon={'chkcirle'}
                />
              </div>
            </Box>
          </Box>
        </Item>
      </Stack>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '1.6px',
              margin: '0px -16px 13px 0px !important',
              backgroundColor: '#0086ff',
            }}
            flexItem
          />
        }
        spacing={2}
        className={`TabSec`}
      >
        <Item
          style={{
            width: '100%',
            marginLeft: '10px',
            padding: '0px',
            paddingLeft: '19px',
            marginRight: '25px',
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={senderSectContent} onChange={handleSenderSect} aria-label="bsic tabs example">
              {updatedSenderSect.map((reqType, index) => (
                <Tab
                  key={`sender_${index}`}
                  label={reqType.id === 0 ? reqType.name.replace(' & E-Way Bill', '') : reqType.name}
                  {...senderTabIds(index)}
                />
              ))}
            </Tabs>
          </Box>
          {updatedSenderSect.map((reqType, index) => (
            <div
              role="tabpanel"
              hidden={senderSectContent !== index}
              id={`sender-tabpanel-${index}`}
              aria-labelledby={`sender-tab-${index}`}
              key={`senderSe_${index}`}
            >
              {senderSectContent === index && <Box sx={{ p: 3 }}>{getSenderContent(reqType.id, reqType.name)}</Box>}
            </div>
          ))}
        </Item>
        <Item
          sx={{
            width: '100%',
            marginLeft: '16px !important',
            marginRight: '25px !important',
            paddingLeft: '30px',
            paddingTop: '0px',
          }}
        >
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={receiverSectContent} onChange={handleReceiverSectContent} aria-label="basic tabs example">
              {updatedReceiverSect.map((reqType, index) => (
                <Tab
                  key={`RecvSec_${index}`}
                  label={reqType.name}
                  {...receiverTabIds(index)}
                  onFocus={() => focusElemnt(receiverfocusIDS[updatedReceiverSect[receiverSectContent].id])}
                />
              ))}
            </Tabs>
          </Box>
          {updatedReceiverSect.map((reqType, index) => (
            <div
              role="tabpanel"
              hidden={receiverSectContent !== index}
              id={`receiver-tabpanel-${index}`}
              aria-labelledby={`receiver-tab-${index}`}
              key={`RecvSe_${index}`}
            >
              {receiverSectContent === index && <Box sx={{ p: 3 }}>{getReceiverContent(reqType.id, reqType.name)}</Box>}
            </div>
          ))}
        </Item>
      </Stack>
      <Box sx={{ display: 'flex', width: '100%', padding: '10px 30px', marginBottom: '200px' }} className={`consignments_section`}>
        <TableContainer component={Paper}>
          <TableUI
            aria-label="simple table"
            style={{
              background: `${colors[typeId - 1]}`,
            }}
          >
            <TableHead>
              <TableRow>
                {cnsgnmntSection.map(
                  ({ width, label, sF }, index) =>
                    sF && (
                      <TableCell key={`cnsgnmntSecsst_${index}`} style={{ width }}>
                        {label}
                      </TableCell>
                    )
                )}
              </TableRow>
            </TableHead>
            <TableBody>{consignmntData.map((row, index, { length }) => cnsgnmntUI(row, index, index + 1 === length))}</TableBody>
          </TableUI>
        </TableContainer>
      </Box>
      <Box className="BookingBottum">
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            padding: '0px 26px',
            alignItems: 'center',
          }}
        >
          {getPriceSectUI()}
          <Item
            sx={{
              width: intCompanyID === STA_COMPANY_ID ? undefined : '8%',
              marginLeft: '2px',
              paddingTop: '13px',
              paddingBottom: '13px',
              flexShrink: 0,
            }}
            className={`Grs_amt`}
          >
            <div>Gross Amt</div>
            <div>{isNaN(priceSectionData.gross_amount) ? 0 : Number(priceSectionData.gross_amount).toFixed(2)}</div>
          </Item>
          {intCompanyID === STA_COMPANY_ID ? (
            <Item
              sx={{
                marginLeft: '8px',
                paddingTop: '13px',
                paddingBottom: '13px',
                flexShrink: 0,
              }}
              className={`Grs_amt`}
            >
              <div>Collectable</div>
              <div style={{ fontSize: '16px' }}>{getCollectableValue(priceSectionData.gross_amount)}</div>
            </Item>
          ) : (
            ''
          )}
        </Box>
        <Stack
          direction="row"
          // divider={
          //   <Divider
          //     orientation="vertical"
          //     sx={{
          //       width: '1.6px',
          //       margin: '0px -6px 0px 0px !important',
          //       backgroundColor: '#DDD',
          //     }}
          //     flexItem
          //   />
          // }
          style={{ padding: '0px 26px' }}
          spacing={2}
          className={`last_sec`}
        >
          <Item sx={{ width: '100%', marginLeft: '10px', backgroundColor: '#f0fcf4', padding: '8px 0px', margin: '0px' }}>
            <Box sx={{ width: '100%', display: 'inline-flex' }}>
              {RemoveCartageremark ? (
                <></>
              ) : (
                <Box sx={{ width: '25%', display: 'inline-flex', padding: '0px', paddingRight: '10px' }}>
                  <div
                    className={'input--wrapper'}
                    style={{
                      width: '100%',
                      marginRight: '0px',
                    }}
                  >
                    <LineInputV2
                      id={iid.cCartageRemark}
                      label={getCartageRemarkLabel()}
                      type="tel"
                      name="ccr_lp"
                      value={CCR}
                      onBlur={(e) => handleChange(e, 'CCR')}
                      sx={{ margin: '8px', width: '100%' }}
                      onKeyDown={(e) => {
                        navigation1(
                          e,
                          nextID(visibleInputIds, iid.cCartageRemark, '', iid.bookCargo),
                          priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current
                        )
                      }}
                      disabled={
                        !IsCartageRemark ||
                        [STA_PACKET_C_ID, STA_COVER_C_ID].includes(consignmntData?.[0].slctdCnsgnmntType?.ConsignmentSubTypeID)
                      }
                      color={true}
                    />
                  </div>
                </Box>
              )}
              {RemoveComment ? (
                <></>
              ) : (
                <Box sx={{ width: '22%', display: 'inline-flex', padding: '0px', paddingRight: '10px' }}>
                  <div
                    className={'input--wrapper'}
                    style={{
                      width: '100%',
                      margin: '0px',
                    }}
                  >
                    <LineInput
                      id={iid.comment}
                      label={`Comment`}
                      type="text"
                      name="cmnt"
                      value={cmnt}
                      onChange={(e) => handleChange(e, 'cmnt')}
                      sx={{ margin: '8px', width: '100%' }}
                      onKeyDown={(e) =>
                        navigation1(
                          e,
                          nextID(visibleInputIds, iid.comment, '', iid.bookCargo),
                          prevID(visibleInputIds, iid.comment, '', priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current)
                        )
                      }
                      disabled={false}
                      color={true}
                    />
                  </div>
                </Box>
              )}
              {showRCM && (
                <Box
                  sx={{
                    width: 'fit-content',
                    height: '40px',
                    display: 'inline-flex',
                    padding: '0px',
                    paddingRight: '10px',
                  }}
                >
                  <FormControlLabel
                    value="end"
                    sx={{ '& .MuiTypography-root': { backgroundColor: 'transparent !important' }, marginRight: '0px' }}
                    control={
                      <Checkbox
                        id="isRcmCheckBox"
                        checked={isRCM}
                        onChange={() => {
                          !RCMdisabled && setIsRCM(!isRCM)
                        }}
                        onKeyDown={(e) =>
                          navigation1(
                            e,
                            nextID(visibleInputIds, 'isRcmCheckBox', '', iid.bookCargo),
                            prevID(visibleInputIds, 'isRcmCheckBox', '', priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current)
                          )
                        }
                      />
                    }
                    label={<span style={{ whiteSpace: 'nowrap' }}>Is RCM</span>}
                    labelPlacement="end"
                  />
                </Box>
              )}
              {RemovePaymentMode ? (
                <></>
              ) : (
                <Item sx={{ width: '22%', padding: '0px', paddingRight: '10px', backgroundColor: '#f0fcf4' }}>
                  <DropDownOA
                    id={iid.paymentMethod}
                    type="methd_of_paymnt"
                    label={'Method Of Payment'}
                    defaultvalue={selectedMethod?.ModeName || ''}
                    data={methodOfPaymentData || []}
                    isObjArr={true}
                    dataKey={`ModeName`}
                    idKey={`ModeID`}
                    width="100%"
                    searchPlaceholder={'Search Method of Payment'}
                    disabled={[paytypes.FOC, paytypes.ON_ACCOUNT, paytypes.ONACCOUNT_MANUAL].includes(typeId) || IsPaymentModeDisable}
                    nextId={nextID(visibleInputIds, iid.paymentMethod, '', iid.bookCargo)}
                    prevId={prevID(
                      visibleInputIds,
                      iid.paymentMethod,
                      '',
                      priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current
                    )}
                    color={true}
                    onSelect={(value) => {
                      setSelectedMethod(value)
                      if (value.ModeID === 1 || value.ModeID === 2) {
                        setTimeout(() => {
                          focusElemnt(iid.bookCargo)
                        }, 10)
                      } else {
                        setTimeout(() => {
                          focusElemnt(iid.accountNo)
                        }, 10)
                      }
                    }}
                  />
                </Item>
              )}
              {RemoveAccountnumber ? (
                <></>
              ) : (
                <Item sx={{ width: '25%', padding: '0px', paddingRight: '10px', backgroundColor: '#f0fcf4' }}>
                  <DropDownOA
                    id={iid.accountNo}
                    type="account_number"
                    label={'Account No.'}
                    defaultvalue={
                      typeId === 5 || typeId === 10 || selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1
                        ? ' '
                        : accountNo?.AccountDet
                    }
                    data={bankAccountDetailData || []}
                    isObjArr={true}
                    dataKey={`AccountDet`}
                    idKey={`AccountNo`}
                    listWidth={300}
                    width="100%"
                    searchPlaceholder={'Search Account No.'}
                    disabled={selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1}
                    nextId={nextID(visibleInputIds, iid.accountNo, '', iid.bookCargo)}
                    prevId={prevID(visibleInputIds, iid.accountNo, '', priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current)}
                    onSelect={(val) => setAcountNo(val)}
                    color={true}
                  />
                </Item>
              )}
              {RemoveReferenceID ? (
                <></>
              ) : (
                <Box sx={{ width: '25%', display: 'inline-flex', padding: '0px', paddingRight: '10px' }}>
                  <div
                    className={'input--wrapper'}
                    style={{
                      width: '100%',
                    }}
                  >
                    <LineInputV2
                      id={iid.referanceID}
                      label={'Referance ID'}
                      type="text"
                      name="referance_ID"
                      value={refrenceId}
                      onBlur={(e) => handleChange(e, 'RID')}
                      sx={{ margin: '8px', width: '100%' }}
                      onKeyDown={(e) => {
                        navigation1(
                          e,
                          nextID(visibleInputIds, iid.referanceID, '', iid.bookCargo),
                          prevID(visibleInputIds, iid.referanceID, '', priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current)
                        )
                      }}
                      disabled={[1, 2].includes(selectedMethod?.ModeID)}
                      color={true}
                    />
                  </div>
                </Box>
              )}
              {typeId === 3 ? (
                <Item sx={{ width: '22%', padding: '0px', paddingRight: '10px', backgroundColor: '#f0fcf4' }}>
                  <DropDownOA
                    id={iid.focApprovSelect}
                    type="receiving_party"
                    // defaultvalue={'sohel sohel'}
                    data={focApprovers}
                    width="100%"
                    searchPlaceholder={'Select Authority'}
                    label={`FOC approval authority`}
                    dataKey={`UserName`}
                    idKey={`UserID`}
                    nextId={nextID(visibleInputIds, iid.focApprovSelect, '', iid.bookCargo)}
                    prevId={prevID(
                      visibleInputIds,
                      iid.focApprovSelect,
                      '',
                      priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current
                    )}
                    onSelect={(focApproverUser) => {
                      handleOtpApiCall(focApproverUser)
                    }}
                    disabled={companySettings?.HasFoCApproval === 0 ? true : false}
                    color={true}
                  />
                </Item>
              ) : (
                ''
              )}
              {cargoSettingFilterData?.[0]?.IsConvCharge === 1 ? (
                <Box sx={{ width: '20%', display: 'inline-flex', padding: '0px', paddingRight: '10px' }}>
                  <div
                    className={'input--wrapper'}
                    style={{
                      width: '100%',
                      marginRight: '0px',
                    }}
                  >
                    <LineInputV2
                      id={iid.additionalChrg}
                      label={'Conv. Chrg'}
                      type="text"
                      name="additional_Chrg"
                      value={additionalChrg}
                      onBlur={(e) => handleChange(e, 'addChrg')}
                      sx={{ margin: '8px', width: '100%' }}
                      disabled={typeId === 3}
                      color={true}
                    />
                  </div>
                </Box>
              ) : (
                ''
              )}
              <Item sx={{ width: '25%', padding: '0px', paddingRight: '10px', backgroundColor: '#f0fcf4' }}>
                <DropDownOA
                  id={'vehicleNo'}
                  label={'Vehicle No.'}
                  defaultvalue={selectedVehicle?.VehicleNo || ''}
                  value={selectedVehicle?.VehicleNo || ''}
                  onSelect={(vehicleSelected) => {
                    setSelectedVehicle(vehicleSelected)
                  }}
                  onReset={() => {
                    setSelectedVehicle('')
                  }}
                  data={vehicleList || []}
                  isObjArr={true}
                  dataKey={`VehicleNo`}
                  idKey={`VehicleID`}
                  listWidth={300}
                  width="100%"
                  searchPlaceholder={'Search Vehicle No.'}
                  nextId={nextID(visibleInputIds, 'vehicleNo')}
                  prevId={prevID(visibleInputIds, 'vehicleNo')}
                  color={true}
                />
              </Item>
              <Item
                sx={{
                  width: '20%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: '0px',
                  padding: '0',
                  backgroundColor: '#f0fcf4',
                  height: '40px',
                }}
              >
                <Button
                  id={iid.bookCargo}
                  variant="contained"
                  className="btn btn-primary"
                  autoFocus={false}
                  disabled={BookinRight?.Allowed !== 1 || !enableBookButton}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleBookCargo()
                  }}
                  sx={{
                    width: '100%',
                    padding: '10px',
                    letterSpacing: '2px',
                  }}
                  onKeyDown={(e) =>
                    handleIdSaveButton(
                      e,
                      '',
                      visibleInputIds[visibleInputIds.length - 2] || priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current
                    )
                  }
                >
                  Book Cargo
                </Button>
              </Item>
            </Box>
          </Item>
        </Stack>
      </Box>
      {showModal && modalType === mdt.ewayBill && (
        <EwayBillUI
          onCloseCallback={closeEwaybillPopup}
          saveEwayBill={saveEwayBill}
          isExmpted={isExmpted}
          setIsExempted={setIsExempted}
          exemptedReason={exemptedReason}
          setExemptedReason={setExemptedReason}
          saveExemptedReason={handleSaveExemptedReason}
        />
      )}
      {showModal && modalType === `vlmtrcWtUi` && (
        <VolumetricWeightUI
          selectedRowIndex={selectedRowIndex}
          updateModal={updateModal}
          slctdRwData={consignmntData[selectedRowIndex]}
          setSlctdRwData={() => {}}
          calNupdateWtCharge={calNupdateWtCharge}
        />
      )}
      {showModal && modalType === `selfPNR` && (
        <SelfBookingPnrUI
          updateModal={updateModal}
          setCustomerPNR={setCustomerPNR}
          handleAlert={handleAlert}
          resetPaymentType={() => updateBookingType(getPaymentMode(DefaultPaymentType))}
        />
      )}
      {showModal && [`focOTP`].includes(modalType) && <ShowFocOtpUi updateModal={updateModal} setFocsSmsOtpValid={setFocsSmsOtpValid} />}
      {showModal && mdt.areYouSureForBooking === modalType && <ShowconfirmPopup />}
      {showModal && mdt.bookingDone === modalType && <ShowBookingSuccess />}
      {showModal && mdt.consignmentAddPopUp === modalType && <ShowConsignmentAddPopUp />}
      {showModal && mdt.consignmentDelPopUp === modalType && <ShowConsignmentDeletePopUp />}
      {showModal && mdt.gstValidationPopup === modalType ? <GstnValidationUI /> : ''}
    </>
  )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = {
  updateModal,
  bookingSave,
  updateAlert,
  validateGSTN,
  getPartyList,
  focSMSOTP,
  getGstConfig,
  updateDestBrnch,
  selectedNearestBrnch,
  removeEWaybill,
  getIDProofList,
  updateBookingType,
  rePrintCargoBooking,
  updatePriceSectData,
  getUserMasterTableData,
  getAddresWithLatLong,
  getCargoCitiesWithPaymentTypeRights,
  getNearestStates,
  nearestBranches,
  GetMOFPaymentUpdate,
  GetBankAccountDetailUpdate,
  getPolicies,
  getBranchOwnParentCompany,
  getWeightChrg,
  updateLoader
}

export default connect(mapStateToProps, mapDispatchToProps)(BookingOfflineActivity)
