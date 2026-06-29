import { Box, Button, Checkbox, Divider, FormControlLabel, Grid, Typography } from '@mui/material'
import React from 'react'
import { Item } from '../../../../common/snippets'
import DropDownOA from '../../../../common/dropDownOA'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import SuccessAndErrorModal from '../../../../common/SuccessAndErrorModal'
import { useState } from 'react'
import { focusElemnt, navigation3 } from '../../../../common/helper'
import { useEffect } from 'react'
import ModalHeader from './ModalHeader'
import { BookingModalOpt, BranchReportObject, BranchwiseCollReportOpt, BrnhStatusOpt, BusReportConfiguration, CancellationModalOpt, FranchiseeCollReportOpt, BookingTypeOpt } from '../BrnchMasterConstant'
import { connect } from 'react-redux'
import { getBranchData, updateBranchReportData } from '../../../../../store/branchAndUserMaster/BUMAction'
import ConfirmModal from './ConfirmModal'
import * as mdt from '../../../../common/modaltypes'
import OTPModal from '../../UserRollRights/OTPModal'
import { updateAlertError } from '../../../../../store/common/common_action'
import { luggageSendOTP } from '../../../../common/jotaiState/commonStateAtoms'

const BrnhReportConfig = (props) => {
    const { data: { common, branchAndUserMasterReducer }, resetAllValueBrnhMaster, getBranchData, updateBranchReportData, setSelectedTab, tabData, confModal, setConfModal, updateModal, brnchReportValue, setBrnchReportValue, isDisableBtn, setIsDisableBtn, setTabData, updateAlertError, loginData } = props
    const { ModalHeaderDropDownData } = branchAndUserMasterReducer
    const [successAndError, setSuccessAndError] = useState({
        isOpen: false,
        id: 0,
        title: '',
        focusId: '',
        openNextTab: false
    })
    const [resetFlag, setResetFlag] = useState(false)
    const [OtpModal, setOtpModal] = useState(false)
    const [OTP, setOTP] = useState("")
    const [isOpen, setIsOpen] = useState({ open: false, message: "" })
    const modalStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }
    const resetAllValue = () => {
        setBrnchReportValue(BranchReportObject)
        setConfModal({ ...confModal, branchReport: false })
        setResetFlag(!resetFlag)
    }
    useEffect(() => {
        focusElemnt('companyM')
    }, [])
    const getBrnhReportData = () => {
        setConfModal((prev) => ({
            ...prev,
            branchReport: false
        }))
        const body = {
            intUserID: 0,
            intCompanyID: loginData.intCompanyID,
            intBranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
            strBranchName: "",
            strBranchCode: "",
            intStateID: 0,
            intCityID: 0,
            intIsActive: -1
        }
        getBranchData(body).then((res) => {
            if (res.status === "Success") {
                const data = res.Data.Table[0]
                selectedDefData(data)
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchReport: true
                }))
            } else {
                setSuccessAndError({
                    isOpen: true,
                    id: 0,
                    title: res?.ErrMessage,
                    focusId: 'goBtn',
                    openNextTab: false
                })
                setBrnchReportValue(BranchReportObject)
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchReport: false
                }))
            }
        })
    }
    const selectedDefData = (data) => {
        let reportValue = { ...brnchReportValue };
        for (const key in reportValue) {
            reportValue[key] = data[key];
        }
        setBrnchReportValue({
            ...reportValue,
            BrWiseIsJDt: data?.BrWiseIsJDt === 1 ? BookingModalOpt[1] : data?.BrWiseIsJDt === 2 ? BookingModalOpt[0] : '',
            BrWiseCanMode: data?.BrWiseCanMode === 0 ? CancellationModalOpt[0] : data?.BrWiseCanMode === 1 ? CancellationModalOpt[1] : '',
            AgentIsJDt: data?.AgentIsJDt === 1 ? BookingModalOpt[1] : data?.AgentIsJDt === 2 ? BookingModalOpt[0] : '',
            AgentCanMode: data?.AgentCanMode === 0 ? CancellationModalOpt[0] : data?.AgentCanMode === 1 ? CancellationModalOpt[1] : '',
            FranchiseeIsJDt: data?.FranchiseeIsJDt === 1 ? BookingModalOpt[1] : data?.FranchiseeIsJDt === 2 ? BookingModalOpt[0] : '',
            FranchiseeCanMode: data?.FranchiseeCanMode === 0 ? CancellationModalOpt[0] : data?.FranchiseeCanMode === 1 ? CancellationModalOpt[1] : '',
            IsActive: data?.IsActive === 0 ? BrnhStatusOpt[1] : BrnhStatusOpt[0],
            DefaultBookingType: [BookingTypeOpt.find(opt => opt.value === data?.DefaultBookingType)] || [BookingTypeOpt[0]]
        })
    }
    const handleBrnhReportValue = (value, field) => {
        if (isDisableBtn?.branchReport) {
            setConfModal((prev) => ({
                ...prev,
                branchReport: true
            }))
        }
        setBrnchReportValue({ ...brnchReportValue, [field]: value })
    }
    const saveBrnhReportData = (isCofModal = false) => {
        const body = {
            CompanyID: loginData?.intCompanyID,
            BranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
            BrWiseIsJDt: brnchReportValue?.BrWiseIsJDt?.id,
            BrWiseCanMode: brnchReportValue?.BrWiseCanMode?.id,
            AgentIsJDt: brnchReportValue?.AgentIsJDt?.id,
            AgentCanMode: brnchReportValue?.AgentCanMode?.id,
            IsQuotaBranch: brnchReportValue?.IsQuotaBranch,
            IsFranchise: brnchReportValue?.IsFranchise,
            SkipSharedChartAgentComm: brnchReportValue?.SkipSharedChartAgentComm,
            IncludeBookingInMemo: brnchReportValue?.IsIncludeBookingInMemo,
            CargoBusMemo: brnchReportValue?.IsCargoAndBusMemo,
            IsBrWiseConfig: brnchReportValue?.IsBrWiseConfig,
            IsFranchiseeConfig: brnchReportValue?.IsFranchiseeConfig,
            FranchiseeIsJDt: brnchReportValue?.FranchiseeIsJDt?.id,
            FranchiseeCanMode: brnchReportValue?.FranchiseeCanMode?.id,
            IsActive: brnchReportValue?.IsActive?.id,
            IsShowOwnBookingsOnly: brnchReportValue?.IsShowOwnBookingsOnly,
            ShowAllBranchBkgPNRIninq: brnchReportValue?.ShowAllBranchBkgPNRIninq,
            DefaultBookingType: brnchReportValue?.DefaultBookingType?.value
        }
        updateBranchReportData(body).then((res) => {
            if (res.status === 'Success') {
                setIsOpen({ ...isOpen, open: true, message: "Saved Successfully!" })
                setSuccessAndError({
                    isOpen: true,
                    id: 1,
                    title: `Branch Report Config\nSaved Successfully!`,
                    focusId: 'goBtn',
                    openNextTab: isCofModal
                })
                setConfModal((prev) => ({
                    ...prev,
                    branchBus: false
                }))
            } else {
                setSuccessAndError({
                    isOpen: true,
                    id: 0,
                    title: res?.Message,
                    focusId: 'saveBtn',
                    openNextTab: false
                })
            }
        })
    }
    const sendOTPRequest = () => {
        const obj = {
            StrEventType: 'Branch Edit',
            intCompanyID: loginData?.intCompanyID,
            intUserID: loginData?.intUserID,
            strContactNo: '',
            intBookingID: 0,
            intMode: 4,
            strBookingIDs: 0,
            intOTPToUserID: 0
        }
        luggageSendOTP(obj).then((res) => {
            if (res?.Status == true) {
                setOTP(res.OTP)
                setOtpModal(true)
            } else {
                setOTP("")
                updateAlertError({ show: true, msg: res.ErrMessage })
            }
        }).catch((err) => {
            updateAlertError({ show: true, msg: err })
            console.log("Error:", err)
        })
    }
    const onSave = () => {
        sendOTPRequest()
    }
    return (
        <>
            <ModalHeader resetAllValueBrnhMaster={() => {
                resetAllValueBrnhMaster();
                setResetFlag(!resetFlag)
            }} nextId='BranchWiseCheck' getData={getBrnhReportData} loginData={loginData} />
            <Box sx={{ marginTop: '12px', paddingX: '16px', backgroundColor: '#F2F9FF' }}>
                <FormControlLabel
                    value="end"
                    control={<Checkbox id='BranchWiseCheck' checked={brnchReportValue?.IsBrWiseConfig === 1} sx={{ paddingY: '5px' }} />}
                    onKeyDown={(e) => {
                        navigation3(e, brnchReportValue?.IsBrWiseConfig === 1 ? "BracnhBookMode" : 'franchiseeCheck', 'goBtn', () => { })
                    }}
                    label={
                        <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                            Branchwise Collection STAX Report Configuration
                        </Typography>
                    }
                    onChange={(e) => {
                        handleBrnhReportValue(e.target.checked ? 1 : 0, 'IsBrWiseConfig')
                    }}
                    labelPlacement="end"
                />
            </Box>
            <Grid container sx={{ padding: '12px 8px 0px 8px' }}>
                {BranchwiseCollReportOpt.map((obj) =>
                    <Grid item md={obj.md}>
                        <Item sx={{ paddingY: '2px' }}>
                            <DropDownOA
                                label={obj.label}
                                id={obj.id}
                                data={obj.bookModal ? BookingModalOpt : CancellationModalOpt || []}
                                defaultvalue={brnchReportValue[obj.field]?.name || brnchReportValue[obj.field]}
                                value={brnchReportValue[obj.field]?.name || brnchReportValue[obj.field]}
                                onSelect={(val) => {
                                    handleBrnhReportValue(val, obj.field)
                                }}
                                onReset={() => handleBrnhReportValue('', obj.field)}
                                disabled={brnchReportValue?.IsBrWiseConfig === 0}
                                dataKey={'name'}
                                idKey={'id'}
                                nextId={obj.nextId}
                                prevId={obj.prevId}
                                resetFlag={resetFlag}
                            />
                        </Item>
                    </Grid>
                )}
            </Grid>

            <Box sx={{ marginTop: '12px', paddingX: '16px', backgroundColor: '#F2F9FF' }}>
                <Grid container spacing={2}>

                    {/* Left 50% */}
                    <Grid item xs={12} md={6}>
                        <FormControlLabel
                            value="end"
                            control={
                                <Checkbox
                                    id='franchiseeCheck'
                                    checked={brnchReportValue?.IsFranchiseeConfig === 1}
                                    sx={{ paddingY: '5px' }}
                                />
                            }
                            onKeyDown={(e) => {
                                navigation3(
                                    e,
                                    brnchReportValue?.IsFranchiseeConfig === 1 ? "franchisee_book_mode" : 'Quota_Branch',
                                    brnchReportValue?.IsBrWiseConfig === 1 ? 'agent_canc_mode' : 'BranchWiseCheck',
                                    () => { }
                                )
                            }}
                            label={
                                <Typography
                                    variant='h6'
                                    sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}
                                >
                                    Franchisee Collection and FB STAX Report Configuration
                                </Typography>
                            }
                            onChange={(e) => {
                                handleBrnhReportValue(e.target.checked ? 1 : 0, 'IsFranchiseeConfig')
                            }}
                            labelPlacement="end"
                        />
                    </Grid>

                    {/* Right 50% */}
                    <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'left', justifyContent: 'left' }}>
                        <Typography variant="h6" sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                            Default Booking Type
                        </Typography>
                    </Grid>

                </Grid>
            </Box>
            <Grid container sx={{ padding: '12px 8px 0px 8px' }}>
                {FranchiseeCollReportOpt.map((obj) =>
                    <Grid item md={obj.md}>
                        <Item sx={{ paddingY: '2px' }}>
                            <DropDownOA
                                label={obj.label}
                                id={obj.id}
                                data={obj.bookModal ? BookingModalOpt : CancellationModalOpt || []}
                                defaultvalue={brnchReportValue[obj.field]?.name || brnchReportValue[obj.field]}
                                value={brnchReportValue[obj.field]?.name || brnchReportValue[obj.field]}
                                onSelect={(val) => {
                                    handleBrnhReportValue(val, obj.field)
                                }}
                                onReset={() => handleBrnhReportValue('', obj.field)}
                                disabled={brnchReportValue?.IsFranchiseeConfig === 0}
                                dataKey={'name'}
                                idKey={'id'}
                                nextId={obj.nextId}
                                prevId={obj.prevId}
                                resetFlag={resetFlag}
                            />
                        </Item>
                    </Grid>
                )}
                <Grid item md={2.8}>
                    <Item sx={{ paddingY: '2px' }}>
                        <DropDownOA
                            label={'Booking Type'}
                            id={'bookingType'}
                            data={BookingTypeOpt || []}
                            defaultvalue={brnchReportValue?.DefaultBookingType[0]?.name || brnchReportValue?.DefaultBookingType[0]}
                            value={brnchReportValue?.DefaultBookingType[0]?.name}
                            onSelect={(val) => {
                                setBrnchReportValue(prev => ({ ...prev, DefaultBookingType: val }))
                            }}
                            onReset={() => setBrnchReportValue(prev => ({ ...prev, DefaultBookingType: [] }))}
                            disabled={false}
                            dataKey={'name'}
                            idKey={'id'}
                            nextId={''}
                            prevId={''}
                            resetFlag={resetFlag}
                        />
                    </Item>
                </Grid>
            </Grid>

            <Box sx={{ marginTop: '12px', padding: '5px 16px', backgroundColor: '#F2F9FF' }}>
                <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                    Bus Report Configuration
                </Typography>
            </Box>
            <Grid container sx={{ padding: '12px 16px 12px 16px' }}>
                {BusReportConfiguration.map((obj, index) =>
                    <Grid item md={obj.md}>
                        <FormControlLabel
                            value="end"
                            control={<Checkbox id={obj.id} checked={brnchReportValue[obj.field] === 1} sx={{ padding: '2px 12px 2px 10px' }} />}
                            onKeyDown={(e) => {
                                navigation3(e, obj.nextId, index === 0 ? brnchReportValue?.IsFranchiseeConfig === 1 ? 'franchisee_canc_mode' : 'franchiseeCheck' : obj.prevId, () => { })
                            }}
                            label={
                                <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                    {obj.label}
                                </Typography>
                            }
                            onChange={(e) => {
                                handleBrnhReportValue(e.target.checked ? 1 : 0, obj.field)
                            }}
                            labelPlacement="end"
                            disabled={obj.id === 'booking_inquiry' && !(brnchReportValue['IsShowOwnBookingsOnly'] === 1)}
                        />
                    </Grid>
                )}
            </Grid>
            <Box sx={{ padding: '5px 16px', backgroundColor: '#F2F9FF' }}>
                <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                    Cargo Report Configuration
                </Typography>
            </Box>
            <Grid container sx={{ padding: '12px 16px 12px 16px' }}>
                <Grid item md={8}>
                    <FormControlLabel
                        value="end"
                        control={<Checkbox checked={brnchReportValue?.IsCargoAndBusMemo === 1} id='cargo_and_busMemo' sx={{ padding: '2px 12px 2px 10px' }} />}
                        onKeyDown={(e) => {
                            navigation3(e, "statusM", 'agent_comm', () => { })
                        }}
                        label={
                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                Cargo And BusMemo (Dispatch can be done only scheduled buses if bus uses is Bus or Bus & Cargo)
                            </Typography>
                        }
                        onChange={(e) => {
                            handleBrnhReportValue(e.target.checked ? 1 : 0, 'IsCargoAndBusMemo')
                        }}
                        labelPlacement="end"
                    />
                </Grid>
            </Grid>
            <Divider />
            <Box sx={{ ...sx.reportFlex, justifyContent: 'end', paddingBottom: '2px' }} className='reportButton beachTransBottomSec'>
                <Item sx={sx.itemsx} className="disabled-wrapper">
                    <Button variant="outlined" id='cancelBtn' sx={{ width: '100%' }} className="receiveitembtn"
                        onKeyDown={(e) => {
                            navigation3(e, "saveBtn", 'statusM', () => { })
                        }}
                        onClick={() => {
                            updateModal(false, mdt.createNewBranchMaster)
                        }}
                    >
                        CANCEL
                    </Button>
                </Item>
                <Item sx={sx.itemsx} className="disabled-wrapper disableBtn">
                    <Button variant="contained" id='saveBtn' style={{ ...sx.fullHeight, ...sx.novp }} className="btn btn-primary"
                        disabled={!isDisableBtn?.branchReport}
                        onClick={() => {
                            // saveBrnhReportData()
                            onSave()
                        }}
                        onKeyDown={(e) => {
                            navigation3(e, "companyM", 'cancelBtn', () => { })
                        }}
                    >
                        Save
                    </Button>
                </Item>

            </Box>
            <SuccessAndErrorModal modalStyle={modalStyle} handleClose={() => {
                if (successAndError?.openNextTab && successAndError?.id === 1) {
                    setSelectedTab(tabData?.isnextValue)
                    setConfModal((prev) => ({
                        ...prev,
                        branchReport: false
                    }))
                }
                setSuccessAndError({
                    isOpen: false,
                    id: 0,
                    title: '',
                    openNextTab: false,
                })
                setIsOpen({ ...isOpen, open: false, message: "" })
                setOTP('')
                setOtpModal(false)
                focusElemnt(successAndError?.focusId)
            }} isError={successAndError?.id === 0} open={successAndError?.isOpen} title={successAndError?.title} />

            {confModal?.branchReport && tabData?.isChgTab && <ConfirmModal title="branch Report Config" header="Do You Want to update the Branch Report" updateModal={() => {
                setSelectedTab(tabData?.isnextValue)
                setConfModal((prev) => ({
                    ...prev,
                    branchReport: false
                }))
                setTabData((prev) => ({
                    ...prev,
                    isChgTab: false,
                }))
            }}
                handleConfirm={() => {
                    setTabData((prev) => ({
                        ...prev,
                        isChgTab: false,
                    }))
                    saveBrnhReportData(true)
                }}

            />
            }
            {OtpModal ? <OTPModal saveApi={saveBrnhReportData} OTP={OTP} isOpen={isOpen} setIsOpen={setIsOpen} sendOTPRequest={sendOTPRequest} /> : ""}
        </>
    )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { getBranchData, updateBranchReportData, updateAlertError }
export default connect(mapStateToProps, mapDispatchToProps)(React.memo(BrnhReportConfig))