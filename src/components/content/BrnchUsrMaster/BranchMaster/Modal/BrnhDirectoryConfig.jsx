import React from 'react'
import { Item } from '../../../../common/snippets'
import { Box, Button, Checkbox, Divider, FormControlLabel, Grid, Typography } from '@mui/material'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import MapIcon from '@mui/icons-material/Map';
import { useState } from 'react'
import MapLocation from './MapLocation'
import { focusElemnt, getFloat, getFloat1, getRecentSearches, navigation3, savePickupAddress, saveRecentSearches, savedPickupList } from '../../../../common/helper'
import { useEffect } from 'react'
import { BrnhDirectoryBusTravel, BrnhDirectoryCargo, BrnhDirectoryObject, brnhDirectoryValidation, requiredLabelTxt } from '../BrnchMasterConstant'
import ModalHeader from './ModalHeader'
import SuccessAndErrorModal from '../../../../common/SuccessAndErrorModal'
import LineinputV2 from '../../../../common/lineinputV2'
import TimePickerOA from '../../../../common/TimePickerOA'
import { connect } from 'react-redux';
import { getBranchDirectoryData, updateBrnhDirectoytData } from '../../../../../store/branchAndUserMaster/BUMAction';
import ConfirmModal from './ConfirmModal';
import { getAddresWithLatLong, updateAlertError } from '../../../../../store/common/common_action';
import * as mdt from '../../../../common/modaltypes'
import OTPModal from '../../UserRollRights/OTPModal';
import { luggageSendOTP } from '../../../../common/jotaiState/commonStateAtoms';

const BrnhDirectoryConfig = (props) => {
    const { data: { common, branchAndUserMasterReducer }, resetAllValueBrnhMaster, getBranchDirectoryData, updateBrnhDirectoytData, setSelectedTab, tabData, confModal, setConfModal, updateModal, brnhDirectoryValue, setBrnhDirectoryValue, isDisableBtn, setIsDisableBtn, setTabData,updateAlertError,loginData } = props
    const { ModalHeaderDropDownData } = branchAndUserMasterReducer
    const [locationModal, setlocationModal] = useState(false)
    const [locationModalProps, setLocationModalProps] = useState({})
    const [BranchAddress, setBranchAddress] = useState('')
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
    useEffect(() => {
        if (BranchAddress !== '' && BranchAddress !== ' ') {
            setBrnhDirectoryValue((prev) => ({
                ...prev,
                "AreaStreet": `${BranchAddress.hasOwnProperty('flatNo') ? BranchAddress?.flatNo !== '' ? BranchAddress?.flatNo + ',' : '' : ''}${BranchAddress.hasOwnProperty('building') ? BranchAddress?.building !== '' ? BranchAddress?.building + ',' : '' : ''}${BranchAddress.hasOwnProperty('howToReach') ? BranchAddress?.howToReach !== '' ? BranchAddress?.howToReach + ',' : '' : ''}${BranchAddress?.formatted_address || ''}`,
                "Pin": BranchAddress?.pincode?.[0] || '',
                "Latitude": BranchAddress?.geometry?.location?.lat || '',
                "Longitude": BranchAddress?.geometry?.location?.lng || '',
            }))
            if (BranchAddress?.formatted_address) {
                const addressObj = {
                    isd: '',
                    name: BranchAddress?.name || '',
                    formatted_address: BranchAddress?.formatted_address || '',
                    pincode: BranchAddress?.pincode?.[0] || '',
                }
                saveRecentSearches(addressObj)
            }
        }
    }, [BranchAddress])
    const getcurrentLocation = () => {
        setBranchAddress('')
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
    const showloactionModal = () => {
        let data = {
            updateModal: setlocationModal,
            headText: "Map Location",
            savedAddressList: savedPickupList(),
            getcurrentLocation,
            saveAction: () => { savePickupAddress(BranchAddress) },
            isDeliver: false,
            originLatLong: [],
            originPlace: ''
        }
        setLocationModalProps(data)
        setlocationModal(true)
    }
    useEffect(() => {
        focusElemnt('companyM')
    }, [])
    const getBrnhDirectoryData = () => {
        setConfModal((prev) => ({
            ...prev,
            branchDirectory: false
        }))
        const body = {
            CompanyID: loginData.intCompanyID,
            StateID: ModalHeaderDropDownData?.selBranch?.StateID,
            BranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
        }
        getBranchDirectoryData(body).then((res) => {
            if (res.status === "Success") {
                const data = res.Data.Table[0]
                setBrnhDirectoryValue(data)
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchDirectory: true
                }))
            } else {
                setBrnhDirectoryValue(BrnhDirectoryObject)
                setIsDisableBtn((prev) => ({
                    ...prev,
                    branchDirectory: false
                }))
            }
        })
    }
    const saveBrnhDirectoryData = (isCofModal = false) => {
        let valueErr = null;
        for (let i = 0; i < brnhDirectoryValidation.length; i++) {
            if (brnhDirectoryValue[brnhDirectoryValidation[i]?.field] === "" || brnhDirectoryValue[brnhDirectoryValidation[i]?.field] === ' ') {
                valueErr = brnhDirectoryValidation[i];
                break;
            }
        }
        if (valueErr !== null && Object.keys(valueErr).length > 0) {
            setSuccessAndError({
                isOpen: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: valueErr?.id || 'branch_address'
            });
        } else {
            const body = {
                CompanyID: loginData.intCompanyID,
                UserID: loginData?.intUserID,
                BranchID: ModalHeaderDropDownData?.selBranch?.BranchID,
                Pincode: brnhDirectoryValue?.Pin,
                Locality: brnhDirectoryValue?.Locality,
                Landmark: brnhDirectoryValue?.landmark,
                Contact1: brnhDirectoryValue?.ContactNo1,
                Contact2: brnhDirectoryValue?.ContactNo2,
                HelplineNumber: brnhDirectoryValue?.HelplineNumber,
                WorkingHourFrom: brnhDirectoryValue?.WorkingHourFrom,
                WorkingHoueTo: brnhDirectoryValue?.WorkingHourTo,
                Googlelatitude: brnhDirectoryValue?.Latitude,
                GoogleLongitude: brnhDirectoryValue?.Longitude,
                TravelCustBookingConName: brnhDirectoryValue?.TravelCustBookingConName,
                TravelCustBookingConNumber: brnhDirectoryValue?.TravelCustBookingConNumber,
                TravelServiceConName: brnhDirectoryValue?.TravelServiceConName,
                TravelServiceConNumber: brnhDirectoryValue?.TravelServiceConNumber,
                TravelForAgnConName: brnhDirectoryValue?.TravelForAgnConName,
                TravelForAgnConNumber: brnhDirectoryValue?.TravelForAgnConNumber,
                TravelBranchIncName: brnhDirectoryValue?.TravelBranchIncName,
                TravelBranchIncNumber: brnhDirectoryValue?.TravelBranchIncNumber,
                TravelBranchIncEmailID: brnhDirectoryValue?.TravelBranchIncEmailID,
                TravelRemarks: brnhDirectoryValue?.TravelRemarks,
                CargoBookingConName: brnhDirectoryValue?.CargoBookingConName,
                CargoBookingConNumber: brnhDirectoryValue?.CargoBookingConNumber,
                CargoServiceConName: brnhDirectoryValue?.CargoServiceConName,
                CargoServiceConNumber: brnhDirectoryValue?.CargoServiceConNumber,
                CargoDeliveryConName: brnhDirectoryValue?.CargoDeliveryConName,
                CargoDeliveryConNumber: brnhDirectoryValue?.CargoDeliveryConNumber,
                CargoBranchIncName: brnhDirectoryValue?.CargoBranchIncName,
                CargoBranchIncNumber: brnhDirectoryValue?.CargoBranchIncNumber,
                CargoBranchIncEmailID: brnhDirectoryValue?.CargoBranchIncEmailID,
                CargoRemarks: brnhDirectoryValue?.CargoRemarks,
                IsCargoBooking: brnhDirectoryValue?.IsCargoBooking,
                IsCargoDelivery: brnhDirectoryValue?.IsCargoDelivery,
                Street: brnhDirectoryValue?.AreaStreet,
                CityDistrict: brnhDirectoryValue?.CityDistrict,
                StateId: ModalHeaderDropDownData?.selBranch?.StateID,
                IsMasterBranch: brnhDirectoryValue?.IsMasterBranch,
                IsBranchActive: brnhDirectoryValue?.IsBranchActive
            }
            updateBrnhDirectoytData(body).then((res) => {
                if (res.status === 'Success') {
                    setIsOpen({ ...isOpen, open: true, message: "Saved Successfully!" })
                    setSuccessAndError({
                        isOpen: true,
                        id: 1,
                        title: `Branch Directory Config\nSaved Successfully!`,
                        focusId: 'saveBtn',
                        openNextTab: isCofModal
                    })
                    setConfModal((prev) => ({
                        ...prev,
                        branchDirectory: false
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
    };
    const handleBrnhDirectoryValue = (value, field, prevValue) => {
        if (value !== prevValue) {
            if (!confModal?.branchDirectory && isDisableBtn?.branchDirectory) {
                setConfModal((prev) => ({
                    ...prev,
                    branchDirectory: true
                }))
            }
            setBrnhDirectoryValue({ ...brnhDirectoryValue, [field]: value })
        }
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
        let valueErr = null;
        for (let i = 0; i < brnhDirectoryValidation.length; i++) {
            if (brnhDirectoryValue[brnhDirectoryValidation[i]?.field] === "" || brnhDirectoryValue[brnhDirectoryValidation[i]?.field] === ' ') {
                valueErr = brnhDirectoryValidation[i];
                break;
            }
        }
        if (valueErr !== null && Object.keys(valueErr).length > 0) {
            setSuccessAndError({
                isOpen: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: valueErr?.id || 'branch_address'
            });
        } else {
            sendOTPRequest()
        }
    }
    return (
        <>
            <Box >
                <ModalHeader resetAllValueBrnhMaster={resetAllValueBrnhMaster} nextId='branch_address' getData={getBrnhDirectoryData} loginData={loginData} />
                <Divider sx={{ marginY: '3px' }} />
                <Grid container >
                    <Grid item md={3.8} >
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Branch Address')}
                                value={brnhDirectoryValue?.AreaStreet}
                                id='branch_address'
                                icon={'crossIcon'}
                                onKeyDown={(e) => {
                                    navigation3(e, "City_district", 'goBtn', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'AreaStreet', brnhDirectoryValue?.AreaStreet)
                                }}
                                resetCallback={(e) => {
                                    handleBrnhDirectoryValue('', 'AreaStreet', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.5} >
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('City District')}
                                value={brnhDirectoryValue?.CityDistrict}
                                icon={'crossIcon'}
                                id="City_district"
                                onKeyDown={(e) => {
                                    navigation3(e, "mapLoaction", 'branch_address', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'CityDistrict', brnhDirectoryValue?.CityDistrict)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'CityDistrict', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.7} className='reportButton'>
                        <Item className="disabled-wrapper">
                            <Button id='mapLoaction' startIcon={<MapIcon style={{ color: '#0086FF' }} />} variant="outlined" sx={{ width: '100%' }} className="loactionBtn"
                                onClick={showloactionModal}
                                onKeyDown={(e) => {
                                    navigation3(e, "pincode", 'City_district', () => { })
                                }}
                            >
                                Map Location
                            </Button>
                        </Item>
                    </Grid>
                    <Grid item md={1.5}>
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Pincode')}
                                id='pincode'
                                value={brnhDirectoryValue?.Pin}
                                icon={'crossIcon'}
                                filter={getFloat}
                                maxLength={6}
                                onKeyDown={(e) => {
                                    navigation3(e, "locality", 'mapLoaction', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'Pin', brnhDirectoryValue?.Pin)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'Pin', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.7}>
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Locality')}
                                id='locality'
                                value={brnhDirectoryValue?.Locality}

                                icon={'crossIcon'}
                                onKeyDown={(e) => {
                                    navigation3(e, "landmark", 'pincode', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'Locality', brnhDirectoryValue?.Locality)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'Locality', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.8}>
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={'Landmark (Optional)'}
                                id='landmark'
                                value={brnhDirectoryValue?.landmark}
                                icon={'crossIcon'}
                                onKeyDown={(e) => {
                                    navigation3(e, "branchContact1", 'locality', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'landmark', brnhDirectoryValue?.landmark)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'landmark', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.7} >
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Branch Contact 1')}
                                id='branchContact1'
                                filter={getFloat}
                                maxLength={10}
                                icon={'crossIcon'}
                                value={brnhDirectoryValue?.ContactNo1}
                                onKeyDown={(e) => {
                                    navigation3(e, "branchContact2", 'landmark', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'ContactNo1', brnhDirectoryValue?.ContactNo1)
                                }}
                                resetCallback={(e) => {
                                    handleBrnhDirectoryValue('', 'ContactNo1', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.8} >
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Branch Contact 2')}
                                id='branchContact2'
                                filter={getFloat}
                                maxLength={10}
                                icon={'crossIcon'}
                                value={brnhDirectoryValue?.ContactNo2}
                                onKeyDown={(e) => {
                                    navigation3(e, "helpline", 'branchContact1', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'ContactNo2', brnhDirectoryValue?.ContactNo2)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'ContactNo2', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.8} >
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Helpline No.')}
                                id='helpline'
                                filter={getFloat}
                                maxLength={10}
                                icon={'crossIcon'}
                                value={brnhDirectoryValue?.HelplineNumber}
                                onKeyDown={(e) => {
                                    navigation3(e, "latitude", 'branchContact2', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'HelplineNumber', brnhDirectoryValue?.HelplineNumber)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'HelplineNumber', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.7}>
                        <Item>
                            <TimePickerOA
                                label={'Work Hours From'}
                                id={'WorkHoursFrom'}
                                valueFormat='HH:mm:ss'
                                value={brnhDirectoryValue?.WorkingHourFrom}
                                onChange={(val) => {
                                    handleBrnhDirectoryValue(val, 'WorkingHourFrom', brnhDirectoryValue?.WorkingHourFrom)
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "WorkHoursTo", 'helpline', () => { })
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.5}>
                        <Item >
                            <TimePickerOA
                                label={'Work Hours To'}
                                id={'WorkHoursTo'}
                                valueFormat='HH:mm:ss'
                                value={brnhDirectoryValue?.WorkingHourTo}
                                onChange={(val) => {
                                    handleBrnhDirectoryValue(val, 'WorkingHourTo', brnhDirectoryValue?.WorkingHourTo)
                                }}
                                onKeyDown={(e) => {
                                    navigation3(e, "latitude", 'WorkHoursFrom', () => { })
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.7}>
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Latitude')}
                                id='latitude'
                                icon={'crossIcon'}
                                value={brnhDirectoryValue?.Latitude}
                                filter={getFloat1}
                                onKeyDown={(e) => {
                                    navigation3(e, "longitude", 'helpline', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'Latitude', brnhDirectoryValue?.Latitude)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'Latitude', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                    <Grid item md={1.8}>
                        <Item className={'input--wrapper btmSpaceNotRequired'}>
                            <LineinputV2
                                label={requiredLabelTxt('Longitude')}
                                id='longitude'
                                icon={'crossIcon'}
                                value={brnhDirectoryValue?.Longitude}
                                filter={getFloat1}
                                onKeyDown={(e) => {
                                    navigation3(e, "bus_trvel", 'latitude', () => { })
                                }}
                                onBlur={(e) => {
                                    handleBrnhDirectoryValue(e.target.value, 'Longitude', brnhDirectoryValue?.Longitude)
                                }}
                                resetCallback={() => {
                                    handleBrnhDirectoryValue('', 'Longitude', ' ')
                                }}
                            />
                        </Item>
                    </Grid>
                </Grid>
                <Grid container>
                    <Grid item md={6} sx={{ paddingX: '8px' }}>
                        <Box sx={{ marginTop: '3px', paddingX: '8px', backgroundColor: '#F2F9FF', borderRadius: '6px' }}>
                            <FormControlLabel
                                value="end"
                                control={<Checkbox id='bus_trvel' checked={brnhDirectoryValue?.hasTravel === 1} sx={{ paddingY: '5px' }} />}
                                onKeyDown={(e) => {
                                    navigation3(e, brnhDirectoryValue?.hasTravel === 1 ? "book_cust_nameB" : 'cargoCheck', 'longitude', () => { })
                                }}
                                label={
                                    <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                                        Bus Travel
                                    </Typography>
                                }
                                onChange={(e) => {
                                    handleBrnhDirectoryValue(e.target.checked ? 1 : 0, 'hasTravel', brnhDirectoryValue?.hasTravel)
                                }}
                                labelPlacement="end"
                            />
                        </Box>
                        <Grid container sx={{ paddingTop: '6px' }}>
                            {BrnhDirectoryBusTravel.map((obj) =>
                                <Grid item md={obj.md}>
                                    <Item sx={{ paddingY: '5px' }} className={'input--wrapper btmSpaceNotRequired'}>
                                        <LineinputV2
                                            label={obj.label}
                                            id={obj.id}
                                            filter={obj.filter ? getFloat : ""}
                                            icon={'crossIcon'}
                                            value={brnhDirectoryValue[obj.field]}
                                            disabled={brnhDirectoryValue?.hasTravel === 0}
                                            maxLength={obj.filter ? 10 : ''}
                                            onKeyDown={(e) => {
                                                navigation3(e, obj.nextId, obj.prevId, () => { })
                                            }}
                                            onBlur={(e) => {
                                                handleBrnhDirectoryValue(e.target.value, obj.field, brnhDirectoryValue[obj.field])
                                            }}
                                            resetCallback={(e) => {
                                                handleBrnhDirectoryValue('', obj.field, ' ')
                                            }}
                                        />
                                    </Item>
                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                    <Divider orientation='vertical' flexItem sx={{ mr: "-2px", marginTop: '12px' }} />
                    <Grid item md={6} sx={{ paddingX: '8px' }}>
                        <Box sx={{ marginTop: '3px', paddingX: '8px', backgroundColor: '#F2F9FF', borderRadius: '6px' }}>
                            <FormControlLabel
                                value="end"
                                control={<Checkbox id='cargoCheck' checked={brnhDirectoryValue?.hasCargo === 1} sx={{ paddingY: '5px' }} />}
                                onKeyDown={(e) => {
                                    navigation3(e, brnhDirectoryValue?.hasCargo === 1 ? "Book_customerC" : 'book_brnh', brnhDirectoryValue?.hasTravel === 1 ? 'remarks' : 'bus_trvel', () => { })
                                }}
                                label={
                                    <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                                        Cargo
                                    </Typography>
                                }
                                onChange={(e) => {
                                    handleBrnhDirectoryValue(e.target.checked ? 1 : 0, 'hasCargo', brnhDirectoryValue?.hasCargo)
                                }}
                                labelPlacement="end"
                            />
                        </Box>
                        <Grid container sx={{ paddingTop: '6px' }}>
                            {BrnhDirectoryCargo.map((obj) =>
                                <Grid item md={obj.md}>
                                    <Item sx={{ paddingY: '5px' }} className={'input--wrapper btmSpaceNotRequired'}>
                                        <LineinputV2
                                            label={obj.label}
                                            id={obj.id}
                                            filter={obj.filter ? getFloat : ""}
                                            value={brnhDirectoryValue[obj.field]}
                                            icon={'crossIcon'}
                                            disabled={brnhDirectoryValue?.hasCargo === 0}
                                            maxLength={obj.filter ? 10 : ''}
                                            onKeyDown={(e) => {
                                                navigation3(e, obj.nextId, obj.prevId, () => { })
                                            }}
                                            onBlur={(e) => {
                                                handleBrnhDirectoryValue(e.target.value, obj.field, brnhDirectoryValue[obj.field])
                                            }}
                                            resetCallback={(e) => {
                                                handleBrnhDirectoryValue('', obj.field, ' ')
                                            }}
                                        />
                                    </Item>
                                </Grid>
                            )}

                            <Grid item md={6}>
                                <Item sx={{ padding: '4px 0px 6px 0px' }}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox id='book_brnh' checked={brnhDirectoryValue?.IsCargoBooking === 1} sx={{ padding: '0px 12px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, "Del_branch", brnhDirectoryValue?.hasCargo === 1 ? 'RemarkC' : 'cargoCheck', () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                                                Booking Branch
                                            </Typography>
                                        }
                                        onChange={(e) => {
                                            handleBrnhDirectoryValue(e.target.checked ? 1 : 0, "IsCargoBooking", brnhDirectoryValue?.IsCargoBooking)
                                        }}
                                        labelPlacement="start"
                                    />
                                </Item>
                            </Grid>
                            <Grid item md={6}>
                                <Item sx={{ padding: '4px 0px 6px 0px' }}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox id='Del_branch' checked={brnhDirectoryValue?.IsCargoDelivery === 1} sx={{ padding: '0px 12px' }} />}
                                        onKeyDown={(e) => {
                                            navigation3(e, "cancelBtn", 'book_brnh', () => { })
                                        }}
                                        label={
                                            <Typography variant='h6' sx={{ fontWeight: '500', lineHeight: '18px', color: '#444 !important' }}>
                                                Delivery Branch
                                            </Typography>
                                        }
                                        onChange={(e) => {
                                            handleBrnhDirectoryValue(e.target.checked ? 1 : 0, "IsCargoDelivery", brnhDirectoryValue?.IsCargoDelivery)
                                        }}
                                        labelPlacement="start"
                                    />
                                </Item>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
            <Divider />
            <Box sx={{ padding: '0px 8px' }}>
                <Box sx={{ ...sx.reportFlex, justifyContent: 'end', paddingBottom: '2px' }} className='reportButton'>
                    <Item sx={sx.itemsx} className="disabled-wrapper">
                        <Button variant="outlined" id='cancelBtn' sx={{ width: '100%' }} className="receiveitembtn"
                            onKeyDown={(e) => {
                                navigation3(e, "saveBtn", 'Del_branch', () => { })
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
                            disabled={!isDisableBtn?.branchDirectory}
                            onKeyDown={(e) => {
                                navigation3(e, "companyM", 'cancelBtn', () => { })
                            }}
                            onClick={() =>
                                // saveBrnhDirectoryData
                                onSave()
                            }
                        >
                            Save
                        </Button>
                    </Item>

                </Box>
                {locationModal && <MapLocation {...locationModalProps} recentAddressList={getRecentSearches()} setAddress={setBranchAddress} address={BranchAddress} />}
                <SuccessAndErrorModal modalStyle={modalStyle} handleClose={() => {
                    if (successAndError?.openNextTab && successAndError?.id === 1) {
                        setSelectedTab(tabData?.isnextValue)
                        setConfModal((prev) => ({
                            ...prev,
                            branchDirectory: false
                        }))
                    }
                    setSuccessAndError({
                        isOpen: false,
                        id: 0,
                        title: '',
                        focusId: ''
                    })
                    setIsOpen({ ...isOpen, open: false, message: "" })
                    setOTP('')
                    setOtpModal(false)
                    focusElemnt(successAndError?.focusId)
                }} isError={successAndError?.id === 0} open={successAndError?.isOpen} title={successAndError?.title} />
                {confModal?.branchDirectory && tabData?.isChgTab && <ConfirmModal title="branch Directory Config" header="Do You Want to update the Branch Directory" updateModal={() => {
                    setSelectedTab(tabData?.isnextValue)
                    setConfModal((prev) => ({
                        ...prev,
                        branchDirectory: false
                    }))
                    setTabData((prev) => ({
                        ...prev,
                        isChgTab: false,
                    }))
                }}
                    handleConfirm={() => {
                        saveBrnhDirectoryData(true)
                        setTabData((prev) => ({
                            ...prev,
                            isChgTab: false,
                        }))
                    }}

                />
                }
                {OtpModal ? <OTPModal saveApi={saveBrnhDirectoryData} OTP={OTP} isOpen={isOpen} setIsOpen={setIsOpen} sendOTPRequest={sendOTPRequest} /> : ""}
            </Box>
        </>

    )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { getBranchDirectoryData, updateBrnhDirectoytData, updateAlertError }
export default connect(mapStateToProps, mapDispatchToProps)(React.memo(BrnhDirectoryConfig))