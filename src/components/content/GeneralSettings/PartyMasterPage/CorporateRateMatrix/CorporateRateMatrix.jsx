import React from 'react'
import { Box, Button, Grid } from '@mui/material'
import DropDownOA from '../../../../common/dropDownOA'
import CorporateRateMatrixTable from './CorporateRateMatrixTable'
import { connect } from 'react-redux'
import { getPartyList, updateAlertError, updateModal } from '../../../../../store/common/common_action'
import * as mdt from '../../../../common/modaltypes'
import CorporateRateMatrixHistoryModal from './CorporateRateMatrixHistoryModal'
import { useState } from 'react'
import { useEffect } from 'react'
import { focusElemnt, isEmpty, navigation3 } from '../../../../common/helper'
import { corporateRateMatrixInsertUpdate, getCorporateRateMatrix, getPartyWeightChrg, updatePartyWeightChrg, } from '../../../../../store/generalSetting/GSAction'
import ConfirmModal from './ConfirmModal'
import UpdateChrgWeightModal from './UpdateChrgWeightModal'
import { cargoServiceType, multiCargoServiceType } from './constant'
import SuccessAndErrorModal from '../../../../common/SuccessAndErrorModal'

const CorporateRateMatrix = (props) => {
  const {
    data: { common },
    updateModal,
    updateAlertError,
    getCorporateRateMatrix,
    getPartyList,
    corporateRateMatrixInsertUpdate,
    getPartyWeightChrg,
    updatePartyWeightChrg,
    goToTabs,
    tabData
  } = props
  const { loginData, showModal, modalType, cnsgnmntTypes, partyList } = common
  const [selConsignmentType, setSelConsignmentType] = useState()
  const [selParty, setSelParty] = useState('')
  const [selCargoServiceType, setSelCargoServiceType] = useState({ id: 1, name: 'Multiple' })
  const [selMultiCargoServiceType, setSelMultiCargoServiceType] = useState({ id: 0, name: 'All' })
  const [cnsgnmntTypesWithBillingUnit, setCnsgnmntTypesWithBillingUnit] = useState('')
  const [tableData, setTableData] = useState([])
  const [formattedData, setFormattedData] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false)
  const [partyListData, setPartyListData] = useState([])
  const modalStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  }
  const collectData = (data) => {
    setFormattedData(data)
  };
  useEffect(() => {
    focusElemnt('select_party')
  }, [])
  useEffect(() => {
    if (cnsgnmntTypes?.length > 0) {
      const addBillingUnitToCnsgnmnt = cnsgnmntTypes?.map((val) => ({ ...val, SubType: `${val.SubType} (${val.BillingUnitName})` }))
      setCnsgnmntTypesWithBillingUnit(addBillingUnitToCnsgnmnt)
      setSelConsignmentType(addBillingUnitToCnsgnmnt?.[0])
    }
  }, [cnsgnmntTypes])
  useEffect(() => {
    if (partyList?.length > 0) {
      let filteredParties = partyList?.filter((item)=>item.IsCorporateParty===1)
      setPartyListData(filteredParties)
      if (!isEmpty(tabData)) {
        let selectedParty = filteredParties.filter((item) => item.PartyID === tabData?.PartyID);
        setSelParty(selectedParty?.[0]);
      } else {
        setSelParty(filteredParties?.[0]);
      }
    }
  }, [partyList, tabData]);
 
  const getCorporateRateMatrixList = () => {
    if (selParty == ''||selParty==undefined) {
      updateAlertError({ show: true, msg: "Select Party..!", nextId: 'Select_Party' })
      return;
    }
    if (selConsignmentType == ''||selConsignmentType == undefined) {
      updateAlertError({ show: true, msg: "Select Consignment..!", nextId: 'Select_Consignment_Type' })
      return;
    }
    const body = {
      PartyID: selParty?.PartyID,
      CompanyID: loginData?.intCompanyID,
      ConsignmentTypeID: selConsignmentType?.ConsignmentSubTypeID,
      ServiceTypeID: selMultiCargoServiceType?.id,
      CargoServiceTypeID: selCargoServiceType?.id,
    }
    getCorporateRateMatrix(body)
      .then((res) => {
        if (res.status === "Success") {
          if (res.Data.Table?.length > 0) {
            setTableData(res.Data.Table)
          } else {
            setTableData(res.Data.Table)
            // updateAlertError({ show: true, msg: 'No Data Found' })
          }
        } else {
          updateAlertError({ show: true, msg: res?.ErrMessage, nextId: 'Select_Consignment_Type' })
        }
      })
      .catch((err) => {
        console.log('Error:', err)
      })
  }
  useEffect(() => {
    if (!isEmpty(loginData)) {
      //getCorporateRateMatrixList()
      const obj = {
        intPartyID: 0,
        intCompanyID: loginData?.intCompanyID,
        strPartyName: '',
        strContactPerson: '',
        intCityID: 0,
        intIsCreditParty: 0,
        intIsActive: -1,
        intIsDeleted: 0,
      }
      getPartyList(obj)
    }
  }, [loginData])
  const historyModal = () => {
    return <CorporateRateMatrixHistoryModal getCorporateRateMatrixList={getCorporateRateMatrixList} />
  }
  const chargeWeightModal = () => {
    const data = {
      isUpdate: false,
      headText: 'Corporate Party - Update Charge Weight',
      loginData: loginData,
      ConsignmentTypeList: cnsgnmntTypes,
      partyList: partyListData,
    }
    return (
      <UpdateChrgWeightModal
        data={data}
        updateModal={updateModal}
        updateAlertError={updateAlertError}
        getPartyWeightChrg={getPartyWeightChrg}
        updatePartyWeightChrg={updatePartyWeightChrg}
        isSuccess={isSuccess}
        setIsSuccess={setIsSuccess}

      // getDeliveryChrgList={getDeliveryChrgList}
      />
    )
  }
  const handleSubmit = () => {
    const obj = {
      PartyID: selParty?.PartyID,
      CompanyID: loginData?.intCompanyID,
      CargoServiceType: selCargoServiceType?.id,
      ConsignmentType: selConsignmentType?.ConsignmentSubTypeID,
      ServiceTypeIDs: formattedData.ServiceTypeIDs,
      CollCartage: formattedData.CollCartage,
      CollCartageType: formattedData.CollCartageType,
      DelCartage: formattedData.DelCartage,
      DelCartageType: formattedData.DelCartageType,
      DocChg: formattedData.DocChg,
      DocChgType: formattedData.DocChgType,
      Valuation: formattedData.ValuationChg,
      ValuationType: formattedData.ValuationChgType,
      DeliveryChg: formattedData.DeliveryChg,
      DeliveryChgType: formattedData.DeliveryChgType,
      HamaliChg: formattedData.HamaliChg,
      HamaliChgType: formattedData.HamaliChgType,
      LaborChg: formattedData.LaborChg,
      LaborChgType: formattedData.LaborChgType,
      FreightChg: formattedData.Freight,
      FreightChgType: formattedData.FreightType,
      PickupChg: formattedData.PickupChg,
      PickupChgType: formattedData.PickupChgType,
      DropoffChg: formattedData.DropoffChg,
      DropoffChgType: formattedData.DropoffChgType,
      ConvChg: formattedData.ConvChg,
      ConvChgType: formattedData.ConvChgType,
      DelOpHamali: formattedData.DelOpHamali,
      DelOpHamaliType: formattedData.DelOpHamaliType,
      DelCartageOnDel: formattedData.DelCartageOnDel,
      DelCartageOnDelType: formattedData.DelCartageOnDelType,
      Demurrage: formattedData.Demurrage,
      DemurrageType: formattedData.DemurrageType,
      UserID: loginData?.intUserID
    }
    corporateRateMatrixInsertUpdate(obj).then((res) => {
      if (res?.status == 'Successs') {
        setIsSuccess(true)
      } else {
        updateAlertError({ show: true, msg: res.Message, success: false, nextId: 'gicGSTNo' })
      }
    }).catch((err) => {
      console.log("Error:", err)
    })
  };
  const handleSuccessModalClose = () => {
    setIsSuccess(false)
    getCorporateRateMatrixList()
    focusElemnt('gicGSTNo')
    if(!isEmpty(tabData)){
      goToTabs(1, {})
    }
  }
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'start', alignItems: 'center', marginTop: '10px' }}>
        {/* <Box sx={{ display: 'flex' }} className="itemButtons"> */}
        <Grid container className="itemButtons" style={{ padding: '0px', justifyContent: 'space-between' }}>
          <Grid item md={1.8}>
            <DropDownOA
              id={'select_party'}
              label={'Select Party'}
              data={partyListData}
              defaultvalue={selParty?.Party}
              idKey={`PartyID`}
              dataKey={`Party`}
              minWidth="150px"
              nextId={'cargo_service_type'}
              onSelect={(val) => {
                setSelParty(val)
              }}
            />
          </Grid>
          <Grid item md={1.8}>
            <DropDownOA
              id={'cargo_service_type'}
              label={'Cargo Service Type'}
              data={cargoServiceType}
              idKey={`id`}
              dataKey={`name`}
              defaultvalue={selCargoServiceType?.name}
              minWidth="150px"
              nextId={'multi_cargo_service_type'}
              prevId={`select_party`}
              onSelect={(val) => {
                setSelCargoServiceType(val)
                if (val?.id === 0) {
                  setSelMultiCargoServiceType({ id: 2, name: 'By Cargo' })
                } else {
                  setSelMultiCargoServiceType({ id: 0, name: 'All' })
                }
              }}
            />
          </Grid>
          <Grid item md={1.8}>
            <DropDownOA
              id={'multi_cargo_service_type'}
              label={'Select Service Type'}
              data={multiCargoServiceType}
              defaultvalue={selMultiCargoServiceType?.name}
              dataKey={`name`}
              idKey={`id`}
              minWidth="150px"
              nextId={'load_btn'}
              prevId={`multi_cargo_service_type`}
              onSelect={(val) => {
                setSelMultiCargoServiceType(val)
              }}
              disabled={selCargoServiceType?.id === 0}
            // disable={}
            />
          </Grid>
          <Grid item md={1.8}>
            <DropDownOA
              id={'consignment_type'}
              label={'Consignment Type'}
              data={cnsgnmntTypesWithBillingUnit?.length > 0 ? cnsgnmntTypesWithBillingUnit : []}
              //data={cnsgnmntTypesWithBillingUnit?.length > 0 ? [{ ConsignmentSubTypeID: 0, SubType: 'All' }, ...cnsgnmntTypesWithBillingUnit] : []}
              // data={cnsgnmntTypesWithBillingUnit}
              defaultvalue={selConsignmentType?.SubType || selConsignmentType}
              onSelect={(val) => {
                setSelConsignmentType(val)
              }}
              idKey={`ConsignmentSubTypeID`}
              dataKey={`SubType`}
              minWidth="150px"
              prevId={`cargo_service_type`}
              nextId={'consignment_type'}

            />
          </Grid>
          <Grid item md={0.5}>
            <Button
              variant="contained"
              id={'load_btn'}
              //sx={{ height: '37px' }}
              sx={{ width: '100%', height: '37px' }}
              className="btn btn-primary"
              // className="receiveitembtn"
              onClick={getCorporateRateMatrixList}
              onKeyDown={(e) => navigation3(e, 'save_btn', 'consignment_type', () => { })}
            >
              Load
            </Button>
          </Grid>
          <Grid item md={0.5}>
            <Button
              variant="outlined"
              id={'save_btn'}
              sx={{ width: '100%' }}
              className="receiveitembtn"
              onClick={handleSubmit}
              onKeyDown={(e) => navigation3(e, 'history_btn', 'load_btn', () => { })}
            >
              SAVE
            </Button>
          </Grid>
          <Grid item md={0.8}>
            <Button
              variant="outlined"
              id={'history_btn'}
              sx={{ width: '100%' }}
              className="receiveitembtn"
              onClick={() => {
                updateModal(true, 'historyModal')
              }}
              onKeyDown={(e) => navigation3(e, 'update_chrg_weight_btn', 'save_btn', () => { })}
              disabled={true}
            >
              HISTORY
            </Button>
          </Grid>
          <Grid item md={2.2}>
            <Button
              variant="outlined"
              id={'update_chrg_weight_btn'}
              sx={{ width: '100%' }}
              className="receiveitembtn"
              onClick={() => {
                updateModal(true, 'updateChargeWeightModal')
              }}
              onKeyDown={(e) => navigation3(e, 'select_party', 'history_btn', () => { })}
            >
              UPDATE CHARGE WEIGHT
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* </Box> */}
      <Box sx={{ marginTop: '15px' }}>
        <CorporateRateMatrixTable
          updateModal={updateModal}
          dataList={tableData}
          showModal={showModal}
          modalType={modalType}
          cnsgnmntTypes={cnsgnmntTypes}
          loginData={loginData}
          updateAlertError={updateAlertError}
          onDataChange={collectData}
          selConsignmentType = {selConsignmentType}
        />
      </Box>     {showModal && 'historyModal' === modalType ? historyModal() : null}
      {showModal && 'updateChargeWeightModal' === modalType ? chargeWeightModal() : null}

      {showModal && mdt.demurrageChrgConfModal === modalType ? <ConfirmModal updateModal={updateModal} /> : null}
      <SuccessAndErrorModal handleClose={() => { handleSuccessModalClose() }} open={isSuccess} title={'Corporate Rates\n Saved Successfully!'} modalStyle={modalStyle} />
    </>
  )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { updateModal, updateAlertError, getCorporateRateMatrix, getPartyList, corporateRateMatrixInsertUpdate, getPartyWeightChrg, updatePartyWeightChrg }
export default connect(mapStateToProps, mapDispatchToProps)(CorporateRateMatrix)
