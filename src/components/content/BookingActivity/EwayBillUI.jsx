import * as React from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import Modal from '../../common/modal'
import LineInput from '../../common/lineinput'
import { Stack, Box, FormControlLabel, Checkbox } from '@mui/material'
import Button from '@mui/material/Button'
import { addEWBDetails, updateModal } from '../../../store/common/common_action'
import { navigation1, lineInputNavigation, focusElemnt, isNull, navigation2 } from '../../common/helper'
import * as iid from '../../common/bookingElementId'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { getEwaybillData, removeEWaybill, updateAlert } from '../../../store/common/common_action'
import * as error from '../../common/error_strings'
import DropDownOA from '../../common/dropDownOA'

const EwayBillUI = (props) => {
  const { getEwaybillData, removeEWaybill, data, addEWBDetails } = { ...props }
  const { saveExemptedReason } = props
  const { isExmpted, setIsExempted } = props
  const { exemptedReason, setExemptedReason } = props
  const { common } = data
  let { ewayBillDetailsList, ewayBillAuthDetails, loginData } = common
  const { alert, ewayBillExemptedItems = [] } = common
  const {
    companySettings: [companySettings]
  } = common
  const { IsBookingWithEwayBill: ewflag = 0,IsEwayBillValidate=0 } = companySettings || {}
  const [ewayBillNo, setEwayBillNo] = useState('')
  const [selectWayBillList, setSelectWayBillList] = useState([])
  const [ewayBillNoList, setEwayBillNoList] = useState([])

  React.useEffect(() => {
    const tempEWBList = []
    ewayBillDetailsList.map((item, index) => {
      if (!tempEWBList.includes(item.EWBNo)) {
        tempEWBList.push(item.EWBNo)
      }
    })
    setEwayBillNoList(tempEWBList)
    // console.log(ewayBillDetailsList)
    //mdt.ewayBill === modalType && focusElemnt(iid.ewaybillNoInput)
  }, [ewayBillDetailsList])
  const handleChange = (e) => {
    const waybillNumber = e.target.value.replace(/\D/g, '')
    if (waybillNumber.length <= 12) {
      setEwayBillNo(waybillNumber)
    }
  }
  const handleChecked = (ewaybil, toRemove) => {
    if (toRemove) {
      setSelectWayBillList((oldList) => [...oldList, ewaybil])
    } else {
      setSelectWayBillList(selectWayBillList.filter((ewb) => ewb != ewaybil))
    }
  }
  const handleAlert = (msg = false, nextId = '') => {
    if (typeof msg === 'string' && !isNull(msg)) {
      props.updateAlert({ show: true, msg, nextId })
    } else {
      props.updateAlert({ show: false, msg: '', nextId: '' })
      focusElemnt(nextId)
    }
  }
  const handleEwayBillAdd = () => {
    if (ewayBillNo.length === 12 && !ewayBillNoList.includes(ewayBillNo)) {
      setEwayBillNo('')
      if (IsEwayBillValidate) {
        getEwaybillData(loginData, ewayBillNo, ewayBillAuthDetails)
      } else {
        addEWBDetails({ EWBNo: ewayBillNo })
      }
    } else if (ewayBillNoList.includes(ewayBillNo)) {
      handleAlert(error.EWAY_BILL_DUPLICATE, iid.ewaybillNoInput)
    } else {
      //  console.log(error.EWAY_BILL)
      handleAlert(error.EWAY_BILL, iid.ewaybillNoInput)
    }
  }
  const handleEwayBillRemove = () => {
    selectWayBillList.map((selectedEWB) => {
      setEwayBillNoList(ewayBillNoList.filter((ewaybil) => ewaybil != selectedEWB))
      removeEWaybill(selectedEWB)
    })
    setSelectWayBillList([])
  }
  const handleKeyDownwayBill = (e) => {
    if (e.key === 'Escape' && ewflag === 1) {
      props.onCloseCallback()
      props.updateModal()
    } else {
      navigation1(e, iid.ewayBillFetch, iid.closeButton)
    }
  }
  const handleExcmptCheckUnCheck = () => {
    if (isExmpted) {
      setIsExempted(false)
      setExemptedReason('')
    } else {
      setIsExempted(true)
    }
  }
  return (
    <>
      <Modal
        headTxt={`E-way Bill`}
        width={'90%'}
        updateModal={props.updateModal}
        closeId={iid.closeButton}
        onCloseCallback={() => props.onCloseCallback()}
      >
        <Stack direction="column" sx={{ padding: '15px 0px', fontSize: '15px' }}>
          <div style={{ width: '100%', padding: '0px 15px', position: 'relative' }}>
            <div
              style={{
                display: `flex`,
                flexWrap: `wrap`,
                justifyContent: 'space-between',
              }}
            >
              <Box
                sx={{
                  width: '99%',
                  display: 'inline-flex',
                  padding: '0% 0px',
                }}
              >
                <div className={'input--wrapper small_space'}>
                  <LineInput
                    id={iid.ewaybillNoInput}
                    type={`text`}
                    name={`ewaybillNo`}
                    label={`Enter E-way Bill`}
                    value={ewayBillNo}
                    autoFocus={alert.show ? false : true}
                    onChange={(e) => {
                      handleChange(e)
                    }}
                    onKeyDown={handleKeyDownwayBill}
                  />
                </div>
                <div className="input--wrapper small_space">
                  <Button
                    id={iid.ewayBillFetch}
                    className="btn add-btn"
                    variant="contained"
                    color="error"
                    onClick={handleEwayBillAdd}
                    onKeyDown={(e) =>
                      navigation1(e, selectWayBillList.length ? 'removeewaybillButton' : 'exempted-checkbox', iid.ewaybillNoInput)
                    }
                  >
                    Add
                  </Button>
                  {selectWayBillList.length > 0 && (
                    <Button
                      id={'removeewaybillButton'}
                      sx={{ marginRight: '10px' }}
                      className="btn cancel-btn"
                      variant="outlined"
                      color="error"
                      onClick={() => handleEwayBillRemove()}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <div className="input--wrapper small_space">
                  <FormControlLabel
                    control={
                      <Checkbox
                        id="exempted-checkbox"
                        checked={isExmpted}
                        onChange={handleExcmptCheckUnCheck}
                        onKeyDown={(e) =>
                          navigation2(e, isExmpted ? 'exempted-dropdown' : '', selectWayBillList.length ? 'removeewaybillButton' : iid.ewayBillFetch)
                        }
                      />
                    }
                    label="Is Exempted Item ?"
                  />
                </div>
                {isExmpted ? (
                  <>
                    <div className="input--wrapper flexgrow">
                      <DropDownOA
                        label="Select Exempted Item"
                        id="exempted-dropdown"
                        data={ewayBillExemptedItems}
                        dataKey={'GoodsDesc'}
                        idKey="ID"
                        value={exemptedReason?.GoodsDesc || ''}
                        defaultvalue={exemptedReason?.GoodsDesc || ''}
                        onSelect={(reason) => setExemptedReason(reason)}
                        onReset={() => setExemptedReason('')}
                        nextId="exempted-save"
                        prevId="exempted-checkbox"
                      />
                    </div>
                    <div className="input--wrapper small_space">
                      <Button
                        id={'exempted-save'}
                        className="btn add-btn"
                        variant="contained"
                        color="error"
                        onClick={saveExemptedReason}
                        onKeyDown={(e) => navigation1(e, 'exempted-cancel', 'exempted-dropdown')}
                      >
                        Save
                      </Button>
                      <Button
                        id="exempted-cancel"
                        className="btn cancel-btn"
                        variant="outlined"
                        color="error"
                        onClick={saveExemptedReason}
                        onKeyDown={(e) => navigation1(e, '', 'exempted-save')}
                      >
                        Cancel
                      </Button>
                    </div>
                  </>
                ) : (
                  ''
                )}
              </Box>
            </div>
          </div>
        </Stack>
        {ewayBillDetailsList.length > 0 && (
          <Stack>
            <TableContainer className="lr-popup-table lrModel" component={Paper}>
              <Table style={{ minWidth: 650 }} size="medium" sx={{ fontSize: '15px' }} aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
                  <TableRow className="eway-bill-table-row">
                    <TableCell>Select</TableCell>
                    <TableCell>E-WayBill No.</TableCell>
                    <TableCell>Transporter</TableCell>
                    <TableCell>Sender</TableCell>
                    <TableCell>Receiver</TableCell>
                    <TableCell>Sender GSTN</TableCell>
                    <TableCell>Receiver GSTN</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody className="filter-data-row">
                  {ewayBillDetailsList?.map((item, index, list) => (
                    <TableRow key={index} className="eway-bill-table-row">
                      <TableCell>
                        <input
                          type="checkbox"
                          className="tableCheckbox"
                          id={iid.checkboxWbList + index}
                          onChange={(e) => handleChecked(item.EWBNo, e.target.checked)}
                          name="record"
                          onKeyDown={(e) => {
                            lineInputNavigation(
                              e,
                              index === list.length - 1 ? iid.cancelEwayBilPage : iid.checkboxWbList + (index + 1),
                              index === 0 ? iid.ewayBillFetch : iid.checkboxWbList + (index - 1)
                            )
                          }}
                        />
                      </TableCell>
                      <TableCell>{item.EWBNo}</TableCell>
                      <TableCell>{item.TransporterName}</TableCell>
                      <TableCell>{item.FromTrdName}</TableCell>
                      <TableCell>{item.ToTrdName}</TableCell>
                      <TableCell>{item.FromGstin}</TableCell>
                      <TableCell>{item.ToGstin}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Stack>
        )}
        {ewayBillDetailsList.length > 0 && (
          <Stack>
            <div className="modal-btn-grp">
              <Button
                id={iid.cancelEwayBilPage}
                className="btn cancel-btn"
                variant="outlined"
                color="error"
                onClick={() => {
                  focusElemnt(iid.eWayBillNo)
                  props.updateModal()
                }}
              >
                Cancel
              </Button>
              <Button
                id={iid.saveEwayBillPage}
                className="btn add-btn"
                variant="contained"
                color="error"
                onClick={() => {
                  focusElemnt(iid.eWayBillNo)
                  props.updateModal()
                  props.saveEwayBill(ewayBillDetailsList)
                }}
              >
                Save E-Waybil
              </Button>
            </div>
          </Stack>
        )}
      </Modal>
    </>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = { updateModal, removeEWaybill, getEwaybillData, updateAlert ,addEWBDetails}
export default connect(mapStateToProps, mapDispatchToProps)(EwayBillUI)
