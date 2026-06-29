import { Box, Button, Divider, Grid } from '@mui/material'
import React, { useState } from 'react'
import DropDownOA from '../../../../common/dropDownOA'
import { Item } from '../../../../common/snippets'
import Lineinput from '../../../../common/lineinput'
import * as sx from '../../../../common/stylesInline/report_daily_branch'
import MapIcon from '@mui/icons-material/Map';
import SuccessAndErrorModal from '../../../../common/SuccessAndErrorModal'
import MapLocation from './MapLocation'
import { useEffect } from 'react'
import { focusElemnt, getRecentSearches, navigation3, savePickupAddress, saveRecentSearches, savedPickupList } from '../../../../common/helper'
import { BrnhStatusOpt, BrnhTypeOpt, brnhDetailsValidation, requiredLabelTxt } from '../BrnchMasterConstant'
import { saveBranchDetails, getBranchMaster } from '../../../../../store/branchAndUserMaster/BUMAction'
import { getAddresWithLatLong, updateAlertError } from '../../../../../store/common/common_action'
import { connect } from 'react-redux'
import * as mdt from '../../../../common/modaltypes'
import LineinputV2 from '../../../../common/lineinputV2'
import ConfirmModal from './ConfirmModal'
import OTPModal from '../../UserRollRights/OTPModal'
import { luggageSendOTP } from '../../../../common/jotaiState/commonStateAtoms'
const BranchDetails = (props) => {
    const { data: { common}, propsData, saveBranchDetails, updateModal, getBranchMaster, confModal, setConfModal, setSelectedTab, tabData, setTabData,
        brnhDetailsData, setBrnhDetailsData, selState, setSelState, selCity, setSelCity, cityOpt, setCityOpt, selBrnhType, setSelBrnhType, selBrnhStatus, setSelBrnhStatus, updateAlertError,BranchList:BranchDetailsList,loginData
    } = props
    const { BranchId, isEdit, stateList, cityList } = propsData
    const modalStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }
    const [locationModal, setlocationModal] = useState(false)
    const [locationModalProps, setLocationModalProps] = useState({})
    const [successAndErrData, setSuccessAndErrData] = useState({
        openModal: false,
        id: 0,
        title: '',
        focusId: '',
    })
    const [BranchAddress, setBranchAddress] = useState('')
    const [OtpModal, setOtpModal] = useState(false)
    const [OTP, setOTP] = useState("")
    const [isOpen, setIsOpen] = useState({ open: false, message: "" })
    useEffect(() => {
        if (BranchAddress !== '' && BranchAddress !== ' ') {
            setBrnhDetailsData((prev) => ({
                ...prev,
                "Address": `${BranchAddress.hasOwnProperty('flatNo') ? BranchAddress?.flatNo !== '' ? BranchAddress?.flatNo + ',' : '' : ''}${BranchAddress.hasOwnProperty('building') ? BranchAddress?.building !== '' ? BranchAddress?.building + ',' : '' : ''}${BranchAddress.hasOwnProperty('howToReach') ? BranchAddress?.howToReach !== '' ? BranchAddress?.howToReach + ',' : '' : ''}${BranchAddress?.formatted_address || ''}`,
                "Pincode": BranchAddress?.pincode?.[0] || ''
            }))
            if (BranchAddress?.state != undefined) {
                let selDefState = stateList.filter((val) => val?.StateName?.trim().toLowerCase() === BranchAddress?.state?.trim().toLowerCase())
                setSelState(selDefState?.[0] || '')
                if (selDefState.length > 0) {
                    let cityOptList = cityList.filter((val) => val?.StateID === selDefState[0]?.StateID)
                    setCityOpt(cityOptList)
                    if (BranchAddress?.city != undefined) {
                        let selDefCity = cityOptList.filter((val) => val?.Cityname?.toLowerCase() === BranchAddress?.city.toLowerCase())
                        setSelCity(selDefCity?.[0] || '')
                    } else {
                        setSelCity(' ')
                    }
                }
            } else {
                setSelState(' ')
                setCityOpt([])
                setSelCity(' ')
            }
            if (BranchAddress?.formatted_address) {
                const addressObj = {
                    isd: '',
                    name: BranchAddress?.name || '',
                    formatted_address: `${BranchAddress.hasOwnProperty('flatNo') ? BranchAddress?.flatNo !== '' ? BranchAddress?.flatNo + ',' : '' : ''}${BranchAddress.hasOwnProperty('building') ? BranchAddress?.building !== '' ? BranchAddress?.building + ',' : '' : ''}${BranchAddress.hasOwnProperty('howToReach') ? BranchAddress?.howToReach !== '' ? BranchAddress?.howToReach + ',' : '' : ''}${BranchAddress?.formatted_address || ''}`,
                    pincode: BranchAddress?.pincode?.[0] || '',
                }
                saveRecentSearches(addressObj)
            }
        }
    }, [BranchAddress])
    useEffect(() => {
        if (isEdit) {
            if (BranchDetailsList.length > 0) {
                let editBranch = BranchDetailsList.filter((obj) => obj.BranchID === BranchId)
                if (editBranch.length > 0) {
                    setBrnhDetailsData({
                        ...brnhDetailsData,
                        BranchID: BranchId,
                        BranchName: editBranch[0]?.BranchName,
                        BranchCode: editBranch[0]?.BranchCode,
                        BranchManagerName: editBranch[0]?.BranchManagerName,
                        ContactNo1: editBranch[0]?.ContactNo1,
                        ContactNo2: editBranch[0]?.ContactNo2,
                        ContactLocal: editBranch[0]?.ContactNoLocal,
                        EmailID: editBranch[0]?.EmailID,
                        Address: editBranch[0]?.Address,
                        Pincode: editBranch[0]?.Pincode,
                    })
                    setCityOpt(cityList.filter((val) => val?.StateID === editBranch[0]?.StateID))
                    setSelCity(cityList.filter((val) => val?.CityID === editBranch[0]?.CityID)?.[0] || '')
                    setSelState(stateList.filter((val) => val?.StateID === editBranch[0]?.StateID)?.[0] || '')
                    setSelBrnhType(BrnhTypeOpt.filter((val) => val.id === editBranch[0]?.BranchTypeID)?.[0] || '')
                    setSelBrnhStatus(BrnhStatusOpt.filter((val) => val.id === editBranch[0]?.IsActive)?.[0] || '')
                }
            }
        }
    }, [BranchDetailsList])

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
        if (isEdit) {
            focusElemnt('branch_name')
        } else {
            focusElemnt('branch_code')
        }
    }, [])
    const handlebrnhDetailsData = (value, field, type, prevValue) => {
        if (value !== prevValue) {
            if (!confModal?.branchDetails && isEdit) {
                setConfModal((prev) => ({
                    ...prev,
                    branchDetails: true
                }))
            }
            if (type === "number") {
                const regex = /^([0-9\s]*|[\u0966-\u096F\s]*)$/;
                if (regex.test(value)) {
                    setBrnhDetailsData({ ...brnhDetailsData, [field]: value })
                }
            } else {
                setBrnhDetailsData({ ...brnhDetailsData, [field]: value })
            }
        }


    }
    const saveBranchDetData = (isCofModal = false) => {
        let valueErr = null
        for (let i = 0; i < brnhDetailsValidation.length; i++) {
            if (brnhDetailsData[brnhDetailsValidation[i]?.field] === '' || brnhDetailsData[brnhDetailsValidation[i]?.field] === ' ') {
                valueErr = brnhDetailsValidation[i]
                break
            }
        }
        if (valueErr !== null && Object.keys(valueErr).length > 0) {
            setSuccessAndErrData({
                openModal: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: valueErr?.focusId,
            });
        } else if ((selBrnhType === '' || selBrnhType === ' ') || (selCity === '' || selCity === ' ') || (selState === '' || selState === ' ')) {
            setSuccessAndErrData({
                openModal: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: 'branch_name',

            });
        } else {
            let body = {
                CompanyID: loginData?.intCompanyID,
                ...brnhDetailsData,
                BranchTypeID: selBrnhType?.id,
                StateID: selState?.StateID,
                CityID: selCity?.CityID,
                IsActive: selBrnhStatus?.id,
                UserID: loginData.intUserID,
            }
            saveBranchDetails(body).then((res) => {
                if (res.status === 'Success') {
                    setIsOpen({ ...isOpen, open: true, message: "Saved Successfully!" })
                    getBranchMaster(loginData?.intCompanyID)
                    setSuccessAndErrData({
                        openModal: true,
                        id: 1,
                        title: isEdit ? 'Branch Details \n Updated Successfully' : 'New Branch Details \n Saved Successfully!',
                        focusId: 'branch_name',
                        openNextTab: isCofModal
                    })
                    setConfModal((prev) => ({
                        ...prev,
                        branchDetails: false
                    }))
                } else {
                    setSuccessAndErrData({
                        openModal: true,
                        id: 0,
                        title: res?.Message,
                        focusId: 'branch_name',
                        openNextTab: isCofModal
                    })
                }
            }).catch((err) => {
                console.log("Error:", err)
            })
        }

    }
    const handleStateValue = (val) => {
        setSelState(val)
        let cityoptList = cityList.filter((obj) => obj?.StateID === val?.StateID)
        setCityOpt(cityoptList)
        setSelCity(cityoptList?.[0] || '')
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
            } else if (res?.Status == false && res.ErrMessage === 'Error:Policy & Number not updated') {
                saveBranchDetData()
            } else {
                setOTP('')
                updateAlertError({ show: true, msg: res.ErrMessage })
            }
        }).catch((err) => {
            updateAlertError({ show: true, msg: err })
            console.log("Error:", err)
        })
    }

    const onSave = () => {
        let valueErr = null
        for (let i = 0; i < brnhDetailsValidation.length; i++) {
            if (brnhDetailsData[brnhDetailsValidation[i]?.field] === '' || brnhDetailsData[brnhDetailsValidation[i]?.field] === ' ') {
                valueErr = brnhDetailsValidation[i]
                break
            }
        }
        if (valueErr !== null && Object.keys(valueErr).length > 0) {
            setSuccessAndErrData({
                openModal: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: valueErr?.focusId,
            });
        } else if ((selBrnhType === '' || selBrnhType === ' ') || (selCity === '' || selCity === ' ') || (selState === '' || selState === ' ')) {
            setSuccessAndErrData({
                openModal: true,
                id: 0,
                title: `Fields marked with an asterisk are Required.\nfor the continuation of the request`,
                focusId: 'branch_name',

            });
        } else {
            sendOTPRequest()
        }

    }
    return (
        <>
            <Grid container sx={{ padding: '12px 8px' }}>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Branch Code')}
                            id={'branch_code'}
                            icon="reset"
                            disabled={isEdit}
                            value={brnhDetailsData?.BranchCode || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'BranchCode', "text", brnhDetailsData?.BranchCode)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "branch_name", 'saveBtn', () => { })
                            }}

                        />
                    </Item>
                </Grid>
                <Grid item md={3.4}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Branch Name')}
                            id='branch_name'
                            icon="reset"
                            value={brnhDetailsData?.BranchName || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'BranchName', "text", brnhDetailsData?.BranchName)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "manager_name", 'branch_code', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={'Branch ID'}
                            icon="reset"
                            value={brnhDetailsData?.BranchID || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'BranchID', "text", brnhDetailsData?.BranchID)
                            }}
                            disabled={true}
                        />
                    </Item>
                </Grid>
                <Grid item md={2.6}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Manager Name')}
                            id={'manager_name'}
                            icon="reset"
                            value={brnhDetailsData?.BranchManagerName || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'BranchManagerName', "text", brnhDetailsData?.BranchManagerName)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "branch_type", 'branch_name', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={2.6}>
                    <Item >
                        <DropDownOA
                            label={requiredLabelTxt('Branch Type')}
                            id={'branch_type'}
                            data={BrnhTypeOpt || []}
                            defaultvalue={selBrnhType?.name || selBrnhType}
                            value={selBrnhType?.name || selBrnhType}
                            onSelect={setSelBrnhType}
                            onReset={() => setSelBrnhType('')}
                            portal={true}
                            dataKey={'name'}
                            idKey={'id'}
                            nextId={'branch_contact1'}
                            prevId={'manager_name'}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Branch Contact 1')}
                            id={'branch_contact1'}
                            icon="reset"
                            maxLength={10}
                            value={brnhDetailsData?.ContactNo1 || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'ContactNo1', "number", brnhDetailsData?.ContactNo1)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "branch_contact2", 'branch_type', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Branch Contact 2')}
                            id={'branch_contact2'}
                            icon="reset"
                            maxLength={10}
                            value={brnhDetailsData?.ContactNo2 || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'ContactNo2', "number", brnhDetailsData?.ContactNo2)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "ll_contact1", 'branch_contact1', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={'Local Language Contact 1'}
                            id={'ll_contact1'}
                            icon="reset"
                            maxLength={10}
                            value={brnhDetailsData?.ContactLocal || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'ContactLocal', "number", brnhDetailsData?.ContactLocal)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "ll_contact2", 'branch_contact2', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={'Local Language Contact 2'}
                            id={'ll_contact2'}
                            icon="reset"
                            maxLength={10}
                            value={brnhDetailsData?.ContactLocal || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'ContactLocal', "number", brnhDetailsData?.ContactLocal)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "manager_mail", 'll_contact1', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={5.2}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Branch Manager Mail ID')}
                            id={'manager_mail'}
                            icon="reset"
                            value={brnhDetailsData?.EmailID || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value.toLowerCase(), 'EmailID', "text", brnhDetailsData?.EmailID)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "branch_address", 'll_contact2', () => { })
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={5.1} >
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <LineinputV2
                            label={requiredLabelTxt('Branch Address')}
                            id={'branch_address'}
                            icon="crossIcon"
                            value={brnhDetailsData?.Address || ''}
                            onBlur={(e) => {
                                handlebrnhDetailsData(e.target.value, 'Address', "text", brnhDetailsData?.Address)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "mapLoacation", 'manager_mail', () => { })
                            }}
                            resetCallback={() => {
                                setBranchAddress('')
                                handlebrnhDetailsData('', 'Address', "text", ' ')
                            }}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7} className='reportButton'>
                    <Item className="disabled-wrapper">
                        <Button id='mapLoacation' startIcon={<MapIcon style={{ color: '#0086FF' }} />} variant="outlined" sx={{ width: '100%' }} className="loactionBtn"
                            onClick={showloactionModal}
                            onKeyDown={(e) => {
                                navigation3(e, "state", "branch_address", () => { })
                            }}
                        >
                            Map Location
                        </Button>
                    </Item>
                </Grid>
                <Grid item md={1.8}>
                    <Item >
                        <DropDownOA
                            label={requiredLabelTxt('State')}
                            id='state'
                            data={stateList || []}
                            defaultvalue={selState?.StateName || selState}
                            value={selState?.StateName || selState}
                            onSelect={handleStateValue}
                            onReset={() => handleStateValue('')}
                            dataKey={'StateName'}
                            idKey={'StateID'}
                            nextId={'city'}
                            portal={true}
                            prevId={'mapLoacation'}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item>
                        <DropDownOA
                            label={requiredLabelTxt('City')}
                            data={cityOpt || []}
                            defaultvalue={selCity?.Cityname || selCity}
                            value={selCity?.Cityname || selCity}
                            onSelect={setSelCity}
                            onReset={() => setSelCity('')}
                            dataKey={'Cityname'}
                            idKey={'CityID'}
                            id='city'
                            portal={true}
                            nextId={'pinCode'}
                            prevId={'state'}
                        />
                    </Item>
                </Grid>
                <Grid item md={1.7}>
                    <Item className={'input--wrapper btmSpaceNotRequired'}>
                        <Lineinput
                            label={requiredLabelTxt('Pincode')}
                            id='pinCode'
                            icon="reset"
                            maxLength={6}
                            value={brnhDetailsData?.Pincode || ''}
                            onChange={(e) => {
                                handlebrnhDetailsData(e.target.value, 'Pincode', 'number', brnhDetailsData?.Pincode)
                            }}
                            onKeyDown={(e) => {
                                navigation3(e, "statusm", "city", () => { })
                            }}
                        />
                    </Item>
                </Grid>
            </Grid>
            <Divider />
            <Box sx={{ ...sx.reportFlex, justifyContent: 'end', paddingBottom: '8px', paddingTop: '14px' }} className='reportButton'>
                <Item sx={sx.itemsx}>
                    <DropDownOA
                        label={'Status'}
                        id={'statusm'}
                        data={BrnhStatusOpt || []}
                        defaultvalue={selBrnhStatus?.name || selBrnhStatus}
                        value={selBrnhStatus?.name || selBrnhStatus}
                        onSelect={setSelBrnhStatus}
                        isError={selBrnhStatus?.id === 0}
                        isSuccess={selBrnhStatus?.id === 1}
                        dataKey={'name'}
                        idKey={'id'}
                        nextId={'cancelBtn'}
                        prevId={'pinCode'}
                        portal={true}
                        minWidth="131px"
                    />
                </Item>
                <Item sx={sx.itemsx} className="disabled-wrapper">
                    <Button variant="outlined" id='cancelBtn' sx={{ width: '100%' }} className="receiveitembtn"
                        onClick={() => {
                            updateModal(false, mdt.createNewBranchMaster)
                        }}
                        onKeyDown={(e) => {
                            navigation3(e, "saveBtn", 'statusm', () => { })
                        }}
                    >
                        CANCEL
                    </Button>
                </Item>
                <Item sx={sx.itemsx} className="disabled-wrapper">
                    <Button variant="contained" id='saveBtn' style={{ ...sx.fullHeight, ...sx.novp }} className="btn btn-primary"
                        onClick={() => {
                            // saveBranchDetData()
                            onSave()
                        }}
                        onKeyDown={(e) => {
                            navigation3(e, "branch_code", 'cancelBtn', () => { })
                        }}
                    >
                        Save
                    </Button>
                </Item>

            </Box>
            {locationModal && <MapLocation {...locationModalProps} recentAddressList={getRecentSearches()} setAddress={setBranchAddress} address={BranchAddress} />}
            <SuccessAndErrorModal modalStyle={modalStyle} handleClose={() => {
                if (successAndErrData?.openNextTab && successAndErrData?.id === 1) {
                    setSelectedTab(tabData?.isnextValue)
                    setConfModal((prev) => ({
                        ...prev,
                        branchDetails: false
                    }))
                }
                setSuccessAndErrData({
                    openModal: false,
                    id: 0,
                    title: '',
                })
                setIsOpen({ ...isOpen, open: false, message: "" })
                setOTP('')
                setOtpModal(false)
                focusElemnt(successAndErrData?.focusId)
            }} isError={successAndErrData?.id === 0} open={successAndErrData?.openModal} title={successAndErrData?.title} />
            {confModal?.branchDetails && tabData?.isChgTab && <ConfirmModal title="branch Branch" header="Do You Want to update the Branch Details" updateModal={() => {
                setSelectedTab(tabData?.isnextValue)
                setConfModal((prev) => ({
                    ...prev,
                    branchDetails: false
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
                    saveBranchDetData(true)
                }}

            />
            }
            {OtpModal ? <OTPModal saveApi={saveBranchDetData} OTP={OTP} isOpen={isOpen} setIsOpen={setIsOpen} sendOTPRequest={sendOTPRequest} /> : ""}
        </>
    )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { saveBranchDetails, updateAlertError, getBranchMaster }
export default connect(mapStateToProps, mapDispatchToProps)(React.memo(BranchDetails))