import * as React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import { Stack, Box, Tab, Tabs, FormControlLabel, Checkbox, Tooltip } from '@mui/material'
import { styled } from '@mui/material/styles'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import PropTypes from 'prop-types'
import DropDown from '../../common/dropDown'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import * as error from '../../common/error_strings'
import '../../../App.css'
import { ReactS3ClientConfig } from '../../../Utils/ReactS3Client'
import S3 from 'react-aws-s3'
import '../../../css/modal.scss'
import LineInput from '../../common/lineinput'
import Datepicker from '../../common/datePicker'
import * as iid from '../../common/bookingElementId'
import {
  getPartyList,
  PostDelivery,
  cencelDelivery,
  luggegePrint,
  getGstConfig,
  validateGSTN,
  DeliveryBookingTypeColor,
  GetBookingRatesData,
  updateAlertError,
} from '../../../store/common/common_action'
import { getBranchOwnParentCompany } from '../../../store/booking/booking_action'
import { GetActivityUI } from '../../activity'
import { useSearchParams } from 'react-router-dom'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import { useSelector } from 'react-redux'
import LrInput from '../../common/lrInput'
import { paymentModes } from '../../common/paymentsMode'
import {
  focusElemnt,
  navigation1,
  getNum,
  isNull,
  isValidGSTNo,
  navigation2,
  navigation3,
  colors,
  isEmpty,
  sanitizeVehicleNumber,
  downloadTextFile,
  activeClassForLr,
} from '../../common/helper'
import {
  CameraUi,
  GstnValidationUI,
  IdProofModalUI,
  ImageOptionPopup,
  ImagePreiewPopup,
  requiredLabelTxt,
  SuccessPopUp,
  SuccessPopUp1,
} from '../../common/snippets'
import { DeliveryConfirm } from '../../common/deliveryConfirm'
import { getPriceSection, receiverTabIds } from '../../common/constantsBooking'
import { API_CACHE_DURATION, LIMITED_RIGHTS, apiPaymentTypes, gstRegex, urls } from '../../common/constants'
import LineInputV2 from '../../common/lineinputV2'
import DropDownOA from '../../common/dropDownOA'
import LineinputV2 from '../../common/lineinputV2'
import { getDeliveryChrg, getDeliveryExtraHamaliChrg } from '../../../store/generalSetting/GSAction'
import { digitsDecimal2, floatFilter, safeNumber } from '../../common/mathHelper'
import ReceipientOTPModel from './ReceipientOTPModel'
import {
  branchListAtom,
  companySettingsAtom,
  fetchkenyaCountryCodesAtom,
  getDeliveryOTP,
  kenyaCountryCodesAtom,
  luggageSendOTP,
} from '../../common/jotaiState/commonStateAtoms'
import { useAtom } from 'jotai'
import { sender_ISD_Code, senderFlagsAtom, updatedSenderTabsAtom } from '../../common/jotaiState/bookingStateAtoms'
import { BookingConfirmMpesa } from '../../common/bookingConfirmMpesa'
import {
  activeDropAtom,
  deliveryDataAtom,
  deliveryIdFileAtom,
  deliveryRecImageFileAtom,
  filteredDeliveryListAtom,
  inputLRNumberAtom,
  receiverFlagsDelAtom,
  selectIdAtom,
  showDropAtom,
  showListAtom,
  updatedReceiverDelSectAtom,
} from '../../common/jotaiState/deliveryStateAtoms'
import { alertAtom, globalLoaderAtom, modalAtom } from '../../common/jotaiState/globalStateAtoms'
import { LrListUI } from './lrListUI'
import { UnUtilisedQrPayment } from '../../common/UnUtilisedQrPayment'
import { getDeliveryData } from './helper'
import {  GetRequestCachedV3, PostRequest } from '../../common/api'
import { cnsgnmntSection, deliveryCharge, lrListHeader } from './constants'
import { JAIN_BABA, JAIN_COMPANY_ID, JAIN_NEW, JAIN_GUDIA, JAIN_UDAIPUR, JAIN_GANGANANGAR, SIDDHI_VINAYAK, RAJDEEP, RAJESH_TRANSPORT, GAJRAJ,HANS_COMPANY_ID, DEMO_COMPANY, GUJRAT_COMPANY_ID } from '../../../helper/companyIdhardcode'
import { phonefilter } from '../../common/bookingInputHandleChange'
import { accessNameV2 } from '../BrnchUsrMaster/constants'
const TableUI = styled(Table)({
  '& .MuiTableCell-root': {
    borderLeft: '1px solid rgba(224, 224, 224, 1)',
  },
})
const code = '+91'
const getDeliveryPriceFieldMap = (intCompanyID, HasCartageBreakup) => ({
  [iid.TotalFreight]: ['TotalFreight', 'Freight'],
  CCBrkup_pckp: [HANS_COMPANY_ID].includes(intCompanyID) || !HasCartageBreakup ? ['CartageAmount'] : ['PickupCartage'],
  CCBrkup_cmsn: ['CommCartage'],
  [iid.delCartage]: ['CartageDeliveryAmount', 'CartageDelAmount'],
  [iid.hamali]: ['HamaliCharges'],
  [iid.opHamali]: ['OperatorHamaliChg', 'OptHamaliCharges'],
  [iid.valuation]: ['Insurance'],
  [iid.docFee]: ['DocumentCharges'],
  [iid.pickupFee]: ['PickupCharge', 'PickUpChg'],
  [iid.dropoffFee]: ['DropCharge', 'DropOffChg'],
  [iid.gst]: ['ServiceTaxAmount'],
})

const getDeliveryPriceValue = (data, id, intCompanyID, HasCartageBreakup) => {
  const deliveryPriceFieldMap = getDeliveryPriceFieldMap(intCompanyID,HasCartageBreakup)
  const mappedKeys = deliveryPriceFieldMap[id] || [id]
  const matchedValue = mappedKeys.find((key) => data?.[key] !== undefined && data?.[key] !== null)
  return matchedValue ? data?.[matchedValue] : 0
}

const DeliveryActivity = ({
  data,
  getPartyList,
  PostDelivery,
  cencelDelivery,
  luggegePrint,
  getGstConfig,
  validateGSTN,
  DeliveryBookingTypeColor,
  getDeliveryChrg,
  getDeliveryExtraHamaliChrg,
  GetBookingRatesData,
  isOnlyDelivery = false,
  updateAlertError,
  isPopup = false,
}) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const { common } = data
  const { cityList, roleRights, loginData } = { ...common }
  const { methodOfPckgTypes = [] } = common
  const { partyList = [] } = common
  const { gstConfig, gstnValidationData, parentCompnayData, bookingParentCompanyData, companyBookingPermission } = common
  const { citywiseBranchList, branchConfiguration } = common
  const { intCompanyID, IsSTACargoCompany } = loginData
  const OwnparentCompnayData = parentCompnayData.length ? parentCompnayData[3] : {}
  const { ParentCompanyID } = OwnparentCompnayData
  const BookingparentCompnayData = bookingParentCompanyData.length ? parentCompnayData[3] : {}
  const { BookingParentCompanyID } = BookingparentCompnayData
  const [currentView] = useState(searchParams.get('view') || common.selectedActvty)
  const { Table1: RoleRightTable1 = [], Table: LuggageRights = [] } = roleRights
  const [roleRightsData] = RoleRightTable1
  const cancelDeliveryRights = LuggageRights.find((item) => item.BookingRightsID === 10)
  const {
    AllowDemChgChange,
    LimitOnDemChange,
    AllowDeliveryDisc,
    AllowDelChgChange,
    LimitOnDelChange = 0,
    IsDeliveryRCM,
    AllowReprint,
  } = { ...roleRightsData }
  const DeliveryRights = LuggageRights.find((item) => item.BookingRightsID === 6) || {}
  const CancelRights = LuggageRights.find((item) => item.BookingRightsID === 9) || {}
  const [companySettings] = useAtom(companySettingsAtom)
  const { IsDeliveryNoCompulsory, HasGSTOnDelivery, IsExtraHamali } = companySettings
  const { MobileNoULimit, intBranchCityID, strCityName } = { ...loginData }
  const { IsAdmin, IsMTPLAdmin, IsBranchAdmin, intUserID, intBranchID } = { ...loginData }
  const { RemoveSenderGSTINEwayBill, RemoveReceiverGSTIN } = companySettings
  const { IsBookingDeliveryWithQR = 0 } = companySettings
  const { RemoveSenderGSTIN = 0 } = companySettings
  const { RemoveSenderID = 0, RemoveReceiverID = 0 } = companySettings
  const { IsRemoveSenderOtherInfo = 0, IsRemoveReceiverOtherInfo = 0 } = companySettings
  const { RemoveBillInfo = 0 } = companySettings
  const { RemoveHomePickup = 0, RemoveHomeDelivery = 0 } = companySettings
  const { UseToPayAsCOD = 0,} = companySettings
  const { BypassGSTINValidation, DefaultCurrencyID } = { ...companySettings }
  const [, setSenderFlags] = useAtom(senderFlagsAtom)
  const [, setReciverFlags] = useAtom(receiverFlagsDelAtom)
  const [updatedSenderSect] = useAtom(updatedSenderTabsAtom)
  const [updatedReceiverSect] = useAtom(updatedReceiverDelSectAtom)
  const [showMpesa, setShowMpesa] = useState(false)
  const [, setAlert] = useAtom(alertAtom)
  const [showList, setShowList] = useAtom(showListAtom)
  const [, setCurrentList] = useAtom(filteredDeliveryListAtom)
  const [selectId, setSelectId] = useAtom(selectIdAtom)
  const [, setLoader] = useAtom(globalLoaderAtom)
  const [modal, setModal] = useAtom(modalAtom)
  const { HasCartageBreakup = 0 } = companySettings
  const [senderTabState, setSenderTabState] = useState(0)
  const [receiverTabState, setReceiverTabState] = useState(0)
  const [idFile] = useAtom(deliveryIdFileAtom)
  const [recImageFile, setRecImageFile] = useAtom(deliveryRecImageFileAtom)
  const receiverfocusIDS = {
    0: iid.recGstnNo,
    1: iid.recMobNo2,
    2: iid.deliveryAddress,
  }
  const usePrevious = (value) => {
    const ref = React.useRef()
    useEffect(() => {
      ref.current = value
    })
    return ref.current
  }
  const prevRecTab = usePrevious(receiverTabState)
  useEffect(() => {
    if ((prevRecTab > 0 && receiverTabState == 0) || receiverTabState > 0) {
      focusElemnt(receiverfocusIDS[updatedReceiverSect[receiverTabState]?.id])
    }
  }, [receiverTabState])
  useEffect(() => {
    if (gstnValidationData.showPopup) {
      setModal()
    }
    setShowDrop(true)
    setActiveDrop(true)
  }, [])
  useEffect(() => {
    if (!isEmpty(loginData)) {
      const obj = {
        intPartyID: 0,
        intCompanyID: intCompanyID,
        strPartyName: '',
        strContactPerson: '',
        intCityID: 0,
        intIsCreditParty: 0,
        intIsActive: 1,
        intIsDeleted: 0,
      }
      getPartyList(obj, true, 24 * 60 * 60 * 1000)
    }
  }, [loginData])
  useEffect(() => {
    setSenderFlags({
      RemoveSenderGSTINEwayBill: RemoveSenderGSTIN || RemoveSenderGSTINEwayBill,
      RemoveSenderID,
      IsRemoveSenderOtherInfo,
      RemoveBillInfo,
      RemoveHomePickup,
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
      IsRemoveReceiverOtherInfo,
      RemoveHomeDelivery,
      RemoveReceiverID,
      DefaultCurrencyID,
      intCompanyID,
    })
  }, [RemoveReceiverGSTIN, RemoveReceiverID, IsRemoveReceiverOtherInfo, RemoveHomeDelivery, DefaultCurrencyID, intCompanyID])

  const [, setShowDrop] = useAtom(showDropAtom)
  const [, setActiveDrop] = useAtom(activeDropAtom)

  const [isOpen, setIsOpen] = useState(false)
  const [recGstnNo, setRecGstnNo] = useState('')
  const [methodOfPaymentData, setMethodOfPaymentData] = useState([])
  const [bankAccountDetailData, setBankAccountDetailData] = useState([])
  const [idProofList, setIdProofList] = useState([])
  const [userInputOTP, setUserInputOtp] = useState('')
  const [cencelDeliveryData, setCencelDeliveryData] = useState({
    BookingID: 0,
    Remarks: '',
    Lrnumber: '',
    deliveryId: 0,
  })
  const [openCamera, setOpenCamera] = useState(false)
  const deliverycargo = useSelector((state) => state?.common?.delivery)
  const cancelDelivery = useSelector((state) => state?.common?.cancelDelivery)
  const [showRCM, setShowRCM] = useState(false)
  const [isRCM, setIsRCM] = useState(false)
  const [RCMdisabled, setRCMdisabled] = useState(false)
  const [vehicleNo, setVehicleNo] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [oTPRecipient, setOTPRecipient] = useState('')
  const [kenyaISDCodes] = useAtom(kenyaCountryCodesAtom)
  const [sendISDCode, setSendISDCode] = useState({ id: 0, name: '+91' })
  const [, bookingSendISD] = useAtom(sender_ISD_Code)
  const [recISDCode, setRecISDCode] = useState({ id: 0, name: '+91' })
  const [recpISDCode, setRecpISDCode] = useState({ id: 0, name: '+91' })
  const [, fetchKenyaCodes] = useAtom(fetchkenyaCountryCodesAtom)
  const [inputLrNumber, setInputLrNumber] = useAtom(inputLRNumberAtom)
  const [branchList] = useAtom(branchListAtom)
  const [delRes, setDelRes] = useAtom(deliveryDataAtom)
  const [delResList, setDelResList] = useState([])
  const [displayPaymentType, setDisplayPaymentType] = useState('');
  const currentConsignmentSubTypeID = delResList?.[0]?.ConsignmentSubTypeID
  const [priceSection] = getPriceSection(
    companySettings,
    roleRightsData || {},
    ParentCompanyID,
    citywiseBranchList,
    intCompanyID,
    currentConsignmentSubTypeID,
    DefaultCurrencyID,
    intBranchID
  )
  const fetchDeliveryDetails = async (intBookingID, strLRNO) => {
    const data = {
      strLRNO,
      intCurrentCityID: intBranchCityID,
      intCurrentBranchID: intBranchID,
      intIsDelivered: -1,
      intUserID: intUserID,
      intMode: 1,
      intBookingID,
    }
    try {
      setLoader(true)
      const res = await PostRequest(urls.getLuggageForDelivery, data)
      setLoader(false)
      if (res.status === 'Success') {
        const delresList = res?.Data || []
        const delRes = res?.Data?.[0] || {}
        let totalUnits = 0
        const delResListupdated = delresList.map((item) => {
          totalUnits+= +item.Unit
          const matchedMethod = methodOfPckgTypes.find((a) => a.MOPID === item.MOPID)
          return {
            ...item,
            MethodOfPacking: matchedMethod?.MOPName || '',
          }
        })
        delRes.TotalUnits = totalUnits
        setDelResList(delResListupdated)
        delRes.TotalFreight = delresList.reduce((partialSum, item) => partialSum + item.Freight, 0)
        const [activePriceSection] = getPriceSection(
          companySettings,
          roleRightsData || {},
          ParentCompanyID,
          citywiseBranchList,
          intCompanyID,
          delresList?.[0]?.ConsignmentSubTypeID,
          DefaultCurrencyID,
          intBranchID
        )
        const Gross_total = activePriceSection.reduce((sum, item) => sum + Number(getDeliveryPriceValue(delRes, item.id, intCompanyID,HasCartageBreakup) || 0), 0)
        const bookingPaymentType = Number(delRes?.PaymentType || 0)
        delRes.PaymentType = bookingPaymentType
        delRes.gross_total =  Number(Gross_total.toFixed(2))
        delRes.gross_total_due = [2, 4, 7, 9].includes(bookingPaymentType) ? Gross_total : 0
        if (delRes.PaymentType) {
          const paymentType = paymentModes.find((a) => a.typeId === delRes.PaymentType)
          delRes.PaymentTypeDet = paymentType.name
          const startCity = cityList.find((a) => a.CityID === delRes?.BookingCityID)
          delRes.BookingCityName = startCity?.CityName || ''
          delRes.DestinationCityName = strCityName
          const idProof = idProofList.find((a) => a.IDProofid === delRes?.SenderIDProofID)
          delRes.IDProofName = idProof?.IDProof || ''
          const billDetails = delRes?.PartyBillNo.split('~')
          delRes.BillNo = billDetails?.[0] || ''
          delRes.BillDate = billDetails?.[1] || ''
        }
        if (delRes?.ReceivingPartyID) {
          const receivingParty = partyList.find((a) => a.PartyID === delRes?.ReceivingPartyID)
          delRes.ReceivingPartyName = receivingParty.Party
        } else {
          delRes.ReceivingPartyName = ''
        }
        const gstPaidBy = delRes?.ServiceTaxPaidBy
        let GSTPaidBy = ''
        if (gstPaidBy === 'Tr') {
          GSTPaidBy = 'Transporter'
        } else if (gstPaidBy == 'Cr') {
          GSTPaidBy = 'Consignor'
        } else {
          GSTPaidBy = 'Conginee'
        }
        const filtereddata = delRes.IsCreditForTopayDel ? methodOfPaymentData : methodOfPaymentData.filter((val) => val.ModeID !== 2)
        const modeOfPayment = delRes?.ModeOfPayment === 8 ? 1 : delRes?.ModeOfPayment
        const modeOfpayment = filtereddata.find((a) => a.ModeID === modeOfPayment)
        delRes.ModeID = modeOfpayment?.ModeID || ''
        delRes.ModeName = modeOfpayment?.ModeName || ''
        delRes.GSTPaidBy = GSTPaidBy
        DeliveryBookingTypeColor(delRes.PaymentType)
        const id = idProofList.find((val) => val.IDProof === 'Aadhar Card')
        if (id) {
          delRes.RecIDProof = id.IDProof
          delRes.RecIDProofid = id.IDProofid
        }

        setVehicleNo(delRes?.Vehicleno || '')
        setDelRes({ ...delRes, ReceivedByMobile: delRes?.ReceiptMobileNo })
        setInputLrNumber(delRes?.LRNO)
        if (delRes?.IsDelivered) {
          setCencelDeliveryData({
            BookingID: delRes?.BookingID,
            Remarks: delRes?.Remarks,
            Lrnumber: delRes?.LRNO,
            deliveryId: 0,
          })
        }
        setTimeout(() => {
            fetchDeliveryCharges(delresList, delRes)
        }, 0)
      } else {
        setAlert({ show: true, msg: res?.ErrMessage, nextId: '' })
      }
    } catch (error) {
      console.error(error)
      setAlert({ show: true, msg: 'No data from server', nextId: '' })
    }
  }
  function dateFormat(inputDate, format) {
    const date = new Date(inputDate)
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    format = format.replace('MM', month.toString().padStart(2, '0'))
    if (format.indexOf('yyyy') > -1) {
      format = format.replace('yyyy', year.toString())
    } else if (format.indexOf('yy') > -1) {
      format = format.replace('yy', year.toString().substr(2, 2))
    }
    format = format.replace('dd', day.toString().padStart(2, '0'))
    return format
  }
  const fetchLrList = async (inputLrNumber) => {
    setLoader(true)
    const data = {
      strLRNO: inputLrNumber,
      intBookingID: 0,
      intCompanyID: intCompanyID,
      intBranchID: intBranchID,
      intUserID: intUserID,
      intBranchCityID: intBranchCityID,
      intChallanNo: 0,
      intMode: 6,
    }
    const res = await PostRequest(urls.getLRList, data)
    setLoader(false)
    if (res?.status === 'Success') {
      const lrList = [...res?.Data]
      const statusList = ['TO BE DELIVERED']
      if (cancelDeliveryRights?.Allowed || ![JAIN_COMPANY_ID, JAIN_NEW].includes(intCompanyID)) {
        statusList.push('DELIVERED')
      }
      const filterdLrList = lrList.filter((item) => statusList.includes(item.LRStatus))
      if (filterdLrList.length) {
        setShowList(true)
        setSelectId(filterdLrList[0].BookingID)
        const updated = filterdLrList.map((item) => ({
          ...item,
          formattedDateTime: dateFormat(item.BookingDateTime.split(' ')[0], 'dd-MM-yyyy') + ' ' + item.BookingDateTime.split(' ')[1],
          className: activeClassForLr(item.PaymentTypeDet),
        }))
        setCurrentList(updated)
        return
      } else {
        res.ErrMessage = 'No Data Found'
      }
    }
    setAlert({ show: true, msg: res.ErrMessage, nextId: '' })
  }
  const SelectLrForDelivery = () => {
    setShowList(false)
    fetchDeliveryDetails(selectId, '')
    setCurrentList([])
  }
  useEffect(() => {
    return () => {
      setInputLrNumber('')
      setDelResList([])
      setDelRes({})
    };
  }, []);
  useEffect(() => {
    if (isPopup) {
      if ((!inputLrNumber || !methodOfPaymentData?.length || !idProofList?.length)) return
      setShowDrop(false)
      setActiveDrop(false)
      if (inputLrNumber.includes('/') || inputLrNumber.includes('\\')) {
        fetchDeliveryDetails(0, inputLrNumber)
      } else {
        fetchLrList(inputLrNumber)
      }
      setSearchParams({ view: currentView })
    }
  }, [searchParams, inputLrNumber, methodOfPaymentData, idProofList])
  useEffect(() => {
  if (delRes) {
    let displayName = delRes?.PaymentTypeDet;
    if (UseToPayAsCOD === 1) {
      if (delRes?.PaymentType === 2) displayName = 'COD';
      else if (delRes?.PaymentType === 7) displayName = 'COD(MANUAL)';
      else if (delRes?.PaymentType === 9) displayName = 'COD(DDDV)';
    }
    setDisplayPaymentType(displayName);
  }
}, [delRes, UseToPayAsCOD]);
  useEffect(() => {
    if (kenyaISDCodes?.length) {
      setSendISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
      setRecISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
      setRecpISDCode(kenyaISDCodes.find((a) => a.name === '+254'))
    }
  }, [kenyaISDCodes, DefaultCurrencyID])
  useEffect(() => {
    if (DefaultCurrencyID === 2) {
      fetchKenyaCodes({ intBranchID: 0 })
      setSendISDCode({ id: 0, name: '+254' })
      setRecISDCode({ id: 0, name: '+254' })
      bookingSendISD({ id: 0, name: '+254' })
      setRecpISDCode({ id: 0, name: '+254' })
    } else {
      setSendISDCode({ id: 0, name: '+91' })
      setRecISDCode({ id: 0, name: '+91' })
    }
  }, [DefaultCurrencyID])

  useEffect(() => {
    const fetchBookingDetails = async (data) => {
      setLoader(true)
      const res = await GetRequestCachedV3(urls.bookingCommonConfig, data, true, API_CACHE_DURATION)
      if (res.status === 'Success') {
        setBankAccountDetailData(res.Data.Table1 || [])
        setMethodOfPaymentData(res?.Data?.Table3.filter((val) => val.ModeID !== 8) || [])
        setIdProofList(res.Data.Table4)
      }
      setLoader(false)
    }
    if (intCompanyID && intBranchID) {
      fetchBookingDetails({ CompanyID: intCompanyID, BranchID: intBranchID })
    }
  }, [intBranchID, intCompanyID])
  useEffect(() => {
    if (delRes.ModeName === 'Cash' || delRes.ModeID === 4 || delRes.ModeID === 11 || delRes.ModeID === 12 || delRes.ModeID === 13) {
      setDelRes((prev) => ({ ...prev, ReceivingPartyName: 'Select' }))
    }
  }, [delRes.ModeName])
  useEffect(() => {
    if ([5, 10].includes(delRes.PaymentType)) {
      if (delRes.IsSenderParty && delRes.IsReceivedParty) {
        setDelRes((prev) => ({ ...prev, ReceivingPartyName: delRes.Sender }))
      } else if (delRes.IsSenderParty && !delRes.IsReceivedParty) {
        setDelRes((prev) => ({ ...prev, ReceivingPartyName: delRes.Sender }))
      } else if (!delRes.IsSenderParty && delRes.IsReceivedParty) {
        setDelRes((prev) => ({ ...prev, ReceivingPartyName: delRes.RecName }))
      }
    }
  }, [delRes.IsSenderParty, delRes.IsReceivedParty])


  const handleAlert = (msg = false, nextId = 'recConNo') => {
    if (typeof msg === 'string' && !isNull(msg)) {
      setAlert({ show: true, msg, nextId })
    } else {
      setAlert({ show: false, msg: '', nextId: '' })
      focusElemnt(nextId)
    }
  }

  const fetchDeliveryCharges = async (array, delRes) => {
    let opHamaliVal = 0
    let hamaliVal = 0
    let DemurrageChg = 0
    let AdditionalDeliveryCartage = 0
    if (delRes?.PaymentType === 3) {
      setDelRes((prevState) => ({
        ...prevState,
        [deliveryCharge[0].id]: opHamaliVal,
        [deliveryCharge[1].id]: hamaliVal,
        [deliveryCharge[2].id]: DemurrageChg,
        [deliveryCharge[3].id]: AdditionalDeliveryCartage,
      }))
      if (!delRes?.IsDelivered) {
        focusElemnt(iid.recGstnNo)
      }
      return
    }

    for (const val of array) {
      if (Number(val.IsStandardRate) !== 1) {
        DemurrageChg += val.DemurrageChg || 0
        AdditionalDeliveryCartage += val.AdditionalDeliveryCartage || 0
        if (delRes?.IsDelivered) {
          continue
        }
        const obj = {
          CompanyID: intCompanyID,
          ConsignmentTypeID: val?.ConsignmentSubTypeID,
          ChargeType: 0,
        }
        if ([GUJRAT_COMPANY_ID].includes(intCompanyID)) {
          if (intCompanyID === delRes.BookingCompanyID || (intCompanyID != delRes?.BookingCompanyID && ParentCompanyID == delRes?.BookingCompanyID)) {
            obj.DeliveryType = 1
          } else if (intCompanyID != delRes?.BookingCompanyID && intCompanyID === ParentCompanyID) {
            obj.DeliveryType = 2
          }
        } else {
          const d = branchList.find((a) => a.BranchID === delRes?.DestinationBranchID)
          if (intCompanyID === d.CompanyID || (intCompanyID != d?.CompanyID && ParentCompanyID == d?.CompanyID)) {
            obj.DeliveryType = 1
          } else if (intCompanyID != d?.CompanyID && intCompanyID === ParentCompanyID) {
            obj.DeliveryType = 2
          }
        }
        try {
          const delCharge = await getDeliveryChrg(obj, true, API_CACHE_DURATION)
          const delExtraHamaliRes = await getDeliveryExtraHamaliChrg(obj, true, API_CACHE_DURATION)
          if (delCharge.status === 'Success' && delCharge.Data.Table.length) {
            const { Table = [] } = delCharge.Data
            const [delChargeData = {}] = Table
            const { ChargeTypeID = 0, DeliveryUnitCharge = 0 } = delChargeData
            if (ChargeTypeID === 1) {
              const obj = Table.find((item) => val?.ActualWeight >= item.NOPFrom && val?.ActualWeight <= item.NOPUpto)
              if(obj){
                hamaliVal += Number(obj?.DeliveryUnitCharge) * Number(val?.ActualWeight || 0)
              }
            } else if (ChargeTypeID === 2) {
              const abc = Table.find((a) => val.Unit >= a.NOPFrom && val.Unit <= a.NOPUpto)
              if(abc){
                hamaliVal += abc.DeliveryUnitCharge * Number(val?.Unit || 0)
              }
            } else if (ChargeTypeID === 3) {
              if(DeliveryUnitCharge){
                hamaliVal += Number(DeliveryUnitCharge)
              }
            }
          }
          if (delExtraHamaliRes.status === 'Success' && delExtraHamaliRes.Data.Table.length) {
            const { Table = [] } = delExtraHamaliRes.Data
            const [delOpChargeData = {}] = Table
            const { ChargeTypeID = 0, ExtHamaliCharge = 0 } = delOpChargeData

            if (ChargeTypeID === 1) {
              const obj = Table.find((item) => val?.ActualWeight >= item.RangeMin && val?.ActualWeight <= item.RangeMax)
              opHamaliVal += safeNumber(obj?.ExtHamaliCharge) * safeNumber(val?.ActualWeight || 0)
            } else if (ChargeTypeID === 2) {
              const obj = Table.find((item) => val?.Unit >= item.RangeMin && val?.Unit <= item.RangeMax)
              opHamaliVal += safeNumber(obj?.ExtHamaliCharge) * safeNumber(val?.Unit || 0)
            } else if (ChargeTypeID === 3) {
              opHamaliVal += safeNumber(ExtHamaliCharge)
            }
          }
        } catch (err) {
          console.error('Error:', err)
        }
      }
    }
    const rateValue = await handleRateCalculator(array)
    opHamaliVal = opHamaliVal + safeNumber(rateValue?.ExtraHamli || 0)
    DemurrageChg = DemurrageChg + Number(rateValue?.Demurrage || 0)
    AdditionalDeliveryCartage = AdditionalDeliveryCartage + Number(rateValue?.DelCartage || 0)

    if (companySettings?.IsFixedDelHamali === 1 && delRes?.gross_total_due > 100) {
      const totalUnits = array?.reduce((acc, item) => acc + +item.Unit, 0)
      opHamaliVal = companySettings?.FixedDelHamali * totalUnits
    }
    if ([JAIN_NEW, JAIN_COMPANY_ID].includes(intCompanyID)) {
      const totalUnits = array.reduce((acc, item) => acc + +item.Unit, 0)
      hamaliVal = delRes.gross_total <= 100 ? 0 : totalUnits * 10
    }
    // if ([GUJRAT_COMPANY_ID, DEMO_COMPANY].includes(intCompanyID)) {
    //   const receiptDate = new Date(delRes.ReceiptDate);
    //   const today = new Date();

    //   receiptDate.setHours(0, 0, 0, 0);
    //   today.setHours(0, 0, 0, 0);

    //   const daysPassed = Math.floor(
    //     (today - receiptDate) / (1000 * 60 * 60 * 24)
    //   );

    //   const parcels = Number(delRes.TotalUnits);

    //   let chargePerParcel = 0;

    //   if (daysPassed > 3) {
    //     chargePerParcel += Math.min(daysPassed, 10) - 3;
    //     chargePerParcel *= 10;
    //   }
    //   if (daysPassed > 10) {
    //     chargePerParcel += (Math.min(daysPassed, 20) - 10) * 20;
    //   }
    //   if (daysPassed > 20) {
    //     chargePerParcel += (daysPassed - 20) * 50;
    //   }
    //   DemurrageChg = chargePerParcel * parcels;
    // }
    setDelRes((prevState) => ({
      ...prevState,
      [deliveryCharge[0].id]: delRes?.IsDelivered ? delRes.ExtraHamli : opHamaliVal,
      [deliveryCharge[1].id]: delRes?.IsDelivered ? delRes.dblHomeDeliveryChg : hamaliVal,
      [deliveryCharge[2].id]: DemurrageChg,
      [deliveryCharge[3].id]: AdditionalDeliveryCartage,
    }))
        setTimeout(() => {
      if (!delRes?.IsDelivered) {
        focusElemnt(iid.recGstnNo)
      }
    }, 200)
  }

  const handleRateCalculator = async (consginmentList) => {
    const rates = []
    for (const item of consginmentList) {
      // Prepare parameters for each consignment
      const objRate = {
        CompanyID: intCompanyID,
        ConsignmentID: item.ConsignmentSubTypeID,
        SourceCityID: item.BookingCityID || 0,
        DestinationCityID: item.DestinationCityID,
        Units: item.Unit,
        Weight: item.ActualWeight,
        ServiceType: 2,
      }
      try {
        // Fetch rate for current consignment
        const rate = await GetBookingRatesData(objRate)
        rates.push({ ConsignmentID: item.ConsignmentSubTypeID, rate })
      } catch (error) {
        console.error(`Error fetching rate for ConsignmentID: ${item.ConsignmentSubTypeID}`, error)
      }
    }

    let totalAmt = { Hamali: 0, OpHamali: 0, Demurrage: 0, DelCartage: 0 }

    consginmentList.forEach((item) => {
      let consignData = rates.filter((val) => Number(val.ConsignmentID) === Number(item.ConsignmentSubTypeID))

      if (Number(item.IsStandardRate) === 1 && consignData.length > 0) {
        if (consignData?.[0]?.rate?.Data?.Table1?.length > 0) {
          consignData?.[0]?.rate?.Data?.Table1.forEach((val) => {
            const { HamaliBillUnit, Hamali, OpHamaliBillUnit, OpHamali, DemurrageBillUnit, Demurrage, DelCartageBillUnit, DelCartage } =
              val || {}

            // Calculate Hamali
            let hamaliCalculated = Number(Hamali || 0)
            if (HamaliBillUnit === 2) {
              hamaliCalculated *= item.Unit || 0
            } else if (HamaliBillUnit === 1) {
              hamaliCalculated *= item.ActualWeight || 0
            }

            // Calculate OpHamali
            let opHamaliCalculated = Number(OpHamali || 0)
            if (OpHamaliBillUnit === 2) {
              opHamaliCalculated *= item.Unit || 0
            } else if (OpHamaliBillUnit === 1) {
              opHamaliCalculated *= item.ActualWeight || 0
            }

            // Calculate Demurrage
            let demurrageCalculated = Number(Demurrage || 0)
            if (DemurrageBillUnit === 2) {
              demurrageCalculated *= item.Unit || 0
            } else if (DemurrageBillUnit === 1) {
              demurrageCalculated *= item.ActualWeight || 0
            }

            // Calculate DelCartage
            let delCartageCalculated = Number(DelCartage || 0)
            if (DelCartageBillUnit === 2) {
              delCartageCalculated *= item.Unit || 0
            } else if (DelCartageBillUnit === 1) {
              delCartageCalculated *= item.ActualWeight || 0
            }

            totalAmt = {
              ...totalAmt,
              Hamali: totalAmt.Hamali + hamaliCalculated,
              OpHamali: totalAmt.OpHamali + opHamaliCalculated,
              Demurrage: totalAmt.Demurrage + demurrageCalculated,
              DelCartage: totalAmt.DelCartage + delCartageCalculated,
            }
          })
        }
      }
    })

    return totalAmt
  }

  useEffect(() => {
    if (delRes.PaymentType) {
      getGstConfig({ CompanyID: intCompanyID, PaymentType: delRes.PaymentType || '1' })
    }
  }, [intCompanyID, delRes.PaymentType])

  useEffect(() => {
    if (delRes?.ReceivingPartyID) {
      setDelRes((prevState) => ({
        ...prevState,
        RecPartyID: delRes?.ReceivingPartyID || 0,
        ModeID: delRes?.ModeID,
      }))
    }
  }, [delRes.ReceivingPartyID])

  useEffect(() => {
    if (Object.keys(delRes).length) {
      let totalPrice = 0
      let extraHamalii = delRes?.ExtraHamli || 0
      let delHamalii = delRes?.dblHomeDeliveryChg || 0
      let deemurage = delRes?.Demurage || 0
      let Cartage = delRes?.Del_Cartage || 0
      const grossTotalDue = delRes?.gross_total_due || 0
      let { delGstAmount: gst, taxableAmount } = getDeliveryGst(
        intCompanyID,
        HasGSTOnDelivery,
        delHamalii + deemurage,
        0.18,
        delRes?.DeliveryGST,
        gstConfig
      )
      if (isRCM) {
        gst = 0
      }
      totalPrice = extraHamalii + deemurage + delHamalii + Cartage + gst + grossTotalDue
      setDelRes((prevState) => ({
        ...prevState,
        finalAmt: totalPrice,
        Delivery_GST: gst,
        DelGSTAmount: taxableAmount,
      }))
    }
  }, [delRes.ExtraHamli, delRes.dblHomeDeliveryChg, delRes.Demurage, delRes.Del_Cartage, delRes.gross_total_due, gstConfig, isRCM])

  const getDeliveryGst = (intCompanyID, HasGSTOnDelivery, amount, rate, gstFromApi = 0, gstConfig) => {
    let delGstAmount = 0
    let taxableAmount = 0
    if (HasGSTOnDelivery === 1 && [1, 11].includes(intCompanyID)) {
      delGstAmount = amount * rate
    } else if (HasGSTOnDelivery === 1) {
      delGstAmount = gstFromApi
    }
    if (isRCM) {
      delGstAmount = 0
    } else {
      if (gstConfig?.IsEnableConfig) {
        if (gstConfig.IsDelOptHam) {
          taxableAmount += getNum(delRes?.ExtraHamli)
        }
        if (gstConfig.IsDelHam) {
          taxableAmount += getNum(delRes?.dblHomeDeliveryChg)
        }
        if (gstConfig.IsDem) {
          taxableAmount += getNum(delRes?.Demurage)
        }
        if (gstConfig.IsCartDel) {
          taxableAmount += getNum(delRes?.Del_Cartage)
        }
        delGstAmount = getTax(taxableAmount, cf(gstConfig.DeliveryGSTRate))
      }
    }

    return { delGstAmount, taxableAmount }
  }
  function getTax(Amount, taxrate) {
    try {
      return Math.round((Amount * taxrate) / 100)
    } catch (e) {}
  }
  function cf(x) {
    //convert to float
    var floatValue = +x
    return floatValue
  }
  const ResetData = () => {}
  useEffect(() => {
    if (deliverycargo.status === 'Success') {
      setModal('success')
    }
  }, [deliverycargo.status])
  useEffect(() => {
    if (cancelDelivery.status === 'Success') {
      ResetData()
      setModal('cancelSuccess')
    } else {
      handleAlert(cancelDelivery?.ErrMessage)
    }
  }, [cancelDelivery.status])

  const uploadFile = async (file, type) => {
    const ReactS3Client = new S3(ReactS3ClientConfig)
    const timestamp = new Date().getTime()
    const fileType = file.name.split('.').pop()
    const fileName = `bkg_del_${type}_${timestamp}.${fileType}`
    const rs = await ReactS3Client.uploadFile(file, fileName)
      .then((data) => {
        return data.location
      })
      .catch((err) => console.error(err))
    return rs
  }

  const recipientncr = (e, id) => {
    if (e.key === 'Enter') {
      if (id === 'recipentName') {
        document.getElementById('recConNo').focus()
      } else if (id === 'recConNo') {
        document.getElementById('DelRemark').focus()
      } else if (id === 'DelRemark') {
        if (delRes?.IsDelivered) {
          document.getElementById('CanceDeliveryCargo').focus()
        } else {
          if (
            intCompanyID === 1 ||
            intCompanyID === 1247 ||
            intCompanyID === 1008 ||
            intCompanyID === 2655 ||
            (IsSTACargoCompany === 1 && intCompanyID !== 11) ||
            (delRes?.PaymentType === 2 && intCompanyID === 11)
          ) {
            focusElemnt('deliveryMOP')
          } else if (delRes?.ModeID !== 2 || delRes?.ModeID !== 1 || delRes?.IsDelivered) {
            focusElemnt('deliveryAccNo')
          } else if (delRes?.ModeID === 1 || delRes?.ReceivingPartyID !== 0) {
            document.getElementById('DeliveryCargo').focus()
          } else {
            document.getElementById('receivingPartyId').focus()
          }
        }
      } else if (id === 'referanceId') {
        if (
          delRes?.ModeName === 'Cash' ||
          delRes?.ModeID === 4 ||
          delRes?.ModeID === 11 ||
          delRes?.PaymentType === 5 ||
          delRes?.ReceivingPartyID !== 0 ||
          (delRes?.IsDelivered && delRes?.ModeName === 'Cash')
        ) {
          document.getElementById('DeliveryCargo').focus()
        } else {
          document.getElementById('receivingPartyId').focus()
        }
      }
    } else if (e.key === 'Escape') {
      if (id === 'recipentName') {
        if ([2, 4, 7].includes(delRes?.PaymentType) && AllowDeliveryDisc === 1 && delRes?.IsDelivered) {
          document.getElementById('Discount').focus()
        } else {
          document.getElementById('Del_Cartage').focus()
        }
      } else if (id === 'recConNo') {
        document.getElementById('recipentName').focus()
      } else if (id === 'DelRemark') {
        if (delRes?.IsDelivered) {
          setActiveDrop(true)
          setShowDrop(true)
        } else {
          document.getElementById('recConNo').focus()
        }
      } else if (id === 'referanceId') {
        document.getElementById('deliveryAccNo').focus()
      }
    }
  }


  const handleDiscount = (e) => {
    let val = e.target.value
    val = val.replace(/[^a-zA-Z0-9\s]/gi, '')
    const totalDelCharge = deliveryCharge.reduce((total, item) => total + Number(delRes[item.id]), 0)
    let finalamt = delRes?.gross_total_due + totalDelCharge - val
    setDelRes((prevState) => ({ ...prevState, Discount: +val, finalAmt: finalamt.toFixed(2) }))
  }

  //overrride codes before 10 june
  const handleDeliverySect = (e, key) => {
    let val = +e.target.value || 0
    val = digitsDecimal2(val)
    const preVal=delRes[key]
    switch (key) {
      case 'dblHomeDeliveryChg':
        {
          if (AllowDelChgChange === LIMITED_RIGHTS) {
            if (val > LimitOnDelChange + delRes?.dblHomeDeliveryChg || val < delRes?.dblHomeDeliveryChg - LimitOnDelChange) {
              setTimeout(() => {
                handleAlert(
                  'Limited Rights: Delivery Charge change allowed range is ₹' +
                    LimitOnDelChange +
                    ' more or less than calculated Delivery Charge'
                )
              }, 0)
              val = delRes?.dblHomeDeliveryChg
            }
          }
        }
        break
      case 'Demurage': {
        if (AllowDemChgChange === LIMITED_RIGHTS) {
          if (intCompanyID === 406) {
            if (val < delRes?.Demurage - LimitOnDemChange || val > delRes?.Demurage) {
              setTimeout(() => {
                handleAlert(
                  'Limited Rights: Demurrage change allowed range is ₹' + LimitOnDemChange + ' more or less than calculated Demurrage',
                  'Demurage'
                )
              }, 0)
              val = delRes?.Demurage
            }
          } else if (intCompanyID !== 406) {
            if (val > delRes?.Demurage + LimitOnDemChange || val < delRes?.Demurage - LimitOnDemChange) {
              setTimeout(() => {
                handleAlert(
                  'Limited Rights: Demurrage change allowed range is ₹' + LimitOnDemChange + ' more or less than calculated Demurrage',
                  'Demurage'
                )
              }, 0)
              val = delRes?.Demurage
            }
          }
        }
      }
      default:
        break
    }
    if(preVal!==val){
      setDelRes((prevState) => ({ ...prevState, [key]: val }))
    }
    delKeyPress(e, key)
  }
  const handleSenderSect = (event, newValue) => {
    setSenderTabState(newValue)
  }
  const handleReceiverSectContent = (event, newValue) => {
    setReceiverTabState(newValue)
  }
  const delKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      if (id === 'ExtraHamli') {
        if (AllowDelChgChange === 0 || AllowDelChgChange === 1) {
          if (AllowDemChgChange === 0 || AllowDemChgChange === 1) {
            document.getElementById('Del_Cartage').focus()
          } else {
            document.getElementById('Demurage').focus()
          }
        } else {
          document.getElementById('dblHomeDeliveryChg').focus()
        }
      }

      if (id === 'dblHomeDeliveryChg') {
        if (AllowDemChgChange === 0 || AllowDemChgChange === 1) {
          document.getElementById('Del_Cartage').focus()
        } else {
          document.getElementById('Demurage').focus()
        }
      }
      // Delivery_GST
      if (id === 'Demurage') {
        document.getElementById('Del_Cartage').focus()
      }

      if (id === 'Del_Cartage') {
        if ([2, 4, 7].includes(delRes?.PaymentType) && AllowDeliveryDisc === 1 && !delRes?.IsDelivered) {
          document.getElementById('Discount').focus()
        } else {
          document.getElementById('recipentName').focus()
        }
      }
      if (id === 'Discount') {
        document.getElementById('recipentName').focus()
      }
    } else if (e.key === 'Escape') {
      if (id === 'ExtraHamli') {
        // setShowDrop(true)
        // setActiveDrop(true)
          document.getElementById("VehicleNumberIn").focus()
        
      }
      if (id === 'dblHomeDeliveryChg') {
        document.getElementById('ExtraHamli').focus()
      }
      if (id === 'Demurage') {
        if (AllowDelChgChange == 0 || AllowDelChgChange == 1) {
          document.getElementById('ExtraHamli').focus()
        } else {
          document.getElementById('dblHomeDeliveryChg').focus()
        }
      }
      if (id === 'Del_Cartage') {
        if (AllowDemChgChange === 0 || AllowDemChgChange === 1) {
          if (AllowDelChgChange == 0 || AllowDelChgChange == 1) {
            document.getElementById('ExtraHamli').focus()
          } else {
            document.getElementById('dblHomeDeliveryChg').focus()
          }
        } else {
          document.getElementById('Demurage').focus()
        }
      }
      if (id === 'Discount') {
        document.getElementById('Del_Cartage').focus()
      }
    }
  }

  const fileTypes = [
    'image/apng',
    'image/bmp',
    'image/gif',
    'image/jpeg',
    'image/pjpeg',
    'image/png',
    'image/svg+xml',
    'image/tiff',
    'image/webp',
    'image/x-icon',
  ]

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    margin: '0',
    textAlign: 'left',
    color: theme.palette.text.secondary,
    boxShadow: 'none',
  }))

  function TabPanel(props) {
    const { children, value, index, ...other } = props

    return (
      <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
        {value === index && (
          <Box sx={{ p: 3 }}>
            {/* <Typography>{children}</Typography> */}
            {children}
          </Box>
        )}
      </div>
    )
  }

  TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  }

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    }
  }
  const SenGstSec = () => {
    return (
      <>
        <Stack direction="row" spacing={1}>
          <Item sx={{ width: '100%' }}>
            <div className={'input--wrapper'}>
              <LineInputV2 label="GSTIN No." disabled={true} value={delRes?.SenderGSTN} width="100%" />
            </div>
          </Item>
        </Stack>
      </>
    )
  }
  const GSTSec = () => {
    const validateGSTIN = (e) => {
      let val = e.target.value
      if (!val) setRecGstnNo('')
      else if (isValidGSTNo(val) && BypassGSTINValidation) setRecGstnNo(val)
      else if (isValidGSTNo(val) && val.length) validateGSTN({ GSTN: val }, true)
      else if (!isValidGSTNo(val) && val.length) handleAlert(error.RECEIVER_GST, iid.recGstnNo)
    }
    return (
      <>
        <Stack direction="row" spacing={1}>
          <Item sx={{ width: '100%' }}>
            <div className={'input--wrapper'}>
              <LineInputV2
                type="text"
                id={iid.recGstnNo}
                name="recGstnNo"
                label="GSTIN No."
                value={recGstnNo}
                onBlur={(e) => validateGSTIN(e)}
                disabled={delRes?.IsDelivered}
                onKeyDown={(e) => {
                  if(!delRes?.IsDelivered){
                    if (e.key === 'Enter') {
                      setModal('addReceiverIdProof')
                    }
                    if (e.key === 'Escape') {
                      setShowDrop(true)
                      setActiveDrop(true)
                    }
                  }
                }}
              />
            </div>
          </Item>
          <Item sx={{ width: '100%' }}>
            <DropDown defaultvalue={delRes?.GSTPaidBy} width={'100%'} label={`GST Paid By`} disabled={true} />
          </Item>
        </Stack>
      </>
    )
  }
  const SenIDProof = () => {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          width: '100%',
          color: 'black',
        }}
      >
        <Item sx={{ width: '50%' }} tabIndex={0}>
          <DropDown
            label={'Sender Id Proof'}
            disabled={true}
            defaultvalue={`${delRes?.IDProofName} ${delRes?.SenderIDProofNo ? '| ' + delRes?.SenderIDProofNo : ''}`}
            data={[]}
          />
        </Item>
        <Item sx={{ width: '50%', paddingLeft: '8px' }}>
          {delRes?.SenderImageURL ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                maxWidth: '800px',
                fontSize: '13px',
                color: 'black',
                margin: '0px',
              }}
            >
              <span>Sender Image:</span>
              <img
                src={delRes?.SenderImageURL}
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

              <a href="" id="idImageViewLink" className="thumbnail blue-color-txt" onClick={(e) => e.preventDefault()}>
                View
                <span>
                  <img className={'left'} src={delRes?.SenderImageURL} />
                </span>
              </a>
            </div>
          ) : (
            <DropDown disabled={true} defaultvalue={''} label={'Sender Image'} />
          )}
        </Item>
      </Box>
    )
  }

  const handleResetPic = () => {
    setRecImageFile('')
    setTimeout(() => {
      focusElemnt('receiverIdSelect')
    }, 0)
  }
  const IDProof = () => {
    const handleKeydownSId = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.stopPropagation()
        setModal('addReceiverIdProof')
      }
      if (e.key === 'Escape') {
        focusElemnt('simple-tab-1')
      }
      if (e.key === 'Enter') {
        if (idFile) {
          focusElemnt('idImageViewLink')
        } else {
          focusElemnt('receiverIdSelect')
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
        <Item sx={{ width: '50%' }} tabIndex={0}>
          <DropDown
            id="recIdprooftwoi"
            disabled={delRes?.IsDelivered}
            type="file"
            defaultvalue={(delRes?.RecIDProof || '-Select ID-') + (delRes?.idNumber ? ' | ' + delRes?.idNumber : '')}
            data={[]}
            actnTxt={`Edit`}
            showActn={!!idFile}
            onClick={() => {setModal('addReceiverIdProof')}  }
            onKeyDown={handleKeydownSId}
            nextId={'receiverIdSelect'}
            label={'Receiver Id Proof'}
          />
        </Item>
        <input
          style={{ display: 'none' }}
          id="receiver-image-input"
          type="file"
          accept=".jpg,.jpeg,image/jpeg"
          onChange={(e) => {
            e.preventDefault()
            e.stopPropagation()
            const file = e.target.files?.[0]
            if (!file) return
            const isJpg = file.type === 'image/jpeg' && /\.(jpg|jpeg)$/i.test(file.name)
            if (!isJpg) {
              alert('Only JPG images are allowed')
              e.target.value = ''
              return
            }
            setRecImageFile(file)
            setModal()
          }}
        />
        {recImageFile || (delRes?.IsDelivered && delRes?.ReceiverImageURL) ? (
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
              <span>Receiver Image:</span>
              <img
                src={delRes?.IsDelivered ? delRes?.ReceiverImageURL : URL.createObjectURL(recImageFile)}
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
                className="thumbnail blue-color-txt"
                onClick={(e) => e.preventDefault()}
                onKeyDown={(e) => navigation1(e, 'editIdImageLink', iid.senderIdControl)}
              >
                View
                <span>
                  <img className={'right'} src={delRes?.IsDelivered ? delRes?.ReceiverImageURL : URL.createObjectURL(recImageFile)} />
                </span>
              </a>
              {recImageFile && (
                <>
                  <span className="blue-color-txt" style={{ margin: '0px 10px' }}>
                    |
                  </span>
                  <span
                    className="blue-color-txt"
                    id="editIdImageLink"
                    onClick={() => {
                      setModal('mdt.imageSource')
                    }}
                    onKeyDown={(e) => navigation3(e, 'removeIdimagelink', 'idImageViewLink', () => setModal('mdt.imageSource'))}
                  >
                    Edit
                  </span>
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
                      setReceiverTabState(2)
                      if (e.key === ' ') {
                        handleResetPic()
                      }
                    }}
                    onClick={(e) => {
                      e.preventDefault()
                      handleResetPic()
                    }}
                  >
                    remove
                  </a>
                </>
              )}
            </p>
          </Item>
        ) : (
          <Item sx={{ width: '50%', paddingLeft: '8px' }}>
            <label htmlFor="receiver-image-input">
              <DropDown
                id="receiverIdSelect"
                onClick={() => {
                  setModal('mdt.imageSource')
                }}
                type="file"
                defaultvalue={'-Select-'}
                data={[]}
                label={'Receiver Image'}
                onKeyDown={(e) =>
                  e.key === 'Enter' ? setModal('mdt.imageSource') : e.key === 'Escape' ? focusElemnt('recIdprooftwoi') : () => {}
                }
                disabled={delRes?.IsDelivered}
              />
            </label>
          </Item>
        )}
      </Box>
    )
  }

  const OtherInfo = ({ isRecve = false }) => {
    return (
      <Box sx={{ width: '100%', display: 'inline-flex', margin: '5px 0px' }}>
        <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInput
              disabled={true}
              id={`S_code`}
              label={`no`}
              // value={'+91'}
              width="11%"
              type="text"
              name="S_code"
              value={code}
              sx={{ margin: '8px', width: '100%' }}
            />
          </div>
        </Box>

        <Box sx={{ width: '35%', display: 'inline-flex', padding: '0% 0px' }}>
          <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
            <LineInput
              disabled={true}
              label={requiredLabelTxt(`${isRecve ? 'Receiver' : 'Sender'} 2nd Mobile No.`)}
              value={isRecve ? delRes?.ReceiverContactNo2 : delRes?.SenderContactNo2}
            />
          </div>
        </Box>

        <Box sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px' }}>
          <div className={'input--wrapper'} style={{ marginRight: '25px', marginLeft: '16px', width: '100%' }}>
            <LineInput
              disabled={true}
              label={requiredLabelTxt(`${isRecve ? 'Receiver' : 'Sender'} Email Id`)}
              value={isRecve ? delRes?.ReceiverEmailID : delRes?.SenderEmailID}
              sx={{ margin: '8px', width: '100%' }}
            />
          </div>
        </Box>
      </Box>
    )
  }

  const BillInfo = () => {
    return (
      <Box sx={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0% 10px' }}>
        <Item sx={{ width: '50%' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInput disabled={true} label={`Bill No`} value={delRes?.BillNo} sx={{ margin: '8px', width: '100%' }} />
          </div>
        </Item>
        <Item sx={{ width: '25%' }}>
          <div className="input--container" style={{ width: '100%' }}>
            <Datepicker name={'filter_from_dt'} date={delRes.BillDate} type="filter_from_dt" statusChecked={true} label={'Select Date'} />
          </div>
        </Item>
        <Item sx={{ width: '25%' }}>
          <div className={'input--wrapper'} style={{ width: '100%' }}>
            <LineInput disabled={true} label={`Bill Amount`} value={delRes?.BillAmount} sx={{ margin: '8px', width: '100%' }} />
          </div>
        </Item>
      </Box>
    )
  }

  const getPriceSectUI = (data, lastIndex = false) => {
    const { label, type = 'text', id } = { ...data }
    return (
      <div className="priceSection" key={`price_sec_${id}_${label}`}>
        <div className={'input--wrapper btmSpaceNotRequired'}>
          <LineInput type={type} name={id} label={label} value={getDeliveryPriceValue(delRes, id, intCompanyID) || 0} disabled={true} />
        </div>
        <div className="plusSymbl">{lastIndex ? `=` : `+`}</div>
      </div>
    )
  }

  const cnsgnmntUI = (row, index) => (
    <TableRow key={`datasasa_${index}`}>
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput type="text" name="unit" value={row?.Consignment || '-select-'} disabled />
        </div>
      </TableCell>
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput value={row?.Description || ''} disabled />
        </div>
      </TableCell>
      {
        ![GAJRAJ].includes(intCompanyID) && (
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInput value={row?.MethodOfPacking || ''} disabled />
            </div>
          </TableCell>
        )
      }
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput type="text" name="unit" value={row?.Unit || 0} disabled />
        </div>
      </TableCell>
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput value={row?.GoodsValue || 0} disabled />
        </div>
      </TableCell>
      {
        ![GAJRAJ].includes(intCompanyID) && (<>
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInput value={row?.ActualWeight || 0} disabled />
            </div>
          </TableCell>
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInput value={row?.VolumeWeight || 0} disabled />
            </div>
          </TableCell>
          <TableCell>
            <div className={'input--wrapper'}>
              <LineInput value={row.ActualWeight || 0} disabled />
            </div>
          </TableCell>
        </>)
      }
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput value={row?.Rate || 0} disabled />
        </div>
      </TableCell>
      <TableCell>
        <div className={'input--wrapper'}>
          <LineInput value={row?.Freight || 0} disabled />
        </div>
      </TableCell>
    </TableRow>
  )
  const isDelInputDisabled = (i, IsDelivered, extraHamali, AllowDelChgChange, AllowDemChgChange, citywiseBranchList) => {
    if (i === 4 || IsDelivered) {
      return true
    }
    switch (i) {
      case 0: {
        if (!extraHamali) {
          return true
        }
      }
      case 1: {
        if (intCompanyID === 11) {
          return true
        }
        if (delRes?.PaymentType === 3) {
          if (ParentCompanyID === 10 && BookingParentCompanyID === 10) {
            return true
          }
        }
        if (
          loginData.IsSTACargoCompany &&
          [JAIN_COMPANY_ID, JAIN_NEW, JAIN_BABA, JAIN_GUDIA, JAIN_UDAIPUR, JAIN_GANGANANGAR, SIDDHI_VINAYAK].includes(intCompanyID)
        ) {
          if (IsAdmin || IsMTPLAdmin || IsBranchAdmin) {
            return false
          }
        }
        if ([accessNameV2.LIMITED, accessNameV2.UNLIMITED].includes(AllowDelChgChange)) {
          return false
        }
        return true
      }
      case 2: {
        // demmurage
        if (IsSTACargoCompany && delRes?.IsDemurrage) {
          if (IsAdmin || IsMTPLAdmin || IsBranchAdmin) {
            return false
          }
          if (![accessNameV2.NO_RIGHTS,accessNameV2.LIMITED].includes(AllowDemChgChange)) {
            return false
          }
        }
        if ([accessNameV2.LIMITED, accessNameV2.UNLIMITED].includes(AllowDemChgChange)) {
          return false
        }
        return true
      }
      case 3: {
        if (citywiseBranchList?.[0]?.DisableDeliveryCartage === 1) {
          return true
        }
        if (intCompanyID === 11) {
          return true
        }
        if ([accessNameV2.LIMITED, accessNameV2.UNLIMITED].includes(AllowDelChgChange)) {
          return false
        }
        if (companySettings?.IsDelCartage === 0) {
          return true
        }
      }
      case 4:
        return true
      default: {
        return false
      }
    }
  }
  const delivery_sec_class = ['ex-hamali', '', '', '', 'del-gst']
  const getDeliverySectUI = (data, lastIndex = false, i) => {
    const { label, type = 'text', id, width = '8%', readOnly = false } = { ...data }
    lastIndex = (DefaultCurrencyID === 2 && id === 'Del_Cartage') || lastIndex
    const delivery_sec_classUp = DefaultCurrencyID === 2 ? delivery_sec_class.filter((_, index) => index !== 3) : delivery_sec_class
    const hideGST = DefaultCurrencyID === 2 && id === 'Delivery_GST'
    return (
      <div
        key={`delivery_sec_${id}_${label}`}
        className={`${delivery_sec_classUp[i]} deliverySection priceSection`}
        style={{ display: hideGST ? 'none' : 'flex' }}
      >
        <div className={'input--wrapper btmSpaceNotRequired'}>
          <LineinputV2
            disabled={
              delRes?.PaymentType === 3
                ? true
                : isDelInputDisabled(
                    i,
                    delRes?.IsDelivered,
                    IsExtraHamali,
                    AllowDelChgChange,
                    AllowDemChgChange,
                    loginData,
                    citywiseBranchList
                  )
            }
            key={id}
            type={type}
            name={id}
            id={id}
            label={label}
            value={i === 4 && isRCM ? 0 : delRes[id] || 0}
            // onChange={(e) => handleDeliverySect(e, id)}
            onBlur={(e) => handleDeliverySect(e, id)}
            // onKeyDown={(e) => delKeyPress(e, id)}
            color={true}
            filter={floatFilter}
            // disabled={readOnly}
          />
        </div>
        <div className="plusSymbl">{lastIndex ? `` : `+`}</div>
      </div>
    )
  }

  useEffect(() => {
    if (companySettings?.IsDeliveryRCM && IsDeliveryRCM) {
      setShowRCM(true)
    }
    if (companySettings?.IsInforceDeliveryRCM) {
      if (recGstnNo) {
        setIsRCM(true)
        setRCMdisabled(true)
      } else {
        setIsRCM(false)
        setRCMdisabled(false)
      }
    }
  }, [companySettings, IsDeliveryRCM, recGstnNo])
  useEffect(() => {
    if (gstnValidationData.showPopup) {
      setModal('ValidateGSTN')
    } else {
      setModal()
    }
  }, [gstnValidationData])
  const validateGSTAmount = () => {
    if (companySettings?.IsServiceTax === 0 || isRCM || delRes?.PaymentType === 3 || !delRes?.DelGSTAmount) {
      return false
    } else if (!delRes?.Delivery_GST) {
      return true
    }
    return false
  }
  const validateOTP = async () => {
    if (oTPRecipient === userInputOTP) {
      setModal('')
      await setModal('suremodal')
    } else {
      updateAlertError({ show: true, msg: 'Wrong OTP Entered' })
    }
  }
  const sendReceiverOTPRequest = async () => {
    const data = {
      StrEventType: undefined,
      intCompanyID: intCompanyID,
      intUserID: intUserID,
      intBookingID: delRes?.BookingID,
      intMode: 2,
      strContactNo: undefined,
    }
    const res = await luggageSendOTP(data)
    if (res?.Status) {
      setOTPRecipient(res.OTP)
      setModal('Receiver')
    } else {
      setAlert({ show: true, msg: res.ErrMessage })
    }
  }
  const sendRecipientOTPRequest = () => {
    const obj = {
      BookingID: delRes?.BookingID,
      intCompanyID: intCompanyID,
      intUserID: intUserID,
      intMode: 2,
      MobileNo: delRes?.ReceivedByMobile,
      NetAmount: delRes?.finalAmt || 0,
    }
    getDeliveryOTP(obj)
      .then((res) => {
        if (res?.Status == true) {
          setOTPRecipient(res.OTP)
          setModal('Receipient')
        } else {
          setOTPRecipient('')
          setAlert({ show: true, msg: res.ErrMessage })
        }
      })
      .catch((err) => {
        setAlert({ show: true, msg: err })
        console.log('Error:', err)
      })
  }
  const DeliverCargo = (e) => {
    if ((branchConfiguration?.IsSenderIDProof || intCompanyID === RAJESH_TRANSPORT) && !(idFile instanceof File)) {
      handleAlert('Receiver ID Proof Mandatory..!')
      return false
    } else if (branchConfiguration?.IsPhotoIDProofCompulsory && !(recImageFile instanceof File)) {
      handleAlert('Receiver Photo Mandatory..!')
      return false
    }

    if (DeliveryRights[apiPaymentTypes[delRes?.PaymentType]] !== 1) {
      handleAlert(`${delRes?.PaymentTypeDet} Luggage delivery rights not assigned to the user`, '')
    } else if (!delRes?.idNumber && delRes?.RecIDProof !== 'Other' && IsDeliveryNoCompulsory === 1) {
      setModal('addReceiverIdProof')
      handleAlert(error.REC_ID_PROOF)
    } else if (!delRes?.ReceivedBy) {
      handleAlert(error.RECIPIENT_NAME, 'recipentName')
    } else if (!delRes?.ReceivedByMobile && IsDeliveryNoCompulsory === 1) {
      handleAlert(error.RECIPIENT_CONTACT, 'recConNo')
    } else if (delRes?.ReceivedByMobile && delRes?.ReceivedByMobile.length < MobileNoULimit && IsDeliveryNoCompulsory === 1) {
      handleAlert(error.RECIPIENT_CONTACT_LENGTH)
    } else if (isRCM && !gstRegex.test(recGstnNo)) {
      handleAlert(error.RECEIVER_GST)
    } else if (validateGSTAmount()) {
      handleAlert('GST Amount Can not be 0')
    } else if (delRes?.PaymentType === 0) {
      handleAlert('Please Select The Method Of Payment')
    } else if ([2, 4, 7].includes(delRes?.PaymentType) && delRes?.ModeID === 2 && !delRes?.ReceivingPartyName) {
      handleAlert('Please Select The Party Name')
    } else if (delRes?.strVehicleNo && delRes?.strVehicleNo.length !== 10) {
      handleAlert('Please Enter complete vehicle number')
    } else {
      if (delRes?.HasDeliveryOtp) {
        sendReceiverOTPRequest()
      } else if (delRes?.IsRecipientDeliveryOTP === 1) {
        sendRecipientOTPRequest()
      } else {
        setModal('suremodal')
      }
    }
  }

  const cencellDelivery = () => {
    if (!cencelDeliveryData?.Remarks) {
      handleAlert(error.CANCEL_REMARKS, 'DelRemark')
    } else {
      setModal('cencelmodal')
    }
  }
  const CancelClose = () => {
    setModal()
  }
  const Sureclose = () => {
    setModal()
  }
  const successClose = () => {
    setModal()
    window.location.reload(false)
    focusElemnt('DeliveryCargo')
  }
  const confirmDelivery = (data) => {
    const deliveryFormattedData = getDeliveryData(loginData, delRes)
    const deliveryData2 = { ...deliveryFormattedData, ...data }
    if (!deliveryData2?.intPaymentType) {
      handleAlert('Please Select The Method Of Payment')
    } else {
      try {
        if (idFile instanceof File) {
          uploadFile(idFile, '1').then((res) => {
            if (recImageFile instanceof File) {
              uploadFile(recImageFile, '2')
                .then((res1) => {
                  PostDelivery({
                    ...deliveryData2,
                    strIDProofimgurl: res,
                    strreceiverimgurl: res1,
                    intBookingID: delRes?.BookingID || 0,
                  })
                })
                .catch((err) => {})
            } else {
              PostDelivery({
                ...deliveryData2,
                strIDProofimgurl: res,
                intBookingID: delRes?.BookingID || 0,
              })
            }
          })
        } else if (recImageFile instanceof File) {
          uploadFile(recImageFile, '2')
            .then((res1) => {
              PostDelivery({
                ...deliveryData2,
                strreceiverimgurl: res1,
                intBookingID: delRes?.BookingID || 0,
              })
            })
            .catch((err) => {})
        } else {
          PostDelivery({
            ...deliveryData2,
            intBookingID: delRes?.BookingID || 0,
          })
        }
      } catch (error) {
        console.log(error)
      } finally {
        ResetData()
        setModal()
      }
    }
  }
  const cencelDeliveryy = () => {
    cencelDelivery(loginData, cencelDeliveryData)
    setModal()
  }
  const TicketPrint = (reprint = false) => {
    if (sessionStorage.getItem('DeviceID')) {
      const data = {
        BookingID: delRes?.BookingID,
        UserID: intUserID,
        BranchID: intBranchID,
        CompanyID: intCompanyID,
        LRNO: delRes?.LRNO,
      }
      downloadTextFile(data, 'DeliveryID_')
      setTimeout(() => {
        window.location.reload(false)
      }, 100)
    } else {
      const data = {
        intBookingID: delRes?.BookingID,
        intBranchID: intBranchID,
        intUserID: intUserID,
        strLRNO: delRes?.LRNO,
      }
      luggegePrint(data, reprint)
      setModal()
    }
  }
  const cancelDeliverySuccessModal = () => {
    const data = {
      successMessage: 'Successfull cancel deliver this luggage',
      buttonId1: 'deliveryyes',
      yesAction: () => {
        setModal()
        window.location.reload(false)
      },
    }
    return <SuccessPopUp1 data={data} updateModal={setModal} />
  }
  const DeliverySuccessModal = () => {
    const data = {
      successMessage: 'Successfull deliver this luggage',
      otherMessage: 'Do you want Print this luggage ?',
      buttonId1: 'deliveryyes',
      buttonId2: '',
      yesAction: () => {
        TicketPrint()
      },
      noAction: () => {
        successClose()
        focusElemnt('DeliveryCargo')
        window.location.reload(false)
      },
    }
    return <SuccessPopUp data={data} updateModal={setModal} />
  }

  const sureModal = () => {
    const data = {
      sendMobNo: delRes?.SenderMobileNo,
      destBrnch: delRes?.DestinationBranchName,
      sendMobNo2: delRes?.SenderContactNo2,
      sendMailId: delRes?.SenderEmailID,
      recMobNo2: delRes?.ReceiverContactNo2,
      recMailId: delRes?.ReceiverEmailID,
      selBookingType: delRes?.PaymentTypeDet,
      EWayBillNo: delRes?.EWayBillNo || '',
      grossAmt: delRes?.gross_total_due || 0,
      selectedPartyName: delRes?.ReceivingPartyName,
      senderIdProof: delRes?.IDProofName,
      opgstin: delRes?.OperatorGSTIN,
      CCR: delRes?.Remarks || '',
      cmnt: '',
      discount: delRes?.Discount || 0,
      pickupAddressObj: {},
      deliveryAddressObj: {},
      ttype: 'D',
      showMpesa: () => {
        setShowMpesa(true)
      },
      yesAction: (data) => {
        confirmDelivery(data)
      },
      noAction: () => Sureclose(),
      billNo: delRes?.PartyBillNo || '',
      PaymentTypeDet: delRes?.PaymentTypeDet || '',
      billDate: delRes?.BillDate || '',
      billAmount: delRes?.BillAmount || '',
      sendName: delRes?.Sender || '',
      senGstnNo: delRes?.SenderGSTN || '',
      senCNnST: delRes?.SenderAddress,
      recMobNo: delRes?.RecMobileNo,
      recName: delRes?.RecName,
      recGstnNo: delRes?.ReceiverGSTN || '',
      recCNnST: delRes?.RecAddress,
      consignerCheck: !!delRes?.IsSenderParty,
      consigneeCheck: !!delRes?.IsReceivedParty,
      consignmntData: delResList,
      formattedLrData: delRes,
      finalAmt: delRes?.finalAmt || 0,
      startingCity: delRes?.BookingCityName || '',
      startBranch: delRes?.BookingBranchName || '',
      selectedMethod: delRes?.ModeName,
      recipientName: delRes?.ReceivedBy,
      recipientMobNo: delRes?.ReceivedByMobile,
      delRemark: delRes?.strRemarks || '',
      mopResp: methodOfPckgTypes,
      priceSecList: priceSection,
      grossTotal: delRes?.gross_total,
      DeliveryExpense: delRes?.DeliveryExpense,
      DefaultCurrencyID,
    }
    return (
      <>
        <DeliveryConfirm
          data={data}
          updateModal={setModal}
          deliveryData={getDeliveryData(loginData, delRes)}
          showQr={IsBookingDeliveryWithQR}
          disabledQr={[3, 5, 7, 8].includes(delRes?.PaymentType)}
        />
        {showMpesa ? <BookingConfirmMpesa data={{ ...data, sendMobNo: delRes?.RecMobileNo }} updateModal={setShowMpesa} /> : <></>}
      </>
    )
  }
  const bookAction = (data) => {
    confirmDelivery(data)
  }
  const refundAction = (data) => {
    console.log(data) //later refund integration
  }
  const cencelModaal = () => {
    const data = {
      successMessage: 'Are you sure you want to cancel this luggage delivery ?',
      buttonId1: 'deliveryyes',
      buttonId2: '',
      yesAction: () => {
        cencelDeliveryy()
      },
      noAction: () => CancelClose(),
    }
    return <SuccessPopUp data={data} updateModal={setModal} />
  }
  const saveGSTN = (gst) => {
    if (gst.data.Status === 'Active') {
      setRecGstnNo(gst.GSTN)
      setDelRes((prevState) => ({ ...prevState, ReceiverGSTN: gst.GSTN, GSTNState: gst.data.State }))
      setReceiverTabState(1)
      setTimeout(() => focusElemnt('recIdprooftwoi'), 2)
    }
  }

  const captureCallback = (file) => {
    setOpenCamera(false)
    setRecImageFile(file)
    setModal()
  }
  const onCaptureClick = () => {
    setOpenCamera(true)
  }
  const onUploadClick = () => {
    document.getElementById('receiver-image-input').click()
  }
  const ImageSource = () => {
    return (
      <ImageOptionPopup
        updateModal={setModal}
        onCaptureClick={onCaptureClick}
        onUploadClick={onUploadClick}
        DisablePhotoIDUpload={branchConfiguration?.DisablePhotoIDUpload}
      />
    )
  }
  const ShowIdProofPopup = () => {
    const data = {
      headTxt: 'Receiver ID Proof',
      idProofList: idProofList,
      focusedItem: 1,
      idNumber: delRes?.idNumber || '',
      file: idFile || '',
      Lbl: 'Receiver',
      DisablePhotoIDUpload: branchConfiguration?.DisablePhotoIDUpload,
    }
    const methods = {
      onSave: () => {
        setModal()
        if(updatedReceiverSect.length > 1){
          setReceiverTabState(1)
        }
        setTimeout(() => focusElemnt('recIdprooftwoi'), 10)
      },
      updateModal:setModal,
    }
    return <IdProofModalUI data={data} methods={methods} />
  }
  const getPrevIdDelCargo = () => {
    if (
      delRes?.ReceivingPartyID !== 0 ||
      (delRes?.IsDelivered && delRes?.ModeName === 'Cash') ||
      [1, 4, 11, 12, 13].includes(delRes?.ModeID)
    ) {
      if (delRes?.ModeID === 2 || delRes?.ModeID === 1 || delRes?.IsDelivered) {
        return 'deliveryMOP'
      } else {
        return 'deliveryReferanceID'
      }
    } else {
      return 'receivingPartyId'
    }
  }
  const disabledMop = () => {
    if (delRes?.IsDelivered || [5, 10].includes(delRes?.PaymentType) || !delRes?.gross_total) return true
    if (
      [1, 1247, 1008, 2655].includes(intCompanyID) ||
      (IsSTACargoCompany === 1 && intCompanyID !== 11) ||
      (delRes?.PaymentType === 2 && intCompanyID === 11)
    ) {
      return false
    }
    return true
  }
  const filterHeader = [JAIN_NEW,JAIN_COMPANY_ID].includes(intCompanyID) ? lrListHeader.filter((item) => !['FormattedLRNO','CurrentCity'].includes(item.field)) : lrListHeader
  const hiddenColumnsForCompany1 = ['pack_method', 'wt_actual', 'wt_volume', 'wt_charge'];
  const filteredCnsgnmntSection =[GAJRAJ].includes(intCompanyID)? cnsgnmntSection.filter((item) => !hiddenColumnsForCompany1.includes(item.id)): cnsgnmntSection;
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
          <Box sx={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0% 10px' }}>
            {GetActivityUI(isPopup ? "Delivery" : currentView, isPopup ? true : isOnlyDelivery)}
            <Item sx={{ width: '100%' }}>
              <DropDown defaultvalue={delRes?.BookingCityName || ''} label={`Starting City`} disabled />
            </Item>
          </Box>
          <Box sx={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0% 10px' }}>
            <Item
              sx={{ width: '50%', paddingBottom: '0px' }}
              onKeyDown={(e) => {
                navigation2(e, '', 'activitytype')
              }}
            >
              <LrInput fetchDeliveryDetails={fetchDeliveryDetails} fetchLrList={fetchLrList} />
            </Item>
            <Item sx={{ width: '50%', paddingBottom: '0px' }}>
              <DropDown label={'Starting Branch'} defaultvalue={delRes?.BookingBranchName || ''} disabled />
            </Item>
          </Box>
        </Item>
        <Item sx={{ width: '100%', paddingBottom: '0px', paddingTop: '16px' }}>
          <Box sx={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0% 10px' }}>
            <Item sx={{ width: '100%' }}>
              <DropDown label={'Destination City'} defaultvalue={strCityName} width="100%" disabled />
            </Item>
            <Item sx={{ width: '100%' }}>
              <DropDown
                defaultvalue={displayPaymentType}
                width="100%"
                searchPlaceholder={'Search Booking Type'}
                label={`Booking Type`}
                disabled
              />
            </Item>
          </Box>
          <Box sx={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0% 10px' }}>
            <Item sx={{ width: '100%', paddingBottom: '0px' }}>
              <DropDown label={'Destination Branch'} defaultvalue={delRes?.DestinationBranchName || ''} disabled />
            </Item>
            <Item sx={{ width: '100%', paddingBottom: '0px' }}>
              <div
                style={{
                  backgroundColor: '#edf8ff',
                  width: '100%',
                  fontSize: 13,
                  padding: '11px 14px',
                  borderRadius: '4px',
                  fontWeight: 700,
                  color: '#f00',
                }}
              >
                {delRes?.PaymentType ? `LR Status : ${delRes.IsDelivered ? 'Delivered' : 'Destination Received'}` : ''}
                {'\u200B'}
                {delRes?.ReceiptDate ? <> | {delRes.ReceiptDate}</> : <></>}
              </div>
            </Item>
          </Box>
        </Item>
      </Stack>
      <Stack direction="row" spacing={2}>
        <Item style={{ flexGrow: 1, width: '100%', display: 'inline-flex', padding: '0px', marginLeft: '20px' }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              width: '100%',
              color: 'black',
            }}
          >
            <div style={{ padding: '0px 8px', fontSize: '13px', fontWeight: 'bold' }}>Sender Details</div>
            <span style={{ fontSize: 'large', color: '#e0e0e0' }}>|</span>
            <FormControlLabel
              value="end"
              control={<Checkbox checked={!!delRes?.IsSenderParty} sx={{ marginLeft: '8px' }} />}
              label="Consigner"
              labelPlacement="end"
            />
            <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
          </Box>
        </Item>
        <Item
          sx={{
            width: '50px',
            display: 'inline-flex',
            padding: '0% 5px',
            height: '50px',
            marginLeft: '-6px !Important',
            marginRight: '4px !Important',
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
          sx={{
            flexGrow: 1,
            width: '100%',
            display: 'inline-flex',
            padding: '0% 0px',
            marginLeft: '0px !Important',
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
            <div style={{ padding: '0px 0px', fontSize: '13px', fontWeight: 'bold', paddingRight: '8px' }}>Receiver Details</div>
            <span style={{ fontSize: 'large', color: '#e0e0e0' }}>|</span>
            <FormControlLabel
              value="end"
              control={<Checkbox checked={!!delRes?.IsReceivedParty} sx={{ marginLeft: '8px' }} />}
              label="Consignee"
              labelPlacement="end"
            />
            <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '17px' }}></Divider>
          </Box>
        </Item>
      </Stack>
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            style={{
              width: '1.6px',
              backgroundColor: '#0086ff',
              marginLeft: '6px',
            }}
            flexItem
          />
        }
        spacing={2}
      >
        <Item style={{ width: '100%', marginLeft: '10px' }}>
          <Box sx={{ width: '100%', display: 'inline-flex' }}>
            <Box sx={{ width: '85px', paddingBottom: '0px', marginLeft: '8px' }}>
              <DropDownOA
                label={'ISD'}
                defaultvalue={sendISDCode?.name || ''}
                data={kenyaISDCodes || []}
                isObjArr={true}
                dataKey={`name`}
                idKey={`id`}
                disabled={true}
                width="85px"
              />
            </Box>
            <Box sx={{ width: '33%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
                <LineInput
                  disabled={true}
                  label={requiredLabelTxt(`${delRes?.IsSenderParty ? 'Consigner' : 'Sender'} Mobile No.`)}
                  value={delRes?.SenderMobileNo}
                />
              </div>
            </Box>

            <Box sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px' }}>
              <div
                className={'input--wrapper slide-input'}
                style={{ marginRight: '0px', marginLeft: '16px', width: '100%', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <LineInput
                  disabled={true}
                  label={requiredLabelTxt(` Sender  Name`)}
                  value={delRes?.Sender}
                  sx={{ margin: '8px', width: '100%' }}
                />

                {isOpen ? (
                  <RemoveCircleIcon
                    id="iconBox1"
                    className="icon active"
                    style={{ fontSize: '24px', color: 'blue' }}
                    onClick={() => setIsOpen(false)}
                  />
                ) : (
                  <AddCircleIcon id="iconBox" className="icon active" style={{ fontSize: '24px' }} onClick={() => setIsOpen(true)} />
                )}
              </div>
            </Box>
          </Box>
        </Item>
        <Item style={{ width: '100%', marginLeft: '25px !important' }}>
          <Box sx={{ width: '100%', display: 'inline-flex' }}>
            <Box sx={{ width: '85px', paddingBottom: '0px', marginLeft: '8px' }}>
              <DropDownOA
                id={'ISDCode'}
                label={'ISD'}
                defaultvalue={recISDCode?.name || ''}
                data={kenyaISDCodes || []}
                isObjArr={true}
                dataKey={`name`}
                idKey={`id`}
                width="85px"
                disabled={true}
                searchPlaceholder={'Search ISD Code'}
                onSelect={(val) => setRecISDCode(val)}
              />
            </Box>
            <Box sx={{ width: '32%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
                <LineInput
                  disabled={true}
                  label={requiredLabelTxt(`${delRes?.IsReceivedParty ? 'Consignee' : 'Receiver'} Mobile No.`)}
                  type="text"
                  value={delRes?.RecMobileNo}
                />
              </div>
            </Box>
            <Box sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px' }}>
              <div
                className={'input--wrapper'}
                style={{ marginRight: '0px', marginLeft: '16px', width: '100%', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <LineInput
                  disabled={true}
                  label={requiredLabelTxt(`Receiver Name`)}
                  value={delRes?.RecName}
                  sx={{ margin: '8px', width: '100%' }}
                />
                {isOpen ? (
                  <RemoveCircleIcon
                    id="iconBox1"
                    className="icon active"
                    style={{ fontSize: '24px', color: 'blue' }}
                    onClick={() => setIsOpen(false)}
                  />
                ) : (
                  <AddCircleIcon id="iconBox" className="icon active" style={{ fontSize: '24px' }} onClick={() => setIsOpen(true)} />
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
            style={{
              width: '1.6px',
              backgroundColor: '#0086ff',
              marginLeft: '6px',
            }}
            flexItem
          />
        }
        spacing={2}
      >
        <Item sm={6} style={{ width: '50%', marginLeft: '10px', padding: '0px' }} id="first">
          {isOpen && (
            <Box sx={{ width: '100%', display: 'inline-flex' }} className="form-wrapper-slide">
              <Box sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px' }}>
                <div className={'input--wrapper'} style={{ width: '100%', marginLeft: '19px', marginRight: '25px' }}>
                  <LineInput label={`Sender City & State`} value={delRes?.SenderAddress} disabled={true} icon={'chkcirle'} />
                </div>
              </Box>
            </Box>
          )}
        </Item>

        <Item sm={6} style={{ width: '50%', marginLeft: '16px !important', padding: '0px' }} id="second">
          {isOpen && (
            <Box sx={{ width: '100%', display: 'inline-flex' }} className="form-wrapper-slide-2">
              <Box sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px' }}>
                <div className={'input--wrapper'} style={{ width: '100%', marginLeft: '19px', marginRight: '25px' }}>
                  <LineInput label={`Receiver City & State`} value={delRes?.RecAddress} disabled={true} icon={'chkcirle'} />
                </div>
              </Box>
            </Box>
          )}
        </Item>
      </Stack>

      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            style={{
              width: '1.6px',
              marginLeft: '0',
              backgroundColor: '#0086ff',
            }}
            flexItem
          />
        }
        spacing={2}
        className={`TabSec`}
      >
        <Box style={{ width: '100%', marginLeft: '10px', padding: '0px 19px' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={senderTabState} onChange={handleSenderSect} aria-label="bsic tabs example">
              {updatedSenderSect.map((reqType, index) => (
                <Tab key={`sender_${index}`} label={reqType.name} {...a11yProps(index)} />
              ))}
            </Tabs>
          </Box>
          {updatedSenderSect.map((reqType, index) => (
            <TabPanel value={senderTabState} key={'5404desw' + index} index={index}>
              {reqType.id === 0 ? <SenGstSec /> : <></>}
              {reqType.id === 1 ? <SenIDProof /> : <></>}
              {reqType.id === 2 ? <OtherInfo isRecve={false} /> : <></>}
              {reqType.id === 3 ? <BillInfo isRecve={false} /> : <></>}
              {reqType.id === 4 ? reqType.name : <></>}
            </TabPanel>
          ))}
        </Box>
        <Box style={{ width: '100%', marginLeft: '10px', padding: '0px 19px' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={receiverTabState} onChange={handleReceiverSectContent} aria-label="basic tabs example">
              {updatedReceiverSect.map((reqType, index) => (
                <Tab
                  key={`RecvSec_${index}`}
                  label={reqType.name}
                  {...receiverTabIds(index)}
                  onFocus={() =>
                    setTimeout(() => {
                      focusElemnt(receiverfocusIDS[updatedReceiverSect[receiverTabState].id])
                    }, 1)
                  }
                />
              ))}
            </Tabs>
          </Box>
          {updatedReceiverSect.map((reqType, index) => (
            <TabPanel value={receiverTabState} key={'54esw' + index} index={index}>
              {reqType.id === 0 ? <GSTSec isRecve={true} /> : <></>}
              {reqType.id === 1 ? <OtherInfo isRecve={true} /> : <></>}
              {reqType.id === 2 ? reqType.name : <></>}
              {reqType.id === 3 ? <IDProof /> : <></>}
            </TabPanel>
          ))}
        </Box>
      </Stack>
      <Box sx={{ display: 'flex', width: '100%', padding: '10px 30px' }} className={`consignments_section`}>
        <TableContainer component={Paper}>
          <TableUI
            aria-label="simple table"
            style={{
              background: colors[delRes?.PaymentType - 1],
            }}
          >
            <TableHead>
              <TableRow>
                {filteredCnsgnmntSection.map((data, index) => (
                  <TableCell key={`cnsgnmntSect_${index}`} style={{ width: data.width }}>
                    {' '}
                    {data.label}{' '}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>{delResList.length ? delResList.map((row, index) => cnsgnmntUI(row, index)) : cnsgnmntUI({}, 0)}</TableBody>
          </TableUI>
        </TableContainer>
      </Box>
      <Box sx={{ display: 'flex', width: '100%', padding: '0px 26px', alignItems: 'center' }} className={`priceSec delivery`}>
        {priceSection.map((data, i, { length }) => getPriceSectUI(data, i + 1 === length))}
        <Item sx={{ width: '8%', marginLeft: '2px', paddingTop: '13px', paddingBottom: '13px' }} className={`Del_Grs_amt`}>
          <div style={{ background: '#00ff72 !important' }}>Gross Amt</div>
          <div>{delRes?.gross_total || 0}</div>
        </Item>
      </Box>
      <div className="bottom-section">
        <Box
          className="amountCalculation"
          sx={{
            display: 'flex',
            width: '100%',
            padding: '0px 21px',
            alignItems: 'center',
            background: '#f0fcf4',
            borderTop: '1px solid #e6e6e6',
            borderBottom: '1px solid #e6e6e6',
          }}
        >
          <Item sx={{ width: '17%' }} style={{ background: '#f0fcf4' }}>
            <div className={`deliverySection priceSection`} style={{ width: '100%' }}>
              <div className={'input--wrapper btmSpaceNotRequired'} style={{ width: '100%', position: 'relative' }}>
                <LineinputV2
                  label="Vehicle Number"
                  filter={sanitizeVehicleNumber}
                  id="VehicleNumberIn"
                  value={vehicleNo}
                  onFocus={() => {
                    setTimeout(() => {
                      focusElemnt('VehicleNumberIn')
                    }, 0)
                  }}
                  onBlur={({ target: { value: strVehicleNo } }) => {
                    setDelRes((prevState) => ({ ...prevState, strVehicleNo }))
                    setVehicleNo(strVehicleNo)
                  }}
                  disabled={delRes?.IsDelivered}
                  maxLength={10}
                  onKeyDown={(e) => navigation1(e, 'ExtraHamli', 'receiver-tab-0')}
                />
                <Tooltip
                  title={'Enter vehicle Number with No Space and Hypens'}
                  PopperProps={{
                    sx: {
                      position: 'absolute !important',
                      '& .MuiTooltip-tooltip': {
                        backgroundColor: '#000000',
                        color: '#FFF',
                        minHeight: '30px',
                        display: 'flex',
                        fontWeight: '500',
                        alignItems: 'center',
                        fontSize: '12px',
                        whiteSpace: 'pre-line',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: '6px',
                          left: '50%',
                          marginLeft: '-8px',
                          borderWidth: '8px 8px 0 8px',
                          borderStyle: 'solid',
                          borderColor: '#000 transparent transparent transparent',
                        },
                      },
                    },
                  }}
                  placement={'top'}
                >
                  <span style={{ margin: '0px 4px', position: 'absolute', right: '10px', top: '10px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                      <g>
                        <path
                          d="M7.99992 11.4287C8.18881 11.4287 8.34714 11.3648 8.47492 11.237C8.6027 11.1093 8.66658 10.9509 8.66658 10.762V8.09538C8.66658 7.90649 8.6027 7.74816 8.47492 7.62038C8.34714 7.4926 8.18881 7.42871 7.99992 7.42871C7.81103 7.42871 7.6527 7.4926 7.52492 7.62038C7.39714 7.74816 7.33325 7.90649 7.33325 8.09538V10.762C7.33325 10.9509 7.39714 11.1093 7.52492 11.237C7.6527 11.3648 7.81103 11.4287 7.99992 11.4287ZM7.99992 6.09538C8.18881 6.09538 8.34714 6.03149 8.47492 5.90371C8.6027 5.77593 8.66658 5.6176 8.66658 5.42871C8.66658 5.23982 8.6027 5.08149 8.47492 4.95371C8.34714 4.82593 8.18881 4.76204 7.99992 4.76204C7.81103 4.76204 7.6527 4.82593 7.52492 4.95371C7.39714 5.08149 7.33325 5.23982 7.33325 5.42871C7.33325 5.6176 7.39714 5.77593 7.52492 5.90371C7.6527 6.03149 7.81103 6.09538 7.99992 6.09538ZM7.99992 14.762C7.0777 14.762 6.21103 14.587 5.39992 14.237C4.58881 13.887 3.88325 13.412 3.28325 12.812C2.68325 12.212 2.20825 11.5065 1.85825 10.6954C1.50825 9.88427 1.33325 9.0176 1.33325 8.09538C1.33325 7.17315 1.50825 6.30649 1.85825 5.49538C2.20825 4.68427 2.68325 3.97871 3.28325 3.37871C3.88325 2.77871 4.58881 2.30371 5.39992 1.95371C6.21103 1.60371 7.0777 1.42871 7.99992 1.42871C8.92214 1.42871 9.78881 1.60371 10.5999 1.95371C11.411 2.30371 12.1166 2.77871 12.7166 3.37871C13.3166 3.97871 13.7916 4.68427 14.1416 5.49538C14.4916 6.30649 14.6666 7.17315 14.6666 8.09538C14.6666 9.0176 14.4916 9.88427 14.1416 10.6954C13.7916 11.5065 13.3166 12.212 12.7166 12.812C12.1166 13.412 11.411 13.887 10.5999 14.237C9.78881 14.587 8.92214 14.762 7.99992 14.762Z"
                          fill="#777"
                        />
                      </g>
                    </svg>
                  </span>
                </Tooltip>
              </div>
            </div>
          </Item>
          <Item sx={{ width: '13%' }} style={{ background: '#f0fcf4' }}>
            <div
              style={{
                background: '#1eb24b',
                color: '#fff',
                padding: '10px 11px',
                fontSize: '13px',
                fontWeight: 'bold',
                borderRadius: '3px',
              }}
            >
              Gross Amt (Due)
              <br />
              <span>{delRes?.gross_total_due || 0}</span>
            </div>
          </Item>
          <div className="plusSymbl" sx={{ width: '2%' }}>
            +
          </div>
          <Item sx={{ width: '6%' }} style={{ background: '#f0fcf4' }}>
            <div style={{ background: '#f0fcf4', color: '#000', padding: '19px 0px', fontSize: '14px' }}>Delivery Charges</div>
          </Item>
          {deliveryCharge.map((data, i, { length }) => {
            return getDeliverySectUI(data, i + 1 === length, i)
          })}
          <span className="plusSymbl">{`-`}</span>
          <Box sx={{ width: '7%', display: 'inline-flex', paddingLeft: ' 2px', paddingRight: '2px', marginTop: '16px' }}>
            <div className={'input--wrapper'} style={{ width: '100%' }}>
              <LineInputV2
                id={`Discount`}
                type={'text'}
                name={'Discount'}
                label={'Discount'}
                filter={floatFilter}
                value={[2, 4, 7].includes(delRes?.PaymentType) && AllowDeliveryDisc ? delRes?.Discount || 0 : 0}
                onBlur={handleDiscount}
                onKeyDown={(e) => delKeyPress(e, 'Discount')}
                disabled={[2, 4, 7].includes(delRes?.PaymentType) && AllowDeliveryDisc && !delRes?.IsDelivered ? false : true}
                color={true}
              />
            </div>
          </Box>
          <div className="equal plusSymbl">=</div>
          <Item
            sx={{ width: '11%', marginLeft: '10px', padding: '8px', paddingTop: '13px', paddingBottom: '13px' }}
            className={`Del_Grs_amt`}
          >
            <div style={{ background: '#00ff72 !important' }}>Total OutStanding</div>
            <div>{delRes?.finalAmt || 0}</div>
          </Item>
        </Box>
        <Stack
          direction="row"
          spacing={2}
          className={`bottom-end-row deliveryDetails`}
          style={{ padding: '0px 26px', paddingTop: '10px', paddingBottom: '20px' }}
        >
          <Box sx={{ width: '100%', display: 'inline-flex', alignItems: 'center' }} style={{ background: '#f0fcf4' }}>
            <Box sx={{ width: `19%`, display: 'inline-flex', padding: '0% 0px', paddingLeft: '0px' }}>
              <div className={'input--wrapper'} style={{ width: '100%', marginRight: '8px' }}>
                <LineInputV2
                  id={`recipentName`}
                  label={requiredLabelTxt(`Recipient Name`)}
                  width="11%"
                  type="text"
                  value={delRes?.ReceivedBy || ''}
                  onBlur={(e) => {
                    setDelRes((prevState) => ({ ...prevState, ReceivedBy: e.target.value }))
                  }}
                  onKeyDown={(e) => recipientncr(e, 'recipentName')}
                  sx={{ margin: '8px', width: '100%' }}
                  disabled={delRes?.IsDelivered}
                  color={true}
                />
              </div>
            </Box>
            {DefaultCurrencyID === 2 ? (
              <Box sx={{ width: '115px', paddingBottom: '0px', marginRight: '8px' }} style={{ background: '#f0fcf4' }}>
                <DropDownOA
                  id={'ISDCode'}
                  label={'ISD'}
                  defaultvalue={recpISDCode?.name || ''}
                  data={kenyaISDCodes || []}
                  isObjArr={true}
                  dataKey={`name`}
                  idKey={`id`}
                  width="115px"
                  searchPlaceholder={'Search ISD Code'}
                  onSelect={(val) => {
                    setDelRes((prevState) => ({ ...prevState, RecvCountryCode: val.name }))
                    setRecpISDCode(val)
                  }}
                  color={true}
                  disabled={delRes?.IsDelivered}
                />
              </Box>
            ) : (
              <></>
            )}
            <Box sx={{ width: `21%`, display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ width: '100%', marginRight: '8px' }}>
                <LineInputV2
                  id={`recConNo`}
                  label={requiredLabelTxt(`Recipient Contact No`, IsDeliveryNoCompulsory === 1)}
                  width="11%"
                  type="text"
                  name="recConNo"
                  value={delRes?.ReceivedByMobile || ''}
                  maxLength={MobileNoULimit}
                  onBlur={(e) => {
                    let val = e.target.value
                    if ((val.length < loginData.MobileNoLLimit || val.length > MobileNoULimit) && val.length) {
                      setAlert({ show: true, msg: error.SENDER_PHONE, nextId: e.target.id })
                      setDelRes((prevState) => ({ ...prevState, ReceivedByMobile: '' }))
                    } else {
                      setDelRes((prevState) => ({ ...prevState, ReceivedByMobile: e.target.value }))
                    }
                  }}
                  filter={(val) => phonefilter(val, MobileNoULimit, intCompanyID)}
                  onKeyDown={(e) => recipientncr(e, 'recConNo')}
                  sx={{ margin: '8px', width: '100%' }}
                  disabled={delRes?.IsDelivered}
                  color={true}
                />
              </div>
            </Box>

            <Box sx={{ width: '21%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ width: '100%', marginRight: '8px' }}>
                <LineInput
                  id={`DelRemark`}
                  label={delRes?.IsDelivered ? `Cancel Remarks` : `Delivery Remarks`}
                  width="11%"
                  type="text"
                  name="DelRemark"
                  value={delRes?.strRemarks || ''}
                  onChange={(e) => {
                    setCencelDeliveryData((prevState) => ({ ...prevState, Remarks: e.target.value }))
                    setDelRes((prevState) => ({ ...prevState, strRemarks: e.target.value }))
                  }}
                  onKeyDown={(e) => navigation3(e, showRCM ? 'isRCM' : 'deliveryMOP', 'recConNo')}
                  sx={{ margin: '8px', width: '100%' }}
                  color={true}
                  disabled={false}
                />
              </div>
            </Box>
            {showRCM && (
              <Box sx={{ width: '13%', display: 'inline-flex', padding: '0% 0px', height: '40px' }}>
                <FormControlLabel
                  value="end"
                  sx={{ backgroundColor: RCMdisabled ? '#ddd' : '#f0fcf4', paddingRight: '9px', margin: 0 }}
                  control={
                    <Checkbox
                      id="isRCM"
                      checked={isRCM}
                      sx={{ background: RCMdisabled ? '#ddd' : '#f0fcf4' }}
                      onChange={(e) => {
                        !RCMdisabled &&
                          setIsRCM(!isRCM) &&
                          setDelRes((prevState) => ({ ...prevState, IsDeliveryRCM: e.target.checked ? 1 : 0 }))
                      }}
                      onKeyDown={(e) => navigation3(e, 'deliveryMOP', 'DelRemark')}
                    />
                  }
                  label={<p style={{ margin: 0, backgroundColor: RCMdisabled ? '#ddd ' : '#f0fcf4' }}>Is RCM</p>}
                  labelPlacement="end"
                />
              </Box>
            )}

            <Item sx={{ width: '18%', padding: '0px', paddingRight: '10px' }} style={{ background: '#f0fcf4' }}>
              <DropDownOA
                id="deliveryMOP"
                label={'Method Of Payment'}
                defaultvalue={delRes?.ModeName || ''}
                data={methodOfPaymentData || []}
                isObjArr={true}
                dataKey={`ModeName`}
                idKey={`ModeID`}
                // before functionality
                // after change
                disabled={disabledMop()}
                width="100%"
                onSelect={(value) => {
                  if ([1, 2].includes(value.ModeID)) {
                    setDelRes((prevState) => ({
                      ...prevState,
                      ModeID: value.ModeID,
                      ModeName: value.ModeName,
                      TransactionID: '',
                      AccountNo: '',
                      AccountDet: '',
                    }))
                  } else {
                    setDelRes((prevState) => ({ ...prevState, ModeID: value.ModeID, ModeName: value.ModeName }))
                  }
                  setTimeout(() => {
                    if (value?.ModeID === 2 || value?.ModeID === 1 || delRes?.IsDelivered) {
                      return focusElemnt('receivingPartyId')
                    } else {
                      return focusElemnt('deliveryAccNo')
                    }
                  }, 3)
                }}
                listWidth={'200px'}
                nextId={
                  delRes?.ModeID === 2 || delRes?.ModeID === 1 || delRes?.IsDelivered
                    ? delRes?.ReceivingPartyID !== 0 ||
                      (delRes?.IsDelivered && delRes?.ModeName === 'Cash') ||
                      [1, 4, 11, 12].includes(delRes?.ModeID)
                      ? 'DeliveryCargo'
                      : 'receivingPartyId'
                    : 'deliveryAccNo'
                }
                prevId={showRCM ? 'isRCM' : 'DelRemark'}
                searchPlaceholder={'Search Method of Payment'}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                color={true}
              />
            </Item>
            {DefaultCurrencyID === 2 ? (
              <></>
            ) : (
              <Item sx={{ width: '20%', padding: '0px', backgroundColor: '#f0fcf4' }}>
                <DropDownOA
                  id={'deliveryAccNo'}
                  type="del_account_number"
                  label={'Account No.'}
                  defaultvalue={[1, 2].includes(delRes?.ModeID) ? '' : delRes?.AccountDet || ''}
                  data={bankAccountDetailData || []}
                  isObjArr={true}
                  dataKey={`AccountDet`}
                  idKey={`AccountNo`}
                  listWidth={'350px'}
                  width="100%"
                  searchPlaceholder={'Search Account No.'}
                  disabled={delRes?.ModeID === 2 || delRes?.ModeID === 1 || delRes?.IsDelivered}
                  nextId={'deliveryReferanceID'}
                  prevId={[5, 10].includes(delRes?.PaymentType) ? 'DelRemark' : disabledMop() ? 'isRCM' : 'deliveryMOP'}
                  onSelect={(val) => {
                    setDelRes((prevState) => ({ ...prevState, AccountNo: val.AccountNo, AccountDet: val.AccountDet }))
                  }}
                  color={true}
                />
              </Item>
            )}
            <Box sx={{ width: '20%', display: 'inline-flex', padding: '0% 0px' }}>
              <div
                className={'input--wrapper'}
                style={{
                  width: '100%',
                  marginLeft: '12px',
                  marginRight: '8px',
                }}
              >
                <LineInput
                  id={'deliveryReferanceID'}
                  label={'Referance ID'}
                  type="text"
                  name="del_referance_ID"
                  value={delRes?.TransactionID || ''}
                  onChange={(e) => {
                    setDelRes((prevState) => ({ ...prevState, TransactionID: e.target.value }))
                  }}
                  sx={{ margin: '8px', width: '100%' }}
                  onKeyDown={(e) =>
                    navigation3(
                      e,
                      !delRes?.ReceivingPartyID ||
                        (delRes?.IsDelivered && delRes?.ModeName === 'Cash') ||
                        [1, 4, 11, 12, 13].includes(delRes?.ModeID)
                        ? 'DeliveryCargo'
                        : 'receivingPartyId',
                      'deliveryAccNo'
                    )
                  }
                  // onKeyDown={(e) => recipientncr(e, 'referanceId')}
                  disabled={delRes?.ModeID === 2 || delRes?.ModeID === 1 || delRes?.IsDelivered}
                  color={true}
                />
              </div>
            </Box>
            <Item sx={{ width: '20%', padding: '0px', paddingRight: '10px' }} style={{ background: '#f0fcf4' }}>
              <DropDownOA
                defaultvalue={delRes?.ReceivingPartyName}
                data={partyList}
                width="100%"
                searchPlaceholder={'Search Receiving Party'}
                label={`Receiving Party`}
                id="receivingPartyId"
                dataKey="Party"
                idKey="PartyID"
                onSelect={(value) => {
                  setDelRes((prevState) => ({ ...prevState, ReceivingPartyID: value.PartyID, ReceivingPartyName: value.Party }))
                  setTimeout(() => focusElemnt('DeliveryCargo'), 4)
                }}
                disabled={
                  delRes?.ReceivingPartyID ||
                  (delRes?.IsDelivered && delRes?.ModeName === 'Cash') ||
                  [1, 4, 11, 12, 13].includes(delRes?.ModeID)
                    ? true
                    : false
                }
                nextId={'DeliveryCargo'}
                prevId={delRes?.ModeID === 2 || delRes?.ModeID === 1 || delRes?.IsDelivered ? 'deliveryMOP' : 'deliveryReferanceID'}
              />
            </Item>
            {DefaultCurrencyID === 2 ? (
              <Box sx={{ width: '20%', display: 'inline-flex', padding: '0% 0px' }}>
                <div
                  className={'input--wrapper'}
                  style={{
                    width: '100%',
                    marginLeft: '12px',
                    marginRight: '8px',
                  }}
                >
                  <LineInput
                    id={'deliveryExpenseID'}
                    label={'Delivery Expense'}
                    type="text"
                    name="del_expense_ID"
                    value={delRes?.DeliveryExpense || ''}
                    onChange={(e) => {
                      setDelRes((prevState) => ({ ...prevState, DeliveryExpense: e.target.value }))
                    }}
                    sx={{ margin: '8px', width: '100%' }}
                    disabled={delRes?.IsDelivered}
                    color={true}
                  />
                </div>
              </Box>
            ) : (
              <></>
            )}
            {delRes?.IsDelivered ? (
              <Item sx={{ display: 'flex', background: 'transparent' }}>
                <Button
                  variant="outlined"
                  size="large"
                  style={{
                    borderColor: '#fe5200',
                    color: '#f15a22',
                    fontSize: '15px',
                    fontWeight: 'bold',
                    textTransform: 'Uppercase',
                    marginRight: '10px',
                    height: '42px',
                  }}
                  disabled={!AllowReprint}
                  onClick={() => TicketPrint(true)}
                >
                  Reprint
                </Button>
                {cancelDeliveryRights?.Allowed ? (
                  <Button
                    variant="contained"
                    id="CanceDeliveryCargo"
                    size="large"
                    style={{
                      backgroundColor: '#fe5200',
                      textTransform: 'Uppercase',
                      color: '#fff',
                      fontWeight: 'bold',
                      width: '145px',
                    }}
                    disabled={!CancelRights.Allowed}
                    onClick={() => cencellDelivery()}
                  >
                    Cancel Delivery
                  </Button>
                ) : (
                  <></>
                )}
              </Item>
            ) : (
              <Item
                sx={{
                  width: '22%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  // marginTop: '0px',
                  height: '42px',
                  padding: '0',
                  backgroundColor: '#f0fcf4',
                }}
              >
                <Button
                  id="DeliveryCargo"
                  variant="contained"
                  className="btn btn-primary"
                  autoFocus={false}
                  onClick={(e) => {
                    DeliverCargo(e)
                  }}
                  onKeyDown={(e) => navigation3(e, 'DeliveryCargo', getPrevIdDelCargo())}
                  disabled={!DeliveryRights.Allowed}
                  sx={{
                    width: '100%',
                    letterSpacing: '2px',
                  }}
                >
                  Deliver Cargo
                </Button>
              </Item>
            )}
          </Box>
        </Stack>
      </div>
      {['Receipient', 'Receiver'].includes(modal) ? (
        <ReceipientOTPModel
          saveApi={validateOTP}
          OTP={oTPRecipient}
          isOpen={isSuccess}
          setIsOpen={setIsSuccess}
          sendOTPRequest={modal === 'Receipient' ? sendRecipientOTPRequest : sendReceiverOTPRequest}
          setUserOtp={setUserInputOtp}
          userOTP={userInputOTP}
          to={modal}
          recipientMobNo={modal === 'Receipient' ? delRes?.ReceivedByMobile : delRes?.RecMobileNo}
        />
      ) : null}
      {'addReceiverIdProof' === modal && <ShowIdProofPopup />}

      {'addReceiverPic' === modal && (
        <ImagePreiewPopup
          data={{ src: URL.createObjectURL(recImageFile) }}
          onSave={() => {
            setModal()
            setReceiverTabState(2)
            focusElemnt('recipentName')
          }}
          updateModal={() => {
            setModal()
            setReceiverTabState(2)
            focusElemnt('recipentName')
          }}
        />
      )}
      { modal === 'suremodal' && sureModal()}
      {'cencelmodal' === modal && cencelModaal()}
      {'success' === modal && DeliverySuccessModal()}
      {modal === 'mdt.imageSource' && <ImageSource />}
      {openCamera && <CameraUi captureCallback={captureCallback} updateModal={setOpenCamera} />}

      { modal === 'ValidateGSTN' && (
        <GstnValidationUI gstnValidationData={gstnValidationData} saveGSTN={saveGSTN} updateModal={setModal} />
      )}
      {showList && <LrListUI SelectLrForDelivery={SelectLrForDelivery} header={filterHeader} />}
      {modal === 'unUtilisedQrDelivery' && (
        <UnUtilisedQrPayment
          bookAction={bookAction}
          refundAction={refundAction}
          amount={delRes?.finalAmt || 0}
          buttonLabel={'Deliver Cargo'}
        />
      )}
      {'camcelSuccess' === modal && cancelDeliverySuccessModal()}
    </>
  )
}

const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
  getPartyList,
  PostDelivery,
  cencelDelivery,
  luggegePrint,
  getGstConfig,
  validateGSTN,
  DeliveryBookingTypeColor,
  getBranchOwnParentCompany,
  getDeliveryChrg,
  getDeliveryExtraHamaliChrg,
  GetBookingRatesData,
  updateAlertError,
}

export default connect(mapStateToProps, mapDispatchToProps)(DeliveryActivity)
