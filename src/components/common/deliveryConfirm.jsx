import * as strs from './commonStrings'
import * as iid from './bookingElementId'
import Modal from './modal'
import { Stack, Box, Typography, Button, Paper, Link } from '@mui/material'
import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material/'
import { successPopUpKeyDown } from './snippets'
import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { findObjctByValueFromArrayOfObject, float, focusElemnt, generateChecksum, getFloat } from './helper'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import ImageIcon from '@mui/icons-material/Image'
import HideImageIcon from '@mui/icons-material/HideImage'
import { deliveryQrUrl, timerAtom } from './atoms'
import { useAtom } from 'jotai'
import { modalAtom,alertAtom } from './jotaiState/globalStateAtoms'
import { GetRequest, PostRequest } from './api'
import { urls } from './constants'
import useToken from '../helpers/useTokens'
import { companySettingsAtom, qrProcessignFees } from './jotaiState/commonStateAtoms'
import { getDQRDetailsInsertUpdate } from '../../store/booking/booking_action'
import { useDispatch } from 'react-redux'
import QRTimer from '../header/QRTimer'
import { deliveryDataAtom, deliveryIdFileAtom, deliveryRecImageFileAtom } from './jotaiState/deliveryStateAtoms'
import { deliveryCharge } from '../content/DeliveryActivity/constants'
import { getCurrentDateTime } from './dateHelpers'
export const DeliveryConfirm = (props) => {
  const dispatch = useDispatch()
  const [delRes] = useAtom(deliveryDataAtom)
  const { data, updateModal ,deliveryData} = props
  const {DefaultCurrencyID =0} = data
  const { showQr = false, disabledQr = false } = props
  const { consignmntData, discount, selectedMethod, selectedPartyName } = data
  const { startingCity, startBranch, sendMobNo, sendName, senGstnNo, senCNnST, destBrnch, recMobNo } = data
  const { recName, recGstnNo, recCNnST } = data
  const { billNo, billDate, billAmount, sendMobNo2, sendMailId, recMobNo2, recMailId, pickupAddressObj, deliveryAddressObj } =
    data
  const { EWayBillNo, CCR, cmnt, grossAmt, finalAmt, PaymentTypeDet, } = data
  const { recipientName, recipientMobNo ,delRemark,opgstin,mopResp,priceSecList,grossTotal} = data
  const gstAmount = priceSecList?.[9]?.value ?? 0
  const IsMultipleConsignment = consignmntData.length > 1
  var totalUnits, totalWeight, totalRate, totalFreight
  let  billNoWithoutDate  = billNo.split('~')[0]
  const [processingFees] = useAtom(qrProcessignFees)
  const [idFile] = useAtom(deliveryIdFileAtom)
  const [recImageFile] = useAtom(deliveryRecImageFileAtom)
    
  const { loginData } = useToken()
  const { intBranchID, intCompanyID, intUserID } = loginData
  const [companySettings] = useAtom(companySettingsAtom)
  const { RemoveQRTransFeeFromCustAmt = 0 } = companySettings
  if (IsMultipleConsignment) {
    totalUnits = consignmntData.reduce((n, { unit }) => n + parseInt(unit), 0)
    totalWeight = consignmntData.reduce((n, { wt_charge }) => n + float(wt_charge), 0)
    totalRate = consignmntData.reduce((n, { rate }) => n + float(rate), 0)
    totalFreight = consignmntData.reduce((n, { freight }) => n + float(freight), 0)
  } else {
    totalFreight = consignmntData[0].freight
  }
  const [customerOpen, setCustomerOpen] = useState(false)
  const [gstOpen, setGstOpen] = useState(false)
  const [ReceiverOpen, setReceiverOpen] = useState(false)

  const [QRData, setQRData] = useAtom(deliveryQrUrl)
  const [time, setTime] = useAtom(timerAtom);
  const [remainingTime, setRemainingTime] = useState(false)
  
  const [, setModal] = useAtom(modalAtom)
  const [, setAlert] = useAtom(alertAtom)

  const buttonRef1 = useRef(null)
  const buttonRef2 = useRef(null)
  useEffect(() => {
    buttonRef2.current.focus()
  })
  const [calcwidth, setWidth] = useState(0)
  const widthRef = useRef(null)
  useLayoutEffect(() => {
    setWidth(widthRef.current.offsetWidth)
  }, [widthRef])
  useEffect(() => {
    if (DefaultCurrencyID === 2) {setGstOpen(true);setReceiverOpen(true)}
  }, [DefaultCurrencyID])
  const modalStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
  const bookWithMpesa = () => {
    data?.showMpesa && data?.showMpesa()
  }
  const DeliverWithUPI = () => {
    setModal('unUtilisedQrDelivery')
  }
  const initialTimeoutRef = useRef(null);
  const endTimeoutRef = useRef(null);
  const intervalIdRef = useRef(null)
  const handleCloseIntervals = () => {
    clearInterval(intervalIdRef.current);
    clearTimeout(endTimeoutRef.current);
    clearTimeout(initialTimeoutRef.current);
    intervalIdRef.current = null;
    endTimeoutRef.current = null;
    initialTimeoutRef.current = null;
}
  const handlePayment = async (orderId, rechargeId = 0) => {
    setRemainingTime(true);
    await handleStatus(orderId, rechargeId);

    intervalIdRef.current = setInterval(async () => {
      await handleStatus(orderId, rechargeId);
    }, 10000);
    endTimeoutRef.current = setTimeout(() => {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
      setAlert({ show: true, msg: `Time Out!. Please Try Again`, nextId: '' });
      handleCloseIntervals();
      setRemainingTime(false)
    }, 15 * 60 * 1000);

  };
  const getURL = (amount, transferfee, rechargeId) => {
    let obj = {
      orderId: "_OrderID_",
      amount: amount,
      pgCharge: "0.00",
      pgAmount: amount,
      Status: 'PAYMENT_INITIATED',
      merchantTxnId: "_MTxnID_",
      pgTxnId: '',
      statusTime: getCurrentDateTime(),
      CompanyID: loginData?.intCompanyID,
      BranchID: loginData?.intBranchID,
      qrUTRNumber: '',
      RechargeStatus: '',
      transferfee: transferfee,
      PaymentProductTypeID: 7,
      BusinessVerticalID: 3,
      RechargeID: rechargeId,
      EventType: 'Cargo_Delivery',
      MobileNo: recipientMobNo
    }
    return urls.QRPaymentDetailsInsertV2 + Object.keys(obj).map(key => `${key}=${encodeURIComponent(obj[key])}`).join('&')
  }
  const handleQrGenerate = async () => {
    setRemainingTime(false)
    const processingFee = (processingFees * finalAmt) / 100;
    const finalAmt1 = RemoveQRTransFeeFromCustAmt ? finalAmt : finalAmt + processingFee
    let body = {
      agentid: 0,
      agentuserid: 0,
      amount: finalAmt1,
      application: 'crs',
      branchid: intBranchID,
      branchuserid: intUserID,
      companyid: intCompanyID,
      deviceid: '',
      devicetype: 'web',
      paymentmethod: 'qr',
      tag1: 'crs_cargo_delivery',
      tag2: '',
      transferfee: processingFee,
      vertical: 'cargo',
      checksum: '',
    }
    const saltKey = 'salt-secret'
    const checksumValue = generateChecksum(body, saltKey)
    const payload = {
      ...body, checksum: checksumValue, extraInfo: {
        CrsCallback: getURL(finalAmt1, processingFee, 0)
      }
    }
    PostRequest('https://gpg.iamgds.com/api/v1/orders', payload).then(async (res) => {
      if (res?.isSuccess) {
        setQRData(res?.data?.qrUrl)
        handlePayment(res.data.orderId, 0)
      } else {
        setQRData('')
        setRemainingTime(false)
      }
    })
  }
  const validatedBooking = () => {
    PostRequest(urls.getDeliveryValidation, deliveryData).then((res) => {
      if (res.status === 'Success') {
        handleQrGenerate()
      } else {
        setAlert({ show: true, msg: res?.Message, nextId: '' })
      }
    })
  }
  const handleStatus = (orderId, rechargeId) => {
    GetRequest(`https://gpg.iamgds.com/api/v1/orders/${orderId}/status`, {}).then((statusRes) => {
      if (statusRes?.isSuccess && rechargeId !== null && statusRes?.data?.status !== '') {
        const statusData = statusRes?.data || {}
        let obj = {
          orderId: orderId,
          amount: statusData?.amount,
          pgCharge: statusData?.pgCharge,
          pgAmount: statusData?.pgAmount,
          Status: statusData?.status,
          merchantTxnId: statusData?.merchantTxnId,
          pgTxnId: statusData?.pgTxnId,
          statusTime: statusData?.statusTime,
          CompanyID: intCompanyID,
          BranchID: intBranchID,
          qrUTRNumber: statusData?.qrUTRNumber,
          RechargeStatus: '',
          transferfee: statusData?.transferFee,
          PaymentProductTypeID: 7,
          BusinessVerticalID: 3,
          RechargeID: rechargeId,
          EventType: 'Cargo_Delivery',
          MobileNo: recipientMobNo
        }
        dispatch(getDQRDetailsInsertUpdate(obj)).then((dispatchResult) => {
          if (dispatchResult?.status === "Success") {
            if (statusData.status === 'PAYMENT_SUCCESS') {
              setRemainingTime(false)
              clearInterval(intervalIdRef.current);
              data?.yesAction && data.yesAction({ QrOrderID: orderId, intPaymentType : 8 })
            } else if (statusData.status === 'PAYMENT_FAILURE' || statusData.status === 'PAYMENT_INITIATE_FAILED') {
              setRemainingTime(false)
              clearInterval(intervalIdRef.current);
              setAlert({ show: true, msg: 'PAYMENT FAILED', nextId: '' })
            }
          } else {
            if (dispatchResult?.status === 'Fail') {
              setAlert({ show: true, msg: dispatchResult?.ErrMessage, nextId: '' })
              handleCloseIntervals()
            }
          }
        }).catch((err) => {
          setAlert({ show: true, msg: err, nextId: '' })
        })
      }
    })
  }
  useEffect(() => {
    setQRData('')
    setTime(0)
  }, [])
  useEffect(() => {
    if (time <= 0) return; // Prevent running initially and when reaching 0

    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);
  const minutes = Math.floor(time / 60);
  const seconds = (time % 60).toString().padStart(2, "0");
  return (
    <Modal
      headTxt={'Delivery Confirmation'}
      width={'90%'}
      updateModal={updateModal}
      closeId={iid.closeButton}
      modalClass={'booking-popup'}
      modalStyle={modalStyle}
    >
      <Box component="div" className="booking-confirmation-wrapper">
        <Box display="flex">
          <Box sx={{ width: '100%' }}>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', margin: '15px', boxShadow: 'none', alignItems: 'center' }}
              style={{ margin: 0 }}
              className="booking-confirmation-section"
            >
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                <Box className="sr-row">
                  <Typography className="sr-label color-dark" sx={{ alignItems: 'left' }}>
                    {strs.sourceCity}
                  </Typography>
                  :
                  <Typography className="sr-value color-dark" sx={{ alignItems: 'left', width: calcwidth }}>
                    {startingCity}
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    {strs.sourceBranch}
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                    {startBranch}
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    {strs.senderNo}
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                    {sendMobNo}
                  </Typography>
                </Box>
                <Box style={{ display: customerOpen ? 'block' : 'none' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      {strs.senderName}
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {sendName}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Sender State & City
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {senCNnST}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                <Box className="sr-row">
                  <Typography className="sr-label color-dark" sx={{ alignItems: 'left' }}>
                    {strs.destinationCity}
                  </Typography>
                  :
                  <Typography className="sr-value color-dark" sx={{ alignItems: 'left', width: calcwidth }}>
                    {delRes?.DestinationCityName}
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    {strs.destinationBranch}
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                    {destBrnch}
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    {strs.receiverNo}
                  </Typography>
                  :
                  <Typography ref={widthRef} className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                    {recMobNo}
                  </Typography>
                </Box>
                <Box style={{ display: customerOpen ? 'block' : 'none' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      {strs.receiverName}
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {recName}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Receiver State & City
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {recCNnST}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                <Box className="sr-row">
                  <Typography className="sr-label color-dark" sx={{ alignItems: 'left' }}>
                    Payment Type
                  </Typography>
                  :
                  <Typography className="sr-value color-dark" sx={{ alignItems: 'left', width: calcwidth }}>
                    {PaymentTypeDet}
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    Service Type
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                    Home Delivery
                  </Typography>
                </Box>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    Party Bill No
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                    {billNoWithoutDate || 'NA'}
                  </Typography>
                </Box>
                <Box style={{ display: customerOpen ? 'block' : 'none' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Party Bill Date
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {billDate}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Party Bill Amount
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {billAmount}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              {customerOpen ? (
                <Box className="flex-center-all bcp-link" onClick={() => setCustomerOpen(false)}>
                  <RemoveCircleIcon id="iconBox1" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>Close Informationn</Link>
                </Box>
              ) : (
                <Box className="flex-center-all bcp-link" onClick={() => setCustomerOpen(true)}>
                  <AddCircleIcon id="iconBox" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>More Information</Link>
                </Box>
              )}
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              <Box sx={{ width: '100%', height: '2px', background: '#ccc' }}></Box>
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', margin: '15px', boxShadow: 'none', alignItems: 'center' }}
              style={{ margin: 0 }}
              className="booking-confirmation-section"
            >
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                {DefaultCurrencyID !== 2 ? (
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      {strs.senderGstn}
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {senGstnNo || 'NA'}
                    </Typography>
                  </Box>
                ) : (
                  ''
                )}
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    Sender ID Proof
                  </Typography>
                  :
                  <Typography className="sr-value flex" sx={{ alignItems: 'left', width: calcwidth }}>
                    {delRes?.IDProofName || 'NA'}
                    {recImageFile ? <ImageIcon sx={{ color: 'green' }} /> : <HideImageIcon sx={{ color: 'red' }} />}
                  </Typography>
                </Box>
                <Box style={{ display: gstOpen ? 'block' : 'none' }}>
                  {DefaultCurrencyID !== 2 ? (
                    <>
                      <Box className="sr-row">
                        <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                          Sender Alt. Number
                        </Typography>
                        :
                        <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                          {sendMobNo2 || 'NA'}
                        </Typography>
                      </Box>
                      <Box className="sr-row">
                        <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                          Sender Email ID
                        </Typography>
                        :
                        <Typography className={`sr-value ${sendMailId ? 'lowercase' : ''}`} sx={{ alignItems: 'left', width: calcwidth }}>
                          {sendMailId || 'NA'}
                        </Typography>
                      </Box>
                    </>
                  ) : (
                    ''
                  )}
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Pickup Address
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {pickupAddressObj?.formatted_address || 'NA'}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Pincode
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {pickupAddressObj?.pincode || 'NA'}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                {DefaultCurrencyID !== 2 ? (
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      {strs.receiverGstn}
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {recGstnNo || 'NA'}
                    </Typography>
                  </Box>
                ) : (
                  ''
                )}
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    Receiver ID Proof
                  </Typography>
                  :
                  <Typography className="sr-value flex" sx={{ alignItems: 'left', width: calcwidth }}>
                    {delRes.IDProofName || 'NA'}
                    {delRes.IdProof ? ` | ${delRes.IdProof}` : ''}{' '}
                    {idFile ? <ImageIcon sx={{ color: 'green' }} /> : <HideImageIcon sx={{ color: 'red' }} />}
                  </Typography>
                </Box>
                <Box style={{ display: gstOpen ? 'block' : 'none' }}>
                  {DefaultCurrencyID !== 2 ? (
                    <>
                      <Box className="sr-row">
                        <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                          Receiver Alt. Number
                        </Typography>
                        :
                        <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                          {recMobNo2}
                        </Typography>
                      </Box>
                      <Box className="sr-row">
                        <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                          Receiver Email ID
                        </Typography>
                        :
                        <Typography className={`sr-value ${recMailId ? 'lowercase' : ''}`} sx={{ alignItems: 'left', width: calcwidth }}>
                          {recMailId}
                        </Typography>
                      </Box>
                    </>
                  ) : (
                    ''
                  )}
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Delivery Address
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {deliveryAddressObj?.formatted_address || 'NA'}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Pincode
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {deliveryAddressObj?.pincode || 'NA'}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              {DefaultCurrencyID !== 2 ? (
                <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Operator GSTIN
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {opgstin || 'NA'}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Service Prov. GSTIN
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                      {senGstnNo || 'NA'}
                    </Typography>
                  </Box>
                  <Box style={{ display: gstOpen ? 'block' : 'none' }}>
                    <Box className="sr-row">
                      <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                        Service Rcvr. GSTIN
                      </Typography>
                      :
                      <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                        {recGstnNo || 'NA'}
                      </Typography>
                    </Box>
                    <Box className="sr-row">
                      <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                        Eway Bill Number
                      </Typography>
                      :
                      <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                        {EWayBillNo || 'NA'}
                      </Typography>
                    </Box>
                    <Box className="sr-row">
                      <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                        Eway Bill Date
                      </Typography>
                      :
                      <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                        {'NA'}
                      </Typography>
                    </Box>
                    <Box className="sr-row">
                      <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                        Eway Bill Valid Upto
                      </Typography>
                      :
                      <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                        {'NA'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}></Box>
              )}
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              {gstOpen ? (
                <Box className="flex-center-all bcp-link" onClick={() => setGstOpen(false)}>
                  <RemoveCircleIcon id="iconBox1" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>Close Informationn</Link>
                </Box>
              ) : (
                <Box className="flex-center-all bcp-link" onClick={() => setGstOpen(true)}>
                  <AddCircleIcon id="iconBox" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>More Information</Link>
                </Box>
              )}
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              <Box sx={{ width: '100%', height: '2px', background: '#ccc' }}></Box>
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', margin: '15px', boxShadow: 'none', alignItems: 'center' }}
              style={{ margin: 0 }}
              className="booking-confirmation-section"
            >
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                <Box className="sr-row">
                  <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                    Received By
                  </Typography>
                  :
                  <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                    {recipientName}
                  </Typography>
                </Box>
                <Box style={{ display: ReceiverOpen ? 'block' : 'none' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Receiver Number
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {recipientMobNo}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}>
                {DefaultCurrencyID !== 2 ? (
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Receiver GSTIN
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      {recGstnNo || 'NA'}
                    </Typography>
                  </Box>
                ) : (
                  ''
                )}
                <Box style={{ display: ReceiverOpen ? 'block' : 'none' }}>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Delivery Vehicle
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: '100%' }}>
                      NA{' '}
                    </Typography>
                  </Box>
                  <Box className="sr-row">
                    <Typography className="sr-label" sx={{ alignItems: 'left' }}>
                      Delivery Type
                    </Typography>
                    :
                    <Typography className="sr-value" sx={{ alignItems: 'left', width: calcwidth }}>
                      NA
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box className="sender-receiver" sx={{ width: '100%', borderRadius: '10px' }}></Box>
            </Stack>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              {ReceiverOpen ? (
                <Box className="flex-center-all bcp-link" onClick={() => setReceiverOpen(false)}>
                  <RemoveCircleIcon id="iconBox1" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>Close Informationn</Link>
                </Box>
              ) : (
                <Box className="flex-center-all bcp-link" onClick={() => setReceiverOpen(true)}>
                  <AddCircleIcon id="iconBox" className="icon active" style={{ fontSize: '14px', marginRight: '5px' }} />
                  <Link>More Information</Link>
                </Box>
              )}
            </Stack>
          </Box>
          <Box sx={{ width: '300px', flexShrink: 0, textAlign: 'center' }} style={{ display: showQr ? 'block' : 'none' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
                flexDirection: 'column',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  fontSize: '14px',
                  color: '#444',
                }}
                variant="h5"
              >
                Pay With UPI Qr
              </Typography>
              {QRData ? (
                <>
                  <div
                    id="qrCode"
                    className="QRimg"
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundImage: `url(${QRData})`,
                      padding: '8px',
                      height: '168px',
                      width: '168px',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      border: '1px solid #ccc',
                    }}
                  />
                  {remainingTime ? <QRTimer /> : ''}
                </>
              ) : (
                <Button className="btn btn-primary" onClick={validatedBooking} disabled={disabledQr || !recipientMobNo}>
                  Generate QR
                </Button>
              )}
              {recipientMobNo ? (
                <></>
              ) : (
                <Typography
                  sx={{
                    textTransform: 'uppercase',
                    fontSize: '12px',
                    color: '#ff0000',
                    margin: '15px 25px 0',
                  }}
                  variant="h5"
                >
                  Recipient Mobile No is Mandatory for QR based Delivery.
                </Typography>
              )}
            </div>
          </Box>
        </Box>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
          className="booking-confirmation-section"
        >
          <Box sx={{ width: '100%', height: '2px', background: '#ccc' }}></Box>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
          className="booking-confirmation-section"
        >
          <Box className="color-dark">Freight + Other Charges</Box>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', margin: '15px', boxShadow: 'none' }}
          className="booking-confirmation-section"
        >
          <TableContainer className="table-container" component={Paper}>
            <Table
              className="table-consignment"
              style={{ minWidth: 650 }}
              size="medium"
              sx={{ fontSize: '15px' }}
              aria-label="a dense table"
            >
              <TableHead className="table-consignment-head" style={{ position: `sticky`, top: `0`, background: `#e5f3fa` }}>
                <TableRow>
                  <TableCell width={'10%'}>{strs.consignmentType}</TableCell>
                  <TableCell width={'10%'}>Method of Packing</TableCell>
                  <TableCell width={'6%'} align="right">
                    Total Unit
                  </TableCell>
                  <TableCell width={'8%'} align="right">
                    Declared Value
                  </TableCell>
                  <TableCell width={'8%'} align="right">
                    Actual Weight
                  </TableCell>
                  <TableCell width={'8%'} align="right">
                    Volume Weight
                  </TableCell>
                  <TableCell width={'8%'} align="right">
                    Charged Weight
                  </TableCell>
                  <TableCell width={'4%'} align="right">
                    {strs.rate}
                  </TableCell>
                  <TableCell width={'5%'} align="right">
                    {strs.freight}
                  </TableCell>
                  {consignmntData.length > 1 && (
                    <TableCell width={'7%'} align="right">
                      {'Total Freight'}
                    </TableCell>
                  )}
                  <TableCell width={'8%'} align="right">
                    {'Other Charges'}
                  </TableCell>
                  {DefaultCurrencyID === 2 ? (
                    <></>
                  ) : (
                    <TableCell width={'4%'} align="right">
                      {'GST'}
                    </TableCell>
                  )}
                  <TableCell width={'9%'} align="right">
                    {'Gross LR Amount'}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody className="table-consignment-body">
                {consignmntData?.map((item, index, { length }) => (
                  <TableRow key={index}>
                    <TableCell>{item.Consignment}</TableCell>
                    <TableCell>{findObjctByValueFromArrayOfObject(mopResp, item.MOPID, 'MOPID', 'MOPName')}</TableCell>
                    <TableCell align="right">{item.Quantity}</TableCell>
                    <TableCell align="right">{item.GoodsValue}</TableCell>
                    <TableCell align="right">{item.ActualWeight}</TableCell>
                    <TableCell align="right">{item.ActualWeight}</TableCell>
                    <TableCell align="right">{item.ActualWeight}</TableCell>
                    <TableCell align="right">{item.Rate}</TableCell>
                    <TableCell align="right">{item.Freight}</TableCell>
                    {index === 0 && (
                      <>
                        {length > 1 && (
                          <TableCell rowSpan={length} align="right">
                            {item.BKFreight}
                          </TableCell>
                        )}
                        <TableCell rowSpan={length} align="right">
                          {(getFloat(grossTotal) - getFloat(item.BKFreight) - getFloat(gstAmount)).toFixed(2)}
                        </TableCell>
                        {DefaultCurrencyID === 2 ? (
                          <></>
                        ) : (
                          <TableCell rowSpan={length} align="right">
                            {gstAmount}
                          </TableCell>
                        )}
                        <TableCell rowSpan={length} align="right">
                          {grossTotal}
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                ))}

                {IsMultipleConsignment && (
                  <TableRow>
                    <TableCell>{''}</TableCell>
                    <TableCell>{''}</TableCell>
                    <TableCell className="color-dark">{strs.total}</TableCell>
                    <TableCell align="right" className="color-dark">
                      {totalUnits}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {totalWeight}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {totalRate}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {totalFreight}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {0}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {0}
                    </TableCell>
                    <TableCell align="right" className="color-dark">
                      {0}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
          className="booking-confirmation-section"
        >
          <Box className="color-dark">Delivery Charges</Box>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', margin: '15px', boxShadow: 'none' }}
          className="booking-confirmation-section"
        >
          <TableContainer className="table-container" component={Paper}>
            <Table
              className="table-consignment"
              style={{ minWidth: 650 }}
              size="medium"
              sx={{ fontSize: '15px' }}
              aria-label="a dense table"
            >
              <TableHead className="table-consignment-head" style={{ position: `sticky`, top: `0`, background: `#e5f3fa` }}>
                <TableRow>
                  <TableCell width={`${100 / 7}%`} align="right">
                    Delivery Hamali
                  </TableCell>
                  <TableCell width={`${100 / 7}%`} align="right">
                    Delivery Op Hamali
                  </TableCell>
                  <TableCell width={`${100 / 7}%`} align="right">
                    Delivery Cartage
                  </TableCell>
                  <TableCell width={`${100 / 7}%`} align="right">
                    Demurrage Charge
                  </TableCell>
                  <TableCell width={`${100 / 7}%`} align="right">
                    Delivery Discount
                  </TableCell>
                  {DefaultCurrencyID === 2 ? (
                    <></>
                  ) : (
                    <TableCell width={`${100 / 7}%`} align="right">
                      Delivery GST
                    </TableCell>
                  )}
                  <TableCell width={`${100 / 7}%`} align="right">
                    Total Delivery Charge
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody className="table-consignment-body">
                <TableRow>
                  <TableCell align="right">{delRes[deliveryCharge[1].id]}</TableCell>
                  <TableCell align="right">{delRes[deliveryCharge[0].id]}</TableCell>
                  <TableCell align="right">{delRes[deliveryCharge[3].id]}</TableCell>
                  <TableCell align="right">{delRes[deliveryCharge[2].id]}</TableCell>
                  <TableCell align="right">{discount}</TableCell>
                  {DefaultCurrencyID === 2 ? <></> : <TableCell align="right">{delRes[deliveryCharge[4].id]}</TableCell>}
                  <TableCell align="right">{(float(finalAmt) - float(grossAmt)).toFixed(2)}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
          className="booking-confirmation-section summary-item"
        >
          <Box sx={{ width: '40%' }}>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              <Box className="color-dark">Mode of Payment</Box>
            </Stack>
            <TableContainer className="table-container" component={Paper}>
              <Table className="table-consignment" size="medium" sx={{ fontSize: '15px' }} aria-label="a dense table">
                <TableHead className="table-consignment-head" style={{ position: `sticky`, top: `0`, background: `#e5f3fa` }}>
                  <TableRow>
                    <TableCell width={`${50}%`} className="colored-cell large-font">
                      Payment Mode
                    </TableCell>
                    <TableCell width={`${50}%`} className="colored-cell large-font">
                      Credit Party Name
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody className="table-consignment-body">
                  <TableRow>
                    <TableCell className="colored-cell large-font">{selectedMethod || ''}</TableCell>
                    <TableCell className="colored-cell large-font">{selectedPartyName === 'Select' ? 'NA' : selectedPartyName}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          <Box sx={{ width: '60%' }} style={{ marginLeft: '10px' }}>
            <Stack
              component={Paper}
              direction="row"
              spacing={2}
              sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center' }}
              className="booking-confirmation-section"
            >
              <Box className="color-dark">Total Outstanding</Box>
            </Stack>
            <TableContainer className="table-container" component={Paper}>
              <Table className="table-consignment" size="medium" sx={{ fontSize: '15px' }} aria-label="a dense table">
                <TableHead className="table-consignment-head" style={{ position: `sticky`, top: `0`, background: `#e5f3fa` }}>
                  <TableRow>
                    <TableCell width={`${100 / 3}%`} align="right">
                      Gross LR Amount
                    </TableCell>
                    <TableCell width={`${100 / 3}%`} align="right">
                      Total Delivery Charge
                    </TableCell>
                    <TableCell width={`${100 / 3}%`} align="right" className="colored-cell large-font">
                      Total Outstanding
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody className="table-consignment-body">
                  <TableRow>
                    <TableCell align="right">{grossAmt}</TableCell>
                    <TableCell align="right">{(float(finalAmt) - float(grossAmt)).toFixed(2)}</TableCell>
                    <TableCell align="right" className="colored-cell large-font">
                      {finalAmt}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Stack>
        <Stack
          component={Paper}
          direction="row"
          spacing={2}
          style={{ margin: '0 0 10px' }}
          sx={{ background: '#FFF', boxShadow: 'none', alignItems: 'center', margin: 0, justifyContent: 'space-between' }}
          className="booking-confirmation-section"
        >
          <Box>
            <Typography className="bold">Remarks</Typography>
            <Typography>{delRemark}</Typography>
          </Box>
          {CCR ? (
            <Box>
              <Typography className="bold">Cartage Remarks</Typography>
              <Typography>{cmnt}</Typography>
            </Box>
          ) : (
            ''
          )}
          {cmnt ? (
            <Box>
              <Typography className="bold">Comments </Typography>
              <Typography>{cmnt}</Typography>
            </Box>
          ) : (
            ''
          )}
        </Stack>
      </Box>
      <Box sx={{ width: '100%', height: '2px', background: '#ccc' }}></Box>

      <Box component="div" className="modal-btn-grp confirm-poup-grp">
        <Button
          ref={buttonRef2}
          className="btn cancel-btn margin-normal"
          variant="outlined"
          onClick={() => {
            data?.noAction()
            setTimeout(() => {
              focusElemnt('DeliveryCargo')
            }, 3)
          }}
          onKeyDown={(e) => successPopUpKeyDown(e, buttonRef1)}
        >
          Close
        </Button>
        {DefaultCurrencyID === 2 && finalAmt ? (
          <Button className="btn btn-primary margin-normal" onClick={bookWithMpesa} onKeyDown={(e) => successPopUpKeyDown(e, buttonRef1)}>
            Deliver With M-Pesa
          </Button>
        ) : (
          ''
        )}
        {DefaultCurrencyID !== 2 && showQr ? (
          <Button
            className="btn btn-primary margin-normal"
            onClick={DeliverWithUPI}
            onKeyDown={(e) => successPopUpKeyDown(e, buttonRef1)}
            disabled={disabledQr}
          >
            UnUtilised Payment Delivery
          </Button>
        ) : (
          ''
        )}
        <Button
          ref={buttonRef1}
          className="btn btn-primary margin-normal"
          onClick={() => data?.yesAction()}
          onKeyDown={(e) => successPopUpKeyDown(e, buttonRef2)}
        >
          Deliver Cargo
        </Button>
      </Box>
    </Modal>
  )
}
