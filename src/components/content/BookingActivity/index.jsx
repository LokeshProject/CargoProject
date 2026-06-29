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
import { Stack, Box, Tab, Tabs, FormControlLabel, Checkbox, Typography, Radio } from '@mui/material'
import {
  API_CACHE_DURATION,
  booking,
  CCRlblTxt,
  GSTPayerInfo,
  gstRegex,
  LIMIT_FOR_NON_EWAYBILLL_BOOKING,
  PARENT_COMPANY_MODE,
  STA_COVER_C_ID,
  STA_DOC_CHARGE_TABLE,
  STA_HOUSEHOLD_C_ID,
  STA_PACKET_C_ID,
  STA_PARCEL_C_ID,
  STA_TWO_WHEELER_C_ID,
  urls,
} from '../../common/constants'
import { SELECT, SEL_BOOKING_TYPE } from '../../common/constants'
import { SEL_DESTINATION_BRANCH } from '../../common/constants'
import { SEL_STARTING_BRANCH, SEL_STARTING_CITY } from '../../common/constants'
import { WEIGHT_BILLED, UNIT_BILLED } from '../../common/constants'
import {
  getBranchList,
  updateModal,
  getPartyList,
  getAddresWithLatLong,
  getGstConfig,
  getPolicies,
  getWeightChrg,
  getCityDistance,
} from '../../../store/common/common_action'
import { updateStrtCity, getCargoCitiesWithPaymentTypeRights, updateBookingType } from '../../../store/common/common_action'
import { updateStrtBrnch, updateBrnchList, updateDestCity } from '../../../store/common/common_action'
import { removeEWaybill, updateAlert } from '../../../store/common/common_action'
import { updateDestBrnch, focSMSOTP } from '../../../store/common/common_action'
import {
  bookingSave,
  rePrintCargoBooking,
  getNearestStates,
  nearestBranches,
  getBranchOwnParentCompany,
  selectedNearestBrnch,
} from '../../../store/booking/booking_action'
import { updatePriceSectData } from '../../../store/booking/booking_action'
import { getPaymentModeV2, paytypes, toPayIds } from '../../common/paymentsMode'
import { paymentModes, getPaymentMode } from '../../common/paymentsMode'
import { clickElement, downloadTextFile, navigation4 } from '../../common/helper'
import {
  colors,
  alphaNumericSpaceFilter,
  floatFilter,
  getCollectableValue,
  invalidMinWeight,
  navigation3,
  validateConsignments,
  validateGoodsValue,
} from '../../common/helper'
import { isNull, isEmpty, focusElemnt, navigation1, getbookingData, disableInput } from '../../common/helper'
import { savedPickupList, savedDeliveryList, getRecentSearches, saveRecentSearches, savePickupAddress } from '../../common/helper'
import { getText, getInt, getFloat, getGSTNAddress, getNum, savedeliveryAddress } from '../../common/helper'
import { updateObjArrayAtSpfcInd, navigation2 } from '../../common/helper'
import {
  handleIdSaveButton,
  addRemoveKeydown,
  getReverseFreight,
  splitProportionally,
  bookingGST,
  getOtherCharges,
} from '../../common/bookingHelper'
import { SuccessPopUp, Item, TableUI, ImageOptionPopup, CameraUi, requiredLabelTxt, BookingIdProofModalUI } from '../../common/snippets'
import { getPriceSection, getConsignmentSection, getmodalData, NavyaDishaBranchCodes } from '../../common/constantsBooking'
import { senderTabIds, receiverTabIds } from '../../common/constantsBooking'
import LineInputV2 from '../../common/lineinputV2'
import { BookingConfirm } from '../../common/bookingConfirm'
import { findAndSelectPartyWithID, findAndSelectPartyWithNumber, inputChange, phonefilter } from '../../common/bookingInputHandleChange'
import AddressPopup from './pickupAddress'
import { CargoGetRateForConsignmentV2 } from '../../common/apiRequests/commonApiRequest'
import ShowFocOtpUi from './ShowFocOtpUi'
import SelfBookingPnrUI from './SelfBookingPnrUI'
import VolumetricWeightUI from './VolumetricWeightUI'
import EwayBillUI from './EwayBillUI'
import IdImageModalUI from './IdImageModalUI'
import moment from 'moment'
import NearestBranchModal from './NearestBranchModal'
import { updateModalData, validateAndSaveIdNumber } from './bookingHelper'
import { NewRowData, STANewRowData } from '../../../store/booking/booking_reducer'
import FTLBookingModal from './FTLBookingModal'
import { getUserMasterTableData } from '../../../store/branchAndUserMaster/BUMAction'
import { bookingError } from '../Reports/BookingReports/BookingConstants'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import {
  bookingDisableAtom,
  cargoBalanceAtom,
  companySettingsAtom,
  fetchkenyaCountryCodesAtom,
  gstConfigAtom,
  kenyaCountryCodesAtom,
} from '../../common/jotaiState/commonStateAtoms'
import {
  addNewConsignmentRowAtom,
  BookingIDAtom,
  cargoGetRateForConsignmentAtom,
  companyTaxAtom,
  consigneeCheckAtom,
  consignerCheckAtom,
  consignmntDataAtom,
  ewayBillNoListAtom,
  exemptedReasonAtom,
  getProfileByNameNumberAtom,
  gstPaidByAtom,
  insuranceChargeAtom,
  methodOfPaymentDataAtom,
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
  resetConsignmentAtom,
  sender_ISD_Code,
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
} from '../../common/jotaiState/bookingStateAtoms'
import { BookingConfirmMpesa } from '../../common/bookingConfirmMpesa'
import LastLRDisplay from '../../common/lastLR'
import { GSTSec } from './gstSec'
import { OtherInfo } from './otherInfo'
import { nextID, prevID } from '../../../helper/arrayHelpers'
import {
  HANS_COMPANY_ID,
  INTERCITY,
  JAIN_COMPANY_ID,
  JAIN_NEW,
  RAJ_SHILA,
  SANGITAM_TRAVEL,
  STA_COMPANY_ID,
  VISHWA_COMPANY_ID,
  RAMTOURS,
  JAISHREE,
  SHRI_BABU,
  KHAJURAHO,
  ASHWINI_TOURS_AND_TRAVELS,
  RAMTTRAVEL_PUNE,
  SAMAY_TRAVEL,
  GT_COMPANY_ID,
  NARMADA_TRAVELS,
  CLASSIC_BUS,
  RAJESH_TRANSPORT,
  TULSI_TRAVEL,
  DRA_TRANSPORT_NEPAL,
} from '../../../helper/companyIdhardcode'
import { useMemo } from 'react'
import { enabelBookingHistoryAtom, globalLoaderAtom, modalAtom } from '../../common/jotaiState/globalStateAtoms'
import { UnUtilisedQrPayment } from '../../common/UnUtilisedQrPayment'
import { stickerRangeAtom, stickerToAtom } from '../../common/jotaiState/lrSearchAtoms'
import { getCargoSettingFilterData } from '../../../store/reports/reports_action'
import { GetRequest, GetRequestCachedV3 } from '../../common/api'
import useToken from '../../helpers/useTokens'
import LineInputV3 from '../../common/lineInputV3'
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
const BookingActivity = (props) => {
  //getting search params for defining activity
  const [searchParams] = useSearchParams()
  //destructuring props for data variables
  const { rePrintCargoBooking, updatePriceSectData, getUserMasterTableData } = { ...props }
  const { data, getCargoCitiesWithPaymentTypeRights, getPolicies, getBranchOwnParentCompany, getWeightChrg } = { ...props }
  const { getAddresWithLatLong, updateDestBrnch } = { ...props }
  const { updateStrtBrnch, updateBookingType } = { ...props }
  const { updateModal, bookingSave, updateAlert, getPartyList, getBranchList, focSMSOTP } = { ...props }
  const { updateStrtCity, updateDestCity, updateBrnchList } = { ...props }
  const { getNearestStates, nearestBranches, getGstConfig, getCityDistance } = props
  const { selectedNearestBrnch, getCargoSettingFilterData } = props
  const { common, booking: bookingL, reports, branchAndUserMasterReducer } = data
  const { userMasterTableData } = branchAndUserMasterReducer
  let { priceSectionData, cargoBookingResponse, selectedNearestBranch } = bookingL || {}
  const [consignmntData] = useAtom(consignmntDataAtom)
  const enableBookingButton = useAtomValue(bookingDisableAtom)
  const addNewRow = useSetAtom(addNewConsignmentRowAtom)
  const RemoveRow = useSetAtom(removeConsignmentRowAtom)
  const ResetConsignment = useSetAtom(resetConsignmentAtom)
  const updateRow = useSetAtom(replaceConsignmentRowAtom)
  const updateField = useSetAtom(updateConsignmentRowFieldAtom)
  const updateConsignmentRowData = (index, newRow) => {
    updateRow({ index, newRow })
  }
  const updateConsignmentData = (index, key, value) => {
    updateField({ index, key, value })
  }
  const getRateFunction = useSetAtom(cargoGetRateForConsignmentAtom)
  let { ewayBillDetailsList } = { ...common }
  let { brnchList, strtBrnch, destBrnch, showModal, cityList, strtCity, destCity } = { ...common }
  let { cnsgnmntTypes, BookedPnrData, strtCityList, destCityList, roleRights, modalType } = { ...common }
  let { selBookingType, strtBrnchList, destBrnchList } = common
  const { loginData } = useToken()
  let { currentAddress, gstnValidationData, parentCompnayData, companyBookingPermission, branchConfiguration } = common
  let { methodOfPckgTypes, receiverPartyList, senderPartyList, methodOfPayment } = { ...common }
  const { senderGSTNdata, receiverGSTNdata, gmapKey, weightChrgData = {}, getPolicyData } = common
  const [gstConfig] = useAtom(gstConfigAtom)
  const { citywiseBranchList, cityDistance } = common
  const { destBranchCreditLimit } = common
  const { intCompanyID, intBranchCityID, intBranchID, intUserID, MobileNoULimit, IsAdmin } = loginData
  const { cargoSettingFilterData } = reports
  const [companySettings] = useAtom(companySettingsAtom)
  const { SetDefaultYesOnPrint = 0, PartyResponsibilityCheck, IsOnAccount } = companySettings
  const { IsParty, IsBookingWithEwayBill: ewflag = 0, IsMultipleConsignment = 0 } = companySettings || {}
  const { DefaultPaymentType, IsSenderNoCompulsory, IsRecvNoCompulsory, IsFocOtp } = companySettings
  const { IsBookingDeliveryWithQR = 0 } = companySettings
  const { IsWeightChargeIncrease } = companySettings
  const { IsServiceTax } = companySettings
  const { DefaultCurrencyID, HasNoBeforeName } = companySettings
  const { RemoveCartageremark, IsCartageRemark, IsCartageRemarkDisable } = companySettings
  const { RemoveComment, IsCommentRemove } = companySettings
  const { RemovePaymentMode, IsPaymentModeDisable } = companySettings
  const { RemoveAccountnumber, IsAccountNoDisable } = companySettings
  const { RemoveReferenceID, IsReferenceIDDisable } = companySettings
  const { RemoveSenderGSTINEwayBill, RemoveReceiverGSTIN } = companySettings
  const { RemoveSenderID = 0 } = companySettings
  const { IsRemoveSenderOtherInfo = 0, IsRemoveReceiverOtherInfo = 0 } = companySettings
  const { RemoveBillInfo = 0, RemoveEwayBillNo = 0 } = companySettings
  const { RemoveHomePickup = 0, RemoveHomeDelivery = 0, UseToPayAsCOD = 0 } = companySettings
  const OwnparentCompnayData = parentCompnayData.length ? parentCompnayData[PARENT_COMPANY_MODE] : {}
  const { ParentCompanyID } = OwnparentCompnayData
  const [{ slctdCnsgnmntType: { ConsignmentSubTypeID } = {} } = {}] = consignmntData
  const [, getProfileByNameNumber] = useAtom(getProfileByNameNumberAtom)
  const [senderSavedData] = useAtom(senderSavedDataAtom)
  const [receiverSavedData] = useAtom(receiverSavedDataAtom)
  const [InsuranceCharges] = useAtom(insuranceChargeAtom)
  const [rateWisePriceData, setRateWisePriceData] = useAtom(rateWisePriceDataAtom)
  const { IsSenderCityAndStateRemove, IsSenderCityAndStateDisable, IsRecCityAndStateRemove, IsRecCityAndStateDisable } = companySettings
  const {
    RemoveSenderGSTIN,
    IsConvChgDisable,
    IsConvCharge,
    IsSenderIDProofDisable,
    IsBillNoDisable,
    IsHomePickUpDisable,
    IsHomeDeliveryDisable,
  } = companySettings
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
  const [cmpnyTax, setCmpnyTax] = useAtom(companyTaxAtom)
  const [paymentTypes, setPaymentTypes] = useState(paymentModes)
  const [rateIncrease, setRateIncrease] = useState({})
  const [priceSection, priceSectIds = []] = getPriceSection(
    companySettings,
    roleRightsData,
    ParentCompanyID,
    citywiseBranchList,
    intCompanyID,
    ConsignmentSubTypeID,
    DefaultCurrencyID,
    intBranchID
  )
  const cnsgnmntSection = getConsignmentSection(intCompanyID, companySettings)
  const [senderSectContent, setSenderSectContent] = useAtom(senderSectContentAtom)
  const [receiverSectContent, setReceiverSectContent] = useAtom(receiverSectContentAtom)
  const [idProofList, setIdProofList] = useState([])
  const [methodOfPaymentData, setMethodOfPaymentData] = useAtom(methodOfPaymentDataAtom)
  const [bankAccountDetailData, setBankAccountDetailData] = useState([])
  const [branchCreditLimit, setBranchCreditLimit] = useState({})
  const [cargoBalance, setCargoBalance] = useAtom(cargoBalanceAtom)
  const [slctdSndParty, setSlctdSndParty] = useAtom(slctdSndPartyAtom)
  const [slctdRcvrParty, setSlctdRcvrParty] = useAtom(slctdRcvrPartyAtom)
  const IsRateIncludeAllCharge = slctdSndParty?.IsRateIncludeAllCharge ?? (slctdRcvrParty?.IsRateIncludeAllCharge || 0)

  const initialModalData = getmodalData(idProofList)
  const [ModalData, setModalData] = useState(initialModalData)
  //common details
  useEffect(() => {
    if (idProofList.length > 0) {
      setModalData(getmodalData(idProofList))
    }
  }, [idProofList])
  const [currentView] = useState(searchParams.get('view') || common.selectedActvty)
  const [isScUpdated, setIsScUpdated] = useState(false)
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
  //sender details
  const [sendMobNo, setSendMobNo] = useState('')
  const [sendName, setSendName] = useState('')
  const [senCNnST, setSenCNnST] = useState('')
  const [consignerCheck, setConsignerCheck] = useAtom(consignerCheckAtom)
  const [senGstnNo, setSenGstnNo] = useAtom(senderGSTNoAtom)
  const [ewayBillNoList, setEwayBillNoList] = useAtom(ewayBillNoListAtom)
  const [isExmpted, setIsExempted] = useState(false)
  const [exemptedReason, setExemptedReason] = useAtom(exemptedReasonAtom)
  const [senIdProof, setSenIdProof] = useState('')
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
  const [recIdProof, setRecIdProof] = useState('')
  const [stickercount, setStickercount] = useState(0)
  const [qrList, setQrList] = useState([])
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
  const [selRecentAddress, setSelRecentAddress] = useState('')
  const [selSavedAddress, setselSavedAddres] = useState('')
  const [noOfSticker, setNoOfSticker] = useState(1)
  const [destCitiesList, setDestCityList] = useState([])
  const [destinationBranchList, setDestinationBranchList] = useState([])
  const [showRCM, setShowRCM] = useState(false)
  const [isRCM, setIsRCM] = useState(false)
  const [RCMdisabled, setRCMdisabled] = useState(false)
  const [showNearestBrnchModal, setShowNearBrnchModal] = useState(false)
  const [taxableAmount, setTaxableAmount] = useState(0)
  const [openCamera, setOpenCamera] = useState(false)
  const [isStickerPrintReady, setIsStickerPrintReady] = useState(false)
  const [tooltipVisible, setTooltipVisible] = useState(false)
  const [getOwnCompany, setGetOwnCompany] = useState({})
  const [isFTLbooking, setFTLbooking] = useState(false)
  const [ftlDeatils, setFtlDeatils] = useState(null)
  const [paytypeDisabled, setPayTypeDisabled] = useState(false)
  const [showPtlFtlCheck, setShowPtlFtlCheck] = useState(false)
  const [vauationCheck, setvaluationCheck] = useState(true)
  const [enableBookButton, setEnableButton] = useState(true)
  const [paymentResponsible, setPaymentResponsible] = useState(1)
  const [partyConsingment, setPartyConsignment] = useState([])
  const [kenyaISDCodes] = useAtom(kenyaCountryCodesAtom)
  const [sendISDCode, setSendISDCode] = useAtom(sender_ISD_Code)
  const [RecISDCode, setRecISDCode] = useAtom(receiver_ISD_Code)
  const [, fetchKenyaCodes] = useAtom(fetchkenyaCountryCodesAtom)
  const [updatedSenderSect] = useAtom(updatedSenderTabsAtom)
  const [updatedReceiverSect] = useAtom(updatedReceiverSectAtom)
  const [, setBookingIDAtom] = useAtom(BookingIDAtom)
  const [, setSenderFlags] = useAtom(senderFlagsAtom)
  const [, setReciverFlags] = useAtom(receiverFlagsAtom)
  const [modal, setModal] = useAtom(modalAtom)
  const [, setStickerTo] = useAtom(stickerToAtom)
  const [, setStickerRange] = useAtom(stickerRangeAtom)
  const [enableBookingHistory] = useAtom(enabelBookingHistoryAtom)
  const setLoader = useSetAtom(globalLoaderAtom)
  const [BookingExpense, setBookingExpense] = useState(0)
  const [removeCrossing, setRemoveCrossing] = useState(false)

  const [showMpesa, setShowMpesa] = useState(false)
  const lastCnsngnInput = useRef(null)

  const visibleInputIds = useMemo(() => {
    const inputConfig = [
      {
        id: iid.cCartageRemark,
        customCondition: () => IsCartageRemark && !RemoveCartageremark,
      },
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
      { id: iid.additionalChrg, customCondition: () => cargoSettingFilterData?.[0]?.IsConvCharge === 1 && !IsConvCharge },
      { id: IsConvCharge ? iid.bookCargo : iid.additionalChrg },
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
    if (loginData) {
      const obj = {
        intCompanyID,
        intBranchID,
        intUserID,
      }
      getCargoSettingFilterData(obj)
    }
  }, [loginData])
  useEffect(() => {
    const fetchBookingDetails = async (data) => {
      setLoader(true)
      const res = await GetRequestCachedV3(urls.bookingCommonConfig, data, true, API_CACHE_DURATION)
      if (res.status === 'Success') {
        setCmpnyTax(res.Data.Table?.[0] || {})
        setBankAccountDetailData(res.Data.Table1 || [])
        setBranchCreditLimit(res.Data.Table2?.[0] || {})
        setCargoBalance(res.Data.Table2?.[0]?.CargoBalance || 0)
        const filteredData = res.Data.Table3?.filter((val) => ![2, 8].includes(val.ModeID))
        setMethodOfPaymentData(filteredData)
        setSelectedMethod(filteredData?.[0])
        setIdProofList(res.Data.Table4)
        setRateIncrease(res.Data.Table5?.[0] || {})
        const initialModalData = getmodalData(res.Data.Table4)
        setModalData(initialModalData)
      }
      setLoader(false)
    }
    if (intCompanyID && intBranchID) {
      fetchBookingDetails({ CompanyID: intCompanyID, BranchID: intBranchID })
    }
  }, [intCompanyID, intBranchID])

  useEffect(() => {
    if (kenyaISDCodes.length) {
      setSendISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
      setRecISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
    }
  }, [kenyaISDCodes])
  useEffect(() => {
    if (DefaultCurrencyID === 2) {
      fetchKenyaCodes({ intBranchID: 0 })
    }else if ([DRA_TRANSPORT_NEPAL].includes(intCompanyID)) {
      setSendISDCode({ id: 0, name: '+977' })
      setRecISDCode({ id: 0, name: '+977' })
    } else {
      setSendISDCode({ id: 0, name: '+91' })
      setRecISDCode({ id: 0, name: '+91' })
    }
  }, [DefaultCurrencyID])
  useEffect(() => {
    const calculatedRemoveSenderGSTINEwayBill = IsServiceTax === 0 && RemoveSenderGSTIN === 1 && RemoveEwayBillNo === 1 ? 1 : 0
    setSenderFlags({
      RemoveSenderGSTINEwayBill: calculatedRemoveSenderGSTINEwayBill,
      RemoveSenderID,
      IsRemoveSenderOtherInfo,
      RemoveBillInfo,
      RemoveHomePickup,
      DefaultCurrencyID,
      intCompanyID,
    })
  }, [
    IsServiceTax,
    RemoveSenderGSTIN,
    RemoveEwayBillNo,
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
      IsRemoveReceiverOtherInfo,
      RemoveHomeDelivery,
      DefaultCurrencyID,
      intCompanyID,
    })
  }, [RemoveReceiverGSTIN, IsRemoveReceiverOtherInfo, RemoveHomeDelivery, DefaultCurrencyID, intCompanyID])
  useEffect(() => {
    if (roleRights?.length !== 0) {
      if (roleRights?.Table?.[0]?.BookingRightsID == 1) {
        const obj = roleRights?.Table.filter((val) => val.BookingRightsID == 1)?.[0] || {}
        const payTypeData = paymentModes.filter((val) => obj[val.roleRightsId] === 1 && (IsOnAccount || val.typeId !== 5))
        if (!isEmpty(getPolicyData)) {
          if (getPolicyData?.Table?.[0]?.IsPolicyEnabled === 1) {
            const obj1 = getPolicyData?.Table?.[0] || {}
            const obj2 = getPolicyData?.Table1?.[0] || {}
            let paymentData = payTypeData.filter(
              (val) => (obj1[val.isActive] === 1 || obj1[val.isActive2] === 1) && (obj2[val.isActive] == 1 || obj2[val.isActive2] === 1)
            )
            setPaymentTypes(paymentData)
            if (paymentData?.length > 0) {
              const data = paymentData?.find((val) => val.typeId === DefaultPaymentType)
              if (paymentData.some((item) => selBookingType?.typeId === item.typeId)) {
              } else if (data) {
                if (isEmpty(BookedPnrData)) {
                  if (intCompanyID !== STA_COMPANY_ID) updateBookingType(handlePaymentMode(DefaultPaymentType))
                } else updateBookingType(handlePaymentMode(8))
              } else {
                updateBookingType(paymentData?.[0])
              }
            } else {
              if (isEmpty(BookedPnrData)) updateBookingType({})
              // handleAlert("Payment Type Not Enabled For This branch", iid.destcity)
            }
          } else {
            const obj1 = strtCityList?.filter((item) => item?.CityID === strtCity?.CityID)?.[0] || {}
            const obj2 = destCityList?.filter((val) => val.CityID === destCity?.CityID)?.[0] || {}
            let paymentData = payTypeData.filter(
              (val) => (obj1[val.isActive] === 1 || obj1[val.isActive2] === 1) && (obj2[val.isActive] == 1 || obj2[val.isActive2] === 1)
            )
            setPaymentTypes(paymentData || [])
            if (paymentData?.length > 0) {
              const data = paymentData?.filter((val) => val.typeId == DefaultPaymentType)
              if (data?.length > 0) {
                if (isEmpty(BookedPnrData)) updateBookingType(handlePaymentMode(DefaultPaymentType))
                else updateBookingType(handlePaymentMode(8))
              } else {
                updateBookingType(paymentData?.[0])
              }
            } else {
              updateBookingType({})
              // handleAlert("Payment Type Not Enabled For This City", iid.destcity)
            }
          }
        }
      } else {
        setPaymentTypes([])
        updateBookingType({})
      }
    }
  }, [roleRights, getPolicyData, destBrnch, strtCity])
  useEffect(() => {
    if (Object.keys(rateWisePriceData).length) {
      if (typeId === paytypes.FOC) {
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
      Object.values(rateWisePriceData).map((dataObj, index) => {
        let { data, Type, data2, wtCharge, unit } = dataObj
        wtCharge = +wtCharge
        unit = +unit
        switch (Type) {
          case 1:
          case 3:
          case 4: {
            const [otherCharges = {}] = data2
            const { BookingCharge, OptHamaliCharge, DocumentCharge, PickupCharge, DropoffCharge, PickupCartage, DropoffCartage } =
              otherCharges
            Hamalic += +BookingCharge
            OpHamalic += +OptHamaliCharge
            if (intCompanyID !== 6763 || index === 0) {
              docCharge += +DocumentCharge
            }
            PickupChgc += +PickupCharge
            DropoffChgc += +DropoffCharge
            CartageDelc += DropoffCartage
            Cartagec += PickupCartage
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
      const totalFreight = consignmntData.reduce((acc, { freight }) => acc + +freight, 0)
      if (rateWisePriceData?.[0]?.data2?.[0]?.PickupChargeTypeID === 4) {
        PickupChgc = 0
        const pickchargeList = rateWisePriceData?.[0]?.data3 || []
        const pickupCharge = pickchargeList?.find(
          (charge) => charge.RangeMin <= totalFreight && charge.RangeMax >= totalFreight && charge.Type === 'P'
        )
        if (pickupCharge) {
          PickupChgc = (totalFreight * pickupCharge.Charge) / 100
        }
      }
      if (rateWisePriceData?.[0]?.data2?.[0]?.DropoffChargeTypeID === 4) {
        DropoffChgc = 0
        const pickchargeList = rateWisePriceData?.[0]?.data3 || []
        const dropOffCharge = pickchargeList?.find(
          (charge) => charge.RangeMin <= totalFreight && charge.RangeMax >= totalFreight && charge.Type === 'D'
        )
        if (dropOffCharge) {
          DropoffChgc = (totalFreight * dropOffCharge.Charge) / 100
        }
      }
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
          } else {
            hardcodeDvalue = firstUnitCharge
          }
          // if ([2,4,7,9].includes(typeId)) {
          //   hardcodeDvalue += 50
          // }
        }
        docCharge = hardcodeDvalue
      }
      if (intCompanyID === STA_COMPANY_ID && [2534, 11126].includes(ConsignmentSubTypeID)) {
        docCharge = 200
      }
      if ([JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID)) {
        Hamalic = 0
        docCharge = 0
        if (totalFreight > 60) {
          const totalunit = consignmntData.reduce((acc, { unit }) => acc + +unit, 0)
          Hamalic = 10 * totalunit
          if ([paytypes.PAID, paytypes.PAID_MANUAL, paytypes.SELF].includes(typeId)) {
            docCharge = 10
          } else {
            docCharge = 20
          }
        }
      }
      if (branchConfiguration?.EnableToPayExCharges) {
        if ([2, 4, 7, 9].includes(typeId)) {
          OpHamalic += 50
        } else {
          OpHamalic = 0
        }
      }
      if (intCompanyID === GT_COMPANY_ID || ParentCompanyID === GT_COMPANY_ID) {
        docCharge = 10
      }
      if (removeCrossing) {
        Cartagec = 0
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
    let isFtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'FTL')
    let isPtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
    if (isFtlPresent?.length > 0 || isPtlPresent?.length > 0) {
      setShowPtlFtlCheck(true)
    } else {
      setShowPtlFtlCheck(false)
    }
  }, [cnsgnmntTypes])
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
  const handlePaymentMode = (id) => {
    if (UseToPayAsCOD === 1) {
      return getPaymentModeV2(id)
    } else {
      return getPaymentMode(id)
    }
  }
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
    if (intCompanyID === STA_COMPANY_ID) {
      if (selBookingType?.typeId !== 3) {
        if (!priceSectionData?.valuation) {
          handleAlert(`Valuation can not be 0`, iid.valuation)
          return false
        }
        if (!priceSectionData?.doc_fee) {
          handleAlert(`Document Fee can not be 0`, iid.docFee)
          return false
        }
      }
    }
    if (IsEmptyUnit) {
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
    if ([RAJESH_TRANSPORT].includes(intCompanyID) && !billAmount) {
      setSenderSectContent(updatedSenderSect.findIndex((a) => a.id == 3))
      handleAlert('Please enter Bill amount', iid.billAmount)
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
    if (
      totalGoodsValue > billAmount &&
      DefaultCurrencyID !== 2 &&
      updatedSenderSect.some((a) => a.id == 3) &&
      ![HANS_COMPANY_ID, GT_COMPANY_ID, RAJESH_TRANSPORT].includes(intCompanyID)
    ) {
      if (!billAmount) {
        setSenderSectContent(updatedSenderSect.findIndex((a) => a.id == 3))
        handleAlert('Please enter Bill amount', iid.billAmount)
        return false
      } else {
        handleAlert('Goods value can not be greater then Bill amount. Please refine Bill amount.', iid.billAmount)
        return false
      }
    }
    if (branchConfiguration?.IsSenderIDProof && !(senderIdImage instanceof File)) {
      handleAlert('Sender ID Proof Mandatory..!')
      return false
    } else if (branchConfiguration?.IsPhotoIDProofCompulsory && !(senderImage instanceof File)) {
      handleAlert('Sender Photo Mandatory..!')
      return false
    } else if (isEmpty(destCity)) {
      handleAlert(error.DESTINATION_CITY, iid.destcity)
      return false
    } else if (isEmpty(destBrnch)) {
      handleAlert(error.DESTINATION_BRANCH, iid.destbranch)
      return false
    } else if (isManualLr && manualLR.length === 0) {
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
      handleAlert(error.SENDER_PARTY, iid.sendName)
      return false
    } else if (!consigneeCheck && !recMobNo && (IsRecvNoCompulsory || typeId === paytypes.COD)) {
      handleAlert(error.RECEIVER_MOBILE, iid.recMobNo)
      return false
    } else if (!consigneeCheck && isNull(recName)) {
      handleAlert(error.RECEIVER_NAME, iid.recName)
      return false
    } else if (consigneeCheck && isEmpty(slctdRcvrParty)) {
      handleAlert(error.RECEIVER_PARTY, iid.recName)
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
    } else if (companySettings?.HasFoCApproval && typeId === paytypes.FOC && focApprovers.length === 0) {
      handleAlert('Please Add FOC Approval Authority', iid.focApprovSelect)
      return false
    } else if (companySettings?.HasFoCApproval && isFocInvalid(selBookingType, focApproverUser, focApprovers)) {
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
    if (selBookingType?.typeId === 3) {
      return true
    } else {
      if (IsServiceTax === 1 && strtBrnch?.CargoHasSTax === 1 && HasStax == 1 && isRCM == false) {
        if (priceSectionData.gross_amount >= cmpnyTax.MinTaxAmount) {
          if (priceSectionData.gst < 1 || priceSectionData.gst == undefined) {
            return handleAlert('GST Amount Can not be 0')
          }
        } else {
          return true
        }
      } else if (IsServiceTax === 1 && strtBrnch?.CargoHasSTax === 1 && HasStax == 0 && consignmntData?.length === 1) {
        if (priceSectionData.gst == 0 || priceSectionData.gst == undefined) {
          return true
        } else if (HasStax === 0 && priceSectionData.gst !== 0) {
          return true
        } else {
          return handleAlert('GST Amount Should be 0 for Selected Consignment')
        }
      }
    }

    return true
  }

  const isFocInvalid = (selBookingType, focApproverUser, focApprovers) => {
    if (Array.isArray(focApprovers) && focApprovers.length > 0 && selBookingType?.typeId === 3) {
      if (!focApproverUser) {
        return true
      }
    }
    return false
  }
  const callRFC = (rowData, slctdRowIndex) => {
    let intToCityID = destCity?.CityID || 0,
      intIsExpress = 0
    const { slctdCnsgnmntType = {}, wt_actual = 0, unit = 0 } = rowData
    const { ConsignmentSubTypeID: intConsignmentID = 0, IsKgKm = 1, BillingUnit = 0 } = slctdCnsgnmntType
    const wtCharge = calNupdateWtCharge(rowData, slctdRowIndex)
    const IsCorporateParty = slctdSndParty?.PartyID ? slctdSndParty?.IsCorporateParty || 0 : slctdRcvrParty?.IsCorporateParty || 0
    const rfcNewData = CargoGetRateForConsignmentV2
    let bU = BillingUnit
    let strConsignmentSubType, strGoodsvalue, strQuantities, weightCharge
    strConsignmentSubType = strGoodsvalue = strQuantities = weightCharge = ''
    const updatedConsignmntData = consignmntData.map((item, index) => (index === slctdRowIndex ? rowData : item))
    updatedConsignmntData.map((consignmentItem, index) => {
      if (Object.keys(consignmentItem?.slctdCnsgnmntType || {}).length != 0) {
        if (index + 1 === consignmntData.length) {
          strConsignmentSubType += consignmentItem.slctdCnsgnmntType.ConsignmentSubTypeID
          strGoodsvalue += consignmentItem.goods_value
          strQuantities += consignmentItem.unit
          if (index === slctdRowIndex) {
            weightCharge += wtCharge
          } else {
            weightCharge += consignmentItem.wt_charge
          }
        } else {
          strConsignmentSubType += consignmentItem.slctdCnsgnmntType.ConsignmentSubTypeID + ','
          strGoodsvalue += consignmentItem.goods_value + ','
          strQuantities += consignmentItem.unit + ','
          if (index === slctdRowIndex) {
            weightCharge += wtCharge + ','
          } else {
            weightCharge += consignmentItem.wt_charge + ','
          }
        }
      }
    })

    rfcNewData.CompanyID = intCompanyID
    rfcNewData.ConsignmentID = intConsignmentID
    rfcNewData.SourceCityID = intBranchCityID
    rfcNewData.DestinationCityID = intToCityID
    rfcNewData.Units = unit
    rfcNewData.Weight = wtCharge
    rfcNewData.ServiceType = 2
    rfcNewData.IsPartySender = slctdSndParty?.PartyID || 0
    rfcNewData.ActWeight = wt_actual
    rfcNewData.PaymentTypeID = typeId
    rfcNewData.IsExpress = intIsExpress
    rfcNewData.ChargeTypeID = slctdCnsgnmntType.BillingUnit
    rfcNewData.ConsignmentSubType = strConsignmentSubType
    rfcNewData.Goodsvalue = strGoodsvalue + '^' + weightCharge
    rfcNewData.Quantities = strQuantities
    rfcNewData.BranchID = intBranchID
    rfcNewData.DestinationBranchID = destBrnch?.BranchID
    rfcNewData.ReceiverPartyID = slctdRcvrParty?.PartyID || 0
    if (loginData?.intCompanyID == destBrnch?.CompanyID) {
      rfcNewData.BookingType = 1
    } else if (loginData?.intCompanyID != destBrnch?.CompanyID && loginData?.intCompanyID == getOwnCompany?.ParentCompanyID) {
      rfcNewData.BookingType = 1
    } else if (loginData?.intCompanyID != destBrnch?.CompanyID && ParentCompanyID == destBrnch?.CompanyID) {
      rfcNewData.BookingType = 2
    }
    if (ParentCompanyID === 10 && IsSharedChildCompany === 0 && IsKgKm === 1) {
      bU = UNIT_BILLED
    }
    getRateFunction({
      data: rfcNewData,
      c: rowData,
      i: slctdRowIndex,
      wtCharge,
      bU,
      distance: cityDistance,
      IsCorporateParty,
      rateIncrease: rateIncrease?.IsDefaultRateIncreasedBy ? rateIncrease?.DefaultRateIncreasePer : 0,
    })
  }

  const validateGSTnUpdatePaidBy = (selBookingType, recGstnNo, senGstnNo, gstnValidationData) => {
    const isValid = gstRegex.test(senGstnNo)
    const isValid2 = gstRegex.test(recGstnNo)
    const isRcv = gstnValidationData?.isRecve || false
    !isRcv ? setIsValidSendGST(isValid) : setIsValidRecGST(isValid2)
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
        val = alphaNumericSpaceFilter(val)
        setSendName(val)
        break
      case 'recName':
        val = alphaNumericSpaceFilter(val)
        setRecName(val)
        break
      case 'senCNnST':
        setSenCNnST(val)
        break
      case 'recCNnST':
        setRecCNnST(val)
        break
      case 'senIdProof':
        val = alphaNumericSpaceFilter(val)
        ModalDataL.send = { ...ModalDataL.send, IdProof: val }
        setSenIdProof(val)
        break
      case 'recIdProof':
        val = alphaNumericSpaceFilter(val)
        ModalDataL.rec = { ...ModalDataL.rec, IdProof: val }
        setRecIdProof(val)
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
      default:
        break
    }
    setModalData(ModalDataL)
    return
  }
  function getPrevId({
    iid,
    selectedMethod,
    IsReferenceIDDisable,
    RemoveReferenceID,
    IsAccountNoDisable,
    RemoveAccountnumber,
    RemovePaymentMode,
    paytypes,
    typeId,
    IsPaymentModeDisable,
    showRCM,
    RemoveComment,
    IsCommentRemove,
  }) {
    let prevID = iid.referanceID

    if ([1, 2].includes(selectedMethod?.ModeID) || IsReferenceIDDisable || RemoveReferenceID) {
      if (selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1 || IsAccountNoDisable || RemoveAccountnumber) {
        if (RemovePaymentMode || [paytypes.FOC, paytypes.ON_ACCOUNT, paytypes.ONACCOUNT_MANUAL].includes(typeId) || IsPaymentModeDisable) {
          if (showRCM) {
            prevID = RemoveComment || IsCommentRemove ? iid.cCartageRemark : iid.comment
          } else {
            prevID = 'isRcmCheckBox'
          }
        } else {
          prevID = iid.paymentMethod
        }
      } else {
        prevID = iid.accountNo
      }
    } else {
      prevID = iid.referanceID
    }

    return prevID // return prevID/nextID
  }
  const handleOtpApiCall = (focApproverUser) => {
    if (IsFocOtp) {
      const intConsignmentID = consignmntData[0].slctdCnsgnmntType?.ConsignmentSubTypeID || 0
      const obj = {
        intFromCityID: strtCity.CityID,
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
      setRecIdProof('')
      setReceiverIdImage('')
    } else {
      ModalDataL.send = { ...initialModalData.send }
      setSenIdProof('')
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
  const IDProof = (props) => {
    const { isRecve = false } = props
    const ModalTemp = ModalData[!isRecve ? `send` : `rec`]
    const ModalTempPic = ModalData[!isRecve ? `sendPic` : `recPic`]
    const handleKeydownSId = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.keyCode === 32) {
        e.stopPropagation()
        updateModal(true, ModalTemp.id)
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
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.keyCode === 32) {
        e.preventDefault()
        e.stopPropagation()
        updateModal(true, mdt.imageSource)
      }
      if (e.key === 'Escape') {
        if (branchConfiguration?.IsPhotoIDProofCompulsory && !ModalTempPic?.IdProofFile && !ModalTempPic.isSaved) {
          handleAlert('Sender Photo Mandatory..!', iid.imageUploadcontrol)
          return
        }
        focusElemnt(iid.senderIdControl)
      }
      if (e.key === 'Enter') {
        if (branchConfiguration?.IsPhotoIDProofCompulsory && !ModalTempPic?.IdProofFile && !ModalTempPic.isSaved) {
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
            disabled={IsSenderIDProofDisable}
            type="file"
            defaultvalue={ModalTemp.isSaved ? ModalTemp.IdProofType.IDProof + ' | ' + ModalTemp.IdProof : '-Select-'}
            value={ModalTemp.isSaved ? ModalTemp.IdProofType.IDProof + ' | ' + ModalTemp.IdProof : '-Select-'}
            data={[]}
            actnTxt={`Edit`}
            showActn={ModalTemp.isSaved}
            label={ModalTemp.idProofLabel}
            id={iid.senderIdControl}
            reset={() => handleIdReset()}
            onClick={() => {
              updateModal(true, ModalTemp.id)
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
                onKeyDown={(e) => navigation3(e, 'removeIdimagelink', 'idImageViewLink', () => updateModal(true, ModalTempPic.id))}
                onClick={(e) => {
                  e.preventDefault()
                  updateModal(true, ModalTempPic.id)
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
            <div
              // htmlFor="upload-photo1"
              onClick={() => {
                updateModal(true, mdt.imageSource)
              }}
            >
              <DropDown
                id={iid.imageUploadcontrol}
                disabled={IsSenderIDProofDisable}
                listenClick={false}
                type="file"
                defaultvalue={ModalTempPic.isSaved ? ModalTempPic.PicFile : '-Select-'}
                data={[]}
                label={ModalTempPic.label}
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
            <LineInputV2
              id={iid.billNumber}
              label={getbillnoLabel()}
              width="11%"
              type="text"
              name="bill_no_input"
              value={billNo}
              onBlur={(e) => setBillNo(e.target.value)}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation4(e, iid.BillDate, `sender-tab-${senderSectContent - 1}`)}
              disabled={IsBillNoDisable}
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
              value={billDate}
              dateChange={(date) => {
                setBillDate(date)
                setTimeout(() => {
                  focusElemnt(iid.billAmount)
                }, 0)
              }}
              statusChecked={IsBillNoDisable}
            />
          </div>
        </Item>
        <Item sx={{ width: '25%' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInputV2
              disabled={IsBillNoDisable}
              id={iid.billAmount}
              label={getbillAmountLabel()}
              width="11%"
              type="text"
              name="S_code"
              value={billAmount}
              filter={floatFilter}
              onBlur={(e) => setBillAmount(e.target.value)}
              sx={{ margin: '8px', width: '100%' }}
              onKeyDown={(e) => navigation4(e, IsParty && AllowPartyBooking ? iid.consigneeCheck : iid.recMobNo, iid.billNumber)}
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
              disabled={IsHomePickUpDisable}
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
              disabled={IsHomePickUpDisable}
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
              disabled={IsHomeDeliveryDisable}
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
              disabled={IsHomeDeliveryDisable}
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

  const saveGSTN = (gst) => {
    if (gst.data.Status === 'Active') {
      if (gst.isRecve) {
        if (1 + +receiverSectContent < updatedReceiverSect.length) setReceiverSectContent((a) => a + 1)
        else focusElemnt(iid.consignmentType + '0')
        setRecGstnNo(gst.GSTN)
        if (intCompanyID === RAJESH_TRANSPORT) {
          setRecName(gst.data.Tradename || gst.data.CompanyName)
        }
      } else {
        if (intCompanyID === RAJESH_TRANSPORT) {
          setSendName(gst.data.Tradename || gst.data.CompanyName)
        }
        setSenGstnNo(gst.GSTN)
        if (RemoveEwayBillNo) {
          if (1 + +senderSectContent < updatedSenderSect.length) {
            setSenderSectContent((a) => a + 1)
          } else {
            if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
            else focusElemnt(iid.recMobNo)
          }
        } else {
          focusElemnt(iid.eWayBillNo)
        }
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

  const disbaleSTACoverPacket = (id) => {
    const [
      {
        slctdCnsgnmntType: { ConsignmentSubTypeID },
      },
    ] = consignmntData
    if (intCompanyID !== STA_COMPANY_ID) {
      return false
    } else if ([STA_COVER_C_ID, STA_PACKET_C_ID].includes(ConsignmentSubTypeID) && ['CCBrkup_pckp', 'CCBrkup_cmsn'].includes(id)) {
      return true
    }
  }
  const getPriceSectUI = () => {
    return priceSection.map((data, i, { length }) => {
      const { label, type = 'text', id, readOnly = false } = { ...data }
      const lastIndex = i === length - 1
      const disableCrossing = id === 'CCBrkup_pckp' && removeCrossing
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
                      disabled={intCompanyID === STA_COMPANY_ID}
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
              disabled={readOnly || typeId === 3 || disableCrossing}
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
  const createValidationBookingObj = () => {
    let PickupBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcBranch?.BranchID : 0
    let DropOffBranchID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destBranch?.BranchID : 0
    let PickupCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.srcCity?.CityID : 0
    let DropOffCityID = isFTLbooking && ftlDeatils !== null ? ftlDeatils?.destCity?.CityID : 0
    let IsFTLOrPTL =
      consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'PTL' ? 1 : consignmntData?.[0]?.slctdCnsgnmntType?.SubType === 'FTL' ? 2 : 0
    return getbookingData(
      IsRateIncludeAllCharge,
      strtCity,
      strtBrnch,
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
      rateIncrease,
      paymentResponsible
    )
  }
  const bookFunction = (data) => {
    let bookingData = createValidationBookingObj()
    bookingData = { ...bookingData, ...data, BookingExpense: +BookingExpense || 0 }
    if (senderIdImage instanceof File) {
      uploadToS3(senderIdImage, '1').then((res) => {
        bookingData.IDProofImageName = res
        if (senderImage instanceof File) {
          uploadToS3(senderImage, '2').then((res1) => {
            bookingData.IDProofImageName = res
            bookingData.SenderImageName = res1
            bookingSave(bookingData, onClose)
          })
        } else {
          bookingSave(bookingData, onClose)
        }
      })
    } else if (senderImage instanceof File) {
      uploadToS3(senderImage, 'senderPerson').then((res) => {
        bookingData.SenderImageName = res
        bookingSave(bookingData, onClose)
      })
    } else {
      bookingSave(bookingData, onClose)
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
      strtCity,
      strtBrnch,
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
      bookingValidationObj: createValidationBookingObj(),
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
        <BookingConfirm
          data={data}
          loginData={loginData}
          updateModal={data.noAction}
          showQr={IsBookingDeliveryWithQR}
          disabledQr={[2, 3, 4, 5, 7, 9, 10].includes(typeId)}
        />
        {showMpesa ? <BookingConfirmMpesa data={data} updateModal={setShowMpesa} /> : <></>}
      </>
    )
  }
  const bookAction = (data) => {
    bookFunction(data)
  }
  const refundAction = (data) => {
    console.log(data) //later refund integration
  }
  const ShowPickupAddres = () => {
    const data = {
      recentAddressList: getRecentSearches(),
      savedAddressList: savedPickupList(),
      setAddress: setPickupAddressObj,
      address: pickupAddressObj,
      mobno: sendMobNo,
      isd: '+91',
      pickupAddress: true,
      getcurrentLocation,
      saveAction: () => savePickupAddress(pickupAddressObj),
      handleAlert: handleAlert,
      phoneMaxLength: MobileNoULimit,
      originLatLong: [strtBrnch?.BranchLat, strtBrnch?.BranchLong],
      originPlace: strtBrnch?.BranchName,
    }
    return <AddressPopup data={data} updateModal={updateModal} />
  }
  const ShowDeliveryAddress = () => {
    const data = {
      recentAddressList: getRecentSearches(),
      savedAddressList: savedDeliveryList(),
      setAddress: setDeliveryAddressObj,
      address: deliveryAddressObj,
      mobno: recMobNo,
      isd: '+91',
      pickupAddress: false,
      getcurrentLocation,
      saveAction: () => savedeliveryAddress(deliveryAddressObj),
      handleAlert: handleAlert,
      phoneMaxLength: MobileNoULimit,
      isDeliver: true,
      originLatLong: [destBrnch?.BranchLat, destBrnch?.BranchLong],
      originPlace: destBrnch?.BranchName,
    }
    return <AddressPopup data={data} updateModal={updateModal} />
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
      otherMessage: 'Do you want to take a print',
      buttonId1: '',
      buttonId2: '',
      yesDefault: SetDefaultYesOnPrint, // [5702, 6064].includes(intCompanyID),
      yesAction: () => {
        bookingPrint()
        updateModal()
      },
      noAction: () => window.location.reload(false),
    }
    return <SuccessPopUp data={data} updateModal={updateModal} />
  }
  const showStickerPopup = () => {
    const CargoHasSticker = branchConfiguration?.CargoHasSticker || 0
    if (CargoHasSticker === 1 && searchParams.get('view') !== 'Offline Booking') {
      setModal('reprintStickerConfirmation')
    } else {
      setTimeout(() => {
        window.location.reload(false)
      }, 0)
    }
  }
  const bookingPrint = () => {
    const BookingID = cargoBookingResponse?.Data?.Table[0]?.BookingID
    if (sessionStorage.getItem('DeviceID')) {
      if (companySettings?.StickerCopiesType === 2) {
        const totalUnits = cargoBookingResponse?.Data?.Table[0].Items || 1
        setStickerTo(totalUnits)
        setStickerRange(totalUnits)
      }
      const data = {
        BookingID: BookingID,
        UserID: intUserID,
        BranchID: intBranchID,
        CompanyID: intCompanyID,
      }
      setBookingIDAtom(BookingID)
      downloadTextFile(data, 'BookingID_')
      showStickerPopup()
    } else {
      rePrintCargoBooking({
        intBookingID: BookingID,
        intBranchID: intBranchID,
        intUserID: intUserID,
        strLRNO: '',
        intmode: 0,
      })
    }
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
        updateConsignmentData(slctdRowIndex, 'MinimumWeightCharge', MinimumWeightCharge)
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
    const wieghtObj = {
      CompanyID: loginData?.intCompanyID,
      ConsignmentTypeID: data.ConsignmentSubTypeID,
    }
    getWeightChrg(wieghtObj, index)
    const { DefaultMOPId = 0 } = data
    const slctdMethodOfPckgType = methodOfPckgTypes.find(({ MOPID }) => MOPID == DefaultMOPId)
    if (isFTLbooking && (data?.SubType !== 'FTL' || data?.SubType !== 'PTL') && ftlDeatils !== null) {
      setFTLbooking(false)
      setFtlDeatils(null)
    }
    const { DisallowMultipleCons = 0, PaidOnly = 0 } = data
    if (consignmntData.length > 1 && DisallowMultipleCons === 1) {
      updateConsignmentRowData(index, newConsignmentRowData)
      handleAlert('Selected consignment can not be booked with multiple consignment')
    } else {
      let goodsValue = 0
      if (companySettings.IsMinimumGoodsValue && index === 0) {
        goodsValue = companySettings.MinGoodsValue
      }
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

  const ShowIdProofPopup = () => {
    if (!ModalData) return null

    const data = {
      headTxt: 'Sender ID Proof',
      idProofList,
      modal: ModalData.send,
      DisablePhotoIDUpload: branchConfiguration?.DisablePhotoIDUpload,
    }

    const methods = {
      onClose: updateModal,

      onIdTypeChange: (val) => updateModalData(ModalData, setModalData, val, 'send', 'IdProofType'),

      onIdNumberChange: (val) => updateModalData(ModalData, setModalData, val, 'send', 'IdProof'),

      onFileChange: (file) => {
        setSenderIdImage(file); 
        updateModalData(ModalData, setModalData, file, 'send', 'IdProofFile')},

      onSave: () => {
        updateModalData(ModalData, setModalData, true, 'send', 'isSaved')
        updateModal()
        focusElemnt(iid.senderIdControl)
      },
    }

    return <BookingIdProofModalUI data={data} methods={methods} />
  }

  const ValidateUnitAndFreightTotal = (val, index, key, isF = false) => {
    let totalWt = updateObjArrayAtSpfcInd(consignmntData, index, key, val).reduce((p, c) => p + parseFloat(c[key] || 0), 0)
    return isF ? totalWt.toFixed(2) : totalWt
  }
  const getAllowedFareChangePercValue = (rate, limitOnFareChangePerc) => {
    return (rate * limitOnFareChangePerc) / 100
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
    setSenGstnNo('')
    if (intCompanyID !== TULSI_TRAVEL && intCompanyID !== SAMAY_TRAVEL && intCompanyID !== 1) {
      ResetConsignment()
    }
  }
  const weightChargeChange = async (e, index, row) => {
    const val = +e.target.value
    const { wt_charge2 = 0, slctdCnsgnmntType = {} } = row
    const { SubType = '', ConsignmentSubTypeID = 0 } = slctdCnsgnmntType
    if (intCompanyID === STA_COMPANY_ID) {
      if (val > 3 && ConsignmentSubTypeID === STA_PACKET_C_ID) {
        return handleAlert('Weight charge should be maximum 3 kg for ' + SubType, e.target.id)
      }
      if (val > 1 && ConsignmentSubTypeID === STA_COVER_C_ID) {
        return handleAlert('Weight charge should be maximum 1 kg for ' + SubType, e.target.id)
      }
      if (val < 100 && ConsignmentSubTypeID === STA_TWO_WHEELER_C_ID) {
        return handleAlert('Weight charge should be minimum 100 kg for ' + SubType, e.target.id)
      }
    }
    if (val < wt_charge2 && IsWeightChargeIncrease === 1) {
      return handleAlert('Charged Weight Should Not Be Less Than Calculated Weight', iid.weightCharged + index)
    } else {
      updateConsignmentData(index, 'wt_charge', val)
      updateConsignmentData(index, 'inputWeight', val)
      updateConsignmentData(index, 'weightType', 2)
      setTimeout(() => {
        const res = calNupdateWtCharge({ ...row, wt_charge: val, inputWeight: val, weightType: 2 }, index)
        e.target.value = res
        hndlCnsgnmntSectChange(e, index, 'wt_charge')
      }, 0)
    }
  }
  const hndlCnsgnmntSectChange = async (e, index, key, currentValue) => {
    const currentConsignment = consignmntData[index]
    const DisallowFareReduction = roleRightsData?.DisallowFareReduction
    const rate2 = currentConsignment.rate2
    const { slctdCnsgnmntType = {}, unit } = currentConsignment || {}
    const { BillingUnit = 0, IsKgKm = 0, ConsignmentSubTypeID = 0, SubType = '' } = slctdCnsgnmntType
    const val = key === 'description' ? e.target.value : +e.target.value
    let offset = 0
    //Change for FTL & PTL functionality starts here
    let isFtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'FTL')
    let isPtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
    if (key === 'unit' && isPtlPresent?.length > 0 && SubType !== 'FTL') {
      if (companySettings?.IsForcePTL === 1 && val >= companySettings?.MinPTLUnits) {
        if (!isFTLbooking && ftlDeatils === null) {
          setFTLbooking(!isFTLbooking)
          updateModal(true, 'FTLBookingModal')
        } else if (isFTLbooking && ftlDeatils !== null) {
          if (SubType !== 'PTL') {
            let consType = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
            let DefaultMOPName = 'PTL'
            const selectdMethodOfPckgType = methodOfPckgTypes?.filter((item) => item?.MOPName === DefaultMOPName)
            if (selectdMethodOfPckgType) {
              updateConsignmentRowData(0, {
                ...consignmntData[0],
                slctdCnsgnmntType: consType?.[0],
                slctdMethodOfPckgType: selectdMethodOfPckgType?.[0],
              })
            } else {
              updateConsignmentRowData(0, { ...consignmntData[0], slctdCnsgnmntType: consType?.[0] })
            }
          }
        }
      }
    }
    if (key === 'wt_actual') {
      if (intCompanyID === RAJESH_TRANSPORT) {
        if (!val) {
          handleAlert('Weight cannot be zero', iid.weightActual + 0)
          return
        }
      }
      if (SubType === 'FTL' && val < companySettings?.FTLMinActWeight && val !== 0) {
        handleAlert(`Your Order Is Below The Minimum FTL Weight ( ${companySettings?.FTLMinActWeight} Kg)`, iid.weightActual + 0)
        return
      }
      if (SubType === 'FTL' && val > companySettings?.FTLMinActWeight && val !== 0 && !isFTLbooking && ftlDeatils === null) {
        setFTLbooking(!isFTLbooking)
        updateModal(true, 'FTLBookingModal')
      }
      if (
        isFtlPresent?.length > 0 &&
        companySettings?.IsForceFTL === 1 &&
        val >= companySettings?.FTLMinActWeight &&
        val !== 0 &&
        SubType !== 'FTL'
      ) {
        //convert to FTL
        let consType = cnsgnmntTypes?.filter((val) => val?.SubType === 'FTL')
        let DefaultMOPName = 'FTL'
        const selectdMethodOfPckgType = methodOfPckgTypes?.filter((item) => item?.MOPName === DefaultMOPName)
        if (selectdMethodOfPckgType) {
          updateConsignmentRowData(0, {
            ...consignmntData[0],
            slctdCnsgnmntType: consType?.[0],
            slctdMethodOfPckgType: selectdMethodOfPckgType?.[0],
          })
        } else {
          updateConsignmentRowData(0, { ...consignmntData[0], slctdCnsgnmntType: consType?.[0] })
        }
        if (!isFTLbooking && ftlDeatils === null) {
          setFTLbooking(!isFTLbooking)
          updateModal(true, 'FTLBookingModal')
        }
      } else if (isPtlPresent?.length > 0 && val >= companySettings?.MinPTLWeight && val < companySettings?.FTLMinActWeight) {
        //force to PTL
        if (SubType === 'FTL') {
          handleAlert(`Your Order Is Below The Minimum FTL Weight ( ${companySettings?.FTLMinActWeight} Kg)`)
          return
        } else {
          let consType = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
          let DefaultMOPName = 'PTL'
          const selectdMethodOfPckgType = methodOfPckgTypes?.filter((item) => item?.MOPName === DefaultMOPName)
          if (selectdMethodOfPckgType) {
            updateConsignmentRowData(0, {
              ...consignmntData[0],
              slctdCnsgnmntType: consType?.[0],
              slctdMethodOfPckgType: selectdMethodOfPckgType?.[0],
            })
          } else {
            updateConsignmentRowData(0, { ...consignmntData[0], slctdCnsgnmntType: consType?.[0] })
          }
          if (!isFTLbooking && ftlDeatils === null) {
            setFTLbooking(!isFTLbooking)
            updateModal(true, 'FTLBookingModal')
          }
        }
      }
    }
    //Change for FTL & PTL functionality ends here
    if (['unit', 'wt_actual'].includes(key)) {
      updateConsignmentData(index, 'weightType', 1)
    }
    if (key === 'goods_value2') {
      updateConsignmentData(index, 'goods_value2', val)
    }
    if (['unit', 'freight'].includes(key) && companySettings?.IsLimitOnUnitAndFreight) {
      const totalCnt = ValidateUnitAndFreightTotal(val, index, key, key == `freight`)
      if (key == 'unit' && totalCnt > companySettings?.NoOfUnits)
        return handleAlert('Total unit should be less than ' + companySettings?.NoOfUnits, iid.unit + index)
      if (key == 'freight' && totalCnt > companySettings?.NoOfFreight)
        return handleAlert('Total freight should be less than ' + companySettings?.NoOfFreight, iid.unit + index)
    }
    const maxAllowed = unit * 40
    const validTypes = [STA_HOUSEHOLD_C_ID, STA_PARCEL_C_ID]
    if (intCompanyID === STA_COMPANY_ID) {
      if (key == 'wt_actual') {
        const maxAllowed = unit * 40
        const validTypes = [STA_HOUSEHOLD_C_ID, STA_PARCEL_C_ID]
        if (val > 3 && ConsignmentSubTypeID === STA_PACKET_C_ID) {
          return handleAlert('Weight charge should be maximum 3 kg for ' + SubType, e.target.id)
        }
        if (val > 1 && ConsignmentSubTypeID === STA_COVER_C_ID) {
          return handleAlert('Weight charge should be maximum 1 kg for ' + SubType, e.target.id)
        }

        if (val < 100 && ConsignmentSubTypeID === STA_TWO_WHEELER_C_ID) {
          return handleAlert('Weight charge should be minimum 100 kg for ' + SubType, e.target.id)
        }
        if (val > maxAllowed && validTypes.includes(ConsignmentSubTypeID)) {
          return handleAlert(`For ${unit} Unit allowed Max Weight ${maxAllowed} KG.`, e.target.id)
        }
      }

      // if (key == 'goods_value') {
      //   if (val > 500 && [STA_COVER_C_ID, STA_PACKET_C_ID].includes(ConsignmentSubTypeID)) {
      //     return handleAlert(`Maximum goods value for this consignment is 500`, iid.goodsValue + 0)
      //   }
      //   if (val < 100 && [STA_COVER_C_ID, STA_PACKET_C_ID].includes(ConsignmentSubTypeID)) {
      //     return handleAlert(`Minumum goods value for this consignment is 100`, iid.goodsValue + 0)
      //   }
      // }
    }

    if ([`unit`, `wt_actual`].includes(key)) calNupdateWtCharge({ ...currentConsignment, [key]: val }, index)
    if (key === 'rate') {
      calNupdateWtCharge({ ...currentConsignment, [key]: val }, index, true)
      if (IsAdmin !== 1 || intCompanyID === STA_COMPANY_ID) {
        // Ensure condition applies only for non-admins
        if (DisallowFareReduction === 1) {
          // Prevent reduction: currentConsignment.freight2 cannot be less than val
          if (val < rate2) {
            return handleAlert(`Fare reduction is not allowed. The value cannot be less than rate (${rate2})`, iid.rate + index)
          } else {
            updateConsignmentData(index, 'inputRate', val)
          }
        } else {
          updateConsignmentData(index, 'inputRate', val)
        }
      } else {
        updateConsignmentData(index, 'inputRate', val)
      }
    }
    if (key == `freight`) {
      let diff = 0
      if (currentConsignment.freight2) {
        diff = currentConsignment.freight2 > val ? currentConsignment.freight2 - val : val - currentConsignment.freight2
      }

      const LimitOnFareChange = roleRightsData?.LimitOnFareChange
      const LimitOnFareChangePer = roleRightsData?.LimitOnFareChangePer
      // New check added
      const isFareAmountLimit = LimitOnFareChange > LimitOnFareChangePer

      if (IsAdmin != 1) {
        if (DisallowFareReduction === 1) {
          if (val < currentConsignment.freight2) {
            return handleAlert(
              `Fare reduction is not allowed. The value cannot be less than the freight (${currentConsignment.freight2})`,
              iid.freight + index
            )
          }
        } else if (diff > 0) {
          if (AllowFareChange === 0) {
            //0 for NO_RIGHTS disabled
            return handleAlert(' InsufficientRights: Fare change is not allowed for this user', iid.freight + index)
          } else if (AllowFareChange == 1 && common.selBookingType?.typeId != 3) {
            //1 for LIMITED_RIGHTS
            if (intCompanyID === STA_COMPANY_ID) {
              if ((isFareAmountLimit && diff > LimitOnFareChange) || (isFareAmountLimit && val < currentConsignment.freight2)) {
                return handleAlert(
                  'Limited Rights: Fare change allowed range is ₹' + LimitOnFareChange + ' more than calculated Fare',
                  iid.freight + index
                )
              } else if (
                (!isFareAmountLimit && diff > getAllowedFareChangePercValue(currentConsignment.freight2, LimitOnFareChangePer)) ||
                (!isFareAmountLimit && val < currentConsignment.freight2)
              ) {
                return handleAlert(
                  'Limited Rights: Fare change allowed range is ' + LimitOnFareChangePer + '% more than calculated Fare',
                  iid.freight + index
                )
              } else if (common.selBookingType?.typeId != 3) {
                //todo party rate master thing needs to be added
                //todo derive a condition to check STA company;
              }
            } else if (intCompanyID != STA_COMPANY_ID) {
              if (isFareAmountLimit && diff > LimitOnFareChange) {
                return handleAlert(
                  'Limited Rights: Fare change allowed range is ₹' + LimitOnFareChange + ' more or less than calculated Fare',
                  iid.freight + index
                )
              } else if (!isFareAmountLimit && diff > getAllowedFareChangePercValue(currentConsignment.freight2, LimitOnFareChangePer)) {
                return handleAlert(
                  'Limited Rights: Fare change allowed range is ' + LimitOnFareChangePer + '% more or less than calculated Fare',
                  iid.freight + index
                )
              } else if (common.selBookingType?.typeId != 3) {
                //todo party rate master thing needs to be added
                //todo derive a condition to check STA company;
              }
            }
          }
        }
      }

      let bU = BillingUnit
      let IsSharedChildCompany = 0
      const branchPermisson = companyBookingPermission?.Table1.filter(
        (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
      )
      if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany

      if (ParentCompanyID === 10 && IsSharedChildCompany === 0 && IsKgKm === 1) {
        bU = UNIT_BILLED
      }
      if (rateIncrease?.IsDefaultRateIncreasedBy && val > rateIncrease.DefaultRateIncreaseAmt) {
        const allFreights = consignmntData.map((a) => parseFloat(a.freight) || 0)
        const proportionalArr2 = splitProportionally(allFreights, rateIncrease?.DefaultRateIncreaseAmt || 0)
        offset = proportionalArr2[index]
      }
      let newRate = 0
      if (bU == WEIGHT_BILLED) {
        if (consignmntData[index].wt_charge > 0) {
          newRate = (val - offset) / consignmntData[index].wt_charge
        }
      } else {
        if (consignmntData[index].unit > 0) {
          newRate = (val - offset) / consignmntData[index].unit
        }
      }
      newRate = Number.isInteger(newRate) ? newRate : newRate.toFixed(2)
      updateConsignmentData(index, 'rate', newRate)
      //if (newRate !== rate2) updateConsignmentData(index, 'inputRate', newRate)
    }

    updateConsignmentData(index, key, offset ? val - offset : val)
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
    // if (key == 'coll_cartage' && intCompanyID === STA_COMPANY_ID) {
    //   if (+e.target.value + +priceSectionData.del_cartage > priceSectionData.freight * 2) {
    //     return handleAlert('Pickup and delivery cartage should not be greater than twice the freight')
    //   }
    //   updatePriceSectData(`CCBrkup_pckp`, +e.target.value)
    //   updatePriceSectData(key, +e.target.value)
    // } else if (key == 'coll_cartage' && companySettings?.HasCartageBreakup) return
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
  const updatePaymentTypes = () => {
    const bkgRights = (roleRights?.Table || []).find(({ BookingRightsName }) => BookingRightsName.toLowerCase() == booking.toLowerCase())
    const strtCityWithPRights = strtCityList.find((city) => strtCity.CityID == city.CityID)
    const destCityWithPRights = destCityList.find((city) => destCity.CityID == city.CityID)
    if (bkgRights && strtCityWithPRights && destCityWithPRights) {
      // setPaymentTypes(pymntTypes)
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
    const { IsCityPairRate = 0 } = slctdCnsgnmntType || {}
    const { MOPName } = slctdMethodOfPckgType
    const disableFrieght = typeId === 3 || ![1, 2].includes(AllowFareChange)
    const showAddRemove = IsMultipleConsignment === 1 && DisallowMultipleCons !== 1
    const cc = [...cnsgnmntSection]
    cc[2].disabled = cc[2].disabled || !IsMOPEditable
    cc[4].disabled = cc[4].disabled || (intCompanyID === STA_COMPANY_ID && !vauationCheck)
    cc[6].disabled = cc[6].disabled || IsVolumetricWeight !== 1
    cc[8].disabled = cc[8].disabled || disableFrieght || (IsCityPairRate && STA_COMPANY_ID === intCompanyID)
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
              data={partyConsingment.length ? partyConsingment : cnsgnmntTypes || []}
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
                if (data.ConsignmentSubTypeID !== slctdCnsgnmntType?.ConsignmentSubTypeID) {
                  handleConsignmentSelect(data, i, row)
                }
              }}
              autoFocus={i > 0 && lastIndex}
              nextId={nextID(activeField, c.id, i)}
              prevId={
                i === 0
                  ? IsRecCityAndStateRemove === 1 || IsRecCityAndStateDisable
                    ? 'recName'
                    : updatedReceiverSect.length
                      ? 'receiver-tab-0'
                      : iid.recAddress
                  : activeField[activeField.length - 1] + (i - 1)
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
                onBlur={(e) => {
                  hndlCnsgnmntSectChange(e, i, 'goods_value')
                  hndlCnsgnmntSectChange(e, i, 'goods_value2')
                }}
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
                onBlur={(e) => {
                  hndlCnsgnmntSectChange(e, i, 'wt_actual', row)
                }}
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
                onBlur={(e) => weightChargeChange(e, i, row)}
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
                onBlur={(e) => (r.disabled ? () => {} : hndlCnsgnmntSectChange(e, i, 'rate'))}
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
              <LineInputV3
                id={f.id + i}
                type="text"
                name="freight"
                value={getReverseFreight(consignmntData, i, priceSectionData, IsRateIncludeAllCharge, rateIncrease) || row.freight}
                filter={getFloat}
                onBlur={f.disabled ? () => {} : (e) => hndlCnsgnmntSectChange(e, i, 'freight', row.freight)}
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
    if (destCity?.CityID) {
      setTimeout(() => {
        getBranchList(loginData, destCity.CityID, 2, true, API_CACHE_DURATION)
        const obj = {
          intPartyID: 0,
          intCompanyID: loginData.intCompanyID,
          strPartyName: '',
          strContactPerson: '',
          intCityID: destCity.CityID,
          intIsCreditParty: 0,
          intIsActive: 1,
          intIsDeleted: 0,
        }
        getPartyList(obj, true, true, 24 * 60 * 60 * 1000)
        setRecCNnST(destCity.CityName + `, ${destCity.StateName}`)
        const distanceApiData = {
          FromCityID: strtCity.CityID,
          ToCityID: destCity.CityID,
        }
        if (strtCity.CityID && destCity.CityID) getCityDistance(distanceApiData, true, 24 * 60 * 60 * 1000)
      }, 0)
      if (intCompanyID === HANS_COMPANY_ID) {
        const payload = {
          intCompanyID: intCompanyID,
          intFromCityID: strtCity.CityID,
          intToCityID: destCity.CityID,
        }
        GetRequest(urls.getCargoRateInquiry, payload)
          .then((res) => {
            const removeCrossing = !res?.Data?.Table?.[0]?.CrossingsWithShortCode
            setRemoveCrossing(removeCrossing)
            if (removeCrossing) {
              updatePriceSectData('CCBrkup_pckp', 0)
            }
          })
          .catch(() => {
            console.log('Error fetching rate inquiry')
          })
      }
    }
  }, [destCity])
  useEffect(() => {
    if (destCity?.CityID && strtBrnch?.BranchID && destBrnch?.BranchID) {
      const policyObj = {
        CompanyID: loginData?.intCompanyID,
        FromBranchID: strtBrnch?.BranchID,
        ToCityID: destCity?.CityID,
        ToBranchID: destBrnch?.BranchID,
        ToStateID: destCity?.StateID,
      }
      getPolicies(policyObj)
    }
  }, [destCity?.CityID, destBrnch?.BranchID, strtBrnch?.BranchID])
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

  useEffect(() => {
    if (cityList.length > 0) {
      const sC = cityList?.find(({ CityID }) => CityID == intBranchCityID)
      if (sC) {
        updateStrtCity(sC)
        if (!isScUpdated) {
          setSenCNnST(destCity.CityName + `, ${destCity.StateName}`)
          setIsScUpdated(true)
        }
        setSenCNnST(sC.CityName + `, ${sC.StateName}`)
      }
    }
  }, [cityList, intBranchCityID])

  useEffect(() => {
    if (brnchList.length > 0) {
      updateStrtBrnch(brnchList.find(({ BranchID }) => BranchID == intBranchID) || {})
      updateBrnchList(brnchList, 1)
    }
  }, [brnchList, intBranchID])

  useEffect(() => {
    if (!isEmpty(loginData)) {
      const obj = {
        intPartyID: 0,
        intCompanyID: loginData.intCompanyID,
        strPartyName: '',
        strContactPerson: '',
        intCityID: loginData.intBranchCityID,
        intIsCreditParty: 0,
        intIsActive: 1,
        intIsDeleted: 0,
      }
      getPartyList(obj)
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
      getGstConfig({ CompanyID: intCompanyID, PaymentType: '1' })
    }
  }, [loginData])

  useEffect(() => {
    if (strtCity?.CityID && destCity?.CityID && roleRights && companySettings) updatePaymentTypes()
  }, [
    strtCityList,
    destCityList,
    roleRights,
    companySettings,
    strtCity?.CityID,
    destCity?.CityID,
    consignerCheck,
    slctdSndParty?.PartyID,
    common.selBookingType,
  ])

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
    if (common.selBookingType && strtCity?.CityID && destCity?.CityID) {
      const handler = setTimeout(() => {
        consignmntData.forEach((rowData, index) => {
          if (!isEmpty(rowData.slctdCnsgnmntType) && destBrnch?.BranchID) {
            callRFC(rowData, index)
          }
        })
      }, 500)
      return () => clearTimeout(handler)
    }
  }, [
    JSON.stringify(
      consignmntData.map(({ slctdCnsgnmntType, unit, wt_actual, wt_charge, goods_value, inputRate }) => ({
        slctdCnsgnmntType,
        unit,
        wt_actual,
        wt_charge,
        goods_value,
        inputRate,
      }))
    ),
    common.selBookingType,
    strtCity?.CityID,
    destCity?.CityID,
    slctdSndParty?.PartyID,
    consignerCheck,
    cityDistance,
    destBrnch?.BranchID,
  ])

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
      const taxableFreight = consignmntData.reduce((acc, curr) => {
        return acc + (curr.slctdCnsgnmntType?.HasStax ? curr.freight : 0)
      }, 0)
      const [taxgst, taxableAmount, totalAmount] = bookingGST(
        gstConfig,
        priceSectionData,
        taxableFreight,
        cmpnyTax,
        companySettings?.FreightCartageOptHamali
      )
      setTaxableAmount(taxableAmount)
      if (
        isRCM ||
        companySettings?.IsServiceTax == 0 ||
        strtBrnch?.CargoHasSTax == 0 ||
        (consignmntData?.[0]?.slctdCnsgnmntType.HasStax === 0 && consignmntData?.length === 1)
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

  function cf(x) {
    //convert to float
    var floatValue = +x
    return floatValue
  }
  useEffect(() => {
    if (!isEmpty(BookedPnrData)) {
      setSendName(BookedPnrData.pnrCustomerName)
      setSendMobNo(BookedPnrData.pnrCustomerMobileNo)
      setSendMailId(BookedPnrData.pnrCustomerEmailID)
      setRecName(BookedPnrData.pnrCustomerName)
      setRecMobNo(BookedPnrData.pnrCustomerMobileNo)
      setRecMailId(BookedPnrData.pnrCustomerEmailID)
      updateDestCity(cityList?.find(({ CityID }) => CityID == BookedPnrData.pnrToCityID) || {})
    }
  }, [BookedPnrData])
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
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'b') {
        event.preventDefault()
        focusElemnt(iid.bookCargo)
      }
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'c') {
        event.preventDefault()
        focusElemnt(iid.consignmentType + 0)
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => {
      document.removeEventListener('keydown', handleShortcut)
    }
  }, [])
  const VolumetricRef = useRef(null)
  useEffect(() => {
    if (VolumetricRef && VolumetricRef.current && `vlmtrcWtUi` === modalType) {
      setTimeout(() => {
        focusElemnt(`wt_vlm_len`)
      }, 200)
    }
  }, [VolumetricRef, modalType])
  useEffect(() => {
    if (destBrnchList.length && ParentCompanyID > 0 && !isEmpty(companyBookingPermission) && !isEmpty(companySettings)) {
      const branchPermisson = companyBookingPermission?.Table1.filter(
        (el) => el.ParentCompanyID === ParentCompanyID && el.ChildCompanyID === intCompanyID
      )
      const HasOwnBookingRestricted = companySettings?.HasOwnBookingRestricted
      let filteredBranches = destBrnchList.filter((brnch) => brnch.CargoHasDelivery === 1)
      let IsSharedChildCompany = 0
      if (HasOwnBookingRestricted === 1) {
        filteredBranches = filteredBranches.filter((brnch) => brnch.CompanyID !== intCompanyID)
      }
      if (ParentCompanyID === 10) {
        if (branchPermisson.length) IsSharedChildCompany = branchPermisson[0].IsSharedChildCompany
        if (IsSharedChildCompany === 0) {
          filteredBranches = filteredBranches.filter((brnch) => brnch.CargoHasDelivery_GT === 1)
        } else if (IsSharedChildCompany === 1) {
          filteredBranches = filteredBranches.filter((brnch) => brnch.IsOwnChildCompanyDel_GT === 1)
        }
      }
      if (filteredBranches.length) {
        if (selectedNearestBranch == '') {
          if (intCompanyID !== STA_COMPANY_ID) updateDestBrnch(filteredBranches[0])
        } else {
          const branch = destBrnchList.filter((brnch) => brnch.BranchID === selectedNearestBranch?.BranchID)
          updateDestBrnch(branch?.[0])
        }
      }
      setDestinationBranchList(filteredBranches)
      if (!filteredBranches.length) {
        setPaymentTypes([])
        updateBookingType({})
      }
    } else {
      if (!destBrnchList.length) {
        setPaymentTypes([])
        updateBookingType({})
      }
      setDestinationBranchList(destBrnchList)
    }
  }, [JSON.stringify(destBrnchList)])
  const blockedDestCityPaymentKeys = [
    'IsCOD',
    'IsCODOld',
    'IsFOC',
    'IsFOCOld',
    'IsPaid',
    'IsPaidOld',
    'IsToPay',
    'IsToPayOld',
    'OnAcc',
    'OnAccOld',
  ]

  useEffect(() => {
    if (cityList.length && destCityList.length) {
      const activeDestCityIds = new Set(
        destCityList.filter((city) => blockedDestCityPaymentKeys.some((key) => city?.[key] === 1)).map(({ CityID }) => CityID)
      )
      const destCities = cityList.filter(({ CityID }) => intBranchCityID !== CityID && activeDestCityIds.has(CityID)) || []
      setDestCityList(destCities)
      if (destCities.length) {
        if (intCompanyID !== STA_COMPANY_ID) updateDestCity(destCities[0])
      }
    }
  }, [cityList, destCityList])
  useEffect(() => {
    if (selectedNearestBranch !== '') {
      if (selectedNearestBranch?.CityID === destCity?.CityID) {
        const branch = destBrnchList.filter((brnch) => brnch.BranchID === selectedNearestBranch?.BranchID)
        updateDestBrnch(branch?.[0])
      } else {
        updateDestCity(cityList?.find(({ CityID }) => CityID == selectedNearestBranch.CityID) || {})
      }
    }
  }, [selectedNearestBranch])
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
      if (receiverSavedData.ReceiverGSTN) setRecGstnNo(receiverSavedData.ReceiverGSTN)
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
    let isPtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
    if (companySettings?.IsForcePTL === 1 && isPtlPresent?.length > 0 && currConsignment?.slctdCnsgnmntType?.SubType !== 'FTL') {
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
    if (IsRateIncludeAllCharge && totalFreight) totalFreight = totalFreight - getOtherCharges(priceSectionData)
    if (rateIncrease?.IsDefaultRateIncreasedBy) {
      totalFreight = totalFreight + (rateIncrease?.DefaultRateIncreaseAmt || 0)
    }
    updatePriceSectData('freight', totalFreight)
  }, [JSON.stringify(consignmntData.map((a) => a.freight)), priceSectionData.doc_fee, priceSectionData.hamali, IsRateIncludeAllCharge])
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
  const getpartyConsignment = async (PartyID) => {
    const data = { CompanyID: intCompanyID, PartyID }
    const response = await GetRequestCachedV3(urls.getCargoPartywiseConsignmentTypes, data, true, API_CACHE_DURATION)
    setPartyConsignment(response?.Data?.Table.map((a) => ({ SubType: a.ConsignmentType, ...a })) || [])
  }
  useEffect(() => {
    if ((intCompanyID === 1 || intCompanyID === RAJESH_TRANSPORT) && slctdSndParty?.PartyID) {
      getpartyConsignment(slctdSndParty?.PartyID)
    }
  }, [slctdSndParty])

  const closeEwaybillPopup = () => {
    saveEwayBill([])
    if (ewflag === 1) {
      focusElemnt(iid.destcity)
    }
  }
  const saveEwayBill = (list) => {
    const [fistEwaybill = {}] = list || []
    const {
      FromTrdName = '',
      ToTrdName = '',
      FromGstin = '',
      ToGstin = '',
      FromAddresss,
      FromPlace,
      FromState,
      FromPincode,
      ToAddress,
      ToPlace,
      ToState,
      ToPincode,
      InvoiceNo,
      InvoiceDate,
      InvoiceAmount,
    } = fistEwaybill
    const hasValue = (value) => value !== undefined && value !== null && value !== ''
    if (hasValue(FromTrdName)) setSendName(FromTrdName)
    if (hasValue(ToTrdName)) setRecName(ToTrdName)
    if (hasValue(FromGstin)) {
      setSenGstnNo(FromGstin)
      setIsValidSendGST(true)
    }
    if (hasValue(ToGstin)) {
      setRecGstnNo(ToGstin)
      setIsValidRecGST(true)
    } 
    if (hasValue(InvoiceNo)) setBillNo(InvoiceNo)
    if (hasValue(InvoiceAmount)) setBillAmount(InvoiceAmount)
    if (InvoiceDate) {
      setBillDate(moment(InvoiceDate, 'DD/MM/YYYY'))
    }
    const senderAddress = []
    if (FromAddresss) senderAddress.push(FromAddresss)
    if (FromPlace) senderAddress.push(FromPlace)
    if (FromState) senderAddress.push(FromState)
    if (FromPincode) senderAddress.push(FromPincode)
    const senderAddressJoined = senderAddress.join(', ')

    if (senderAddressJoined) setSenCNnST(senderAddressJoined)
    const receiverAddress = []
    if (ToAddress) receiverAddress.push(ToAddress)
    if (ToPlace) receiverAddress.push(ToPlace)
    if (ToState) receiverAddress.push(ToState)
    if (ToPincode) receiverAddress.push(ToPincode)
    const receiverAddressJoined = receiverAddress.join(', ')
    if (receiverAddressJoined) setRecCNnST(receiverAddressJoined)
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
        const nextFocusId =
          RemoveSenderGSTIN === 0 && RemoveEwayBillNo === 0
            ? SenderfocusIDS[updatedSenderSect[0].id]
            : RemoveSenderGSTIN === 1 && RemoveEwayBillNo === 1
              ? iid.consigneeCheck
              : SenderfocusIDS[updatedSenderSect[0].id]
        navigation2(e, nextFocusId, HasNoBeforeName ? iid.sendMobNo : iid.sendName)
      } else {
        // if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
        // else focusElemnt(iid.recMobNo)
        if (AllowPartyBooking && IsParty) {
          navigation2(e, iid.consigneeCheck, iid.sendName)
        } else {
          focusElemnt(iid.recMobNo)
        }
      }
    }
  }
  const handleKeyDownReceiverCity = (e) => {
    if (ewflag && ewayBillNoList.length && 1 + +receiverSectContent < updatedReceiverSect.length) {
      setSenderSectContent((a) => a + 1)
    } else {
      if (updatedReceiverSect.length) {
        setReceiverSectContent(0)
        navigation2(e, receiverfocusIDS[updatedReceiverSect[0].id], HasNoBeforeName ? iid.recMobNo : iid.recName)
      } else {
        if (e.key === 'Escape') {
          focusElemnt(HasNoBeforeName ? iid.recMobNo : iid.recName)
        } else {
          clickElement(iid.consignmentType + '0')
        }
      }
    }
  }
  const handlePartySelect = (party, isRcv) => {
    if (isRcv) {
      setConsigneeCheck(true)
      setTimeout(() => {
        focusElemnt(iid.recName)
      }, 0)
    } else {
      setConsignerCheck(true)
      setTimeout(() => {
        focusElemnt(iid.sendName)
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
      if ([RAJ_SHILA, STA_COMPANY_ID].includes(intCompanyID)) {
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
  const captureCallback = (file) => {
    setOpenCamera(false)
    updateImageDisplay(file, props.modalType ? 'senPic' : 'senPic')
  }
  const ImageSource = () => {
    return (
      <ImageOptionPopup
        updateModal={updateModal}
        onCaptureClick={onCaptureClick}
        onUploadClick={onUploadClick}
        DisablePhotoIDUpload={branchConfiguration?.DisablePhotoIDUpload}
      />
    )
  }
  const Cameradata = {}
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
  const closeFtlBkngModal = () => {
    if (isFTLbooking) {
      if (ftlDeatils !== null) {
        updateModal(false)
      } else if (ftlDeatils === null) {
        setFTLbooking(!isFTLbooking)
        updateModal(false)
      }
    }
  }
  const handleCitySelect = (city) => {
    if (city?.CityID === destCity?.CityID) {
      return
    }
    if (intCompanyID === STA_COMPANY_ID && consignmntData?.[0]?.slctdCnsgnmntType?.ConsignmentSubTypeID === STA_TWO_WHEELER_C_ID) {
      const IsCorporateParty = slctdSndParty?.PartyID ? slctdSndParty?.IsCorporateParty || 0 : slctdRcvrParty?.IsCorporateParty || 0
      if (IsCorporateParty !== 1) {
        updateConsignmentData(0, `inputRate`, 0)
      }
    }
    if (intCompanyID === STA_COMPANY_ID) {
      consignmntData.map((_, index) => {
        updateConsignmentData(index, `inputRate`, 0)
      })
    }
    updateDestCity(city)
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
                type={SEL_STARTING_CITY}
                //  field="compulsory"
                defaultvalue={strtCity?.CityName || ''}
                data={cityList || []}
                width="100%"
                searchPlaceholder={'Search Starting City'}
                label={`Starting City`}
                disabled
                tabIndex="2"
                // typeOf={1}
                // isObjArr = {true}
                // dataKey = {`CityName`}
                // idKey = {`CityID`}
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
              {
                // loginData.intCompanyID === 406 &&
                (companySettings?.HasFTLBooking === 1 || companySettings?.HasPTLBooking === 1) && showPtlFtlCheck && (
                  <Box display="flex" flexDirection="column" sx={{ justifyContent: 'center', alignItems: 'center' }}>
                    <FormControlLabel
                      value="end"
                      sx={{ '& .MuiTypography-root': { backgroundColor: 'transparent !important' } }}
                      style={{ padding: '0px', margin: '0px' }}
                      control={
                        <Checkbox
                          id="isFTLbookinghCheckBox"
                          checked={isFTLbooking}
                          onChange={() => {
                            setFTLbooking(!isFTLbooking)
                            if (!isFTLbooking) {
                              updateModal(true, 'FTLBookingModal')
                            } else {
                              window.location.reload()
                            }
                          }}
                          style={{ padding: '0px 5px' }}
                        />
                      }
                      label={'PTL/FTL'}
                      labelPlacement="end"
                    />

                    {/* Conditionally render the link when the checkbox is checked and ftlDetails is not null */}
                    {isFTLbooking && ftlDeatils !== null && (
                      <Typography
                        variant="body2"
                        onClick={() => {
                          updateModal(true, 'FTLBookingModal')
                        }}
                        sx={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer', mt: 1 }}
                      >
                        Edit PTL/FTL
                      </Typography>
                    )}
                  </Box>
                )
              }
            </Item>
            <Item sx={{ width: '50%', paddingBottom: '0px', position: 'relative' }}>
              <DropDownOA
                type={SEL_STARTING_BRANCH}
                label={'Starting Branch'}
                defaultvalue={strtBrnch?.BranchName || ''}
                data={strtBrnchList || []}
                width="100%"
                searchPlaceholder={'Search Starting Branch'}
                disabled
                tabIndex="3"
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
                        Balance: <span style={{ color: +cargoBalance < 0 ? 'green' : 'red' }}>{-1 * (cargoBalance || 0)}</span>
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
                //type={SEL_DESTINATION_CITY}
                label={'Destination City'}
                data={destCitiesList}
                defaultvalue={destCitiesList?.length > 0 && destCity ? destCity?.CityName : ''}
                width="100%"
                searchPlaceholder={'Search Destination City'}
                typeOf={1}
                isObjArr={true}
                dataKey={`CityName`}
                idKey={`CityID`}
                id={iid.destcity}
                tabIndex="4"
                nextId={iid.destbranch}
                prevId={iid.activityType}
                disabled={false}
                onSelect={handleCitySelect}
              />
            </Item>
            <Item sx={{ width: '100%' }}>
              <DropDownOA
                type={SEL_BOOKING_TYPE}
                // defaultvalue={handlePaymentMode(companySettings?.DefaultPaymentType)?.name || ''}
                defaultvalue={(paymentTypes?.length > 0 && selBookingType?.name) || ' '}
                data={
                  (paymentTypes || [])
                    .map((item) => {
                      if (UseToPayAsCOD === 1) {
                        if (item.typeId === 2) return { ...item, name: 'COD' }
                        if (item.typeId === 7) return { ...item, name: 'COD(MANUAL)' }
                        if (item.typeId === 9) return { ...item, name: 'COD(DDDV)' }
                      }
                      return item
                    })
                    .filter((item) => !(UseToPayAsCOD === 1 && item.typeId === 4)) // Remove original COD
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
                nextId={isManualLr ? iid.manualLR : IsParty && AllowPartyBooking ? iid.consignerCheck : iid.sendMobNo}
                prevId={iid.destcity}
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
              <Box style={{ width: '86%', flexGrow: 1, position: 'relative' }}>
                <DropDownOA
                  type={SEL_DESTINATION_BRANCH}
                  label={'Destination Branch'}
                  data={destinationBranchList}
                  width="100%"
                  searchPlaceholder={'Search Destination Branch'}
                  typeOf={2}
                  defaultvalue={(destinationBranchList?.length > 0 && destBrnch?.BranchName) || ''}
                  value={destBrnch?.BranchName || ''}
                  isObjArr={true}
                  dataKey={`BranchName`}
                  idKey={`BranchID`}
                  tabIndex="6"
                  id={iid.destbranch}
                  nextId={iid.bkgType}
                  prevId="bookingTypeInput"
                  disabled={false}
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
              <Box style={{ position: 'relative' }}>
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
            {intCompanyID === RAJESH_TRANSPORT ? (
              <></>
            ) : (
              <Item sx={{ width: '50%', paddingBottom: '0px' }}>
                <div className={'input--wrapper'} style={{ width: '100%' }}>
                  <LineInputV2
                    disabled={!isManualLr}
                    label={requiredLabelTxt(`Manual LR`)}
                    type="text"
                    name="manualLR"
                    value={manualLR}
                    onBlur={(e) => inputChange(e, iid.manualLR, setManualLR)}
                    // onChange={(e)=>handleChange(e,"manualLr")}
                    // filter={manualLr}
                    id={iid.manualLR}
                    onKeyDown={(e) => navigation1(e, iid.consignerCheck, iid.destbranch)}
                  />
                </div>
              </Item>
            )}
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
            {IsParty === 1 && AllowPartyBooking ? (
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
                  onKeyDown={(e) => navigation1(e, iid.sendMobNo, isManualLr ? iid.manualLR : iid.destbranch)}
                  disabled={!AllowPartyBooking}
                />
                <label htmlFor={iid.consignerCheck} style={{ fontSize: '13px', cursor: 'pointer' }}>
                  Consigner
                </label>
                {PartyResponsibilityCheck && consignerCheck && consigneeCheck ? (
                  <FormControlLabel
                    value="1"
                    control={
                      <Radio
                        checked={paymentResponsible === 1}
                        onChange={(e) => setPaymentResponsible(+e.target.value)}
                        name="paymentResponsible"
                      />
                    }
                    label="Liable to pay"
                  />
                ) : (
                  <></>
                )}
              </Box>
            ) : (
              <></>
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
            {IsParty === 1 && AllowPartyBooking ? (
              <Box display={'flex'} alignItems={'center'} gap={'10px'} marginRight={'15px'} marginLeft={'5px'}>
                <Checkbox
                  id={iid.consigneeCheck}
                  checked={consigneeCheck}
                  sx={{ padding: '0', borderRadius: '0', '&.Mui-disabled': { border: 'none !important' } }}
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
                  onKeyDown={(e) => navigation1(e, iid.recMobNo, iid.sendName)}
                  disabled={!AllowPartyBooking}
                />
                <label htmlFor={iid.consigneeCheck} style={{ fontSize: '13px', cursor: 'pointer' }}>
                  Consignee
                </label>
                {PartyResponsibilityCheck && consignerCheck && consigneeCheck ? (
                  <FormControlLabel
                    value="2"
                    control={
                      <Radio
                        checked={paymentResponsible === 2}
                        onChange={(e) => setPaymentResponsible(+e.target.value)}
                        name="paymentResponsible"
                      />
                    }
                    label="Liable to pay"
                  />
                ) : (
                  <></>
                )}
              </Box>
            ) : (
              <></>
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
              padding: '0% 18px',
              gap: '12px',
            }}
          >
            {!HasNoBeforeName ? (
              <>
                {intCompanyID === RAJESH_TRANSPORT ? (
                  <></>
                ) : (
                  <Box sx={{ width: '15%', minWidth: '130px', display: 'inline-flex', padding: '0% 0px' }}>
                    <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                      <DropDownOA
                        id={`S_code`}
                        label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'NP' : 'ISD'}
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
                )}
                <Box sx={{ width: '33%', flexGrow: 1, display: 'inline-flex', padding: '0% 0px' }}>
                  <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                    <LineInputV2
                      disabled={consignerCheck && !isEmpty(slctdSndParty)}
                      id={iid.sendMobNo}
                      label={requiredLabelTxt(`${consignerCheck ? 'Consignor' : 'Sender'} Mobile No.`, IsSenderNoCompulsory === 1)}
                      type="phone"
                      name="sendMobNo"
                      maxLength={MobileNoULimit}
                      value={consignerCheck ? slctdSndParty?.MobileNo || '' : sendMobNo || ''}
                      filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                      isSuggestion={enableBookingHistory && !ewayBillNoList.length ? (consignerCheck ? 2 : 1) : 0}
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
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(e.target.value, senderPartyList, handlePartySelect)
                        }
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
                      onKeyDown={(e) => navigation1(e, iid.sendName, IsParty && AllowPartyBooking ? iid.consignerCheck : iid.bkgType)}
                    />
                  </div>
                </Box>
              </>
            ) : (
              <></>
            )}

            {!consignerCheck ? (
              <Box sx={{ width: '52%', display: 'inline-flex', padding: '0% 0px' }}>
                <div
                  className={'input--wrapper'}
                  style={{
                    marginRight: '0',
                    marginLeft: '0',
                    width: '100%',
                  }}
                >
                  <LineInputV2
                    disabled={false}
                    id={HasNoBeforeName ? iid.sendMobNo : iid.sendName}
                    label={requiredLabelTxt(`Sender Name`)}
                    type="text"
                    name="sendName"
                    value={sendName || ''}
                    onBlur={(e) => handleChange(e, 'sendName')}
                    filter={alphaNumericSpaceFilter}
                    sx={{ margin: '8px', width: '100%' }}
                    isSuggestion={
                      enableBookingHistory && !ewayBillNoList.length && intCompanyID === ASHWINI_TOURS_AND_TRAVELS
                        ? consignerCheck
                          ? 2
                          : 3
                        : 0
                    }
                    suggestKey="UserDetails"
                    suggestSearchKey="UserName"
                    handleSuggest={(e, val) => {
                      if (consignerCheck) {
                        findAndSelectPartyWithID(val?.PartyID, senderPartyList, handlePartySelect)
                      } else {
                        setSendMobNo(val.MobileNo)
                        setSendName(val?.UserName)
                        setSenGstnNo(val.GSTIN)
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(val.MobileNo, senderPartyList, handlePartySelect)
                        }
                        if (val.EmailID) setSendMailId(val.EmailID)
                      }
                    }}
                    onKeyDown={(e) => {
                      if (HasNoBeforeName) {
                        navigation1(e, iid.sendName, IsParty && AllowPartyBooking ? iid.consignerCheck : iid.bkgType)
                      } else {
                        if (IsSenderCityAndStateRemove) {
                          if (e.key === 'Enter') {
                            handleKeyDownSenderCity(e)
                          } else if (e.key === 'Escape') {
                            focusElemnt(iid.sendMobNo)
                          }
                        } else {
                          navigation1(
                            e,
                            [
                              VISHWA_COMPANY_ID,
                              SANGITAM_TRAVEL,
                              INTERCITY,
                              RAMTOURS,
                              JAISHREE,
                              SHRI_BABU,
                              KHAJURAHO,
                              RAMTTRAVEL_PUNE,
                              NARMADA_TRAVELS,
                              CLASSIC_BUS,
                            ].includes(intCompanyID)
                              ? iid.recMobNo
                              : iid.secAddress,
                            iid.sendMobNo
                          )
                        }
                      }
                    }}
                  />
                </div>
              </Box>
            ) : (
              <Box
                sx={{
                  width: '50%',
                  display: 'inline-flex',
                  padding: '0% 0px',
                  paddingLeft: '0',
                }}
              >
                <Item sx={{ width: '100%', padding: '0px' }}>
                  <DropDownOA
                    key={`select_consigner`}
                    label={'Select Consignor'}
                    data={senderPartyList || []}
                    defaultvalue={slctdSndParty?.MobileNo ? slctdSndParty?.Party : ''}
                    onSelect={(party) => {
                      setSenGstnNo(party.GSTN)
                      setSlctdSndParty(party)
                      ResetConsignment()
                    }}
                    width="100%"
                    searchPlaceholder={'Search Consignor'}
                    isObjArr={true}
                    dataKey={`Party`}
                    idKey={`PartyID`}
                    id={HasNoBeforeName ? iid.sendMobNo : iid.sendName}
                    nextId={
                      HasNoBeforeName
                        ? iid.sendName
                        : [
                              VISHWA_COMPANY_ID,
                              SANGITAM_TRAVEL,
                              INTERCITY,
                              RAMTOURS,
                              JAISHREE,
                              SHRI_BABU,
                              KHAJURAHO,
                              RAMTTRAVEL_PUNE,
                              NARMADA_TRAVELS,
                              CLASSIC_BUS,
                            ].includes(intCompanyID)
                          ? iid.recMobNo
                          : iid.secAddress
                    }
                    prevId={iid.consignerCheck}
                    disabled={false}
                  />
                </Item>
              </Box>
            )}
            {HasNoBeforeName ? (
              <>
                {intCompanyID === RAJESH_TRANSPORT ? (
                  <></>
                ) : (
                  <Box sx={{ width: '15%', minWidth: '130px', display: 'inline-flex', padding: '0% 0px' }}>
                    <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                      <DropDownOA
                        id={`S_code`}
                        label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'NP' : 'ISD'}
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
                )}
                <Box sx={{ width: '33%', flexGrow: 1, display: 'inline-flex', padding: '0% 0px' }}>
                  <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                    <LineInputV2
                      disabled={consignerCheck && !isEmpty(slctdSndParty)}
                      id={iid.sendName}
                      label={requiredLabelTxt(`${consignerCheck ? 'Consignor' : 'Sender'} Mobile No.`, IsSenderNoCompulsory === 1)}
                      type="phone"
                      name="sendMobNo"
                      maxLength={MobileNoULimit}
                      value={consignerCheck ? slctdSndParty?.MobileNo || '' : sendMobNo || ''}
                      filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                      isSuggestion={enableBookingHistory && !ewayBillNoList.length ? (consignerCheck ? 2 : 1) : 0}
                      suggestKey="UserDetails"
                      suggestSearchKey="MobileNo"
                      onBlur={(e) => {
                        if (consignerCheck && !isEmpty(slctdSndParty)) {
                          return
                        }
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
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(e.target.value, senderPartyList, handlePartySelect)
                        }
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
                      onKeyDown={(e) => {
                        if (IsSenderCityAndStateRemove) {
                          if (e.key === 'Enter') {
                            handleKeyDownSenderCity(e)
                          } else if (e.key === 'Escape') {
                            focusElemnt(iid.sendMobNo)
                          }
                        } else {
                          navigation1(
                            e,
                            [
                              VISHWA_COMPANY_ID,
                              SANGITAM_TRAVEL,
                              INTERCITY,
                              RAMTOURS,
                              JAISHREE,
                              SHRI_BABU,
                              KHAJURAHO,
                              RAMTTRAVEL_PUNE,
                              NARMADA_TRAVELS,
                              CLASSIC_BUS,
                            ].includes(intCompanyID)
                              ? iid.recMobNo
                              : iid.secAddress,
                            iid.sendMobNo
                          )
                        }
                      }}
                    />
                  </div>
                </Box>
              </>
            ) : (
              <></>
            )}
          </Box>
        </Item>
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '16px' }}>
          <Box
            sx={{
              flexGrow: 1,
              width: '100%',
              display: 'inline-flex',
              padding: '0% 18px',
              gap: '12px',
            }}
          >
            {!HasNoBeforeName ? (
              <>
                {intCompanyID === RAJESH_TRANSPORT ? (
                  <></>
                ) : (
                  <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
                    <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                      <DropDownOA
                        id={`R_code`}
                        label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'NP' : 'ISD'}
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
                )}
                <Box sx={{ width: '32%', flexGrow: 1, display: 'inline-flex', padding: '0% 0px' }}>
                  <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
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
                      isSuggestion={enableBookingHistory && !ewayBillNoList.length ? (consigneeCheck ? 2 : 1) : 0}
                      suggestKey="UserDetails"
                      suggestSearchKey="MobileNo"
                      onBlur={(e) => {
                        if (consigneeCheck && !isEmpty(slctdRcvrParty)) {
                          return
                        }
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
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(e.target.value, receiverPartyList, handlePartySelect, true)
                        }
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
              </>
            ) : (
              <></>
            )}

            {!consigneeCheck ? (
              <Box sx={{ width: '53%', display: 'inline-flex', padding: '0% 0px' }}>
                <div
                  className={'input--wrapper'}
                  style={{
                    marginRight: '0',
                    marginLeft: '0',
                    width: '100%',
                  }}
                >
                  <LineInputV2
                    disabled={false}
                    id={HasNoBeforeName ? iid.recMobNo : iid.recName}
                    label={requiredLabelTxt(`Receiver Name`)}
                    type="text"
                    name="recName"
                    value={recName}
                    onBlur={(e) => handleChange(e, 'recName')}
                    filter={alphaNumericSpaceFilter}
                    isSuggestion={
                      enableBookingHistory && !ewayBillNoList.length && intCompanyID === ASHWINI_TOURS_AND_TRAVELS
                        ? consigneeCheck
                          ? 2
                          : 3
                        : 0
                    }
                    suggestKey="UserDetails"
                    suggestSearchKey="UserName"
                    handleSuggest={(e, val) => {
                      if (consigneeCheck) {
                        findAndSelectPartyWithID(val?.PartyID, receiverPartyList, handlePartySelect, true)
                      } else {
                        setRecMobNo(val.MobileNo)
                        setRecName(val?.UserName)
                        setRecGstnNo(val.GSTIN)
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(val.MobileNo, receiverPartyList, handlePartySelect, true)
                        }
                        if (val.EmailID) setRecMailId(val.EmailID)
                      }
                    }}
                    sx={{ margin: '8px', width: '100%' }}
                    onKeyDown={(e) => {
                      if (HasNoBeforeName) {
                        navigation1(e, iid.recName, IsParty && AllowPartyBooking ? iid.consigneeCheck : iid.billAmount)
                      } else {
                        if (IsRecCityAndStateRemove) {
                          if (e.key === 'Enter') {
                            handleKeyDownReceiverCity(e)
                          } else if (e.key === 'Escape') {
                            focusElemnt(iid.recMobNo)
                          }
                        } else {
                          navigation1(
                            e,
                            [
                              VISHWA_COMPANY_ID,
                              SANGITAM_TRAVEL,
                              INTERCITY,
                              RAMTOURS,
                              JAISHREE,
                              SHRI_BABU,
                              KHAJURAHO,
                              RAMTTRAVEL_PUNE,
                              NARMADA_TRAVELS,
                              CLASSIC_BUS,
                            ].includes(intCompanyID)
                              ? iid.consignmentType + 0
                              : iid.recAddress,
                            iid.recMobNo
                          )
                        }
                      }
                    }}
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
                    id={HasNoBeforeName ? iid.recMobNo : iid.recName}
                    nextId={
                      [
                        VISHWA_COMPANY_ID,
                        SANGITAM_TRAVEL,
                        INTERCITY,
                        RAMTOURS,
                        JAISHREE,
                        SHRI_BABU,
                        KHAJURAHO,
                        RAMTTRAVEL_PUNE,
                        NARMADA_TRAVELS,
                        CLASSIC_BUS,
                      ].includes(intCompanyID)
                        ? iid.consignmentType + 0
                        : iid.recAddress
                    }
                    prevId={iid.consigneeCheck}
                    disabled={false}
                  />
                </Item>
              </Box>
            )}
            {HasNoBeforeName ? (
              <>
                {intCompanyID === RAJESH_TRANSPORT ? (
                  <></>
                ) : (
                  <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
                    <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                      <DropDownOA
                        id={`R_code`}
                        label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'NP' : 'ISD'}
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
                )}
                <Box sx={{ width: '32%', flexGrow: 1, display: 'inline-flex', padding: '0% 0px' }}>
                  <div className={'input--wrapper'} style={{ marginLeft: '0', width: '100%' }}>
                    <LineInputV2
                      disabled={consigneeCheck && !isEmpty(slctdRcvrParty)}
                      id={iid.recName}
                      label={requiredLabelTxt(
                        `${consigneeCheck ? 'Consignee' : 'Receiver'} Mobile No.`,
                        IsRecvNoCompulsory === 1 || typeId === paytypes.COD
                      )}
                      type="phone"
                      name="recMobNo"
                      value={consigneeCheck ? slctdRcvrParty?.MobileNo || '' : recMobNo}
                      filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                      maxLength={MobileNoULimit}
                      isSuggestion={enableBookingHistory && !ewayBillNoList.length ? (consigneeCheck ? 2 : 1) : 0}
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
                        if (AllowPartyBooking) {
                          findAndSelectPartyWithNumber(e.target.value, receiverPartyList, handlePartySelect, true)
                        }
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
                      onKeyDown={(e) => {
                        if (IsRecCityAndStateRemove) {
                          if (e.key === 'Enter') {
                            handleKeyDownReceiverCity(e)
                          } else if (e.key === 'Escape') {
                            focusElemnt(iid.recMobNo)
                          }
                        } else {
                          navigation1(
                            e,
                            [
                              VISHWA_COMPANY_ID,
                              SANGITAM_TRAVEL,
                              INTERCITY,
                              RAMTOURS,
                              JAISHREE,
                              SHRI_BABU,
                              KHAJURAHO,
                              RAMTTRAVEL_PUNE,
                              NARMADA_TRAVELS,
                              CLASSIC_BUS,
                            ].includes(intCompanyID)
                              ? iid.consignmentType + 0
                              : iid.recAddress,
                            iid.recMobNo
                          )
                        }
                      }}
                    />
                  </div>
                </Box>
              </>
            ) : (
              <></>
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
                {!IsSenderCityAndStateRemove && (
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
                    disabled={IsSenderCityAndStateDisable}
                    onKeyDown={handleKeyDownSenderCity}
                  />
                )}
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
                {!IsRecCityAndStateRemove && (
                  <LineInput
                    id={iid.recAddress}
                    label={`Receiver City & State`}
                    width="11%"
                    type="tel"
                    name="recCNnST"
                    value={recCNnST}
                    disabled={IsRecCityAndStateDisable}
                    onChange={(e) => handleChange(e, 'recCNnST')}
                    sx={{ margin: '8px', width: '100%' }}
                    onKeyDown={handleKeyDownReceiverCity}
                    icon={'chkcirle'}
                  />
                )}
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
                <Tab key={`sender_${index}`} label={reqType.name} {...senderTabIds(index)} />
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
              {reqType.id === 0 && <GSTSec />}
              {reqType.id === 1 && <IDProof />}
              {reqType.id === 2 && <OtherInfo />}
              {reqType.id === 3 && <BillInfo />}
              {reqType.id === 4 && <HomePickup />}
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
              {reqType.id === 0 && <GSTSec isRecve={true} />}
              {reqType.id === 1 && <OtherInfo isRecve={true} />}
              {reqType.id === 2 && <HomeDelvery />}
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
                        IsCartageRemarkDisable ||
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
                      disabled={IsCommentRemove}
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
                    disabled={selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1 || IsAccountNoDisable}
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
                          nextID(visibleInputIds, iid.referanceID, '', IsConvCharge ? iid.bookCargo : iid.additionalChrg),
                          prevID(visibleInputIds, iid.referanceID, '', priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current)
                        )
                      }}
                      disabled={[1, 2].includes(selectedMethod?.ModeID) || IsReferenceIDDisable}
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
              {!IsConvCharge ? (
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
                      disabled={typeId === 3 || IsConvChgDisable}
                      // onKeyDown={(e) => {navigation1(e,iid.bookCargo,[1, 2].includes(selectedMethod?.ModeID) || IsReferenceIDDisable || RemoveReferenceID?selectedMethod?.ModeID === 2 || selectedMethod?.ModeID === 1 || IsAccountNoDisable || RemoveAccountnumber?RemovePaymentMode || [paytypes.FOC, paytypes.ON_ACCOUNT, paytypes.ONACCOUNT_MANUAL].includes(typeId) || IsPaymentModeDisable?showRCM?RemoveComment||IsCommentRemove?iid.cCartageRemark:iid.comment:'isRcmCheckBox':iid.paymentMethod:iid.accountNo:iid.referanceID)}}
                      onKeyDown={(e) => {
                        const prevId = getPrevId({
                          iid,
                          selectedMethod,
                          IsReferenceIDDisable,
                          RemoveReferenceID,
                          IsAccountNoDisable,
                          RemoveAccountnumber,
                          RemovePaymentMode,
                          paytypes,
                          typeId,
                          IsPaymentModeDisable,
                          showRCM,
                          RemoveComment,
                          IsCommentRemove,
                        })

                        navigation1(e, iid.bookCargo, prevId)
                      }}
                      color={true}
                    />
                  </div>
                </Box>
              ) : (
                ''
              )}
              {DefaultCurrencyID === 2 ? (
                <Box sx={{ width: '20%', display: 'inline-flex', padding: '0% 0px' }}>
                  <div
                    className={'input--wrapper'}
                    style={{
                      width: '100%',
                      marginLeft: '0',
                      marginRight: '8px',
                    }}
                  >
                    <LineInputV2
                      id={'bookingExpenseID'}
                      label={'Booking Expense'}
                      type="text"
                      name="bookingExpense_ID"
                      value={BookingExpense || ''}
                      onBlur={(e) => {
                        setBookingExpense(e.target.value)
                      }}
                      sx={{ margin: '8px', width: '100%' }}
                      color={true}
                    />
                  </div>
                </Box>
              ) : (
                <></>
              )}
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
                  disabled={BookinRight?.Allowed !== 1 || !enableBookButton || enableBookingButton}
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
                      IsConvCharge
                        ? visibleInputIds[visibleInputIds.length - 2] || priceSectIds[priceSectIds.length - 1] || lastCnsngnInput.current
                        : iid.additionalChrg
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
      {/* {showModal && [ModalData.rec.id, ModalData.send.id].includes(modalType) && IdProofModalUI(modalType == ModalData.rec.id)} */}
      {showModal && [ModalData.rec.id, ModalData.send.id].includes(modalType) && <ShowIdProofPopup />}
      {showModal && [ModalData.recPic.id, ModalData.sendPic.id].includes(modalType) && (
        <IdImageModalUI
          modalType={modalType == ModalData.recPic.id}
          ModalData={ModalData}
          senderImg={(senderImage) => {
            setSenderImage(senderImage)
          }}
          receiverImg={(receiverImage) => {
            setReceiverImage(receiverImage)
          }}
          modalDataChange={setModalData}
        />
      )}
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
          inputRef={VolumetricRef}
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
          resetPaymentType={() => updateBookingType(handlePaymentMode(DefaultPaymentType))}
        />
      )}
      {showModal && [`focOTP`].includes(modalType) && <ShowFocOtpUi updateModal={updateModal} setFocsSmsOtpValid={setFocsSmsOtpValid} />}
      {showModal && mdt.areYouSureForBooking === modalType && <ShowconfirmPopup />}
      {showModal && mdt.bookingDone === modalType && <ShowBookingSuccess />}
      {showModal && mdt.consignmentAddPopUp === modalType && <ShowConsignmentAddPopUp />}
      {showModal && mdt.consignmentDelPopUp === modalType && <ShowConsignmentDeletePopUp />}
      {showModal && mdt.pickupAddress === modalType ? <ShowPickupAddres /> : ''}
      {showModal && mdt.deliveryAddress === modalType ? <ShowDeliveryAddress /> : ''}
      {showNearestBrnchModal && <NearestBranchModal updateModal={setShowNearBrnchModal} />}
      {showModal && mdt.gstValidationPopup === modalType ? <GstnValidationUI /> : ''}
      {showModal && modalType === mdt.imageSource && <ImageSource />}
      {openCamera && <CameraUi data={Cameradata} captureCallback={captureCallback} updateModal={setOpenCamera} />}
      {modal === 'unUtilisedQrPayment' && (
        <UnUtilisedQrPayment
          bookAction={bookAction}
          refundAction={refundAction}
          amount={priceSectionData.gross_amount}
          EventTypeForBooking="B"
        />
      )}
      {showModal && modalType === 'FTLBookingModal' ? (
        <FTLBookingModal
          loginData={loginData}
          updateModal={updateModal}
          closeFtlBkngModal={closeFtlBkngModal}
          strtCity={strtCity}
          destCity={destCity}
          setFTLbooking={setFTLbooking}
          updateConsignmentData={updateConsignmentData}
          cnsgnmntTypes={cnsgnmntTypes}
          consignmntData={consignmntData}
          methodOfPckgTypes={methodOfPckgTypes}
          handleConsignmentSelect={handleConsignmentSelect}
          updateConsignmentRowData={updateConsignmentRowData}
          setFtlDeatils={setFtlDeatils}
          ftlDeatils={ftlDeatils}
          NewRowData={newConsignmentRowData}
          isFTLbooking={isFTLbooking}
        />
      ) : (
        ''
      )}
    </>
  )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = {
  updateModal,
  bookingSave,
  updateAlert,
  getPartyList,
  focSMSOTP,
  getGstConfig,
  getBranchList,
  updateStrtCity,
  updateDestCity,
  updateDestBrnch,
  selectedNearestBrnch,
  removeEWaybill,
  updateBrnchList,
  updateStrtBrnch,
  updateBookingType,
  rePrintCargoBooking,
  updatePriceSectData,
  getUserMasterTableData,
  getAddresWithLatLong,
  getCargoCitiesWithPaymentTypeRights,
  getNearestStates,
  nearestBranches,
  getPolicies,
  getBranchOwnParentCompany,
  getWeightChrg,
  getCityDistance,
  getCargoSettingFilterData,
}

export default connect(mapStateToProps, mapDispatchToProps)(BookingActivity)
