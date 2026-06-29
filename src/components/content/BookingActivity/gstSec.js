import { useAtom } from 'jotai'
import { Stack } from '@mui/material'
import { useDispatch } from 'react-redux'

import {  focusElemnt, isNull, isValidGSTNo, navigation1 } from '../../common/helper'
import { updateModal, validateGSTN } from '../../../store/common/common_action'
import { CargoRoleRightsAtom, companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import { alertAtom } from '../../common/jotaiState/globalStateAtoms'
import * as error from '../../common/error_strings'
import * as iid from '../../common/bookingElementId'
import * as mdt from '../../common/modaltypes'
import { Item } from '../../common/snippets'
import DropDown from '../../common/dropDown'
import Lineinput from '../../common/lineinput'
import {
  ewayBillNoListAtom,
  exemptedReasonAtom,
  gstPaidByAtom,
  receiverSectContentAtom,
  recGstnNoAtom,
  senderGSTNoAtom,
  senderSectContentAtom,
  updatedReceiverSectAtom,
  updatedSenderTabsAtom,
} from '../../common/jotaiState/bookingStateAtoms'
import LineInputV3 from '../../common/lineInputV3'
import useToken from '../../helpers/useTokens'
import { DRA_TRANSPORT_NEPAL } from '../../../helper/companyIdhardcode'

export const GSTSec = ({ isRecve = false ,removeEWaybillField=false}) => {
  const dispatch = useDispatch()
  const { loginData } = useToken()
  const { intCompanyID } = loginData || {}
  const [senGstnNo, setSenGstnNo] = useAtom(senderGSTNoAtom)
  const [companySettings] = useAtom(companySettingsAtom)
  const { BypassGSTINValidation } = companySettings
  const [ewayBillNoList,setEwayBillNoList] = useAtom(ewayBillNoListAtom)
  const [recGstnNo, setRecGstnNo] = useAtom(recGstnNoAtom)
  const [gstPaidBy] = useAtom(gstPaidByAtom)
  const [exemptedReason] = useAtom(exemptedReasonAtom)
  const [senderSectContent, setSenderSectContent] = useAtom(senderSectContentAtom)
  const [updatedSenderSect] = useAtom(updatedSenderTabsAtom)
  const [updatedReceiverSect] = useAtom(updatedReceiverSectAtom)
  const [receiverSectContent, setReceiverSectContent] = useAtom(receiverSectContentAtom)
  const [cargoRoleRights] = useAtom(CargoRoleRightsAtom)
  const [, setAlert] = useAtom(alertAtom)
  const CargoRoles = cargoRoleRights?.Table1?.[0] || {}
  const { AllowPartyBooking } = CargoRoles
  const { IsParty ,IsSenderGSTINDisable,IsRecGSTINDisable ,HasEwayBillNoDisable} = companySettings // disable
  const { RemoveSenderGSTIN = 0, RemoveEwayBillNo = 0,IsServiceTax=0,RemoveReceiverGSTIN } = companySettings //remove

  const handleEWBInput = (e, nextId, prevId) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.keyCode === 32) {
      e.stopPropagation()
      dispatch(updateModal(true, `ewayBillUi`))
    }
    if (e.key === 'Escape') {
      navigation1(e, nextId, prevId)
    }
    if (e.key === 'Enter') {
      if (1 + +senderSectContent < updatedSenderSect.length) {
        setSenderSectContent((a) => a + 1)
      } else {
        if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
        else focusElemnt(iid.recMobNo)
      }
    }
  }
  const handleGSTNKeyDown = (e) => {
    if (e.key === 'Escape') {
      focusElemnt(isRecve ? iid.recAddress : iid.secAddress)
    }
    if (e.key === 'Enter') {
      if (isRecve) {
        if (1 + +receiverSectContent < updatedReceiverSect.length) setReceiverSectContent((a) => a + 1)
        else focusElemnt(iid.consignmentType + '0')
      } else {
        if (RemoveEwayBillNo || removeEWaybillField) {
          if (1 + +senderSectContent < updatedSenderSect.length) {
            setSenderSectContent((a) => a + 1)
          } else {
            if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
            else focusElemnt(iid.recMobNo)
          }
        } else {
          focusElemnt(iid.eWayBillNo)
        }
      }
    }
  }

  const handleAlert = (msg = false, nextId = '', close = undefined) => {
    if (typeof msg === 'string' && !isNull(msg)) {
      setAlert({ show: true, msg, nextId, close })
    } else {
      setAlert({ show: false, msg: '', nextId: '' })
      focusElemnt(nextId)
    }
  }
  const handleChange = (e, type) => {
    let val = e.target.value
    switch (type) {
      case 'senGstnNo': {
        if (!val.length) setSenGstnNo('')
        if (isValidGSTNo(val) && BypassGSTINValidation) setSenGstnNo(val)
        else if (isValidGSTNo(val) && val.length && !ewayBillNoList.length) {
          dispatch(validateGSTN({ GSTN: val }, isRecve))
          setSenGstnNo('')
        } else if (!isValidGSTNo(val) && val.length)
          handleAlert(isRecve ? error.RECEIVER_GST : error.SENDER_GST, isRecve ? iid.recGstnNo : iid.senGstnNo)
        break
      }
      case 'recGstnNo': {
        if (!val.length) setRecGstnNo('')
        if (isValidGSTNo(val) && BypassGSTINValidation) setRecGstnNo(val)
        else if (isValidGSTNo(val) && val.length && !ewayBillNoList.length) {
          setRecGstnNo('')
          dispatch(validateGSTN({ GSTN: val }, isRecve))
        } else if (!isValidGSTNo(val) && val.length)
          handleAlert(isRecve ? error.RECEIVER_GST : error.SENDER_GST, isRecve ? iid.recGstnNo : iid.senGstnNo)
        break
      }
    }
  }

  let gstnValue = isRecve ? recGstnNo : senGstnNo
  return (
    <Stack direction="row" spacing={1}>
      {!(
        (isRecve && RemoveReceiverGSTIN) ||
        (!isRecve && RemoveSenderGSTIN)
      ) && (
          <Item sx={{ width: isRecve ? '40%' : '110%' }}>
            <div className={'input--wrapper'}>
              <LineInputV3
                id={isRecve ? iid.recGstnNo : iid.senGstnNo}
                type="text"
                name={!isRecve ? 'senGstnNo' : 'recGstnNo'}
                label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'PAN/VAT No.' : 'GSTIN No.'}
                value={gstnValue}
                onBlur={(e) => handleChange(e, !isRecve ? 'senGstnNo' : 'recGstnNo')}
                maxLength={15}
                onKeyDown={handleGSTNKeyDown}
                disabled={isRecve?IsRecGSTINDisable:IsSenderGSTINDisable}
              />
            </div>
          </Item>
        )}
      {!isRecve && (
        <>
          {IsServiceTax && ![DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? (
            <Item sx={{ width: isRecve ? '25%' : '70%' }}>
              <DropDown
                type="sel_gst_paid_by"
                defaultvalue={gstPaidBy.srvcTaxPayer}
                data={[gstPaidBy.srvcTaxPayer]}
                value={gstPaidBy.srvcTaxPayer}
                searchPlaceholder={'Search Who Paid GST'}
                label={`GST Paid By`}
                disabled
              />
            </Item>
          ) : (
            <></>
          )}
          {RemoveEwayBillNo || removeEWaybillField ? (
            <></>
          ) : (
              <Item sx={{ width: '100%' }}>
                <div className={'input--wrapper'}>
                  <Lineinput
                    id={RemoveSenderGSTIN ? (isRecve ? iid.recGstnNo : iid.senGstnNo) : iid.eWayBillNo}
                    type="text"
                    name="E-Way bill_no"
                    label={[DRA_TRANSPORT_NEPAL].includes(intCompanyID) ? 'Bilty No.' : 'E-Way Bill No'}
                    value={exemptedReason?.ID ? 'EwayBill Exempted' : ewayBillNoList.join(',')}
                    disabled={HasEwayBillNoDisable}
                    onChange={(e) => {
                      if ([DRA_TRANSPORT_NEPAL].includes(intCompanyID)) {
                        setEwayBillNoList([e.target.value]);
                      }
                    }}
                    onClick={() => {
                      if (![DRA_TRANSPORT_NEPAL].includes(intCompanyID)) {
                        dispatch(updateModal(true, mdt.ewayBill));
                      }
                    }}
                    onKeyDown={(e) => handleEWBInput(e, '', iid.senGstnNo)}
                  />
                </div>
              </Item>
          )}
        </>
      )}
    </Stack>
  )
}
