import { Box, Button, FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { connect } from 'react-redux'
import Datepicker from '../../common/datePicker'
import DropDownOA from '../../common/dropDownOA'
import { Item } from '../../common/snippets'
import { SplitButton } from '../../common/SplitButton'
import * as sx from '../../common/stylesInline/report_daily_branch'
import { RefreshSvg } from '../../common/svg/refresh'
import { ReportHeading } from './common/ReportHeading'
import * as id from './reportId'
import * as lb from './reportLables'
import { useEffect } from 'react'
import { getBranchList } from '../../../store/common/common_action'
import { useState } from 'react'
import moment from 'moment/moment'
import { appendToUrl, focusElemnt } from '../../common/helper'
import * as urls from './oldReportsUrls'
import { API_CACHE_DURATION } from '../../common/constants'

const EwayBookingReport = (props) => {
  const {
    data: { common },
  } = props
  const { getBranchList } = { ...props }
  const { loginData, cityList, strtBrnchList, destBrnchList } = common
  const reportName = 'Eway Booking'
  const [bookingCity, setBookingCity] = useState('')
  const [bookingCityId, setBookingCityId] = useState('')
  const [destinationCity, setDestinationCity] = useState('')
  const [destinationCityId, setDestinationCityId] = useState('')
  const [fromDate, setFromDate] = useState(moment(new Date()))
  const [toDate, setToDate] = useState(moment(new Date()))
  const [bookingBranchName, setBookingBranchName] = useState('')
  const [bookingBranchId, setBookingBranchId] = useState('')
  const [destinationBranchName, setDestinationBranchName] = useState('')
  const [destinationBranchId, setDestinationBranchId] = useState('')
  const [selectedRadio, setSelectedRadio] = useState('Booking')

  useEffect(() => {
    if (cityList.length) {
      setBookingCity(cityList[0].CityName)
      setBookingCityId(cityList[0].CityID)
      setDestinationCity(cityList[1].CityName)
      setDestinationCityId(cityList[1].CityID)
    }
  }, [cityList])

  useEffect(() => {
    if (strtBrnchList.length) {
      setBookingBranchName(strtBrnchList[0].BranchName)
      setBookingBranchId(strtBrnchList[0].BranchID)
    }
  }, [strtBrnchList])

  useEffect(() => {
    if (destBrnchList.length) {
      setDestinationBranchName(destBrnchList[0].BranchName)
      setDestinationBranchId(destBrnchList[0].BranchID)
    }
  }, [destBrnchList])

  useEffect(() => {
    if (bookingCityId) {
      getBranchList(loginData, bookingCityId, 1, true, API_CACHE_DURATION)
    }
  }, [bookingCityId])

  useEffect(() => {
    if (destinationCityId) {
      getBranchList(loginData, destinationCityId, 2, true, API_CACHE_DURATION)
    }
  }, [destinationCityId])

  const handleClick1 = () => {
    let url = urls.eWayBookingReport
    const urlData = urls.eWayBookingReportParams
    urlData.chk = loginData.BusCrsCheckSum
    urlData.intCompanyId = loginData.intCompanyID
    urlData.FromDate = fromDate.format('YYYY-MM-DD')
    urlData.ToDate = toDate.format('YYYY-MM-DD')
    urlData.intFromCityId = bookingCityId
    urlData.intToCityId = destinationCityId
    urlData.intFromBranchId = bookingBranchId
    urlData.intToBranchId = destinationBranchId
    urlData.FromCity = bookingCity
    urlData.ToCity = destinationCity
    urlData.FromBranch = bookingBranchName
    urlData.ToBranch = destinationBranchName
    urlData.Mode = selectedRadio === 'Booking' ? 1 : 2
    url = appendToUrl(url, urlData)
    window.open(url, '_blank')
  }
  const handleChange = (e) => {
    setSelectedRadio(e.target.value)
    focusElemnt(id.fromDate)
  }
  return (
    <Item sx={{ padding: '0' }} className="reports">
      <ReportHeading reportName={reportName} />
      <Box className="light-bg radio-wrap" sx={{ paddingLeft: '15px', paddingRight: '24px', display: 'flex' }}>
        <label htmlFor={'isCrossingRadioYes'} className="radio-label flex">
          <Radio
            id={'isCrossingRadioYes'}
            name={`isCrossingRadio`}
            size={'medium'}
            value="Booking"
            checked={selectedRadio === 'Booking'}
            onChange={handleChange}
          />
          Booking Date
        </label>
        <label htmlFor={'isCrossingRadioNo'} className="radio-label flex">
          <Radio
            id={'isCrossingRadioNo'}
            name={`isCrossingRadio`}
            size={'medium'}
            value="Dispatch"
            checked={selectedRadio === 'Dispatch'}
            onChange={handleChange}
          />
          Dispatch Date
        </label>
      </Box>
      <Box sx={{ ...sx.reportFlex, justifyContent: 'start' }}>
        <Item sx={sx.itemsx}>
          <DropDownOA id={id.selectCompnay} label={lb.select_company} defaultvalue={loginData.strCompanyName} disabled={true} />
        </Item>
        <Item sx={sx.itemsx} className="disabled-wrapper">
          <Button variant="contained" style={{ ...sx.fullHeight, ...sx.novp }} className="btn btn-primary">
            GO
          </Button>
        </Item>
        <Item sx={sx.itemsx} className="input--container bookingDatePicker">
          <Datepicker
            label={selectedRadio === 'Booking' ? lb.from_booking_date : lb.from_dispatch_date}
            id={id.fromDate}
            dateChange={(date) => {
              setFromDate(date)
              focusElemnt(id.toDate)
            }}
            width="100%"
          />
        </Item>
        <Item sx={sx.itemsx} className="input--container bookingDatePicker">
          <Datepicker
            label={selectedRadio === 'Booking' ? lb.to_booking_date : lb.to_dispatch_date}
            id={id.toDate}
            dateChange={(date) => {
              setToDate(date)
              focusElemnt(id.bookingCity)
            }}
            width="100%"
          />
        </Item>
        <Item sx={sx.itemsx}>
          <DropDownOA
            id={id.bookingCity}
            label={'Booking City'}
            data={cityList || []}
            width="100%"
            defaultvalue={bookingCity || ''}
            value={bookingCity || ''}
            searchPlaceholder={`Search City Name`}
            dataKey={`CityName`}
            idKey={`CityID`}
            onSelect={(e) => {
              setBookingCity(e.CityName)
              setBookingCityId(e.CityID)
            }}
            nextId={id.bookingBranch}
            prevId={id.toDate}
          />
        </Item>
        <Item sx={sx.itemsx}>
          <DropDownOA
            id={id.bookingBranch}
            label={'Booking Branch'}
            data={strtBrnchList || []}
            width="100%"
            defaultvalue={bookingBranchName || ''}
            value={bookingBranchName || ''}
            searchPlaceholder={'Search Branch Name'}
            dataKey={`BranchName`}
            idKey={`BranchID`}
            onSelect={(e) => {
              setBookingBranchName(e.BranchName)
              setBookingBranchId(e.BranchID)
            }}
            nextId={id.destCity}
            prevId={id.bookingCity}
          />
        </Item>
        <Item sx={sx.itemsx}>
          <DropDownOA
            id={id.destCity}
            label={'Destination City'}
            data={cityList.filter(({ CityID }) => CityID != bookingCityId) || []}
            defaultvalue={destinationCity || ""}
            value={destinationCity || ""}
            width="100%"
            searchPlaceholder={`Search City Name`}
            dataKey={`CityName`}
            idKey={`CityID`}
            onSelect={(e) => {
              setDestinationCity(e.CityName)
              setDestinationCityId(e.CityID)
            }}
            nextId={id.destBranch}
            prevId={id.bookingBranch}
          />
        </Item>
        <Item sx={sx.itemsx}>
          <DropDownOA
            id={id.destBranch}
            label={'Destination Branch'}
            data={destBrnchList.filter(({ BranchID }) => BranchID != bookingBranchId) || []}
            width="100%"
            defaultvalue={destinationBranchName || ''}
            value={destinationBranchName || ''}
            searchPlaceholder={'Search Branch Name'}
            dataKey={`BranchName`}
            idKey={`BranchID`}
            onSelect={(e) => {
              setDestinationBranchName(e.BranchName)
              setDestinationBranchId(e.BranchID)
            }}
            nextId={id.splitButton}
            prevId={id.destCity}
          />
        </Item>

        <Item sx={sx.itemsx}>
          <SplitButton
            options={['GENERATE OLD FORMAT', 'GENERATE NEW FORMAT']}
            hideToggle={true}
            onClick1={handleClick1}
            id={id.splitButton}
            prevId={id.destBranch}
          />
        </Item>
        <Item sx={{ ...sx.itemsx, display: 'none' }}>
          <RefreshSvg />
        </Item>
      </Box>
    </Item>
  )
}
const mapStateToProps = (data) => ({ data })
const mapDispatchToProps = { getBranchList }
export default connect(mapStateToProps, mapDispatchToProps)(EwayBookingReport)
