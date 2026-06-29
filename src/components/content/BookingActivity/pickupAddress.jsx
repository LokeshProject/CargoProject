import * as strs from '../../common/commonStrings'
import * as iid from '../../common/bookingElementId'
import * as React from 'react'
import Modal from '../../common/modal'
import { TextField, Button, Divider, FormControlLabel, Radio, Stack, Typography, Checkbox } from '@mui/material'
import { Item } from '../../common/snippets'
import { Box } from '@mui/system'
import { connect } from 'react-redux'
import LineInputV2 from '../../common/lineinputV2'
import GpsFixedIcon from '@mui/icons-material/GpsFixed'
import { RadioItem } from '../../helpers/radioItem'
import SearchLocationInput from './SearchLocationInput'
import { useState } from 'react'
import { focusElemnt, navigation1, navigation2, navigation3 } from '../../common/helper'
import LineInput from '../../common/lineinput'

const AddressPopup = React.memo((props) => {
  const { data, updateModal } = { ...props }
  const {
    recentAddressList,
    savedAddressList,
    setAddress,
    address,
    getcurrentLocation,
    pickupAddress,
    handleAlert,
    phoneMaxLength,
    isDeliver=false,
    originLatLong=[],
    originPlace
  } = data
  const [saveAddress, setSaveAddress] = useState(true)
  const [howtoreach, setHowtoReach] = useState(address?.howToReach || '')
  const saveAction = () => {
    if (!address) {
      handleAlert('Please enter or locate Address')
    } else if (!address?.formatted_address) {
      handleAlert('Please Enter valid Address')
    } else if (!address?.contact) {
      handleAlert('Please Enter contact Phone')
    } else {
      updateModal()
      if (saveAddress) {
        data?.saveAction()
      }
    }
  }
  const getHeadText=(el)=>{
    if(isDeliver){
      if(el.isDeliver){
        if(el.deliveryFrom.join()===originLatLong.join())
        return `${el.name} (Distance ${el.deliveryDistance} from ${originPlace})`
      }
    }else{
      if(!el.isDeliver){
        if(el?.pickupFrom||[].join()===originLatLong.join())
        return `${el.name} (Distance ${el.pickupDistance} from ${originPlace})`
      }
    }
    return el.name
  }
  const getHeadText2 = (el)=>{
    if(isDeliver){
      if(el.isDeliver){
        if(el?.deliveryFrom||[].join()===originLatLong.join())
        return `${el.isd + ' ' + el.contact} (Distance ${el.deliveryDistance} from ${originPlace})`
      }
    }else{
      if(!el.isDeliver){
        if(el.pickupFrom||[].join()===originLatLong.join())
        return `${el.isd + ' ' + el.contact} (Distance ${el.pickupDistance} from ${originPlace})`
      }
    }
    return el.isd + ' ' + el.contact
  }
  const gpsLocationHandle=(e)=>{
    if (e.key === 'Enter') {
      focusElemnt(`abc0`)
    }else{
      navigation1(e,`abc1`,'gmapInputId')
    }
  }
   return (
    <Modal
      headTxt={pickupAddress ? strs.pickupAddress : strs.deliveryAddress}
      width={'80%'}
      updateModal={updateModal}
      closeId={iid.closeButton}
    >
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            sx={{
              width: '2px',
              margin: '14px -16px 0px 0px !important',
            }}
            flexItem
          />
        }
        spacing={2}
        sx={{ background: '#FFF' }}
        className="pickup-ov"
      >
        <Box className="pickup-ov-left">
          <Item>
            <div className={'input--wrapper'} style={{ width: '100%' }} >
              <SearchLocationInput   onChange={() => null} setAddress={setAddress} isDeliver={isDeliver} originLatLong={originLatLong} 
           />
            </div>
            {pickupAddress ? (
              <Box className="gps-button" onKeyDown={(e)=>gpsLocationHandle(e)}>
                <Button tabIndex={0} id='gpslocation' startIcon={<GpsFixedIcon />} onClick={getcurrentLocation} >
                  Get Current Location
                </Button>
                (Using GPS)
              </Box>
            ) : (
              ''
            )}
          </Item>

          {recentAddressList.length ? (
            <>
              <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
              <Item>
                <Box className="bold dark">Recent Searches</Box>
                <Box className="scroll">
                  {recentAddressList.map((el, index) => (
                    <RadioItem
                      key={'item1211' + index}
                      value={el}
                      selected={address}
                      texthead={getHeadText(el)}
                      textbody={el.formatted_address}
                      onChange={setAddress}
                      id={`abc${index}`}
                      onKeyDown1={(e)=>{navigation1(e,index===(recentAddressList.length-1)?iid.houseNo:'abc'+(index+1),index===0?'gpslocation':'abc'+(index-1))}}
                    />
                    // <input
                    //   type="radio"
                    //   id={`checkboxLrDetails`}
                    //   onChange={(e) => handleChecked(e.target.checked, item.BookingID)}
                    //   name="record"
                    //   defaultChecked={index === 0}
                    //   onKeyDown={(e) => onKeyDown(e)}
                    // // disabled={item.LRStatus === "DELIVERED" || item.LRStatus === "TO BE DELIVERED" ? false : true}
                    // />
                  ))}
                </Box>
              </Item>
            </>
          ) : (
            ''
          )}
          {savedAddressList.length ? (
            <>
              <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
              <Item>
                <Box className="bold dark">Saved Address</Box>
                <Box className="scroll">
                  {savedAddressList.map((el, index) => (
                    <RadioItem
                      key={'item1211' + index}
                      value={el}
                      selected={address}
                      texthead={getHeadText2(el)}
                      textbody={el.formatted_address}
                      onChange={setAddress}
                      onKeyDown1={(e)=>{navigation1(e,'abc'+(index+1), 'abc'+(index+1))}}
                    />
                  ))}
                </Box>
              </Item>
            </>
          ) : (
            ''
          )}
        </Box>
        <Box className="pickup-ov-right">
          {address.formatted_address && (
            <Item className="flex">
              <Stack direction="row" className="selected-address">
                <Box className="selected-address-data">
                  {address?.contact && <Typography className="bold"> {`${address?.isd} ${address?.contact}`}</Typography>}
                  <Typography>{address?.formatted_address}</Typography>
                </Box>
                {/* <Box className="flex-center-all">
                  <Button className="button-oval">Change</Button>
                </Box> */}
              </Stack>
            </Item>
          )}

          <Item className="flex">
            <div className={'input--wrapper'} style={{ width: '100%', marginRight: '10px', marginBottom: 0 }} >
              <LineInputV2
                id={iid.houseNo}
                label="House / Flat No."
                type="text"
                name={'address-area'}
                value={address?.flatNo || ''}
                sx={{ margin: '8px', width: '100%' }}
                onBlur={(e) => {
                  setAddress({ ...address, flatNo: e.target.value })
                }}
                onKeyDown={(e) => {
                  setTimeout(()=>{
                    navigation1(e,iid.apartment, iid.gmapInputId)
                  },0)
                }}
              />
            </div>
            <div className={'input--wrapper'} style={{ width: '100%', marginBottom: 0 }}>
              <LineInputV2
                id={iid.apartment}
                label="Apartment / Building Name  "
                type="text"
                name={'address-area'}
                value={address?.building || ''}
                sx={{ margin: '8px', width: '100%' }}
                onBlur={(e) => {
                  setAddress({ ...address, building: e.target.value })
                }}
                onKeyDown={(e) => {
                  setTimeout(()=>{
                    navigation1(e,iid.howToReach, iid.houseNo)
                  },0)
                }}
                // onKeyDown={(e) => navigation1(e, iid.howToReach, iid.houseNo)}
              />
            </div>
          </Item>
          <Item className="textarea">
            <TextField
              id={iid.howToReach}
              className="how-to-reach"
              label="How to Reach (Optional)"
              multiline
              rows={4}
              value={howtoreach}
              onChange={(e) => setHowtoReach(e.target.value)}
              onBlur={(e) => {
                setAddress({ ...address, howToReach: howtoreach })
              }}
              onKeyDown={(e) => {
                setTimeout(()=>{
                  navigation1(e, iid.sendMobNo, iid.apartment)
                },2000)
                }}
              // onKeyDown={(e)=>handleTextFeild(e)}
            />
          </Item>
          <Box sx={{ width: '100%' }} className="flex-ceter-all">
            <Box sx={{ width: '15%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '12px', width: '100%' }}>
                <LineInputV2
                  disabled={true}
                  id={`S_code`}
                  label={`ISD`}
                  width="11%"
                  type="text"
                  name="S_code"
                  value={address?.isd}
                  onChange={(e) => {}}
                  onBlur={(e) => {
                    setAddress({ ...address, isd: e.target.value })
                  }}
                  sx={{ margin: '8px', width: '100%' }}
                />
              </div>
            </Box>

            <Box sx={{ width: '33%', display: 'inline-flex', padding: '0% 0px' }}>
              <div className={'input--wrapper'} style={{ marginLeft: '8px', width: '100%' }}>
                <LineInputV2
                  disabled={false}
                  id={iid.sendMobNo}
                  label={`Contact No`}
                  type="phone"
                  name="sendMobNo"
                  value={address?.contact || ''}
                  onKeyDown={(e) => {}}
                  maxLength={phoneMaxLength}
                  onBlur={(e) => {
                    setAddress({ ...address, contact: e.target.value })
                  }}
                />
              </div>
            </Box>
            <FormControlLabel
              value="end"
              control={
                <Checkbox
                  id={iid.consigneeCheck}
                  checked={saveAddress}
                  onChange={() => setSaveAddress(!saveAddress)}
                  sx={{ marginLeft: '8px' }}
                  onKeyDown={(e) => {}}
                />
              }
              label="Save this Contact Details"
              labelPlacement="end"
            />
          </Box>
          <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
          <Box component="div" className="modal-btn-grp confirm-poup-grp">
            <Button id='saveadrressbtn' className="btn btn-primary margin-normal" onClick={saveAction}>
              Save Address
            </Button>
          </Box>
        </Box>
      </Stack>
    </Modal>
  )
})
const mapDispatchToProps = {}
export default connect(null, mapDispatchToProps)(AddressPopup)
