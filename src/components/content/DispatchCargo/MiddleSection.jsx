import * as React from 'react'
import PropTypes from 'prop-types'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import FirstPageIcon from '@mui/icons-material/FirstPage'
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft'
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight'
import InsertCommentIcon from '@mui/icons-material/InsertComment'
import LastPageIcon from '@mui/icons-material/LastPage'
import { useState } from 'react'
import { connect } from 'react-redux'
import { Stack } from '@mui/material'
import TableHead from '@mui/material/TableHead'
import '../../../App.css'
import '../../../css/modal.scss'
import Modal from '../../common/modal'
import { Modal as MuiModal } from '@mui/material'
import { updateDestBrnch, updateDestCity } from '../../../store/common/common_action'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import { useEffect } from 'react'
import { dispatchDateMode } from '../../common/constants'
import { getPaymentTypeName, getPaymentTypeNameAll } from '../../common/paymentsMode'
import { activeClass, activeClasstwo, focusElemnt } from '../../common/helper'
import moment from 'moment'
import { useAtom } from 'jotai'
import { companySettingsAtom } from '../../common/jotaiState/commonStateAtoms'
import useToken from '../../helpers/useTokens'
import { GUJRAT_COMPANY_ID, HANS_COMPANY_ID, L_K_TRAVELS, SAFAR_EXPRESS, SAINI_TRAVELS } from '../../../helper/companyIdhardcode'

const MiddleSection = ({
  data,
  details,
  inputCheck,
  selectedData,
  setSelectedData,
  SetLrNos,
  editDispatch,
  editDispatchData,
  allMiddleSectionData,
}) => {
  const { dispatchData: listData } = data
  const [companySettings] = useAtom(companySettingsAtom)
  const { DefaultCurrencyID } = companySettings
  const { UseToPayAsCOD = 0 } = companySettings
  const [page, setPage] = React.useState(0)
  const { loginData } = useToken()
  const pageSize = [SAINI_TRAVELS,SAFAR_EXPRESS].includes(loginData.intCompanyID)? 50000: 50
  const [rowsPerPage, setRowsPerPage] = React.useState(pageSize)
  // All State
  const [state, setState] = useState({
    // ListData:[],
    startIndex: 0,
    lastIndex: pageSize,
    Total: 0,
    TotalAmount: 0,
  })
  const { startIndex, lastIndex, Total, TotalAmount } = state
  const [ListData, setListData] = useState()
  const [filtered, setFiltered] = useState([])
  const [searchStatus, setSearchStatus] = useState(false)
  const [TableListData, setTableListData] = useState('')
  const selectAllRef = React.useRef(null)
  // All useEffects
  useEffect(() => {
    if (listData?.Table?.length >= 1) {
      const selBookId = selectedData.map(({ BookingID }) => BookingID)
      const arry = listData?.Table?.map((val) => ({ ...val, checked: selBookId.includes(val.BookingID) }))
      setTableListData('DataLoaded')
      setListData(arry)
      // setTimeout(()=>{
      //   document.getElementById('checkbox_0').focus()
      // },0)
    } else {
      setListData([])
      setTableListData('Empty')
    }
  }, [listData])
  useEffect(() => {
    if (inputCheck == true) {
      if (selectedData.length === 0) {
        const arry = listData?.Table?.map((val) => ({ ...val, checked: true }))
        setListData(arry)
        setSelectedData(listData?.Table)
      } else {
        const selBookId = selectedData.map(({ BookingID }) => BookingID)
        let filterLR = listData?.Table.filter((item) => selBookId.includes(item.BookingID))
        setSelectedData(filterLR)
      }
    }
  }, [listData, inputCheck])
  useEffect(() => {
    const citrus = listData?.Table?.slice(startIndex, lastIndex)
    const total = citrus?.map((item) => item?.Quantity).reduce((partialSum, a) => partialSum + a, 0)
    const totalAmt = citrus?.map((item) => item?.NetAmount).reduce((partialSum, a) => partialSum + a, 0)
    setState({ ...state, Total: total, TotalAmount: totalAmt?.toFixed(2) })
  }, [startIndex, lastIndex, listData])

  // All useEffects end

  //All on  Change

  const onChange = (e, i, BookingIDItem) => {
    const { checked, value, id } = e.target
    if (checked) {
      ListData?.map((val) => (val.BookingID === Number(BookingIDItem) ? (val.checked = true) : ''))
      filtered?.map((val) => (val.BookingID === Number(BookingIDItem) ? (val.checked = true) : ''))
      const data = (searchStatus ? filtered : ListData)?.filter((val) => val.BookingID == Number(BookingIDItem))
      const selectedObject = [...selectedData, data[0]]
      setSelectedData(selectedObject)
    } else {
      // (searchStatus ? filtered : ListData)?.map((val) => (val.BookingID === Number(BookingIDItem) ? (val.checked = false) : ''))
      ListData?.map((val) => (val.BookingID === Number(BookingIDItem) ? (val.checked = false) : ''))
      filtered?.map((val) => (val.BookingID === Number(BookingIDItem) ? (val.checked = false) : ''))
      const data = selectedData.filter((item) => item.BookingID !== Number(BookingIDItem))
      setSelectedData(data)
    }
    setTimeout(() => {
      focusElemnt(`checkbox_${i}`)
    }, 3)
  }
  function dateFormat(inputDate, format) {
    //parse the input date
    const date = new Date(inputDate)

    //extract the parts of the date
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()

    //replace the month
    format = format.replace('MM', month.toString().padStart(2, '0'))

    //replace the year
    if (format.indexOf('yyyy') > -1) {
      format = format.replace('yyyy', year.toString())
    } else if (format.indexOf('yy') > -1) {
      format = format.replace('yy', year.toString().substr(2, 2))
    }

    //replace the day
    format = format.replace('dd', day.toString().padStart(2, '0'))

    return format
  }
  const addRemoveKeydown = (e, i) => {
    if (e.key === 'ArrowDown') {
      focusElemnt(`checkbox_${i + 1}`)
    }
    if (e.key === 'ArrowUp') {
      focusElemnt(`checkbox_${i - 1}`)
    }
    if (e.key === 'Enter') {
      focusElemnt(companySettings?.HasCrossingCity === 1 ? 'isCrossingRadioYes' : 'specialVehicleRadioBtn')
    }
    if (e.key === 'Escape') {
      focusElemnt('show-btn')
    }
  }

  const InsideRowContent = ({ item, index }) => {
    const [show, setShow] = useState(false)
    //this function for  total
    const handleCalculation = (list, name) => {
      let total = 0
      for (let i in list) {
        total = total + Number(list[i][name])
      }
      return total.toLocaleString('en-IN')
    }

    const handleTotalCalculation = (list) => {
      let frieght = list.ConsignmentData.map((item) => item?.Freight).reduce((partialSum, a) => partialSum + a, 0)
      let total = frieght + list.AllCartage + list.AllHamali + list.OtherCharge + list.Valuation + list.GST
      return total.toLocaleString('en-IN')
    }

    return (
      <>
        <TableRow key={index}>
          <TableCell className="checkbox-ctrl">
            <input type="checkbox" id={`checkbox_${index}`} onChange={(e) => onChange(e, index, item.BookingID)} checked={item.checked} onKeyDown={(e) => addRemoveKeydown(e, index)} />
          </TableCell>
          <TableCell style={{whiteSpace:'nowrap'}}>
            {item.LRNO}
          </TableCell>
          <TableCell style={{paddingLeft:'10px'}}>
            <span style={{ fontSize: '13px' }} title={item.ManualLRNo}>
              {item.ManualLRNo}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.BookingDate}>
              {moment(item.BookingDate).format('DD MMM YYYY  LT')}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.SubType}>
              {item.ConsignmentData.length === 1 ? item.SubType : 'Multi'}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.PaymentType} className={activeClasstwo(item.PaymentType)}>
              {getPaymentTypeNameAll(item.PaymentType,UseToPayAsCOD)}
            </span>
          </TableCell>
          <TableCell style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '13px', paddingRight: '30px' }} title={item.Quantity}>
              {item.Quantity}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.Sender}>
              {item.Sender}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.RecName}>
              {item.RecName}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.FromCity}>
              {item.FromCity}
            </span>
          </TableCell>
          <TableCell>
            <span style={{ fontSize: '13px' }} title={item.ToCity}>
              {item.ToCity}
            </span>
          </TableCell>
          <TableCell style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '13px', paddingRight: '50px' }} title={item.NetAmount}>
              {/* {item.NetAmount} */}
              {Number(item.NetAmount).toLocaleString('en-IN')}
            </span>
          </TableCell>
          <TableCell className="iconCell" style={{ textAlign: 'right', display: 'flex', justifyContent: 'right', alignItems: 'end' }}>
            <span title={item.Comment}>{item.Comment}</span>
            <span
              onClick={() => {
                setShow(!show)
              }}
            >
              {show ? <RemoveCircleIcon id="iconBox" className="icon2" /> : <AddCircleIcon id="iconBox" className="icon2" />}
            </span>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell colSpan={14} style={{ padding: '0' }}>
            <div
              className="tabelAccordionWrapper"
              style={{
                maxHeight: '110px',
                overflowY: 'scroll',
              }}
            >
              <Table className="table1 table-branch sub-table" size="small" aria-label="a dense table">
                <TableBody className="filter-data-row">
                  {show && (
                    <>
                      <TableRow key={index} style={{ background: '#E5D6CF' }}>
                        <TableCell className="checkbox-ctrl" style={{ background: '#E5D6CF' }}></TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold' }} title={'ConsignmentSubType'}>
                            Consign Type
                          </span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Description</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Unit</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Goods Value</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Weight</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Rate</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Frieght</span>
                        </TableCell>

                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Cartage</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Hamali</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Other</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>{DefaultCurrencyID === 2 ? 'Insurance' : 'Valuation'}</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>GST</span>
                        </TableCell>
                        <TableCell>
                          <span style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'right' }}>Total</span>
                        </TableCell>
                      </TableRow>

                      {item.ConsignmentData.map((val, i) => {
                        return (
                          <TableRow key={'@@@wsss' + i} style={{ background: '#FBEDE7' }}>
                            <TableCell className="checkbox-ctrl" style={{ background: '#FBEDE7' }}></TableCell>
                            <TableCell>
                              <span style={{ fontSize: '10px' }} title={val.ConsignmentSubType}>
                                {val.ConsignmentSubType}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span style={{ fontSize: '10px' }} title={val.Description}>
                                {val.Description}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={val.Quantity}>
                                {val.Quantity}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={val.GoodsValue}>
                                {val.GoodsValue}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={val.ActualWeight}>
                                {val.ActualWeight}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={val.Rate}>
                                {val.Rate}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={val.Freight}>
                                {/* {val.Freight} */}
                                {Number(val.Freight).toLocaleString('en-IN')}
                              </span>
                            </TableCell>

                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={item.AllCartage}>
                                {/* {item.AllCartage} */}
                                {item.ConsignmentData.length > 1 ? 0 : item.AllCartage}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={item.AllHamali}>
                                {/* {item.AllHamali} */}
                                {item.ConsignmentData.length > 1 ? 0 : item.AllHamali}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={item.OtherCharge}>
                                {item.ConsignmentData.length > 1 ? 0 : item.OtherCharge}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={item.Valuation}>
                                {/* {item.Valuation} */}
                                {item.ConsignmentData.length > 1 ? 0 : item.Valuation}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={Number(item.GST).toLocaleString('en-IN')}>
                                {item.ConsignmentData.length > 1 ? 0 : Number(item.GST).toLocaleString('en-IN')}
                              </span>
                            </TableCell>
                            <TableCell style={{ textAlign: 'right' }}>
                              <span style={{ fontSize: '10px' }} title={item.Valuation}>
                                {item.ConsignmentData.length > 1 ? 0 : handleTotalCalculation(item)}
                              </span>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                      {item.ConsignmentData.length > 1 ? (
                        <TableRow style={{ background: '#e9d5cf' }}>
                          <TableCell className="checkbox-ctrl" style={{ background: '#e9d5cf' }}></TableCell>
                          <TableCell>
                            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Grand Total</span>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}></span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>
                              {handleCalculation(item.ConsignmentData, 'Quantity')}
                            </span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>
                              {handleCalculation(item.ConsignmentData, 'GoodsValue')}
                            </span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>
                              {handleCalculation(item.ConsignmentData, 'ActualWeight')}
                            </span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{handleCalculation(item.ConsignmentData, 'Rate')}</span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>
                              {handleCalculation(item.ConsignmentData, 'Freight')}
                            </span>
                          </TableCell>

                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', textAlign: 'right' }}>{item.AllCartage}</span>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', textAlign: 'right' }}>{item.AllHamali}</span>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', textAlign: 'right' }}>{item.OtherCharge}</span>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', textAlign: 'right' }}>{item.Valuation}</span>
                          </TableCell>
                          <TableCell>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', textAlign: 'right' }}>
                              {Number(item.GST).toLocaleString('en-IN')}
                            </span>
                          </TableCell>
                          <TableCell style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>{handleTotalCalculation(item)}</span>
                          </TableCell>
                        </TableRow>
                      ) : (
                        ''
                      )}
                    </>
                  )}
                </TableBody>
              </Table>
            </div>
          </TableCell>
        </TableRow>
      </>
    )
  }

  //All Functionality of pagination  start
  const handleChangePage = (event, newPage) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }
  function TablePaginationActions(props) {
    const theme = useTheme()
    const { count, page, rowsPerPage, onPageChange } = props
    const handleFirstPageButtonClick = (event) => {
      onPageChange(event, 0)
      setState({ ...state, startIndex: 0, lastIndex: pageSize })
    }

    const handleBackButtonClick = (event) => {
      onPageChange(event, page - 1)
      setState({ ...state, startIndex: startIndex - pageSize, lastIndex: startIndex })
    }
    const handleNextButtonClick = (event) => {
      onPageChange(event, page + 1)
      if (listData?.Table?.length >= lastIndex + pageSize) {
        setState({ ...state, startIndex: lastIndex, lastIndex: lastIndex + pageSize })
      } else {
        setState({ ...state, startIndex: lastIndex, lastIndex: listData?.Table?.length + 1 })
      }
    }

    const handleLastPageButtonClick = (event) => {
      onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1))
      const div = listData?.Table?.length % pageSize
      if (div == 0) {
        const index = listData?.Table?.length - pageSize
        setState({ ...state, startIndex: index, lastIndex: listData?.Table?.length + 1 })
      } else {
        const index = listData?.Table?.length - (listData?.Table?.length % pageSize)
        setState({ ...state, startIndex: index, lastIndex: listData?.Table?.length + 1 })
      }
    }

    return (
      // <></>
      <Box sx={{ flexShrink: 0, ml: 2.5 }}>
        <IconButton
          onClick={handleFirstPageButtonClick}
          disabled={page === 0}
          aria-label="first page"
          style={{ padding: '0px', margin: '0px' }}
        >
          {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
        </IconButton>
        <IconButton
          onClick={handleBackButtonClick}
          disabled={page === 0}
          style={{ padding: '0px', margin: '0px' }}
          aria-label="previous page"
        >
          {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
        </IconButton>
        <IconButton
          onClick={handleNextButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          style={{ padding: '0px', margin: '0px' }}
          aria-label="next page"
        >
          {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
        </IconButton>
        <IconButton
          onClick={handleLastPageButtonClick}
          disabled={page >= Math.ceil(count / rowsPerPage) - 1}
          style={{ padding: '0px', margin: '0px' }}
          aria-label="last page"
        >
          {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
        </IconButton>
      </Box>
    )
  }

  TablePaginationActions.propTypes = {
    count: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
    page: PropTypes.number.isRequired,
    rowsPerPage: PropTypes.number.isRequired,
  }
  //All Functionality of pagination end

  let repeatdata = [
    { id: 0, name: 'contains', colName: 'LRNO' },
    { id: 1, name: 'contains', colName: 'ManualLRNo' },
    { id: 2, name: 'contains', colName: 'BookingDate' },
    { id: 3, name: 'contains', colName: 'SubType' },
    { id: 4, name: 'contains', colName: 'PaymentTypeDet' },
    { id: 5, name: 'contains', colName: 'Quantity' },
    { id: 6, name: 'contains', colName: 'Sender' },
    { id: 7, name: 'contains', colName: 'RecName' },
    { id: 8, name: 'contains', colName: 'FromCity' },
    { id: 9, name: 'contains', colName: 'ToCity' },
    { id: 10, name: 'contains', colName: 'NetAmount' },
  ]
  const handleChangeContain = (id, name) => {
    var userInput = document.getElementsByName('searchInput')[id].value
    var count = 0
    const lData = []
    const data = ListData
    if (userInput !== '') {
      var regex = new RegExp(userInput.trim().replace(/\\/g, "\\\\"), 'i')
      {
        data.map((val) => {
          if ((val[name] != null ? val[name].toString() : '').search(regex) !== -1) {
            const x = {
              ActualWeight: val.ActualWeight,
              AllCartage: val.AllCartage,
              AllHamali: val.AllHamali,
              BookingDate: val.BookingDate,
              BookingID: val.BookingID,
              ConsignmentData: val.ConsignmentData,
              Comments: val.Comments,
              Description: val.Description,
              DescriptionDet: val.DescriptionDet,
              DestinationBranchID: val.DestinationBranchID,
              DestinationBranchName: val.DestinationBranchName,
              Freight: val.Freight,
              FromCity: val.FromCity,
              GST: val.GST,
              GoodsValue: val.GoodsValue,
              ItemCount: val.ItemCount,
              ItemList: val.ItemList,
              LRNO: val.LRNO,
              ManualLRNo: val.ManualLRNo,
              NetAmount: val.NetAmount,
              OtherCharge: val.OtherCharge,
              PARCEL: val.PARCEL,
              PaymentType: val.PaymentType,
              Quantity: val.Quantity,
              Rate: val.Rate,
              RecName: val.RecName,
              RecAddress: val.RecAddress,
              RecMobileNo: val.RecMobileNo,
              ReceiverEmailID: val.ReceiverEmailID,
              ReceiverGSTN: val.ReceiverGSTN,
              Sender: val.Sender,
              SenderAddress: val.SenderAddress,
              SenderEmailID: val.SenderEmailID,
              SenderGSTN: val.SenderGSTN,
              SenderIDProofImageURL: val.SenderIDProofImageURL,
              SenderImageURL: val.SenderImageURL,
              SenderMobileNo: val.SenderMobileNo,
              SubType: val.SubType,
              ToCity: val.ToCity,
              Valuation: val.Valuation,
              VoucherNo: val.VoucherNo,
              checked: val.checked,
            }
            lData.push(x)
            count++
          }
        })
      }
      setFiltered(lData)
      lData.forEach((filterItem) => {
        if (filterItem.isChecked) {
          const correspondingItem = ListData.find((listItem) => listItem.BookingID === filterItem.BookingID)
          if (correspondingItem) {
            correspondingItem.checked = true // or whatever value you need
          }
          setListData(correspondingItem)
        }
      })
      setSearchStatus(true)
    } else {
      setFiltered([])
      setSearchStatus(false)
    }
  }
  const dataSource = searchStatus ? filtered : ListData;
  const sortedData =
    [HANS_COMPANY_ID,L_K_TRAVELS,GUJRAT_COMPANY_ID].includes(loginData.intCompanyID)
      ? [...(dataSource || [])].sort((a, b) =>
        (a.LRNO || "").localeCompare(b.LRNO || "", undefined, { numeric: true, sensitivity: "base" })
      )
      : dataSource;
  const visibleBookingIds = (sortedData || []).map((item) => item.BookingID)
  const availableRowsSelectedCount = (sortedData || []).filter((item) => item.checked).length
  const showSelectAllCheckbox = (sortedData || []).length > 1
  const areAllVisibleSelected = showSelectAllCheckbox && availableRowsSelectedCount === (sortedData || []).length
  const areSomeVisibleSelected = availableRowsSelectedCount > 0 && !areAllVisibleSelected

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = areSomeVisibleSelected
    }
  }, [areSomeVisibleSelected])

  const handleToggleVisibleRows = (e) => {
    const shouldSelect = e.target.checked
    const visibleBookingIdSet = new Set(visibleBookingIds)

    setListData((prev) =>
      prev?.map((item) =>
        visibleBookingIdSet.has(item.BookingID) ? { ...item, checked: shouldSelect } : item
      ) || []
    )
    setFiltered((prev) =>
      prev?.map((item) =>
        visibleBookingIdSet.has(item.BookingID) ? { ...item, checked: shouldSelect } : item
      ) || []
    )

    if (shouldSelect) {
      const mergedSelection = [...(selectedData || [])]
      const rowsToSelect = sortedData || []
      rowsToSelect.forEach((item) => {
        if (!mergedSelection.some((selectedItem) => selectedItem.BookingID === item.BookingID)) {
          mergedSelection.push({ ...item, checked: true })
        }
      })
      setSelectedData(mergedSelection)
      return
    }

    setSelectedData((selectedData || []).filter((item) => !visibleBookingIdSet.has(item.BookingID)))
  }

  return (
    <Stack sx={{ maxHeight: 300, minHeight: 260, minWidth: 650, margin: 1, marginRight: 3, marginLeft: 3 }}>
      {editDispatch == true ? (
        <TableContainer className="lr-popup-table lrModel" component={Paper}>
          <Table style={{}} className="table1 table-branch" size="small" aria-label="a dense table" id="showlisttable">
            <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
              <TableRow style={{ background: '#DAEDFE' }}>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px 10px 25px', fontWeight: 'bold' }}>Select</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>LR/Way Bill No.</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>VehicleNo</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Booking Date</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Consign Type</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Payment Type</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px 10px 40px', fontWeight: 'bold', paddingLeft: '20px' }}>
                  Units
                </TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Sender</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Receiver</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>From City</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>To City</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold', textAlign: 'right', paddingRight: '50px' }}>
                  Amount
                </TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold', textAlign: 'right', paddingRight: '30px' }}>
                  Activity
                </TableCell>
                {/* <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}></TableCell> */}
              </TableRow>
            </TableHead>

            <TableBody className="filter-data-row">
              <TableRow>
                <TableCell className="checkbox-ctrl">
                  {inputCheck ? (
                    <input type="checkbox" id={`checkbox_${editDispatchData.BookingID}`} name="record" checked={true} disabled={true} />
                  ) : (
                    <input type="checkbox" id={editDispatchData.BookingID} disabled={true} />
                  )}
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.LRNO}>
                    {editDispatchData.LRNO}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.ManualLRNo}>
                    {editDispatchData.VehicleNo}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.BookingDateTime}>
                    {dateFormat(editDispatchData.BookingDateTime.split(' ')[0], 'dd-MM-yyyy')}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.DescriptionDet}>
                    {/* hii */}
                    {editDispatchData.DescriptionDet}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.PaymentTypeDet}>
                    {editDispatchData.PaymentTypeDet}
                  </span>
                </TableCell>
                <TableCell style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '10px', paddingRight: '30px' }} title={editDispatchData.Quantity}>
                    {editDispatchData.Quantity}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.Sender}>
                    {editDispatchData.Sender}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.RecName}>
                    {editDispatchData.RecName}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.FromCity}>
                    {editDispatchData.FromCity}
                  </span>
                </TableCell>
                <TableCell>
                  <span style={{ fontSize: '10px' }} title={editDispatchData.ToCity}>
                    {editDispatchData.ToCity}
                  </span>
                </TableCell>
                <TableCell style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '10px', paddingRight: '50px' }} title={editDispatchData.NetAmount}>
                    {/* {editDispatchData.NetAmount} */}
                    {Number(editDispatchData?.NetAmount || '0').toLocaleString('en-IN')}
                  </span>
                </TableCell>
                <TableCell
                  className="iconCell"
                  style={{ textAlign: 'right', display: 'flex', justifyContent: 'right', aligncancelEditDatas: 'end' }}
                >
                  {editDispatchData.Comments === '' ? (
                    ''
                  ) : (
                    <span title={editDispatchData.Comments}>
                      <InsertCommentIcon id="iconBox" className="icon2" style={{ marginRight: '10px' }} />
                    </span>
                  )}
                </TableCell>
              </TableRow>
              {/* ))} */}
            </TableBody>
            {/* ):""}
             */}
          </Table>
        </TableContainer>
      ) : (
        <TableContainer className="lr-popup-table lrModel" component={Paper}>
          <Table
            style={{ position: 'relative', zIndex: '0' }}
            className="table1 tableV2-branch"
            size="small"
            aria-label="a dense table"
            id="showlisttable"
          >
            <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
              <TableRow style={{ background: '#DAEDFE' }}>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px 10px 25px', fontWeight: 'bold' }}>Select</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>LR/Way Bill No.</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Manual LR</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Booking Date</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Consign Type</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Payment Type</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px 10px 40px', fontWeight: 'bold', paddingLeft: '20px' }}>
                  Units
                </TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Sender</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>Receiver</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>From City</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold' }}>To City</TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold', textAlign: 'right', paddingRight: '50px' }}>
                  Amount
                </TableCell>
                <TableCell style={{ fontSize: '13px', padding: '10px 0px', fontWeight: 'bold', textAlign: 'right', paddingRight: '30px' }}>
                  Activity
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="checkbox-ctrl">
                  {showSelectAllCheckbox ? (
                    <div className="filter-input" style={{ justifyContent: 'center' }}>
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        checked={areAllVisibleSelected}
                        disabled={inputCheck}
                        onChange={handleToggleVisibleRows}
                      />
                    </div>
                  ) : null}
                </TableCell>
                {repeatdata.map((item, i) => (
                  <TableCell key={i + 'wsdwew'}>
                    <div className={`filter-input ${i == 11 ? 'last-filter' : null}`}>
                      {/* <span className="field">{item.name}</span> */}
                      <input
                        className="field"
                        name="searchInput"
                        placeholder={item.name}
                        onChange={() => {
                          handleChangeContain(item.id, item.colName)
                        }}
                        style={{ width: '75px' }}
                      />
                      <FilterAltIcon />
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            {TableListData === 'Empty' ? (
              <>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={13}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          marginTop: '20px',
                          marginBottom: '20px',
                          color: 'red',
                          fontSize: '14px',
                        }}
                      >
                        <span>No results found. Please refine your search parameters and search again.</span>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </>
            ) : TableListData === 'DataLoaded' ? (
              // <TableBody className="filter-data-row">
              //   {(rowsPerPage > 0
              //     ? (searchStatus ? filtered : ListData)?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              //     : searchStatus
              //       ? filtered
              //       : ListData
              //   )?.map((item, index) => (
              //     <InsideRowContent item={item} index={index} key={index + 'ssqwq'} />
              //   ))}
              // </TableBody>
                  <TableBody className="filter-data-row">
                    {(rowsPerPage > 0
                      ? sortedData?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      : sortedData
                    )?.map((item, index) => (
                      <InsideRowContent item={item} index={index} key={index + 'ssqwq'} />
                    ))}
                  </TableBody>
            ) : (
              ''
            )}
            <TableFooter>
              <TableRow>
                <TableCell colSpan={5} style={{ fontSize: '13px', fontWeight: 'bold' }}></TableCell>
                <TableCell style={{ fontSize: '13px', fontWeight: 'bold', textAlign: 'right', paddingRight: '7px' }}>Total</TableCell>
                <TableCell style={{ fontSize: '9px', fontWeight: 'bold', textAlign: 'right', paddingRight: '63px' }}>
                  {Number(Total).toLocaleString('en-IN')}
                </TableCell>
                <TableCell colSpan={3} style={{ fontSize: '13px', fontWeight: 'bold' }}></TableCell>
                <TableCell colSpan={2} style={{ fontSize: '9px', fontWeight: 'bold', textAlign: 'right', paddingRight: '50px' }}>
                  {Number(TotalAmount).toLocaleString('en-IN')}
                </TableCell>
                <TableCell colSpan={2}></TableCell>
              </TableRow>
                {
                  ![SAINI_TRAVELS,SAFAR_EXPRESS].includes(loginData.intCompanyID) &&
                  <TableRow>
                    <TablePagination
                      rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                      // colSpan={3}
                      count={listData?.Table?.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      className="test123"
                      SelectProps={{
                        inputProps: {
                          'aria-label': 'rows per page',
                        },
                        native: true,
                      }}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      ActionsComponent={TablePaginationActions}
                    // className="table-pagination-bottom"
                    />
              </TableRow>
              }
            </TableFooter>
            {/* <TablePagination
            rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
            // colSpan={3}
            count={listData?.Table?.length}
            rowsPerPage={rowsPerPage}
            page={page}
            SelectProps={{
              inputProps: {
                'aria-label': 'rows per page',
              },
              native: true,
            }}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            ActionsComponent={TablePaginationActions}
            className="table-pagination-bottom"
          /> */}
          </Table>
        </TableContainer>
      )}
    </Stack>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = {
  updateDestCity,
  updateDestBrnch,
}
export default connect(mapStateToProps, mapDispatchToProps)(MiddleSection)
