import { useAtom } from 'jotai'
import { Box } from '@mui/material'
import * as iid from '../../common/bookingElementId'
import LineinputV2 from '../../common/lineinputV2'
import { clickElement, focusElemnt, navigation1 } from '../../common/helper'
import { phonefilter } from '../../common/bookingInputHandleChange'
import * as atoms from '../../common/jotaiState/bookingStateAtoms'
import { useSelector } from 'react-redux'
import { CargoRoleRightsAtom, companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import DropDownOA from '../../common/dropDownOA'

export const OtherInfo = ({ isRecve = false }) => {
  const { consigneeCheckAtom, consignerCheckAtom, receiver_ISD_Code, receiverSectContentAtom, recMailIdAtom } = atoms
  const { sender_ISD_Code, senderSectContentAtom, sendMailIdAtom, sendMobNo2Atom, slctdRcvrPartyAtom } = atoms
  const { slctdSndPartyAtom, updatedReceiverSectAtom, updatedSenderTabsAtom, recMobNo2Atom } = atoms
  const common = useSelector((state) => state?.common)
  const { loginData } = common
  const [sendISDCode] = useAtom(sender_ISD_Code)
  const [RecISDCode] = useAtom(receiver_ISD_Code)
  const [sendMobNo2, setSendMobNo2] = useAtom(sendMobNo2Atom)
  const [recMobNo2, setRecMobNo2] = useAtom(recMobNo2Atom)
  const [sendMailId, setSendMailId] = useAtom(sendMailIdAtom)
  const [recMailId, setRecMailId] = useAtom(recMailIdAtom)
  const [consignerCheck] = useAtom(consignerCheckAtom)
  const [slctdSndParty] = useAtom(slctdSndPartyAtom)
  const [slctdRcvrParty] = useAtom(slctdRcvrPartyAtom)
  const [consigneeCheck] = useAtom(consigneeCheckAtom)
  const [senderSectContent, setSenderSectContent] = useAtom(senderSectContentAtom)
  const [receiverSectContent, setReceiverSectContent] = useAtom(receiverSectContentAtom)
  const [updatedSenderSect] = useAtom(updatedSenderTabsAtom)
  const [updatedReceiverSect] = useAtom(updatedReceiverSectAtom)
  const [companySettings] = useAtom(companySettingsAtom)
  const [cargoRoleRights] = useAtom(CargoRoleRightsAtom)
  const CargoRoles = cargoRoleRights?.Table1?.[0] || {}
  const { AllowPartyBooking } = CargoRoles
  const { IsParty, DefaultCurrencyID,IsReceiverOtherInfoDisable,IsSenderOtherInfoDisable } = companySettings
  const { MobileNoULimit = 10, intCompanyID } = { ...loginData }
  const handleEmailKeydown = (e, isRecve) => {
    if (e.key === 'Escape') {
      focusElemnt(isRecve ? iid.recMobNo2 : iid.sendMobNo2)
    }
    if (e.key === 'Enter') {
      if (isRecve) {
        if (1 + +receiverSectContent < updatedReceiverSect.length) setReceiverSectContent((a) => a + 1)
        else clickElement(iid.consignmentType + '0')
      } else {
        if (1 + +senderSectContent < updatedSenderSect.length) {
          setSenderSectContent((a) => a + 1)
        } else {
          if (AllowPartyBooking && IsParty) focusElemnt(iid.consigneeCheck)
          else focusElemnt(iid.recMobNo)
        }
      }
    }
  }
  const handlePhoneKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (isRecve) {
        receiverSectContent ? setReceiverSectContent((a) => a - 1) : focusElemnt(iid.recAddress)
      } else {
        senderSectContent ? setSenderSectContent((a) => a - 1) : focusElemnt(iid.secAddress)
      }
    }
    if (e.key === 'Enter') {
      focusElemnt(isRecve ? iid.recMailId : iid.sendMailId)
    }
  }
  const handleChange = (e, type) => {
    let val = e.target.value
    switch (type) {
      case 'sendMobNo':
        setSendMobNo2(val)
        break
      case 'recMobNo':
        setRecMobNo2(val)
        break
      case 'sendMailId':
        setSendMailId(val)
        break
      case 'recMailId':
        setRecMailId(val)
        break
      default:
        break
    }
    return
  }
  return (
    <Box sx={{ width: '100%', display: 'inline-flex', margin: '5px 0px' }}>
      <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
        <div className={'input--wrapper'} style={{ width: '100%' }}>
          <DropDownOA
            id={isRecve ? `R_code2` : `S_code2`}
            label={'ISD'}
            defaultvalue={isRecve ? RecISDCode?.name || '' : sendISDCode?.name || ''}
            data={[]}
            isObjArr={true}
            dataKey={`name`}
            idKey={`id`}
            disabled={DefaultCurrencyID !== 2}
            searchPlaceholder={'Search ISD Code'}
          />
        </div>
      </Box>
      <Box sx={{ width: '35%', display: 'inline-flex', padding: '0% 0px' }}>
        <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
          <LineinputV2
            disabled={isRecve?IsReceiverOtherInfoDisable:IsSenderOtherInfoDisable}
            id={isRecve ? iid.recMobNo2 : iid.sendMobNo2}
            label={`${isRecve ? 'Receiver 2nd' : 'Sender 2nd'} No.`}
            type="text"
            name={`${isRecve ? 'rec' : 'send'}MobNo`}
            filter={(val) => phonefilter(val, MobileNoULimit,intCompanyID)}
            maxLength={MobileNoULimit}
            value={
              !isRecve
                ? consignerCheck
                  ? slctdSndParty?.MobileNo || ''
                  : sendMobNo2
                : consigneeCheck
                ? slctdRcvrParty?.MobileNo || ''
                : recMobNo2
            }
            onBlur={(e) => handleChange(e, `${isRecve ? 'rec' : 'send'}MobNo`)}
            onKeyDown={handlePhoneKeyDown}
          />
        </div>
      </Box>

      <Box sx={{ width: '50%', display: 'inline-flex', padding: '0% 0px' }}>
        <div className={'input--wrapper'} style={{ marginLeft: '16px', width: '100%' }}>
          <LineinputV2
            disabled={isRecve?IsReceiverOtherInfoDisable:IsSenderOtherInfoDisable}
            id={`${isRecve ? iid.recMailId : iid.sendMailId}`}
            label={`${isRecve ? 'Receiver' : 'Sender'} Email Id`}
            type="text"
            name={`${isRecve ? 'rec' : 'send'}MailId`}
            value={
              !isRecve
                ? consignerCheck
                  ? slctdSndParty?.EmailID || ''
                  : sendMailId
                : consigneeCheck
                ? slctdRcvrParty?.EmailID || ''
                : recMailId
            }
            onBlur={(e) => handleChange(e, `${isRecve ? 'rec' : 'send'}MailId`)}
            sx={{ margin: '8px', width: '100%' }}
            onKeyDown={(e) => handleEmailKeydown(e, isRecve)}
          />
        </div>
      </Box>
    </Box>
  )
}
