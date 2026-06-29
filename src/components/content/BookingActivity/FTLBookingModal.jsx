import * as React from 'react'
import { connect, useDispatch, useSelector } from 'react-redux'
import Modal from '../../common/modal'
import { Stack, Box } from '@mui/material'
import Button from '@mui/material/Button'
import DropDownOA from '../../common/dropDownOA'
import { useState } from 'react'
import { getFtlBkngBranchList, getFtlBkngCityList, updateAlertError } from '../../../store/common/common_action'
import { focusElemnt, isEmpty, navigation1 } from '../../common/helper'
import { useEffect } from 'react'

const FTLBookingModal = (props) => {
  const dispatch = useDispatch()
  const common = useSelector((state) => state?.common)
  const { loginData, ftlCityListAll, companySettings, parentCompnayData, companyBookingPermission } = common
  const { strtCity, destCity, setFTLbooking , consignmntData,updateConsignmentRowData, cnsgnmntTypes, methodOfPckgTypes, setFtlDeatils, ftlDeatils, isFTLbooking} = props
  const { updateModal, closeFtlBkngModal, updateAlertError } = { ...props }
  const [filters, setFilters] = useState({ srcCity: '', destCity: '', srcBranch: '', destBranch: '' })
  const [srcCityList, setSrcCityList] = useState([])
  const [destCityList, setDestCityList] = useState([])

  const [srcBranchList, setSrcBranchList] = useState([])
  const [destBranchList, setDestBranchList] = useState([])
  const [resetSRCBrnch, setResetSRCBrnch] = useState(false)
  const [resetDestBrnch, setResetDestBrnch] = useState(false)
  useEffect(()=>{
    focusElemnt('srcCity')
  },[])
  useEffect(() => {
    if (!isEmpty(loginData)) {
      let cityBody = {
        intUserID: loginData.intUserID,
        intCompanyID: loginData.intCompanyID,
        intStateID: 0
      }
      dispatch(getFtlBkngCityList(cityBody))
    }
  }, [loginData])
  useEffect(() => {
    if (!isEmpty(loginData)) {
      let cityBody = {
        intUserID: loginData.intUserID,
        intCompanyID: loginData.intCompanyID,
        intStateID: 0
      }
      dispatch(getFtlBkngCityList(cityBody))
    }
  }, [loginData])
  useEffect(() => {
    if (ftlCityListAll?.length > 0) {
      let destination = ftlCityListAll?.filter((val) => val?.CityID !== loginData?.intBranchCityID)
      setSrcCityList(ftlCityListAll)
      setDestCityList(destination)
      setFilters((prev) => ({
        ...prev,
        srcCity: ftlDeatils===null?strtCity:ftlDeatils?.srcCity,
        destCity:ftlDeatils===null?destCity:ftlDeatils?.destCity,
      }))
    }
  }, [ftlCityListAll])

  useEffect(() => {
    if (ftlCityListAll?.length > 0) {
      let destination = ftlCityListAll?.filter((val) => val?.CityID !== filters?.srcCity?.CityID)
      setDestCityList(destination)
    }
    if(filters?.srcCity!==''||filters?.srcCity?.CityID!==undefined){
      let srcBranchBody = {
      intUserID: loginData.intUserID,
      intCompanyID: loginData.intCompanyID,
      intCityID: filters?.srcCity?.CityID,
      intBookingBranchID: -1
    }
    dispatch(getFtlBkngBranchList(srcBranchBody))?.then((res) => {
      if (res.status === 'Success') {
        setSrcBranchList(res?.Data?.Table)
      } else {
        setSrcBranchList([])
      }
    }).catch((err) => {
      console.log('Error:', err)
    })}
    
  }, [filters?.srcCity])


useEffect(() => {
  if(filters?.destCity!==''||filters?.destCity?.CityID!==undefined){
    let destBranchBody = {
    intUserID: loginData.intUserID,
    intCompanyID: loginData.intCompanyID,
    intCityID: filters?.destCity?.CityID,
    intBookingBranchID: -1
  };
  dispatch(getFtlBkngBranchList(destBranchBody))
    .then((res) => {
      if (res.status === 'Success') {
        let destList = res?.Data?.Table;
        let list = [];
        let cpShared = companyBookingPermission?.Table1?.filter((item) => item.ChildCompanyID === loginData.intCompanyID);

        if (companySettings?.HasOwnBookingRestricted === 1) {
          list = filterBranches(destList, filters?.destCity?.CityID, parentCompnayData?.ParentCompanyID, loginData.intCompanyID, cpShared[0]?.IsSharedChildCompany);
        } else {
          list = filterBranchesElse(destList, filters?.destCity?.CityID, parentCompnayData?.ParentCompanyID, loginData.intCompanyID, cpShared[0]?.IsSharedChildCompany);
        }
        setDestBranchList(list);
      } else {
        setDestBranchList([]);
      }
    })
    .catch((err) => {
      console.log('Error:', err);
    });}
}, [filters?.destCity]);
useEffect(() => {
 if(ftlDeatils!==null && isFTLbooking){
  setFilters(ftlDeatils)
 }
}, [ftlDeatils])
const filterBranches = (branches, Dropoffcityid, intCargoParentCompanyID, intCompanyID, intCpShared) => {
  const condition1 = (branch, intCargoParentCompanyID) => intCargoParentCompanyID === 10 ? branch.BranchID !== 42438 : true;
  const condition2 = branch => [2, 3].includes(branch.BranchTypeID);
  const condition3 = branch => branch.CargoHasDelivery === 1;
  const condition4 = (branch, Dropoffcityid) => branch.CityID === Dropoffcityid;
  const condition5 = (branch, intCompanyID) => branch.CompanyID !== intCompanyID;
  const condition6 = (branch, intCargoParentCompanyID, intCpShared) => intCargoParentCompanyID === 10 && intCpShared === 0 ? branch.CargoHasDelivery_GT === 1 : true;
  const condition7 = (branch, intCargoParentCompanyID, intCpShared) => intCargoParentCompanyID === 10 && intCpShared === 1 ? branch.IsOwnChildCompanyDel_GT === 1 : true;
  return branches.filter(branch => {
    return condition1(branch, intCargoParentCompanyID) &&
      condition2(branch) &&
      condition3(branch) &&
      condition4(branch, Dropoffcityid) &&
      condition5(branch, intCompanyID) &&
      condition6(branch, intCargoParentCompanyID, intCpShared) &&
      condition7(branch, intCargoParentCompanyID, intCpShared);
  }).sort((a, b) => a.BranchName.localeCompare(b.BranchName));
};

const filterBranchesElse = (branches, Dropoffcityid, intCargoParentCompanyID, intCompanyID, intCpShared) => {
  const condition1 = (branch, intCargoParentCompanyID) => intCargoParentCompanyID === 10 ? branch.BranchID !== 42438 : true;
  const condition2 = branch => [2, 3].includes(branch.BranchTypeID);
  const condition3 = branch => branch.CargoHasDelivery === 1;
  const condition4 = (branch, Dropoffcityid) => branch.CityID === Dropoffcityid;
  const condition6 = (branch, intCargoParentCompanyID, intCpShared) => intCargoParentCompanyID === 10 && intCpShared === 0 ? branch.CargoHasDelivery_GT === 1 : true;
  const condition7 = (branch, intCargoParentCompanyID, intCpShared) => intCargoParentCompanyID === 10 && intCpShared === 1 ? branch.IsOwnChildCompanyDel_GT === 1 : true;
  const condition8 = (branch, intCargoParentCompanyID) => intCargoParentCompanyID === 10 ? branch.BranchID !== 42438 : true;
  
  return branches.filter(branch => {
    return condition1(branch, intCargoParentCompanyID) &&
      condition2(branch) &&
      condition3(branch) &&
      condition4(branch, Dropoffcityid) &&
      // condition5(branch, intCompanyID) &&
      condition6(branch, intCargoParentCompanyID, intCpShared) &&
      condition7(branch, intCargoParentCompanyID, intCpShared) &&
      condition8(branch, intCargoParentCompanyID);
  }).sort((a, b) => a.BranchName.localeCompare(b.BranchName));
};
  const handleSave = () => {
    let isFtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'FTL')
    let isPtlPresent = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
    if(filters?.srcCity===''){
      updateAlertError({ show: true, msg: 'Please Select Source City', nextId: 'srcCity' })
    }else if(filters?.srcBranch===''){
      updateAlertError({ show: true, msg: 'Please Select Source Branch', nextId: 'srcBranch' })
    }else if(filters?.destCity===''){
      updateAlertError({ show: true, msg: 'Please Select Destination City', nextId: 'destCity' })
    }else if(isFtlPresent?.length==0 && isPtlPresent?.length==0){
      updateAlertError({ show: true, msg: 'FTL & PTL Consignment Types Not Defined', nextId: '' })
    }else if(isFtlPresent?.length>0||isPtlPresent?.length>0){
      let consType;
      let DefaultMOPName;
       if (consignmntData?.[0]?.slctdCnsgnmntType?.SubType !== 'PTL' || consignmntData?.[0]?.slctdCnsgnmntType?.SubType !== 'FTL') {
        if(isPtlPresent?.length>0 && consignmntData?.[0]?.slctdCnsgnmntType?.SubType !== 'FTL'){
          consType = cnsgnmntTypes?.filter((val) => val?.SubType === 'PTL')
          DefaultMOPName = 'PTL'
        } else {
          consType = cnsgnmntTypes?.filter((val) => val?.SubType === 'FTL')
          DefaultMOPName = 'FTL'
        }
        const selectdMethodOfPckgType = methodOfPckgTypes?.filter((item) => item?.MOPName === DefaultMOPName)
        if (selectdMethodOfPckgType) {
          updateConsignmentRowData(0, { ...consignmntData[0], slctdCnsgnmntType: consType?.[0], slctdMethodOfPckgType: selectdMethodOfPckgType?.[0] })
        } else {
          updateConsignmentRowData(0, { ...consignmntData[0], slctdCnsgnmntType: consType?.[0] })
        }
       }
    setFTLbooking(true)
    setFtlDeatils(filters)
    updateModal()
  }
  }
  return (
    <Modal headTxt={`Select Pickup And Dropoff`} width={'40%'} updateModal={() => { closeFtlBkngModal() }}>
      <Stack direction="column" sx={{ padding: '15px' }}>
        <div style={{ width: '100%', position: 'relative' }}>
          <div style={{ width: '100%', display: 'flex' }} className={'input--wrapper'} >
            <Box
              sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px', alignItems: 'center', justifyContent: 'start' }}>PICKUP CITY</Box>
            <Box
              sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px', }}>
              <DropDownOA
                id={`srcCity`}
                label="Select"
                defaultvalue={filters?.srcCity?.CityName}
                data={srcCityList}
                dataKey={`CityName`}
                idKey={`CityID`}
                onSelResetVal={true}
                onSelect={(val) => {
                  setFilters((prev) => ({
                    ...prev,
                    srcCity: val, 
                    srcBranch:''
                  }))
                  setResetSRCBrnch(true)
                  setTimeout(() => {
                    setResetSRCBrnch(false)
                  }, 0);
                }}
                width='100%'
                prevId='selectBtn'
                nextId='srcBranch'
              />
            </Box>
          </div>
          <div style={{ width: '100%', display: 'flex' }} className={'input--wrapper'} >
            <Box
              sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px', alignItems: 'center', justifyContent: 'start' }}>PICKUP BRANCH</Box>
            <Box
              sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px', }}>
              <DropDownOA
                id={`srcBranch`}
                label="Select"
                defaultvalue={filters?.srcBranch?.BranchName}
                value={filters?.srcBranch?.BranchName}
                data={srcBranchList}
                dataKey={`BranchName`}
                idKey={`BranchID`}
                resetFlag = {resetSRCBrnch}
                onSelResetVal={true}
                onSelect={(val) => {
                  setFilters((prev) => ({
                    ...prev,
                    srcBranch: val,
                  }))
                }}
                onReset = {()=>{
                  setFilters((prev) => ({
                    ...prev,
                    srcBranch: ''
                  }))
                }}
                width='100%'
                prevId='srcCity'
                nextId='destCity'
              />
            </Box>
          </div>
          <div style={{ width: '100%', display: 'flex' }} className={'input--wrapper'} >
            <Box
              sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px', alignItems: 'center', justifyContent: 'start' }}>DROPOFF CITY</Box>
            <Box
              sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px', }}>
              <DropDownOA
                id={`destCity`}
                label="Select"
                defaultvalue={filters?.destCity?.CityName}
                data={destCityList}
                dataKey={`CityName`}
                idKey={`CityID`}
                onSelResetVal={true}
                onSelect={(val) => {
                  setFilters((prev) => ({
                    ...prev,
                    destCity: val,
                    destBranch:''
                  }))
                  setResetDestBrnch(true)
                  setTimeout(() => {
                  setResetDestBrnch(false)
                  }, 0);
                }}
                width='100%'
                prevId='srcBranch'
                nextId='destBranch'
              />
            </Box>
          </div>
          <div style={{ width: '100%', display: 'flex' }} className={'input--wrapper'} >
            <Box
              sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px', alignItems: 'center', justifyContent: 'start' }}>DROPOFF BRANCH</Box>
            <Box
              sx={{ width: '100%', display: 'inline-flex', padding: '0% 0px', }}>
              <DropDownOA
                id={`destBranch`}
                label="Select"
                defaultvalue={filters?.destBranch?.BranchName}
                value={filters?.destBranch?.BranchName} 
                data={destBranchList}
                dataKey={`BranchName`}
                idKey={`BranchID`}
                resetFlag = {resetDestBrnch}
                onSelResetVal={true}
                onSelect={(val) => {
                  setFilters((prev) => ({
                    ...prev,
                    destBranch: val
                  }))
                }}
                onReset = {()=>{
                  setFilters((prev) => ({
                    ...prev,
                    destBranch: ''
                  }))
                }}
                width='100%'
                prevId='destCity'
                nextId='selectBtn'
              />
            </Box>
          </div>
        </div>
        <Box sx={{ width: '100%', margin: '12px 0px' }}>
          <Button variant="contained" id="selectBtn" className="btn btn-primary" sx={{ width: '100%', padding: '10px', letterSpacing: '2px' }} onClick={(e) =>{ e.stopPropagation();handleSave()}}
            onKeyDown={(e)=>{navigation1(e,'srcCity','destBranch')}}
            >SELECT</Button>
        </Box>
      </Stack>
    </Modal>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = { updateAlertError }
export default connect(mapStateToProps, mapDispatchToProps)(FTLBookingModal)
