import { Box, Button, Paper, Radio, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import { useAtom } from "jotai"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { GetRequest } from "./api"
import { modalStyle } from "./bookingConfirmMpesa"
import { phonefilter } from "./bookingInputHandleChange"
import { urls } from "./constants"
import DropDownOA from "./dropDownOA"
import { getInt } from "./helper"
import { sender_ISD_Code } from "./jotaiState/bookingStateAtoms"
import { companySettingsAtom, getDeliveryOTP } from "./jotaiState/commonStateAtoms"
import { alertAtom, modalAtom } from "./jotaiState/globalStateAtoms"
import LineinputV2 from "./lineinputV2"
import Modal from "./modal"
const tableHead = [
    { key: "select", headerName: "Select", textAlign: "center" },
    { key: "MobileNo", headerName: "Mobile No", textAlign: "left" },
    { key: "OrderID", headerName: "Order ID", textAlign: "left" },
    { key: "TransactionID", headerName: "Transaction ID", textAlign: "left" },
    { key: "TransactionDate", headerName: "Transaction Date & Time", textAlign: "left" },
    { key: "TotalAmount", headerName: "Amount", textAlign: "right" },
];
const getTableData = async (data) => {
     const res=await GetRequest(urls.GetUnutilisedQrPaymentList,data)
    return res
    
}
export const UnUtilisedQrPayment = (props) => {
    const [companySettings] = useAtom(companySettingsAtom)
    const { upiConsumeOTP = 0, showRefund = 0 } = companySettings
    const [, setModal] = useAtom(modalAtom)
    const [, setAlert] = useAtom(alertAtom)
    const { bookAction, refundAction, amount = 0, buttonLabel = 'BOOK',EventTypeForBooking } = props

    const [sendISDCode] = useAtom(sender_ISD_Code)
    const [payISDCode, setPayISDCode] = useState(sendISDCode)
    const [phone, setPhone] = useState('')
    const [otp, setOtp] = useState('')
    const loginData = useSelector((state) => state?.common?.loginData)
    const [otpdisbled, setOtpdisbled] = useState(true)
    const { intCompanyID, intBranchID, intUserID, MobileNoULimit } = { ...loginData }
    const [otpRes, setOtpRes] = useState('')
    const [transactionId, setTransactionId] = useState('')
    const [tableData, setTableData] = useState([])
    const getUnutilisedPayment = async () => {
        const data={
            UserID:intUserID,
            MobileNo:phone,
            EventType:EventTypeForBooking
        }
        const res = await getTableData(data)
        if (res?.Data?.length) {
           setTableData(res.Data)
           setTransactionId(res.Data[0]?.TransactionID) 
        }else{
             setAlert({ show: true, msg: 'No Data Found', nextId: '' })
        }
        // 
        // setTransactionId(res?.[0]?.transactionId)
    }
    const sendOTP = async () => {
        const res = await getDeliveryOTP({
            BookingID: 28819235,
            intCompanyID,
            intUserID,
            intMode: 2,
            MobileNo: phone
        })
        if (res?.Status == true) {
            setOtpdisbled(false)
            setOtpRes(res.OTP)
        }
    }
    const submitOTP = () => {
        if (otp === otpRes) {
            getUnutilisedPayment()
        } else {
            setAlert({ show: true, msg: 'Wrong OTP Entered', nextId: '' })
        }
    }
    const handleGoClick = () => {
        if (!phone || phone.length < MobileNoULimit) {
            setAlert({ show: true, msg: 'Please enter valid mobile number', nextId: '' })
            return
        } else {
            if (upiConsumeOTP) {
                sendOTP()
            } else {
                getUnutilisedPayment()
            }
        }
    }
    const handleBooking = () => {
        const payload = tableData.find((item) => item.TransactionID === transactionId) || {}
        if (amount === payload.TotalAmount) {
            setModal(false)
            if (buttonLabel === 'BOOK') {
              bookAction && bookAction({ QrOrderID: payload.OrderID, ModeOfPayment: 8 })
            } else {
              bookAction && bookAction({ QrOrderID: payload.OrderID, intPaymentType: 8 })
            }
        } else {
            setAlert({ show: true, msg: 'Amount Mismatch', nextId: '' })
        }
    }
    const handleRefund = () => {
        setModal(false)
        refundAction && refundAction()
    }
    return (
        <Modal
            headTxt={`UnUtilised Qr Payment`}
            width={'900px'}
            updateModal={setModal}
            closeId={'mpesa-closepopup'}
            modalClass={'booking-popup'}
            modalStyle={modalStyle}
        >
            <Box component="div" className="booking-confirmation-wrapper">
                <Box display={'flex'}>
                    <Box sx={{ width: '115px', display: 'inline-flex', padding: '0% 0px' }}>
                        <div className={'input--wrapper'} style={{ width: '100%' }}>
                            <DropDownOA
                                id={`R_code`}
                                label={'ISD'}
                                defaultvalue={payISDCode?.name || ''}
                                isObjArr={true}
                                dataKey={`name`}
                                idKey={`id`}
                                width="115px"
                                searchPlaceholder={'Search ISD Code'}
                                onSelect={(val) => setPayISDCode(val)}
                                disabled={true}
                            />
                        </div>
                    </Box>
                    <Box sx={{ width: '200px', marginLeft: '10px', display: 'inline-flex', padding: '0% 0px' }}>
                        <div className={'input--wrapper'} style={{ width: '100%' }}>
                            <LineinputV2
                                label={'Mobile No.'}
                                type="phone"
                                name="recMobNo"
                                id="payerPhone"
                                value={phone}
                                filter={(val) => phonefilter(val, MobileNoULimit,intCompanyID)}
                                maxLength={MobileNoULimit}
                                suggestKey="UserDetails"
                                suggestSearchKey="MobileNo"
                                onBlur={(e) => setPhone(e.target.value || '')}
                                handleSuggest={(e, val) => { }}
                                onKeyDown={(e) => { }}
                            />
                        </div>
                    </Box>
                    <Button
                        variant="contained"
                        className="btn add-btn"
                        style={{ margin: '0px 0px 0px 5px', height: '40px' }}
                        onClick={handleGoClick}
                    >
                        GO
                    </Button>
                    {upiConsumeOTP ? (
                        <>
                            <Box sx={{ width: '180px', marginLeft: '10px', display: 'inline-flex', padding: '0% 0px' }}>
                                <div className={'input--wrapper'} style={{ width: '100%' }}>
                                    <LineinputV2
                                        label={'OTP'}
                                        type="phone"
                                        name="otp"
                                        id="otp"
                                        maxLength={6}
                                        value={otp}
                                        disabled={otpdisbled}
                                        filter={getInt}
                                        onBlur={(e) => setOtp(e.target.value || '')}
                                        onKeyDown={(e) => { }}
                                    />
                                </div>
                            </Box>
                            <Button
                                variant="contained"
                                className="btn add-btn"
                                style={{ margin: '0px 0px 0px 5px', height: '40px' }}
                                onClick={submitOTP}
                                disabled={otpdisbled}
                            >
                                submit OTP
                            </Button>
                        </>
                    ) : (
                        <></>
                    )}
                </Box>
                <div style={{ paddingLeft: '10px', paddingRight: '10px', display: tableData?.length ? 'block' : 'none' }}>
                    <TableContainer
                        className="lr-popup-table lrModel"
                        component={Paper}
                        style={{
                            maxHeight: '400px',
                        }}
                    >
                        <Table
                            className="table1"
                            size="small"
                            aria-label="a dense table"
                        >
                            <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
                                <TableRow style={{ background: `#e5f3fa` }}>
                                    {tableHead.map((headCell) => (
                                        <TableCell
                                            key={headCell.key}
                                            style={{ textAlign: headCell.textAlign, fontWeight: '500', fontSize: '12px', height: '40px', padding: '0px 8px' }}
                                        >
                                            {headCell.headerName}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tableData.map((row, rowIndex) => (
                                    <TableRow key={rowIndex}>
                                        {tableHead.map((col) => (
                                            <TableCell key={col.key} style={{ textAlign: col.textAlign, fontWeight: '400', fontSize: '12px', height: '40px', padding: '0px 8px' }}>
                                                {col.key === 'select' ? (
                                                    <Radio checked={transactionId === row.TransactionID} onChange={() => setTransactionId(row.TransactionID)} />
                                                ) : (
                                                    row[col.key]
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>

                        </Table>
                    </TableContainer>
                    <div style={{ display: 'flex', gap: '8px', margin: '10px 0px', justifyContent: 'end' }}>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleBooking}
                        >
                            {buttonLabel}
                        </Button>
                        {showRefund ? <Button
                            variant="contained"
                            color="secondary"
                            disabled={true}
                            onClick={handleRefund}
                        >
                            REFUND
                        </Button> : <></>}
                    </div>
                </div>
            </Box>
        </Modal>
    )
}