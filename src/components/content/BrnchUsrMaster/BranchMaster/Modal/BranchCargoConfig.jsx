import { Box, Button, Checkbox, Divider, FormControlLabel, Grid, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography } from '@mui/material'
import React, { useEffect } from 'react'
import { Item } from '../../../../common/snippets'
import DropDownOA from '../../../../common/dropDownOA'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import { bookingTypeOpt, BrnhCargoConfigCol, BrnhCommissionForAllHeader } from '../BrnchMasterConstant'
import { AmtAndPerOpt, BrnchCargoConfigObject, BrnhCargConfigCheckBox, BrnhCargConfigCheckBox1, BrnhCargConfigCheckBox2, BrnhCargConfigCheckBox3, CargoAccBnhInfo, CreditLimitTypeOpt, GstModalObject, headerColumnDefs, cargoConfigCol, requiredLabelTxt } from '../BrnchMasterConstant'
import { useState } from 'react'
import TableCellTooltip from '../../../../common/TableCellTooltip'
import { clickElement, findObjctByValueFromArrayOfObject, focusElemnt, getFloat, navigation3 } from '../../../../common/helper'
import ModalHeader from './ModalHeader'
import LineinputV2 from '../../../../common/lineinputV2'
import { connect } from 'react-redux'
import { getBranchCommission, getBranchData, getGSTNValidation, updateBrnhCargotData, getBranchMaster, getBranchCommissionForAllData } from '../../../../../store/branchAndUserMaster/BUMAction'
import SuccessAndErrorModal from '../../../../common/SuccessAndErrorModal'
import ConfirmModal from './ConfirmModal'
import GSTStatusModal from './GSTStatusModal'
import * as mdt from '../../../../common/modaltypes'
import { getPrintFormatList, updateAlertError } from '../../../../../store/common/common_action'
import OTPModal from '../../UserRollRights/OTPModal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import DownloadIcon from '@mui/icons-material/Download';
import PrintIcon from '@mui/icons-material/Print';
import SaveIcon from '@mui/icons-material/Save';
import InfoIcon from '@mui/icons-material/Info';
import jsPDF from 'jspdf'
import moment from 'moment'
import autoTable from 'jspdf-autotable'
import { callAddFontRobotoBold } from '../../../../../components/common/font/Roboto-bold'
import { callAddFontRobotoMedium } from '../../../../../components/common/font/Roboto-Medium-normal'
import ReactHtmlTableToExcel from 'react-html-table-to-excel'
import { luggageSendOTP } from '../../../../common/jotaiState/commonStateAtoms'
import { STA_COMPANY_ID } from '../../../../../helper/companyIdhardcode'

const BranchCargoConfig = (props) => {
    const { data: { common, branchAndUserMasterReducer }, getBranchCommission, getBranchData, getGSTNValidation, updateBrnhCargotData, setSelectedTab, tabData, confModal, setConfModal, updateModal, getBranchMaster
        , tableData, setTableData, brnhCargoValue, setBrnchCargoValue, selCargoAccBrnhOpt, setSelCargoAccBrnhOpt, isDisableBtn, setIsDisableBtn, brnhCargoGST, setBrnhCargoGST
        , resetAllValueBrnhMaster, setTabData, BranchList, updateAlertError, getBranchCommissionForAllData, loginData } = props
    const { getPrintFormatList } = props
    const { waybillFormats = [],companySettings } = common
    const UseToPayAsCOD=companySettings[0]?.UseToPayAsCOD
    const { ModalHeaderDropDownData,BranchCommissionForAllData } = branchAndUserMasterReducer
    const [successAndError, setSuccessAndError] = useState({
        isOpen: false,
        id: 0,
        title: '',
        focusId: '',
        openNextTab: false
    })
    const [resetFlag, setResetFlag] = useState(false)
    const [gstStatusModal, setGstStatusModal] = useState(false)
    const [gstStatusModalProps, setGstStatusModalProps] = useState({})
    const [selectedWayBill, setSelectedWayBillFormat] = useState()

    const [OtpModal, setOtpModal] = useState(false)
    const [OTP, setOTP] = useState("")
    const [headerData, setHeaderData] = useState([])
    const [isOpen, setIsOpen] = useState({ open: false, message: "" })
    const modalStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }
    const BrnhCargoConfigHeader= BrnhCargoConfigCol.map((col) => {
        if (UseToPayAsCOD === 1) {
            const toPayFields = [
                'CommOnTopayBooking',
                'CommOnTopayDelivery',
                'CommOnTopayManBooking',
                'CommOnTopayManDelivery',
                'CommOnDDDVBooking',
                'CommOnDDDVDelivery',
            ];
            const codFields = ['CommOnCODBooking', 'CommOnCODDelivery'];
            if (toPayFields.includes(col.field)) {
                return { ...col, headerName: col.headerName.replace(/To Pay/gi, 'COD') };
            } else if (codFields.includes(col.field)) {
                return null;
            }
        }
        return col;
    }).filter(Boolean);
    useEffect(() => {
        let newData = [{
            CompanyID: loginData?.intCompanyID,
            CompanyName: loginData?.strCompanyName,
            State: ModalHeaderDropDownData?.selState?.StateName,
            City: ModalHeaderDropDownData?.selCity?.CityName,
            Branch: ModalHeaderDropDownData?.branchCode
        }]
        setHeaderData(newData)
    }, [ModalHeaderDropDownData])
    useEffect(() => {
        focusElemnt('companyM')
    }, [])
    useEffect(() => {
        if (loginData.intCompanyID) {
            getPrintFormatList(loginData.intCompanyID)
        }
    }, [loginData.intCompanyID])
    useEffect(() => {
        if (waybillFormats.length && brnhCargoValue.CargoStandardTicketFormatID) {
            setSelectedWayBillFormat(findObjctByValueFromArrayOfObject(waybillFormats, brnhCargoValue.CargoStandardTicketFormatID, 'FormatID')[0])
        }
    }, [brnhCargoValue])
    useEffect(() => {
        if (Array.isArray(waybillFormats) && waybillFormats.length) {
            setSelectedWayBillFormat(waybillFormats[0])
        }
    }, [waybillFormats])
    const showGstStatusModal = (value, ismodalOpen = false) => {
        const body = {
            GSTN: value
        }
        getGSTNValidation(body).then((res) => {
            if (res.status === 'True') {
                let data = {
                    updateModal: setGstStatusModal,
                    headText: "GSTIN Status",
                    gstData: { ...res.Data[0], GSTIN: value }
                }
                setGstStatusModalProps(data)
                setBrnhCargoGST({ ...res.Data[0], GSTIN: value, errorModal: false })
                if (ismodalOpen) {
                    setGstStatusModal(true)
                }
            } else {
                setBrnhCargoGST({ ...GstModalObject, GSTIN: value, errorModal: true })
                if (ismodalOpen) {
                    setSuccessAndError({
                        isOpen: true,
                        id: 0,
                        title: 'Enter Valid GST Number',
                        focusId: 'bus_book_gst',
                        openNextTab: false
                    })
                }
            }
        })

    }
    const getBranchCargoData = () => {
        setConfModal((prev) => ({
            ...prev,
            branchCargo: false
        }))
        const body = {
            CompanyID: loginData.intCompanyID,
            BranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
        }
        const bodyBranch = {
            intUserID: 0,
            intCompanyID: loginData.intCompanyID,
            intBranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
            strBranchName: "",
            strBranchCode: "",
            intStateID: 0,
            intCityID: 0,
            intIsActive: -1
        }
        getBranchData(bodyBranch).then((res) => {
            if (res.status === 'Success') {
                getBranchCommission(body).then((res) => {
                    if (res.status === "Success") {
                        setTableData(res.Data.Table?.sort((a, b) => a?.Screen.localeCompare(b?.Screen)))
                    } else {
                        setSuccessAndError({
                            isOpen: true,
                            id: 0,
                            title: res?.ErrMessage,
                            focusId: 'goBtn',
                            openNextTab: false
                        })
                    }
                })
                let BranchListOpt = BranchList.filter((val) => val?.IsActive === 1)
                setSelCargoAccBrnhOpt(BranchListOpt)
                let selectedBranch = res.Data.Table
                if (selectedBranch.length > 0) {
                    if (selectedBranch[0]?.CargoGSTNO) {
                        showGstStatusModal(selectedBranch[0]?.CargoGSTNO)
                    }
                    if (selectedBranch?.[0]?.AccountingBranchID !== 0) {
                        let defBranch = BranchListOpt?.filter((obj) => obj.BranchID === selectedBranch?.[0]?.AccountingBranchID)
                        setBrnchCargoValue({
                            ...selectedBranch?.[0],
                            "CreditLimit": selectedBranch?.[0]?.CargoCreditLimit > 0 ? CreditLimitTypeOpt[0] : CreditLimitTypeOpt[1],
                            "ChargeType": selectedBranch?.[0]?.LRPenaltyOnFreightAmt > 0 ? AmtAndPerOpt[1] : AmtAndPerOpt[0],
                            "RateType": selectedBranch?.[0]?.DefaultRateIncreaseAmt > 0 ? AmtAndPerOpt[1] : AmtAndPerOpt[0],
                            'cargoAccBrnh': defBranch?.[0] || '',
                            'CreditLimitPayType': selectedBranch?.[0]?.CreditLimitPayType > 0 ? selectedBranch?.[0]?.CreditLimitPayType == 1 ? bookingTypeOpt[0] : bookingTypeOpt[1] : '',
                        })
                    } else {
                        setBrnchCargoValue({
                            ...selectedBranch?.[0],
                            "CreditLimit": selectedBranch?.[0]?.CargoCreditLimit > 0 ? CreditLimitTypeOpt[0] : CreditLimitTypeOpt[1],
                            "ChargeType": selectedBranch?.[0]?.LRPenaltyOnFreightAmt > 0 ? AmtAndPerOpt[1] : AmtAndPerOpt[0],
                            "RateType": selectedBranch?.[0]?.DefaultRateIncreaseAmt > 0 ? AmtAndPerOpt[1] : AmtAndPerOpt[0],
                            'cargoAccBrnh': '',
                            'CreditLimitPayType': selectedBranch?.[0]?.CreditLimitPayType > 0 ? selectedBranch?.[0]?.CreditLimitPayType == 1 ? bookingTypeOpt[0] : bookingTypeOpt[1] : ''
                        })
                    }
                }
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchCargo: true
                }))

            } else {
                setSuccessAndError({
                    isOpen: true,
                    id: 0,
                    title: res?.ErrMessage,
                    focusId: 'goBtn',
                    openNextTab: false
                })
                setBrnchCargoValue(BrnchCargoConfigObject)
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchCargo: false
                }))
            }
        })

    }
    const handleBrnhCargoValue = (value, field, prevValue) => {
        const updatedValue = field === 'IsOneIMEIDeviceOneUser' ? (value === 1 ? 0 : 1) : value
        if (updatedValue != prevValue) {
            if (!confModal?.branchCargo && isDisableBtn?.branchCargo) {
                setConfModal((prev) => ({
                    ...prev,
                    branchCargo: true
                }))
            }
            setBrnchCargoValue((prev) => ({
                ...prev, [field]: updatedValue
            }))
        }
    }
    const handleBrnhAmtDropDown = (value, field, field1, field2) => {
        if (!confModal?.branchCargo && isDisableBtn?.branchCargo) {
            setConfModal((prev) => ({
                ...prev,
                branchCargo: true
            }))
        }
        setBrnchCargoValue((prev) => ({
            ...prev, [field]: value, [field1]: 0, [field2]: 0
        }))
    }
    const transferArrToObject = (arr) => {
        const newObject = arr.reduce((result, obj) => {
            Object.keys(obj).forEach(key => {
                result[key] = result[key] ? `${result[key]}^${obj[key]}` : `${obj[key]}`;
            });
            return result;
        }, {});
        return newObject
    }
    const saveBrnchCargoConfig = (isCofModal = false) => {
        if (brnhCargoGST?.errorModal) {
            setSuccessAndError({
                isOpen: true,
                id: 0,
                title: 'Enter Valid GST Number',
                focusId: 'cargo_book_gst',
                openNextTab: false
            })
        } else {
            let tableDataObj = transferArrToObject(tableData)
            const body = {
                CompanyID: loginData.intCompanyID,
                BranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
                ChargeTypeIDs: tableDataObj?.CBChargeTypeID || '',
                ChargeType: tableDataObj?.ChargeTypeName || '',
                CommOnPaidBkng: tableDataObj?.CommOnPaidBooking || '',
                CommOnPaidDel: tableDataObj?.CommOnPaidDelivery || '',
                CommOnPaidManBkng: tableDataObj?.CommOnPaidManBooking || '',
                CommOnPaidManDel: tableDataObj?.CommOnPaidManDelivery || '',
                CommOnTopayBkng: tableDataObj?.CommOnTopayBooking || '',
                CommOnTopayDel: tableDataObj?.CommOnTopayDelivery || '',
                CommOnTopayManBkng: tableDataObj?.CommOnTopayManBooking || '',
                CommOnTopayManDel: tableDataObj?.CommOnTopayManDelivery || '',
                CommOnOnaccBkng: tableDataObj?.CommOnOnAccBooking || '',
                CommOnOnaccDel: tableDataObj?.CommOnOnAccDelivery || '',
                CommOnOnaccManBkng: tableDataObj?.CommOnOnAccManBooking || '',
                CommOnOnaccManDel: tableDataObj?.CommOnOnAccManDelivery || '',
                CommOnCODBkng: tableDataObj?.CommOnCODBooking || '',
                CommOnCODDel: tableDataObj?.CommOnCODDelivery || '',
                CommOnSelfBkng: tableDataObj?.CommOnSelfBooking || '',
                CommOnSelfDel: tableDataObj?.CommOnSelfDelivery || '',
                CommOnFOCBkng: tableDataObj?.CommOnFOCBooking || '',
                CommOnFOCDel: tableDataObj?.CommOnFOCDelivery || '',
                CommOnDDDVBkng: tableDataObj?.CommOnDDDVBooking || '',
                CommOnDDDVDel: tableDataObj?.CommOnDDDVDelivery || '',
                AccountingBranchID: brnhCargoValue?.cargoAccBrnh?.BranchID || 0,
                CargoFranchisee: brnhCargoValue?.CargoFranchiseeName || '',
                CargoGSTN: brnhCargoValue?.CargoGSTNO || '',
                EntityName: brnhCargoGST?.CompanyName || '',
                State: brnhCargoGST?.State,
                IsCargoGSTNValid: brnhCargoGST?.Status === 'Active' ? 1 : 0,
                GSTINAddress: [
                    brnhCargoGST?.DoorNo,
                    brnhCargoGST?.FloorNo,
                    brnhCargoGST?.BuildingName,
                    brnhCargoGST?.Street,
                    brnhCargoGST?.City,
                    brnhCargoGST?.State,
                    brnhCargoGST?.Pincode
                ].filter(Boolean).join(','),
                TradeName: brnhCargoGST?.TradeName,
                CargoIsCreditLimit: brnhCargoValue?.IsCargoCreditLimit || 0,
                CargoCreditLImit: brnhCargoValue?.CargoCreditLimit || 0,
                PaidCreditLimit: Number(brnhCargoValue?.PaidCreditLimit) || 0,
                TopayCreditLimit: Number(brnhCargoValue?.TopayCreditLimit) || 0,
                BusCommPct: brnhCargoValue?.BusCommPct || 0,
                CargoCommPct: brnhCargoValue?.CargoCommPct || 0,
                MaxLRNO: brnhCargoValue?.MaxLRNo || 0,
                IsLRPenaltyOnFreight: brnhCargoValue?.IsLRPenaltyOnFreight || 0,
                LRPenaltyOnFreightPer: Number(brnhCargoValue?.LRPenaltyOnFreightPer) || 0,
                LRPenaltyOnFreightAmt: Number(brnhCargoValue?.LRPenaltyOnFreightAmt) || 0,
                IsDocChgAsLrPenalty: brnhCargoValue?.IsDocChgAsLrPenalty || 0,
                CargoGSTPct: brnhCargoValue?.CargoTaxPct || 0,
                HasCargoCGST: brnhCargoValue?.CargoHasCGST,
                HasCargoSGST: brnhCargoValue?.CargoHasSGST,
                HasCargoIGST: brnhCargoValue?.CargoHasIGST,
                IsDefaultRateIncreasedBy: brnhCargoValue?.IsDefaultRateIncreasedBy,
                DefaultRateIncreasePer: brnhCargoValue?.DefaultRateIncreasePer || 0,
                DefaultRateIncreaseAmt: brnhCargoValue?.DefaultRateIncreaseAmt || 0,
                CargoHasSTaxOfflineBooking: brnhCargoValue?.CargoHasSTaxOfflineBooking || 0,
                CargoHasCrossingBranch: brnhCargoValue?.CargoHasCrossing || 0,
                IsGodownChecked: brnhCargoValue?.IsCargoGodownBranch || 0,
                CargoHasSticker: brnhCargoValue?.CargoHasSticker || 0,
                CargoHasBilltyLaserPrint: brnhCargoValue?.CargoHasBilltyLaserPrint || 0,
                CargoHasLaserPrint: brnhCargoValue?.CargoHasLaserPrinter || 0,
                CargoHasDeliveryManualBranch: brnhCargoValue?.CargoHasDeliveryManual || 0,
                CargoHasBranchReceive: brnhCargoValue?.CargoHasBranchReceive || 0,
                CargoHasDelivery: brnhCargoValue?.CargoHasDelivery || 0,
                AcceptBusLuggage: brnhCargoValue?.AcceptBusLuggage || 0,
                AcceptCargoLuggage: brnhCargoValue?.AcceptCargoLuggage || 0,
                DisablePickupCartage: brnhCargoValue?.DisablePickupCartage || 0,
                DisableMiscellaneousCartage: brnhCargoValue?.DisableMiscellaneousCartage || 0,
                DisableBookingDeliveryCartage: brnhCargoValue?.DisableBookingDeliveryCartage || 0,
                DisableDeliveryCartage: brnhCargoValue?.DisableDeliveryCartage || 0,
                PenaltyAfterMinutes: brnhCargoValue?.PenaltyAfterMinutes || 0,
                IsMinFreightPerParcel: brnhCargoValue?.IsMinFreightPerParcel || 0,
                MinFreightPerParcel: Number(brnhCargoValue?.MinFreightPerParcel) || 0,
                IsMaxFreightPerParcel: brnhCargoValue?.IsMaxFreightPerParcel || 0,
                MaxFreightPerParcel: Number(brnhCargoValue?.MaxFreightPerParcel) || 0,
                CargoAllowToPayBooking: brnhCargoValue?.CargoAllowToPayBooking || 0,
                CargoStandardTicketFormatID: brnhCargoValue?.CargoHasBilltyLaserPrint ? selectedWayBill?.FormatID : 0,
                IsPhotoIDProofCompulsory: brnhCargoValue?.IsPhotoIDProofCompulsory || 0,
                IsSenderIDProof: brnhCargoValue?.IsSenderIDProof || 0,
                DisablePhotoIDUpload: brnhCargoValue?.DisablePhotoIDUpload || 0,
                BookingFTLComm: Number(brnhCargoValue?.BookingFTLComm) || 0,
                DeliveryFTLComm: Number(brnhCargoValue?.DeliveryFTLComm) || 0,
                CreditLimitPayType: brnhCargoValue?.CreditLimitPayType === '' ? 0 : brnhCargoValue?.CreditLimitPayType?.id,
                IsBranchCommApplicable: brnhCargoValue?.IsCargoCommApplicable || 0,
                CargoHasSTax: brnhCargoValue?.CargoHasSTax || 0,
                UserID: loginData.intUserID,
                CargoIncludeInAllBranchesRpt: brnhCargoValue?.CargoIncludeInAllBranchesRpt || 0,
                AddInBusCargoCollectionReport: brnhCargoValue?.AddInBusCargoCollectionReport || 0,
                IsOfflineBooking: brnhCargoValue?.IsOfflineBooking || 0,
                IsShortReprint: brnhCargoValue?.IsShortReprint || 0,
                EnableToPayExCharges: brnhCargoValue?.EnableToPayExCharges || 0,
                IsOneIMEIDeviceOneUser: brnhCargoValue?.IsOneIMEIDeviceOneUser || 0,
            }
            updateBrnhCargotData(body).then((res) => {
                if (res.status === 'Success') {
                    setIsOpen({ ...isOpen, open: true, message: "Saved Successfully!" })
                    getBranchMaster(loginData.intCompanyID)
                    setSuccessAndError({
                        isOpen: true,
                        id: 1,
                        title: `Branch Cargo Config\nSaved Successfully!`,
                        focusId: 'saveBtn',
                        openNextTab: isCofModal
                    })
                    setConfModal((prev) => ({
                        ...prev,
                        branchCargo: false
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
    }
    const handleTableData = (value, field, index, isBookingType) => {
        let bookingFields = ['CommOnPaidBooking', 'CommOnPaidManBooking', 'CommOnTopayBooking', 'CommOnTopayManBooking', 'CommOnDDDVBooking', 'CommOnOnAccBooking', 'CommOnOnAccManBooking', 'CommOnCODBooking', 'CommOnSelfBooking', 'CommOnFOCBooking']
        let deliveryFields = ['CommOnPaidDelivery', 'CommOnPaidManDelivery', 'CommOnTopayDelivery', 'CommOnTopayManDelivery', 'CommOnDDDVDelivery', 'CommOnOnAccDelivery', 'CommOnOnAccManDelivery', 'CommOnCODDelivery', 'CommOnSelfDelivery', 'CommOnFOCDelivery']
        let newData = [...tableData];
        if (['CommOnPaidBooking', 'CommOnPaidDelivery'].includes(field)) {
            if (isBookingType) {
                bookingFields.forEach((val) => {
                    newData[index][val] = value
                })
            } else {
                deliveryFields.forEach((val) => {
                    newData[index][val] = value
                })
            }
        } else {
            newData[index][field] = value
        }

        setTableData(newData)
    }
    // const handlePaidAndToPay = (value, field1, field2, prevValue) => {
    //     if (value != prevValue) {
    //         if (!confModal?.branchCargo && isDisableBtn?.branchCargo) {
    //             setConfModal((prev) => ({
    //                 ...prev,
    //                 branchCargo: true
    //             }))
    //         }
    //         setBrnchCargoValue((prev) => ({
    //             ...prev,
    //             [field1]: value, [field2]: 100 - value
    //         }))
    //     }
    // }
    const handlePaidAndToPay = (value) => {
        if (!confModal?.branchCargo && isDisableBtn?.branchCargo) {
            setConfModal((prev) => ({
                ...prev,
                branchCargo: true
            }))
        }
        if (brnhCargoValue?.CreditLimitPayType?.id == 1) {
            setBrnchCargoValue((prev) => ({
                ...prev,
                PaidCreditLimit: value,
                TopayCreditLimit: 0
            }))
        } else if (brnhCargoValue?.CreditLimitPayType?.id == 2) {
            setBrnchCargoValue((prev) => ({
                ...prev,
                PaidCreditLimit: value,
                TopayCreditLimit: value
            }))
        }
    }
    const handlecreditlimit = (value, field) => {
        setBrnchCargoValue({ ...brnhCargoValue, [field]: value, 'CargoCreditLimit': 0 })
    }

    const handleBookingType = (val) => {
        if (!confModal?.branchCargo && isDisableBtn?.branchCargo) {
            setConfModal((prev) => ({
                ...prev,
                branchCargo: true
            }))
        }
        setBrnchCargoValue((prev) => ({
            ...prev,
            CreditLimitPayType: val,
        }))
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
                if (res?.Status == false && res.ErrMessage === "Error:Policy & Number not updated") {
                    saveBrnchCargoConfig()
                } else {
                    setOTP("")
                    updateAlertError({ show: true, msg: res.ErrMessage })
                }
            }
        }).catch((err) => {
            updateAlertError({ show: true, msg: err })
            console.log("Error:", err)
        })
    }
    const onSave = () => {
        if (brnhCargoGST?.errorModal) {
            setSuccessAndError({
                isOpen: true,
                id: 0,
                title: 'Enter Valid GST Number',
                focusId: 'cargo_book_gst',
                openNextTab: false
            })
        } else {
            sendOTPRequest()
        }

    }
    const printClick = async (isSave = false) => {

        // let pdfData = await getPdfData()
        // pdfData = pdfData.map((item, index) => {
        //   let penaltyType = 'NA'; // Default value for penaltyType
        //   let penaltyChargeType = 'NA'; // Default value for penaltyChargeType
        //   let chargeVal = 'NA'
        //   if (item?.IsLRPenaltyOnFreight === 1) {
        //     penaltyType = 'Penalty On Freight';
        //     if (item?.ChargeType?.['id']=== 1) {
        //       penaltyChargeType = 'Percentage';
        //       chargeVal = item?.LRPenaltyOnFreightPer;
        //     } else if (item?.ChargeType?.['id'] === 2) {
        //       penaltyChargeType = 'Amount';
        //       chargeVal = item?.LRPenaltyOnFreightAmt;
        //     }
        //   } else if (item?.IsDocChgAsLrPenalty === 1) {
        //     penaltyType = 'Penalty Doc. Charge';
        //   }

        //   return {
        //     ...item,
        //     SN: index + 1,
        //     penaltyType: penaltyType,
        //     penaltyChargeType: penaltyChargeType,
        //     chargeValue: chargeVal,
        //     penaltyAfterMin:item?.IsLRPenaltyOnFreight === 0 && item?.IsDocChgAsLrPenalty === 0 ?'NA':item?.PenaltyAfterMinutes
        //   };
        // });
        jsPDF.API.events.push(['addFonts', callAddFontRobotoBold])
        jsPDF.API.events.push(['addFonts', callAddFontRobotoMedium])
        const HeaderColumns = headerColumnDefs.map((col) => {
            return { header: col.exportHead, dataKey: col.field, xlCol: col.xlCol }
        })
        const pdfCols = BrnhCargoConfigHeader.map((col) => {
            return { header: col.headerName, dataKey: col.field, xlCol: col.xlCol }
        })
        const doc = new jsPDF({ orientation: 'p', format: [1240, 1754], unit: 'px', compress: true })

        doc.autoTableSetDefaults({
            headStyles: { fontSize: 6, width: 'auto', halign: 'right', fillColor: [30, 89, 167] },
        })
        var totalPagesExp = '{total_pages_count_string}'
        const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
            const doc = data.doc
            // Footer
            var pageSize = doc.internal.pageSize
            var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
            var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

            var str = 'Page : ' + doc.internal.getNumberOfPages()
            if (typeof doc.putTotalPages === 'function') {
                str = str + ' of ' + totalPagesExp
            }
            doc.setFontSize(16)
            doc.text(str, doc.internal.pageSize.width - data.settings.margin.left, pageHeight - 5, "right")
            doc.setFont('Roboto', 'bold')
            doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
            doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 5)
        }
        doc.setProperties({
            title: `Cancel LR Penalty.pdf`,
            subject: 'Cargo Other Config',
            author: 'Maven Tech Labs Pvt. Ltd.',
            keywords: 'maven tech, Cargo system, Cargo Other Config',
            creator: 'MTLPL',
        })
        autoTable(doc, {
            margin: { top: 180, left: 30, right: 30, bottom: 0 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: HeaderColumns,
            //body: [],
            body: headerData,
            columnStyles: {
                0: { fontSize: 16, font: 'Roboto', valign: 'middle', minCellWidth: (doc.internal.pageSize.width - 120) / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                1: { fontSize: 16, font: 'Roboto', valign: 'middle', minCellWidth: (doc.internal.pageSize.width - 120) / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                2: { fontSize: 16, font: 'Roboto', valign: 'middle', minCellWidth: (doc.internal.pageSize.width - 120) / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                3: { fontSize: 16, font: 'Roboto', valign: 'middle', minCellWidth: (doc.internal.pageSize.width - 120) / 4, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
            },
            theme: 'grid',
            showHead: 'everyPage',
            headStyles: {
                halign: 'left',
                valign: 'middle',
                cellPadding: 12,
                fontSize: 16,
                minCellHeight: 36,
                fillColor: [182, 222, 254],
                textColor: [0, 0, 0],
                fontStyle: 'bold',
                font: 'Roboto',
                lineWidth: 0.6,
            },

        })
        autoTable(doc, {
            margin: { top: 180, left: 30, right: 30, bottom: 5 },
            alternateRowStyles: {
                fillColor: [255, 255, 255],
            },
            columns: pdfCols,
            body: tableData,
            columnStyles: {
                0: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 80, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                1: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                2: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                3: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                4: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                5: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                6: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                7: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                8: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                9: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                10: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                11: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                12: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                13: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                14: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 60, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                15: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 60, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                16: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                17: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                18: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                19: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                20: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
                21: { fontSize: 14, font: 'Roboto', valign: 'middle', minCellWidth: 50, halign: 'left', minCellHeight: 36, cellPadding: 12, fontStyle: 'normal', textColor: [0, 0, 0], },
            },
            theme: 'grid',
            showHead: 'everyPage',
            headStyles: {
                halign: 'left',
                valign: 'middle',
                cellPadding: 12,
                fontSize: 14,
                minCellHeight: 36,
                fillColor: [182, 222, 254],
                textColor: [0, 0, 0],
                fontStyle: 'bold',
                font: 'Roboto',
                lineWidth: 0.6,
            },
            didDrawPage: function (data) {
                doc.setTextColor(40)
                doc.addImage('/images/logo-66.png', 'JPEG', 30, 50, 50, 50)
                doc.setFontSize(26).setFont("Roboto", 'bold')
                doc.setTextColor(16, 79, 162)
                doc.text('Cargo Other Config | Cancel LR Penalty', 30 + 60, 80)
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(22).setFont("Roboto", 'bold')
                doc.text(`Company Name :${loginData?.strBranchName}`, doc.internal.pageSize.width - data.settings.margin.left, 80, "right")
                doc.setTextColor(0, 0, 0)
                doc.setFontSize(18).setFont('Roboto', 'bold')
                doc.text(`Print: Cargo Other Config | Cancel LR Penalty`, data.settings.margin.left, 140)
                doc.text(`Branch: ${loginData?.strBranchName}`, doc.internal.pageSize.width - data.settings.margin.left, 140, "right")
                doc.text(`Date & Time: ${moment(new Date()).format('DD-MMM-YYYY, ddd, HH:mm')} `, data.settings.margin.left, 160)
                jsPdfHeaderFooter(data, loginData, totalPagesExp)
            }
        })
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp)
        }
        if (isSave) {
            const pdfData = doc.output('blob');
            const pdfUrl = URL.createObjectURL(pdfData);
            const link = document.createElement('a');
            link.href = pdfUrl;
            link.download = 'Cargo Config-Cancel LR Penalty.pdf';
            link.click();
        } else {
            // Trigger download
            const pdfBlob = new Blob([doc.output('blob')], { type: 'application/pdf' });
            const pdfUrl = URL.createObjectURL(pdfBlob);
            // Open the PDF in a new tab
            window.open(pdfUrl);
        }
    }
    const handleBranchCommissinAll = async () => {
        const obj = {
            CompanyID: loginData?.intCompanyID,
            BranchID: 0
        };
        await getBranchCommissionForAllData(obj);
    };
    useEffect(() => {
        if (BranchCommissionForAllData?.length > 0) {
            document.getElementById('xls-buttons-Commission')?.click();
        }
    }, [BranchCommissionForAllData]);
    return (
        <>
            <ModalHeader resetAllValueBrnhMaster={() => {
                resetAllValueBrnhMaster();
                setResetFlag(!resetFlag)
            }} nextId={'IsCargoCommApplied'} getData={getBranchCargoData} loginData={loginData} />
            <Box sx={{ padding: '0px 15px 10px 15px', display: tableData.length > 0 ? 'block' : 'none' }} >
                <FormControlLabel
                    value="end"
                    control={<Checkbox id={'IsCargoCommApplied'} checked={brnhCargoValue?.IsCargoCommApplicable === 1} sx={{ padding: '2px 12px 2px 10px' }} />}
                    onKeyDown={(e) => {
                        navigation3(e, tableData.length > 0 ? `tableInput-0-2` : `cargo_acc_brnh`, 'goBtn', () => { })
                    }}
                    label={
                        <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                            Use Following Comission Configuration
                        </Typography>
                    }
                    onChange={(event) => {
                        handleBrnhCargoValue(event.target.checked ? 1 : 0, 'IsCargoCommApplicable', brnhCargoValue['IsCargoCommApplicable'])
                    }}
                    labelPlacement="end"
                />
            </Box>
            <div style={{ display: tableData.length > 0 ? 'block' : 'none' }}>
                <Box sx={{ paddingX: '15px' }} className={`BrnhCargo_section`}>
                    <TableContainer
                        className='scrollBlue'
                        component={Paper} sx={{
                            maxHeight: '35vh',
                            marginBottom: "5px",
                        }} >
                        <Table stickyHeader size="small" aria-label="a dense table" >
                            <TableHead sx={{
                                position: `sticky`, top: `0`, zIndex: 4,
                                '& .MuiTableCell-root': {
                                    padding: '3px 6px !important'
                                }
                            }}>
                                <TableRow>
                                    <TableCell colSpan={2} style={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line', position: 'sticky', left: 0, zIndex: 5 }}>
                                        Assign Cargo Commission
                                    </TableCell>
                                    <TableCell colSpan={BrnhCargoConfigHeader.length - 2} sx={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                    </TableCell>
                                </TableRow>
                                <TableRow>

                                    {BrnhCargoConfigHeader.map((col, index) =>
                                        <TableCell key={`TH-${index}`} sx={{ ...col.headerSx, backgroundColor: '#BFE1FF', minHeight: '40px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                            {col.headerName}
                                        </TableCell>
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody
                                sx={{
                                    '& .MuiTableCell-root': {
                                        padding: '6px !important'
                                    }
                                }}
                            >
                                {tableData.length > 0 ? tableData.map((val, index) =>
                                    <TableRow key={`DR-${index}`}>
                                        <TableCellTooltip title={val.ChargeTypeName} data={val.ChargeTypeName} placement={'bottom-start'} textAlign={"left"} maxWidth={'140px'} style={{ position: 'sticky', left: 0, zIndex: 3, backgroundColor: '#fff' }} />
                                        <TableCellTooltip title={val.Screen} data={val.Screen} placement={'bottom-start'} textAlign={"left"} maxWidth={'85px'} style={{ position: 'sticky', left: '140px', zIndex: 3, backgroundColor: '#fff', borderRight: '0.5px solid #A6A8AB' }} />
                                        {BrnhCargoConfigHeader.map((obj, index1) => {
                                            return !(["ChargeTypeName", "Screen"].includes(obj.field)) ?
                                                <TableCell sx={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', color: '#444' }}>
                                                    <div className={'input--wrapper'}>
                                                        <LineinputV2
                                                            type="text"
                                                            name="goods_value"
                                                            filter={getFloat}
                                                            id={`tableInput-${index}-${index1}`}
                                                            value={val[obj.field]}
                                                            onBlur={(val) => {
                                                                handleTableData(val.target.value, obj?.field, index, obj.isBookingType)
                                                            }}
                                                            // onKeyDown={(e) => {
                                                            //     navigation3(e, (
                                                            //         (tableData.length - 1) === index && index1 === (BrnhCargoConfigHeader.length - 1)) ? 'cargo_acc_brnh' : index1 === (BrnhCargoConfigHeader.length - 1) ? `tableInput-${index + 1}-${2}` : `tableInput-${index}-${index1 + 1}`,
                                                            //         index === 0 && index1 === 2 ? 'goBtn' : index1 === 2 ? `tableInput-${index - 1}-${BrnhCargoConfigHeader.length - 1}` : (index1 == 3 && (val.Screen == obj.disaledInput)) ? `tableInput-${index - 1}-${BrnhCargoConfigHeader.length - 1}` : `tableInput-${index}-${index1 - 2}`,
                                                            //         () => { })
                                                            // }}
                                                            onKeyDown={(e) => {
                                                                navigation3(e, ((tableData.length - 1) === index && index1 === (BrnhCargoConfigHeader.length - 1)) ? 'cargo_acc_brnh' : index1 === (BrnhCargoConfigHeader.length - 1) ? `tableInput-${index + 1}-${2}` : `tableInput-${index}-${index1 + 1}`, index === 0 && index1 === 2 ? 'IsCargoCommApplied' : index1 === 2 ? `tableInput-${index - 1}-${BrnhCargoConfigHeader.length - 1}` : `tableInput-${index}-${index1 - 1}`, () => { })
                                                            }}
                                                        // disabled={val.Screen !== obj.disaledInput}
                                                        />
                                                    </div>
                                                </TableCell>
                                                : null
                                        })}
                                    </TableRow>
                                )
                                    :
                                    <TableRow>
                                        <TableCell colSpan={BrnhCargoConfigHeader.length} align='center' style={{ minHeight: '36px', fontSize: '12px', fontWeight: 'bold' }}>{"No Record"}</TableCell>
                                    </TableRow>

                                }
                            </TableBody>
                        </Table>
                        {/* for excel */}
                        <Table stickyHeader size="small" aria-label="a dense table" id="table-to-xls1" style={{ display: 'none' }} >
                            <TableHead sx={{
                                position: `sticky`, top: `0`, zIndex: 4,
                                '& .MuiTableCell-root': {
                                    padding: '3px 6px !important'
                                }
                            }}>
                                <TableRow style={{ fontSize: '18px', fontWeight: '500', textAlign: 'left' }}>
                                    <TableCell className="reportTD" colSpan={4}>
                                        Report For: Branch Cargo Config
                                    </TableCell>
                                    <TableCell className="reportTD" colSpan={4}>
                                        Company Name : _Maven Tech Services Pvt. Ltd.
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={22}></TableCell>
                                </TableRow>
                                <TableRow style={{ color: 'white' }}>
                                    {headerColumnDefs?.map((item, i) => (
                                        <TableCell
                                            className="ReportItemHead"
                                            style={{ backgroundColor: '#e5f3ff', color: '#444', fontSize: '16px', fontWeight: '500', textAlign: 'left' }}
                                            colSpan={2}
                                            key={i}
                                        >
                                            {item.headerName}
                                        </TableCell>
                                    ))}
                                </TableRow>
                                {headerData?.map((item, i) => (
                                    <TableRow style={{ fontSize: '16px', textAlign: 'left' }}>
                                        <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                            <span>{item?.CompanyName}</span>
                                        </TableCell>
                                        <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                            <span>{item?.State}</span>
                                        </TableCell>
                                        <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                            <span>{item?.City}</span>
                                        </TableCell>
                                        <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                            <span>{item?.Branch}</span>
                                        </TableCell>
                                    </TableRow>))}
                                <TableRow>
                                    <TableCell colSpan={22}></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={2} style={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line', position: 'sticky', left: 0, zIndex: 5 }}>
                                        Assign Cargo Commission
                                    </TableCell>
                                    <TableCell colSpan={BrnhCargoConfigHeader.length - 2} style={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={22}></TableCell>
                                </TableRow>
                                <TableRow>
                                    {BrnhCargoConfigHeader.map((col, index) =>
                                        <TableCell key={`TH-${index}`} style={{ ...col.headerSx, backgroundColor: '#BFE1FF', minHeight: '40px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                            {col.headerName}
                                        </TableCell>
                                    )}
                                </TableRow>
                            </TableHead>
                            <TableBody
                                sx={{
                                    '& .MuiTableCell-root': {
                                        padding: '6px !important'
                                    }
                                }}
                            >
                                {tableData.length > 0 ? tableData.map((val, index) =>
                                    <TableRow key={`DR-${index}`}>
                                        <TableCellTooltip title={val.ChargeTypeName} data={val.ChargeTypeName} placement={'bottom-start'} textAlign={"left"} maxWidth={'140px'} style={{ position: 'sticky', left: 0, zIndex: 3, backgroundColor: '#fff' }} />
                                        <TableCellTooltip title={val.Screen} data={val.Screen} placement={'bottom-start'} textAlign={"left"} maxWidth={'85px'} style={{ position: 'sticky', left: '140px', zIndex: 3, backgroundColor: '#fff', borderRight: '0.5px solid #A6A8AB' }} />
                                        {BrnhCargoConfigHeader.map((obj, index1) => {
                                            return !(["ChargeTypeName", "Screen"].includes(obj.field)) ?
                                                <TableCell sx={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', color: '#444' }}>
                                                    {val[obj.field]}
                                                </TableCell>
                                                : null
                                        })}
                                    </TableRow>
                                )
                                    :
                                    <TableRow>
                                        <TableCell colSpan={BrnhCargoConfigHeader.length} align='center' style={{ minHeight: '36px', fontSize: '12px', fontWeight: 'bold' }}>{"No Record"}</TableCell>
                                    </TableRow>

                                }
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
                <Grid container sx={{ padding: '8px 8px' }}>
                    <Grid item md={3}>
                        <Grid container>
                            {BrnhCargConfigCheckBox.map((obj, index) => (
                                <Grid item md={obj.gridSize}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox checked={brnhCargoValue[obj.field] === 1} id={`BrnhCargConfigCheckBox-${index}`} sx={{ padding: '2px 12px 2px 10px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, index === 13 ? "cancelBtn" : `BrnhCargConfigCheckBox-${index + 1}`, index === 0 ? brnhCargoValue?.IsDefaultRateIncreasedBy === 1 ? 'PercentageRT' : 'DefaultRateC' : `BrnhCargConfigCheckBox-${index - 1}`, () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                                {obj.name}
                                                <Tooltip title={obj.text} arrow placement="top"
                                                    componentsProps={{ tooltip: { sx: { fontSize: '1rem', color: 'white', backgroundColor: '#0086ff', } } }}
                                                >
                                                    <InfoIcon sx={{ marginLeft: 1, color: '#0086ff' }} />
                                                </Tooltip>
                                            </Typography>
                                        }
                                        onChange={(event) => {
                                            handleBrnhCargoValue(event.target.checked ? 1 : 0, obj.field, brnhCargoValue[obj.field])
                                        }}
                                        labelPlacement="end"
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                    <Grid item md={3}>
                        <Grid container>
                            {BrnhCargConfigCheckBox1.map((obj, index) => (
                                <Grid item md={obj.gridSize}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox checked={brnhCargoValue[obj.field] === 1} id={`BrnhCargConfigCheckBox-${index}`} sx={{ padding: '2px 12px 2px 10px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, index === 13 ? "cancelBtn" : `BrnhCargConfigCheckBox-${index + 1}`, index === 0 ? brnhCargoValue?.IsDefaultRateIncreasedBy === 1 ? 'PercentageRT' : 'DefaultRateC' : `BrnhCargConfigCheckBox-${index - 1}`, () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                                {obj.name}
                                                <Tooltip title={obj.text} arrow placement="top"
                                                    componentsProps={{ tooltip: { sx: { fontSize: '1rem', color: 'white', backgroundColor: '#0086ff', } } }}
                                                >
                                                    <InfoIcon sx={{ marginLeft: 1, color: '#0086ff' }} />
                                                </Tooltip>
                                            </Typography>
                                        }
                                        onChange={(event) => {
                                            handleBrnhCargoValue(event.target.checked ? 1 : 0, obj.field, brnhCargoValue[obj.field])
                                        }}
                                        labelPlacement="end"
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                    <Grid item md={3}>
                        <Grid container>
                            {BrnhCargConfigCheckBox2.map((obj, index) => (
                                <Grid item md={obj.gridSize}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox checked={brnhCargoValue[obj.field] === 1} id={`BrnhCargConfigCheckBox-${index}`} sx={{ padding: '2px 12px 2px 10px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, index === 13 ? "cancelBtn" : `BrnhCargConfigCheckBox-${index + 1}`, index === 0 ? brnhCargoValue?.IsDefaultRateIncreasedBy === 1 ? 'PercentageRT' : 'DefaultRateC' : `BrnhCargConfigCheckBox-${index - 1}`, () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                                {obj.name}
                                                <Tooltip title={obj.text} arrow placement="top"
                                                    componentsProps={{ tooltip: { sx: { fontSize: '1rem', color: 'white', backgroundColor: '#0086ff', } } }}
                                                >
                                                    <InfoIcon sx={{ marginLeft: 1, color: '#0086ff' }} />
                                                </Tooltip>
                                            </Typography>
                                        }
                                        onChange={(event) => {
                                            handleBrnhCargoValue(event.target.checked ? 1 : 0, obj.field, brnhCargoValue[obj.field])
                                        }}
                                        labelPlacement="end"
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                    <Grid item md={3}>
                        <Grid container>
                            {BrnhCargConfigCheckBox3.map((obj, index) => (
                                <Grid item md={obj.gridSize}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox checked={obj.field === 'IsOneIMEIDeviceOneUser' ? brnhCargoValue[obj.field] === 0 : brnhCargoValue[obj.field] === 1} id={`BrnhCargConfigCheckBox-${index}`} sx={{ padding: '2px 12px 2px 10px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, index === 13 ? "cancelBtn" : `BrnhCargConfigCheckBox-${index + 1}`, index === 0 ? brnhCargoValue?.IsDefaultRateIncreasedBy === 1 ? 'PercentageRT' : 'DefaultRateC' : `BrnhCargConfigCheckBox-${index - 1}`, () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                                {obj.name}
                                                <Tooltip title={obj.text} arrow placement="top"
                                                    componentsProps={{ tooltip: { sx: { fontSize: '1rem', color: 'white', backgroundColor: '#0086ff', } } }}
                                                >
                                                    <InfoIcon sx={{ marginLeft: 1, color: '#0086ff' }} />
                                                </Tooltip>
                                            </Typography>
                                        }
                                        onChange={(event) => {
                                            handleBrnhCargoValue(event.target.checked ? 1 : 0, obj.field, brnhCargoValue[obj.field])
                                        }}
                                        labelPlacement="end"
                                    />
                                </Grid>
                            ))}
                            {loginData?.intCompanyID===STA_COMPANY_ID ? (
                                <Grid item md={12}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox checked={brnhCargoValue?.EnableToPayExCharges === 1} id={`BrnhCargConfigCheckBox-34342`} sx={{ padding: '2px 12px 2px 10px' }} />}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', color: '#444 !important' }}>
                                                {"Enable To Pay Extra Charges"}
                                                <Tooltip title={"Enable To Pay Extra Charges"} arrow placement="top"
                                                    componentsProps={{ tooltip: { sx: { fontSize: '1rem', color: 'white', backgroundColor: '#0086ff', } } }}
                                                >
                                                    <InfoIcon sx={{ marginLeft: 1, color: '#0086ff' }} />
                                                </Tooltip>
                                            </Typography>
                                        }
                                        onChange={(event) => {
                                            handleBrnhCargoValue(event.target.checked ? 1 : 0, 'EnableToPayExCharges', brnhCargoValue?.EnableToPayExCharges)
                                        }}
                                        labelPlacement="end"
                                    />
                                </Grid>
                            ) : <></>}
                        </Grid>
                    </Grid>
                </Grid>
                <Box sx={{ ...sx.reportFlex, justifyContent: 'space-between', position: 'sticky', paddingBottom: '4px', bottom: 0, backgroundColor: '#fff', borderTop: '1px solid #A6A8AB' }} className='reportButton'>
                    {
                        loginData?.intCompanyID === 406 ?
                            <Item sx={sx.itemsx} className="disabled-wrapper">
                                <Button
                                    variant="outlined"
                                    onClick={(e) => { handleBranchCommissinAll() }}
                                    onKeyDown={(e) => navigation3(e, 'multi_cargo_service_type', 'load_btn', () => { })}
                                    id={'excel_btn'}
                                    startIcon={<svg width="15" height="20" viewBox="0 0 15 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2.5 0C1.12109 0 0 1.12109 0 2.5V17.5C0 18.8789 1.12109 20 2.5 20H12.5C13.8789 20 15 18.8789 15 17.5V6.25H10C9.30859 6.25 8.75 5.69141 8.75 5V0H2.5ZM10 0V5H15L10 0ZM6.08203 9.77344L7.5 11.8008L8.91797 9.77344C9.21484 9.34766 9.80078 9.24609 10.2227 9.54297C10.6445 9.83984 10.75 10.4258 10.4531 10.8477L8.64453 13.4375L10.457 16.0234C10.7539 16.4492 10.6523 17.0312 10.2266 17.3281C9.80078 17.625 9.21875 17.5234 8.92188 17.0977L7.5 15.0703L6.08203 17.0977C5.78516 17.5234 5.19922 17.625 4.77734 17.3281C4.35547 17.0312 4.25 16.4453 4.54688 16.0234L6.35547 13.4375L4.54297 10.8516C4.24609 10.4258 4.34766 9.84375 4.77344 9.54688C5.19922 9.25 5.78125 9.35156 6.07812 9.77734L6.08203 9.77344Z" fill="#FE5200" />
                                    </svg>}
                                    sx={{ width: '100%' }}
                                    className="btn cancel-btn"
                                >
                                    Export Commission Master
                                </Button>
                                <ReactHtmlTableToExcel
                                    id="xls-buttons-Commission"
                                    table={`for-all-table-to-xls1`}
                                    filename={'cargoConfig'}
                                    sheet="sheet 1"
                                    buttonText="EXPORT AS EXCEL"
                                    className="excel-button"
                                />
                            </Item> : <Item></Item>
                    }
                    <Box style={{ display: 'flex', gap: '10px' }}>
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button variant="outlined" id='cancelBtn'
                                sx={{
                                    width: '100%',
                                    'svg': {
                                        color: '#FE5200 !important', // Initial color for the SVG (icon)
                                    },
                                    '&:hover': {
                                        'svg': {
                                            color: '#FFF !important', // Color on hover for the SVG (icon)
                                        },
                                    },
                                }} className="receiveitembtn"
                                startIcon={<FontAwesomeIcon icon={faXmark} />}
                                onClick={() => {
                                    updateModal(false, mdt.createNewBranchMaster)
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "saveBtn", 'BrnhCargConfigCheckBox-13', () => { })
                                }}
                            >
                                CANCEL
                            </Button>
                        </Item>
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button
                                variant="outlined"
                                id='pdfBtn'
                                sx={{
                                    width: '100%',
                                    'svg': {
                                        color: '#FE5200 !important', // Initial color for the SVG (icon)
                                    },
                                    '&:hover': {
                                        'svg': {
                                            color: '#FFF !important', // Color on hover for the SVG (icon)
                                        },
                                    },
                                }}
                                className="receiveitembtn"
                                startIcon={<DownloadIcon sx={{
                                    color: '#FE5200 !important',
                                    '&:hover': {
                                        color: 'white !important',  // Change button text and icon color to white on hover
                                        borderColor: 'white !important',
                                        '& .MuiSvgIcon-root': {
                                            color: 'white !important',
                                        }  // Optional: Change border color to white on hover
                                    },
                                }} />} // Add the icon here
                                onClick={() => {
                                    printClick(true)
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "printBtn", 'cancelBtn', () => { })
                                }}
                            >
                                PDF
                            </Button>
                        </Item>
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            {/* <Box style={{ padding: '0px !important' }}> */}
                            <Button
                                variant="outlined"
                                onClick={(e) => { clickElement('xls-buttons-dispatch') }}
                                onKeyDown={(e) => navigation3(e, 'multi_cargo_service_type', 'load_btn', () => { })}
                                id={'excel_btn'}
                                startIcon={<svg width="15" height="20" viewBox="0 0 15 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.5 0C1.12109 0 0 1.12109 0 2.5V17.5C0 18.8789 1.12109 20 2.5 20H12.5C13.8789 20 15 18.8789 15 17.5V6.25H10C9.30859 6.25 8.75 5.69141 8.75 5V0H2.5ZM10 0V5H15L10 0ZM6.08203 9.77344L7.5 11.8008L8.91797 9.77344C9.21484 9.34766 9.80078 9.24609 10.2227 9.54297C10.6445 9.83984 10.75 10.4258 10.4531 10.8477L8.64453 13.4375L10.457 16.0234C10.7539 16.4492 10.6523 17.0312 10.2266 17.3281C9.80078 17.625 9.21875 17.5234 8.92188 17.0977L7.5 15.0703L6.08203 17.0977C5.78516 17.5234 5.19922 17.625 4.77734 17.3281C4.35547 17.0312 4.25 16.4453 4.54688 16.0234L6.35547 13.4375L4.54297 10.8516C4.24609 10.4258 4.34766 9.84375 4.77344 9.54688C5.19922 9.25 5.78125 9.35156 6.07812 9.77734L6.08203 9.77344Z" fill="#FE5200" />
                                </svg>}
                                sx={{ width: '100%' }}
                                className="btn cancel-btn"
                            >
                                EXCEL
                            </Button>
                            <ReactHtmlTableToExcel
                                id="xls-buttons-dispatch"
                                table={`table-to-xls1`}
                                filename={'cargoConfig'}
                                sheet="sheet 1"
                                buttonText="EXPORT AS EXCEL"
                                className="excel-button"
                            />
                            {/* </Box> */}
                        </Item>
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button variant="outlined" id='printBtn'
                                sx={{
                                    width: '100%',
                                    'svg': {
                                        color: '#FE5200 !important', // Initial color for the SVG (icon)
                                    },
                                    '&:hover': {
                                        'svg': {
                                            color: '#FFF !important', // Color on hover for the SVG (icon)
                                        },
                                    },
                                }} className="receiveitembtn"
                                startIcon={
                                    <PrintIcon sx={{
                                        color: '#FE5200 !important',  // Default color for print icon
                                        '&:hover': {
                                            color: 'white !important', // Change color to white on hover
                                        },
                                    }} />
                                }
                                onClick={() => {
                                    printClick(false)
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "saveBtn", 'pdfBtn', () => { })
                                }}
                            >
                                PRINT
                            </Button>

                        </Item>
                        <Item sx={sx.itemsx} className="disabled-wrapper">
                            <Button variant="contained" id='saveBtn' style={{ ...sx.fullHeight, ...sx.novp }} className="btn btn-primary"
                                startIcon={
                                    <SaveIcon sx={{
                                        color: 'white !important',  // Default color for print icon
                                    }} />
                                }
                                onClick={() => {
                                    // saveBrnchCargoConfig()
                                    onSave()
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "companyM", 'cancelBtn', () => { })
                                }}
                                disabled={!isDisableBtn?.branchCargo}
                            >
                                Save
                            </Button>
                        </Item>
                    </Box>
                </Box>
            </div>
            <Box sx={{ paddingX: '15px', display: 'none' }} className={`BrnhCargo_section`}>
                <TableContainer
                    className='scrollBlue'
                    component={Paper} sx={{
                        maxHeight: '35vh',
                        marginBottom: "5px",
                    }} >
                    {/* for excel */}
                    <Table stickyHeader size="small" aria-label="a dense table" id="for-all-table-to-xls1" style={{ display: 'none' }} >
                        <TableHead sx={{
                            position: `sticky`, top: `0`, zIndex: 4,
                            '& .MuiTableCell-root': {
                                padding: '3px 6px !important'
                            }
                        }}>
                            <TableRow style={{ fontSize: '18px', fontWeight: '500', textAlign: 'left' }}>
                                <TableCell className="reportTD" colSpan={4}>
                                    Report For: Branch Cargo Config
                                </TableCell>
                                <TableCell className="reportTD" colSpan={4}>
                                    Company Name : {loginData?.strCompanyName}
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell colSpan={22}></TableCell>
                            </TableRow>
                            <TableRow style={{ color: 'white' }}>
                                {headerColumnDefs?.map((item, i) => (
                                    <TableCell
                                        className="ReportItemHead"
                                        style={{ backgroundColor: '#e5f3ff', color: '#444', fontSize: '16px', fontWeight: '500', textAlign: 'left' }}
                                        colSpan={2}
                                        key={i}
                                    >
                                        {item.headerName}
                                    </TableCell>
                                ))}
                            </TableRow>
                            {headerData?.map((item, i) => (
                                <TableRow style={{ fontSize: '16px', textAlign: 'left' }}>
                                    <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                        <span>{item?.CompanyName}</span>
                                    </TableCell>
                                    <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                        <span>{item?.State}</span>
                                    </TableCell>
                                    <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                        <span>{item?.City}</span>
                                    </TableCell>
                                    <TableCell className="reportTD" colSpan={2} style={{ textAlign: 'left', fontWeight: '200' }}>
                                        <span>{item?.Branch}</span>
                                    </TableCell>
                                </TableRow>))}
                            <TableRow>
                                <TableCell colSpan={22}></TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell colSpan={2} style={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line', position: 'sticky', left: 0, zIndex: 5 }}>
                                    Assign Cargo Commission
                                </TableCell>
                                <TableCell colSpan={BrnhCommissionForAllHeader.length - 2} style={{ backgroundColor: '#BFE1FF', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell colSpan={22}></TableCell>
                            </TableRow>
                            <TableRow>
                                {BrnhCommissionForAllHeader.map((col, index) =>
                                    <TableCell key={`TH-${index}`} style={{ ...col.headerSx, backgroundColor: '#BFE1FF', minHeight: '40px', fontSize: '12px', fontWeight: '600', color: '#444', whiteSpace: 'pre-line' }}>
                                        {col.headerName}
                                    </TableCell>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody
                            sx={{
                                '& .MuiTableCell-root': {
                                    padding: '6px !important'
                                }
                            }}
                        >
                            {BranchCommissionForAllData.length > 0 ? BranchCommissionForAllData.map((val, index) =>
                                <TableRow key={`DR-${index}`}>
                                    <TableCellTooltip title={val.BranchID} data={val.BranchID} placement={'bottom-start'} textAlign={"left"} maxWidth={'140px'} style={{ position: 'sticky', left: 0, zIndex: 3, backgroundColor: '#fff' }} />
                                    <TableCellTooltip title={val.BranchName} data={val.BranchName} placement={'bottom-start'} textAlign={"left"} maxWidth={'85px'} style={{ position: 'sticky', left: '140px', zIndex: 3, backgroundColor: '#fff', borderRight: '0.5px solid #A6A8AB' }} />
                                    <TableCellTooltip title={val.ChargeTypeName} data={val.ChargeTypeName} placement={'bottom-start'} textAlign={"left"} maxWidth={'140px'} style={{ position: 'sticky', left: 0, zIndex: 3, backgroundColor: '#fff' }} />
                                    <TableCellTooltip title={val.Screen} data={val.Screen} placement={'bottom-start'} textAlign={"left"} maxWidth={'85px'} style={{ position: 'sticky', left: '140px', zIndex: 3, backgroundColor: '#fff', borderRight: '0.5px solid #A6A8AB' }} />
                                    {BrnhCommissionForAllHeader.map((obj, index1) => {
                                        return !(["ChargeTypeName", "Screen", 'BranchID', 'BranchName'].includes(obj.field)) ?
                                            <TableCell sx={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', color: '#444' }}>
                                                {val[obj.field]}
                                            </TableCell>
                                            : null
                                    })}
                                </TableRow>
                            )
                                :
                                <TableRow>
                                    <TableCell colSpan={BrnhCommissionForAllHeader.length} align='center' style={{ minHeight: '36px', fontSize: '12px', fontWeight: 'bold' }}>{"No Record"}</TableCell>
                                </TableRow>

                            }
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
            {gstStatusModal && <GSTStatusModal  {...gstStatusModalProps} />}
            <SuccessAndErrorModal modalStyle={modalStyle} handleClose={() => {
                if (successAndError?.openNextTab && successAndError?.id === 1) {
                    setSelectedTab(tabData?.isnextValue)
                    setConfModal((prev) => ({
                        ...prev,
                        branchCargo: false
                    }))
                }
                setSuccessAndError({
                    isOpen: false,
                    id: 0,
                    title: '',
                    openNextTab: false
                })
                setIsOpen({ ...isOpen, open: false, message: "" })
                setOTP('')
                setOtpModal(false)
                focusElemnt(successAndError?.focusId)
            }} isError={successAndError?.id === 0} open={successAndError?.isOpen} title={successAndError?.title} />
            {confModal?.branchCargo && tabData?.isChgTab && <ConfirmModal title="branch Cargo Config" header="Do You Want to update the Branch Cargo" updateModal={() => {
                setSelectedTab(tabData?.isnextValue)
                setConfModal((prev) => ({
                    ...prev,
                    branchCargo: false
                }))
                setTabData((prev) => ({
                    ...prev,
                    isChgTab: false,
                }))
            }}
                handleConfirm={() => {
                    onSave()
                    // saveBrnchCargoConfig(true)
                    setTabData((prev) => ({
                        ...prev,
                        isChgTab: false,
                    }))
                }}

            />
            }
            {OtpModal ? <OTPModal saveApi={saveBrnchCargoConfig} OTP={OTP} isOpen={isOpen} setIsOpen={setIsOpen} sendOTPRequest={sendOTPRequest} /> : ""}
        </>
    )
}

const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { getBranchCommissionForAllData, getBranchCommission, getBranchData, getGSTNValidation, updateBrnhCargotData, getBranchMaster, getPrintFormatList, updateAlertError }
export default connect(mapStateToProps, mapDispatchToProps)(React.memo(BranchCargoConfig))