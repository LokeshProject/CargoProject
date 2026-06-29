import * as React from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import Modal from '../../common/modal'
import LineInput from '../../common/lineinput'
import { Stack, Box } from '@mui/material'
import Button from '@mui/material/Button'
import { updateAlert, updateModal } from '../../../store/common/common_action'
import { focusElemnt, isNull, randomString } from '../../common/helper'

const ShowFocOtpUi = (props) => {
  const { data, updateAlert } = { ...props }

  const { common } = data
  const { OtpDetail } = common

  const [focSmsOTP, setFocSmsOTP] = useState('')
  const handleChange = (e) => {
    if (e.target.value.match(/^\d*\.?\d*$/)) setFocSmsOTP(e.target.value)
  }
  const handleAlert = (msg = false, nextId = '') => {
    if (typeof msg === 'string' && !isNull(msg)) {
      updateAlert({ show: true, msg, nextId })
    } else {
      updateAlert({ show: false, msg: '', nextId: '' })
      focusElemnt(nextId)
    }
  }
  const handleSave = (e) => {
    if (focSmsOTP === '' || focSmsOTP !== OtpDetail?.OTP) {
      handleAlert('Please Enter Valid OTP')
    } else {
      props.setFocsSmsOtpValid(true)
      props.updateModal()
    }
    // console.log(OtpDetail?.OTP)
  }
  return (
    <>
      <Modal
        headTxt={`Submit OTP`}
        width={'30%'}
        updateModal={() => {
          props.updateModal()
        }}
      >
        <Stack direction="column" sx={{ padding: '15px 0px' }}>
          <div
            style={{
              width: '100%',
              padding: '0px 15px',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: `flex`,
                flexWrap: `wrap`,
                justifyContent: 'space-between',
              }}
            >
              <Box
                key={`for_otp_lnIp_`}
                sx={{
                  width: '99%',
                  display: 'inline-flex',
                  padding: '0% 0px',
                }}
              >
                <div className={'input--wrapper small_space margin-top-medium'} style={{ width: '100%' }}>
                  <LineInput
                    id={`for_otp_lnIp_${randomString(2)}`}
                    type={`number`}
                    name={`foc_otp`}
                    label={`Enter OTP`}
                    value={focSmsOTP || ''}
                    onChange={(e) => {
                      handleChange(e)
                    }}
                    // disabled={readOnly}
                  />
                </div>
              </Box>
            </div>
          </div>
          <Box sx={{ width: '100%', padding: '12px 15px' }}>
            <Button
              variant="contained"
              className="btn btn-primary"
              onClick={(e) => {
                //props.updateModal()
                handleSave()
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
    </>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = { updateModal, updateAlert }
export default connect(mapStateToProps, mapDispatchToProps)(ShowFocOtpUi)
