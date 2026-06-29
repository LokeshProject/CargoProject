import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import Modal from '../../../../common/modal'
import { updateAlertError, updateModal } from '../../../../../store/common/common_action'
import { Box, Tab, Tabs } from '@mui/material'
import { Item } from '../../../../common/snippets'
import { UserRollRightPageTabIds, BookAccSpecialTabs, fareChngBookPageData, allowCancelChrgData, DisableChartTransferData, MaxSeatsBookData, busSheduleData } from '../../constants'
import BusBookingRights from './BusBookingRights'
import AccountingRights from './AccountingRights'
import QRTransactionRights from './QRTransactionRights'
import SpecialRights from './SpecialRights'


const BookAccSpecialModal = (props) => {
    const { data, updateModal, bookAcSpecialRightsData, otpOnUserRights, roleId, loginData } = props
    const modalStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'start',
        paddingTop: '0.5%'
    }
    const [selectedTab, setSelectedTab] = useState(0)
    const [busBookRightTableData, setBusBookRightTableData] = useState([])
    const [aCRightsCheckValue, setACRightsCheckValue] = useState({
        AllowExpenseEntryChange: 0, AllowExpenseEntryApproval: 0, AllowJournalEntryApproval: 0, AllowReceiptVoucherChange: 0,
        AllowReceiptVoucherApproval: 0, AllowContraEntryChange: 0, AllowContraEntryApproval: 0, AllowAnyDivision: 0, AllowJournalEntryChange: 0, AccountingReportBackdateDaysRestriction: 0
    })
    const [QRTRightsCheckValue, setQRTRightsCheckValue] = useState({
        AllowQRBranchOther: 0, AllowQRBranchSameCity: 0, AllowQRBranchSelf: 0, AllowQRCompany: 0,
        AllowQRUserOther: 0, AllowQRUserSameCity: 0, AllowQRUserSelf: 0,
    })
    const [specialRightsLeftValues, setSpecialRightsLeftValues] = useState({
        allowReprintSTTicket: { check: 1, value: "" }, allowReprintCTTicket: { check: 1, value: "" }, allowBookAfterMin: { check: 0, value: "" }, allowBookCancelrMin: { check: 0, value: "" }
        , allowBackDateBook: { check: 0, value: "" }, allowBackDateCancel: { check: 0, value: "" }, allowBackDateSelection: { check: 0, value: "" }, allowMaxSeatBook: { check: 0, value: "" },
        allowBusShedule: { check: 0, value: "" }, allowBusPayment: { check: 0, value: "" }, allowStopBook: { check: 0, value: "" }, allowNoOfPhoneBook: { check: 0, value: "" }
    })
    const [specialRightsMiddValues, setSpecialRightsMiddValues] = useState({
        allowFBUserOFFBook: { check: 0, value: "" }, allowNonReportBkgPage: { check: 0, value: "", inp: "" }, allowFareChgonBook: { check: 0, value: "" }, allowLimitFareChrg: { inp1: "", inp2: "" }
        , allowCancelChrg: { check: 0, value: "" }, allowCancelChrgBeet: { inp1: 0, inp2: "" }, allowDisableChart: { check: 0, value: "" }, allowDisableChartAD: { check: 0, value: "" },
        couponRights: { check: 0, check1: 0, check2: 0, check3: 0 }, openTicketPer: { check: 0, value: "" }, AllowVewAllBranchReport: 0, AllowCanAnyBrnchAnyUser: 0, AllowChartBlockUnBlock: 0, AllowCanPhoneMinAfterBook: 0
    })
    const [specialRightsThirdValues, setSpecialRightsThirdValues] = useState({
        AllowArrangeMentTrans: 0, AllowInspaction: 0, AllowCancelChartRightForUser: 0, AllowBoarded: 0, AllowUnBoarded: 0,
        AllowPNRInvalidate: 0, AllowVehicleMaintenance: 0, ChangePayMode: 0, AllowPkpDropChange: 0, AllowCheckQuota: 0, AllowRemoveQuota: 0,
        AllowPrePaidAgentsBook: 0, AllowNetRatePayOut: 0, AllowFullRefundOther: 0, AllowFullRefundAgent: 0, AllowVoucherDeletion: 0,
        AllowVoucherWriteOff: 0, AllowRefundAgentTicket: 0, AllowSeatWisePricing: 0, AllowSeatLockUnLock: 0, AllowGenOnliAgentVoucher: 0,
        AllowVoucherNetActAmt: 0, AllowVoucherActAmt: 0, AllowTransactionChange: 0, AllowFinishChartFareChange: 0, AllowModiPhoneToConfirm: 0,
        AllowCanMinChange: 0, AllowOnBookModify: 0, AllowOnlineFRPR: 0, AllowOnlineFRPRAPI: 0,
    })
    useEffect(() => {
        if (bookAcSpecialRightsData?.Table1?.length > 0) {
            const obj = bookAcSpecialRightsData?.Table1?.[0] || {}
            setACRightsCheckValue((prev) => ({
                ...prev, AllowExpenseEntryChange: obj?.AllowExpenseEntryChange, AllowExpenseEntryApproval: obj?.AllowExpenseEntryApproval, AllowJournalEntryApproval: obj?.AllowJournalEntryApproval, AllowReceiptVoucherChange: obj?.AllowReceiptVoucherChange,
                AllowReceiptVoucherApproval: obj?.AllowReceiptVoucherApproval, AllowContraEntryChange: obj?.AllowContraEntryChange, AllowContraEntryApproval: obj?.AllowContraEntryApproval, AllowAnyDivision: obj?.AllowAnyDivision
                , AccountingReportBackdateDaysRestriction: obj?.AccountingReportBackdateDaysRestriction
            }))
            setQRTRightsCheckValue((prev) => ({
                ...prev, AllowQRBranchOther: obj?.AllowQRBranchOther, AllowQRBranchSameCity: obj?.AllowQRBranchSameCity, AllowQRBranchSelf: obj?.AllowQRBranchSelf, AllowQRCompany: obj?.AllowQRCompany,
                AllowQRUserOther: obj?.AllowQRUserOther, AllowQRUserSameCity: obj?.AllowQRUserSameCity, AllowQRUserSelf: obj?.AllowQRUserSelf,
            }))
            setSpecialRightsLeftValues(prevState => ({
                ...prevState,
                allowReprintSTTicket: { check: 1, value: (obj?.AllowReprintSeatTransferOwnBranch == 1 && obj?.AllowReprintSeatTransferOthBranch == 1) ? { value: 'Both', id: -1, } : obj?.AllowReprintSeatTransferOwnBranch == 1 ? { value: 'Own Branch', id: 1, } : obj?.AllowReprintSeatTransferOthBranch == 1 ? { value: 'Other Branch', id: 2, } : "" },
                allowReprintCTTicket: { check: 1, value: (obj?.AllowReprintChartTransferOwnBranch == 1 && obj?.AllowReprintChartTransferOthBranch == 1) ? { value: 'Both', id: -1, } : obj?.AllowReprintChartTransferOwnBranch == 1 ? { value: 'Own Branch', id: 1, } : obj?.AllowReprintChartTransferOthBranch == 1 ? { value: 'Other Branch', id: 2, } : "" },
                allowBookAfterMin: { check: obj?.AllowBookingAfterMin, value: obj?.AllowBookingAfterMins }, allowBookCancelrMin: { check: obj?.AllowCancelBeforeMin, value: obj?.AllowCancelBeforeMins },
                allowBackDateBook: { check: obj?.AllowBackDateBooking, value: obj?.BackDateBookingAllowedForNoOfDays }, allowBackDateCancel: { check: obj?.AllowBackDateCancellation, value: obj?.BackDateCancelAllowedForNoOfDays },
                allowBackDateSelection: { check: obj?.DisableBackdateSelection, value: obj?.NoOfDaysDisableBackdateSelection },
                allowMaxSeatBook: { check: 1, value: MaxSeatsBookData?.filter((val) => val.id == obj?.AllowTotalSeatsBkg)?.[0] },
                allowBusShedule: { check: 1, value: busSheduleData?.filter((val) => val.id == obj?.AllowBusScheduleNew)?.[0] },
                allowBusPayment: { check: 1, value: busSheduleData?.filter((val) => val.id == obj?.AllowBusPaymentsNew)?.[0] },
                allowStopBook: { check: 1, value: busSheduleData?.filter((val) => val.id == obj?.AllowStopBookingNew)?.[0] },
                allowNoOfPhoneBook: { check: 1, value: MaxSeatsBookData?.filter((val) => val.id == obj?.PhoneBookingSeatCount)?.[0] }
            }));
            setSpecialRightsMiddValues(prevState => ({
                ...prevState,
                allowFBUserOFFBook: { check: 1, value: (obj?.AllowFranchiseeUserOfflinetktModRights == 1 && obj?.AllowFranchiseeUserOnlinetktModRights == 1) ? { value: 'Both', id: -1, } : obj?.AllowFranchiseeUserOfflinetktModRights == 1 ? { value: "Off Line Booking", id: 0 } : obj?.AllowFranchiseeUserOnlinetktModRights == 1 ? { value: "Online Booking", id: 1 } : "" },
                allowNonReportBkgPage: { check: 1, value: (obj?.AllowNonReportOnBookingPageOwnBranch == 1 && obj?.AllowNonReportOnBookingPageOthBranch == 1) ? { value: 'Both', id: -1, } : obj?.AllowNonReportOnBookingPageOwnBranch == 1 ? { value: 'Own Branch', id: 1, } : obj?.AllowNonReportOnBookingPageOthBranch == 1 ? { value: 'Other Branch', id: 2, } : "", inp: obj?.NonReportAfterHrs },
                allowFareChgonBook: { check: 1, value: fareChngBookPageData?.filter((val) => val.id === obj?.AllowFareChange)?.[0] },
                allowLimitFareChrg: { inp1: obj?.LimitOnFareChange, inp2: obj?.LimitOnFareChangePer },
                allowCancelChrg: { check: 1, value: allowCancelChrgData?.filter((val) => val.id === obj?.AllowCancelChargeChange)?.[0] }, allowCancelChrgBeet: { inp1: obj?.CancelChargePctFrom, inp2: obj?.CancelChargePctTo },
                allowDisableChart: { check: 0, value: obj?.DisableChartTransferOnSameDay == 1 ? DisableChartTransferData[1] : obj?.DisableChartTransferAfterDeptMin == 1 ? DisableChartTransferData[0] : obj?.DisableChartTransferAdavnce == 1 ? DisableChartTransferData[2] : "" },
                allowDisableChartAD: { check: 0, value: obj?.DisableChartTransferAfterDeptMins },
                couponRights: { check: 1, check1: obj?.AllowOpenTicket, check2: obj?.AllowPartialRefundTicket, check3: obj?.AllowPrepaidCard }, openTicketPer: { check: 0, value: obj?.OpenTicketCancelPer },
                AllowVewAllBranchReport: obj?.AllowViewAllBranchReport, AllowCanAnyBrnchAnyUser: obj?.AllowCancelAllBranch, AllowChartBlockUnBlock: obj?.AllowChartBlockUnblock, AllowCanPhoneMinAfterBook: obj?.AllowCancelPhoneBookingAfterMin
            }));
            setSpecialRightsThirdValues(prevState => ({
                ...prevState,
                AllowArrangeMentTrans: obj?.AllowArrangementTransfer, AllowInspaction: obj?.AllowInspection, AllowCancelChartRightForUser: obj?.EnableCancelChartRightsForUser, AllowBoarded: obj?.AllowBoarded, AllowUnBoarded: obj?.AllowUnBoarded,
                AllowPNRInvalidate: obj?.AllowPnrInValidate, AllowVehicleMaintenance: obj?.AllowVehicleMaintenance, ChangePayMode: obj?.ChangePaymentMode, AllowPkpDropChange: obj?.AllowPkpDrpChgInTripSch, AllowCheckQuota: obj?.AllowAddQuota, AllowRemoveQuota: obj?.AllowRemoveQuota,
                AllowPrePaidAgentsBook: obj?.AllowPrepaidAgentBooking, AllowNetRatePayOut: obj?.AllowNetRateAgentCommission, AllowFullRefundOther: obj?.AllowFullRefund, AllowFullRefundAgent: obj?.AllowFullRefundAgentTicket, AllowVoucherDeletion: obj?.AllowVoucherDeletion,
                AllowVoucherWriteOff: obj?.AllowVoucherWriteOff, AllowRefundAgentTicket: obj?.AllowRefundAgentTicket, AllowSeatWisePricing: obj?.AllowSeatWisePricing, AllowSeatLockUnLock: obj?.AllowSeatLockUnlock, AllowGenOnliAgentVoucher: obj?.AllowGenerateOnlineAgentVoucher,
                AllowVoucherNetActAmt: obj?.AllowVoucherNetActualAmountChange, AllowVoucherActAmt: obj?.AllowVoucherActualAmountChange, AllowTransactionChange: obj?.AllowTransactionListChange, AllowFinishChartFareChange: obj?.AllowFareChangeOnFinishChart, AllowModiPhoneToConfirm: obj?.AllowModificationOnPhoneToConfirm,
                AllowCanMinChange: obj?.AllowAutoCancelMinsChange, AllowOnBookModify: obj?.AllowOnlineBkgModification, AllowOnlineFRPR: obj?.AllowOnlineFRPR, AllowOnlineFRPRAPI: obj?.AllowOnlineFRPRAPI
            }));
        }
        if (bookAcSpecialRightsData?.Table?.length > 0) {
            setBusBookRightTableData(bookAcSpecialRightsData?.Table)
        } else {
            setBusBookRightTableData([])
        }
    }, [bookAcSpecialRightsData])

    const getBookingPageContent = (typeId, label) => {
        switch (typeId) {
            case 0:
                return <BusBookingRights busBookRightTableData={busBookRightTableData} setBusBookRightTableData={setBusBookRightTableData} otpOnUserRights={otpOnUserRights} roleId={roleId} />
            case 1:
                return <SpecialRights specialRightsLeftValues={specialRightsLeftValues} setSpecialRightsLeftValues={setSpecialRightsLeftValues} specialRightsMiddValues={specialRightsMiddValues} setSpecialRightsMiddValues={setSpecialRightsMiddValues}
                    specialRightsThirdValues={specialRightsThirdValues} setSpecialRightsThirdValues={setSpecialRightsThirdValues} otpOnUserRights={otpOnUserRights} roleId={roleId} loginData={loginData}
                />
            case 2:
                return <AccountingRights setACRightsCheckValue={setACRightsCheckValue} aCRightsCheckValue={aCRightsCheckValue} otpOnUserRights={otpOnUserRights} roleId={roleId} />
            case 3:
                return <QRTransactionRights QRTRightsCheckValue={QRTRightsCheckValue} setQRTRightsCheckValue={setQRTRightsCheckValue} otpOnUserRights={otpOnUserRights} roleId={roleId} loginData={loginData} />
            default:
                return label
        }
    }
    return (
        <Modal headTxt={`Booking,Account,QR and Special Rights`} modalStyle={modalStyle} modalClass={'booking-popup'} width={'87%'} closeId={"closeButton"} updateModal={updateModal} >
            <Box className="BranchPageTabContainer LuggageRightsModal BookAccQRSpecialRights scrollBlue" sx={{ maxHeight: '90vh', overflowY: 'auto' }}>
                <Item sx={{ paddingTop: 0, paddingX: 0 }}>
                    <Box sx={{
                        paddingX: '15px', borderBottom: 1, borderColor: 'divider', backgroundColor: '#F2F9FF !important',
                        position: 'sticky',
                        top: 0,
                        zIndex: 6,
                    }}>
                        <Tabs
                            value={selectedTab}
                            variant="scrollable"
                            aria-label="bsic tabs example"
                            sx={{
                                minHeight: 'unset',
                                alignItems: 'center',

                            }}
                            onChange={(e, newValue) => setSelectedTab(newValue)}
                        >
                            {BookAccSpecialTabs.map((reqType, index) => (
                                <Tab key={`sender_${index}`} label={reqType} {...UserRollRightPageTabIds(index)} />
                            ))}
                        </Tabs>
                    </Box>
                    {BookAccSpecialTabs.map((reqType, index) => (
                        <div
                            role="tabpanel"
                            hidden={selectedTab !== index}
                            id={`bookingPage-tabpanel-${index}`}
                            aria-labelledby={`bookingPage-tab-${index}`}
                            key={`senderSe_${index}`}
                        >
                            {selectedTab === index && <Box>{getBookingPageContent(index, reqType)}</Box>}
                        </div>
                    ))}
                </Item>
            </Box>
        </Modal>
    )
}

const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
    updateModal, updateAlertError,
}

export default connect(mapStateToProps, mapDispatchToProps)(BookAccSpecialModal)