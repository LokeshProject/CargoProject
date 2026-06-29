import * as React from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import Modal from '../../common/modal'
import { Stack, Box } from '@mui/material'
import Button from '@mui/material/Button'
import { updateModal, getTicketData } from '../../../store/common/common_action'
import { focusElemnt, getIntWith1Dash, navigation2 } from '../../common/helper'
import LineinputV2 from '../../common/lineinputV2'
import ConfirmationModal from '../GeneralSettings/PartyMasterPage/PartyConfig/ConfirmationModal'
import { alertAtom } from '../../common/jotaiState/globalStateAtoms'
import { useAtom } from 'jotai'
import { SuccessPopUp } from '../../common/snippets'

const SelfBookingPnrUI = (props) => {
  const { data, getTicketData } = { ...props }
  const { common, booking: bookingL } = data
  let { loginData } = common
  const [customerPNR, setCustomerPNR] = useState('')
  const [openCloseConfirm, setOpenCloseConfirm] = useState(false)
  const [, setAlert] = useAtom(alertAtom)
  const handleChange = (e) => {
    setCustomerPNR(e.target.value)
    props.setCustomerPNR(e.target.value)
  }
  const handleModalClose = () => {
  if (!customerPNR?.trim()) {
    setOpenCloseConfirm(true)
    return
  }

  props.updateModal()
}
  const handlePnrSave = () => {
    if (!customerPNR?.trim()) {
      setAlert({ show: true, msg: 'Please Enter PNR Number', nextId: '' })
      focusElemnt('customer_pnr_lnIp_ww')
      return false
    }
    const BookingID = customerPNR.split('-')[0]
    const data = {
      intUserID: loginData.intUserID,
      strSearchType: 'p',
      intBookingID: BookingID,
    }
    getTicketData(data, props.resetPaymentType)
    return true
  }
  React.useEffect(() => {
    focusElemnt(`customer_pnr_lnIp_ww`)
  }, [])
  return (
    <>
    <Modal
      headTxt={`Customer PNR`}
      width={'30%'}
      closeId="selfBookingClose"
      updateModal={handleModalClose}
    >
      <Stack direction="column" sx={{ padding: '15px 0px' }}>
        <div style={{ width: '100%', padding: '0px 15px', position: 'relative' }}>
          <div
            style={{
              display: `flex`,
              flexWrap: `wrap`,
              justifyContent: 'space-between',
            }}
          >
            <Box
              key={`customer_pnr_lnIp_`}
              sx={{
                width: '99%',
                display: 'inline-flex',
                padding: '0% 0px',
              }}
            >
              <div className={'input--wrapper small_space margin-top-medium'} style={{ width: '100%' }}>
                <LineinputV2
                  id={`customer_pnr_lnIp_ww`}
                  name={`customer pnr`}
                  label={`Enter PNR`}
                  value={customerPNR || ''}
                  onBlur={handleChange}
                  filter={getIntWith1Dash}
                  onKeyDown={(e) => navigation2(e, 'selfBookingSave', 'selfBookingClose')}
                />
              </div>
            </Box>
          </div>
        </div>
        <Box sx={{ width: '100%', padding: '12px 15px' }}>
          <Button
            variant="contained"
            className="btn btn-primary"
            id="selfBookingSave"
            onClick={() => {
              const isValid = handlePnrSave()
              if (isValid) {
                props.updateModal()
              }
            }}
            sx={{
              width: '100%',
            }}
          >
            SAVE
          </Button>
        </Box>
      </Stack>
    </Modal>
      {openCloseConfirm && (
        <SuccessPopUp
          data={{
            headTxt: 'Confirmation',
            successMessage: 'PNR is required for Self Payment Type Bookings. Do you want to Close Self Booking?',
            buttonId1: 'pnr_yes',
            buttonId2: 'pnr_no',
            yesAction: () => {
              setOpenCloseConfirm(false)
              props.resetPaymentType()
              props.updateModal()
            },
            noAction: () => {
              setOpenCloseConfirm(false)
            },
            yesDefault: true,
          }}
          updateModal={() => setOpenCloseConfirm(false)}
        />
      )}
    </>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = { updateModal, getTicketData }
export default connect(mapStateToProps, mapDispatchToProps)(SelfBookingPnrUI)
