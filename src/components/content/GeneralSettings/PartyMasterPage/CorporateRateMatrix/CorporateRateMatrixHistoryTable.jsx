import React, { useEffect } from 'react'
import { useState } from 'react'
import { Box, Checkbox, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown, faCaretUp } from '@fortawesome/free-solid-svg-icons'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import * as mdt from '../../../../common/modaltypes'
import moment from 'moment'
import { backGroundColor, sortTableData } from '../../../../common/helper'
import DemurrageChrgModal from './CorporateRateMatrixHistoryModal'
import DropDownOA from '../../../../common/dropDownOA'
import { Height } from '@mui/icons-material'
import '../../../../../css/partyMaster.scss'
import { columnDefsCorporateRateMatrixHistoryTable } from './constant'
const CorporateRateMatrixHistoryTable = (props) => {
  const { updateModal, reportData, showModal, modalType, getDemurrageChrgList } = props
  const [tableData, setTableData] = useState([
    {
      sn: "Service Type: By Bus",
      partyName: 'Consignment Type - Bag (Per KG)',
      partyId: 'Cargo Service Type - Multiple Cargo Service',
      isSubHeading: true
    },
    {
      sn: '1',
      partyName: 'Party A',
      partyId: 'P001',
      consignType: 'Type A',
      consignId: 'C001',
      srcCity: 100,
      srcCityId: 200,
      destCity: 'City B',
      destCityId: 300,
      distance: '500 KM',
      price: '20.00',
      rate: '5%',
      modifyBy: 'User1',
      modifyTime: '2024-05-01 12:00:00',
      isDataRow: true
    },
    {
      sn: '2',
      partyName: 'Party B',
      partyId: 'P002',
      consignType: 'Type B',
      consignId: 'C002',
      srcCity: 110,
      srcCityId: 210,
      destCity: 'City C',
      destCityId: 310,
      distance: '600 KM',
      price: '25.00',
      rate: '5%',
      modifyBy: 'User2',
      modifyTime: '2024-05-02 13:00:00',
      isDataRow: true
    },
    {
      sn: "Service Type: By Cargo",
      partyName: 'Consignment Type - Bag (Per KG)',
      partyId: 'Cargo Service Type - Multiple Cargo Service',
      isSubHeading: true
    },
    {
      sn: '3',
      partyName: 'Party A',
      partyId: 'P001',
      consignType: 'Type A',
      consignId: 'C001',
      srcCity: 100,
      srcCityId: 200,
      destCity: 'City B',
      destCityId: 300,
      distance: '500 KM',
      price: '20.00',
      rate: '5%',
      modifyBy: 'User1',
      modifyTime: '2024-05-01 12:00:00',
      isDataRow: true
    },
    {
      sn: '4',
      partyName: 'Party B',
      partyId: 'P002',
      consignType: 'Type B',
      consignId: 'C002',
      srcCity: 110,
      srcCityId: 210,
      destCity: 'City C',
      destCityId: 310,
      distance: '600 KM',
      price: '25.00',
      rate: '5%',
      modifyBy: 'User2',
      modifyTime: '2024-05-02 13:00:00',
      isDataRow: true
    },

  ])
  const [editableData, setEditableData] = useState()
  const updateDemurrageChrgModal = () => {
    const propsData = {
      isUpdate: true,
      headText: 'Update Demurrage Charge',
      existingData: editableData,
    }
    return <DemurrageChrgModal propsData={propsData} getDemurrageChrgList={getDemurrageChrgList} />
  }
  const handleSearchData = (event, index) => {
    let filterData
    if (index === 1) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.ChargeTypeDesc.toLowerCase().includes(event.target.value.toLowerCase())
      )
    } else if (index === 2) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.SubType.toLowerCase().includes(event.target.value.toLowerCase())
      )
    } else if (index === 3) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.PaymentType.toLowerCase().includes(event.target.value.toLowerCase())
      )
    } else if (index === 4) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.IsFixed.toLowerCase().includes(event.target.value.toLowerCase())
      )
    } else if (index === 5) {
      filterData = reportData.filter((val) => event.target.value === '' || val.AfterDays.toString().includes(event.target.value.toString()))
    } else if (index === 6) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.DemurrageCharge.toString().includes(event.target.value.toString())
      )
    } else if (index === 7) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.IsMaxDemurrageChg.toLowerCase().includes(event.target.value.toLowerCase())
      )
    } else if (index === 8) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.MaxDemurrageChg.toString().includes(event.target.value.toString())
      )
    } else if (index === 9) {
      filterData = reportData.filter(
        (val) => event.target.value === '' || val.ModifiedUser.toLowerCase().includes(event.target.value.toLowerCase())
      )
    }

    setTableData(filterData)
  }
  const InsideRowContent = ({ item, index, fontVal }) => {
    return (
      <>
        {item.isSubHeading ? (
          <>
            <TableRow>
              <>
                <TableCell
                  className="reportTD"
                  colSpan={5}
                  style={{ background: '#F5FAFE', fontSize: fontVal, fontWeight: '700', textAlign: 'left' }}
                >
                  {item.sn}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={5}
                  style={{ background: '#F5FAFE', fontSize: fontVal, fontWeight: '700', textAlign: 'left' }}
                >
                  {item.partyName}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={4}
                  style={{ background: '#F5FAFE', fontSize: fontVal, fontWeight: '700', textAlign: 'right' }}
                >
                  {item.partyId}
                </TableCell>
              </>
            </TableRow>
          </>
        ) : item.isDataRow && (
          <>
            <TableRow>
              <>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.sn}
                  {/* {index + 1} */}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.partyName}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.partyId}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.consignType}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.consignId}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.srcCity}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.srcCityId}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.destCity}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.destCityId}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.distance}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.price}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'right' }}
                >
                  {item.rate}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.modifyBy}
                </TableCell>
                <TableCell
                  className="reportTD"
                  colSpan={1}
                  style={{ background: 'F5FAFE', fontSize: fontVal, fontWeight: '500', textAlign: 'left' }}
                >
                  {item.modifyTime}
                </TableCell>
              </>
            </TableRow>
          </>
        )
        }
      </>
    )
  }
  return (
    <>
      <TableContainer className='scrollBlue' component={Paper} sx={{
        marginBottom: "5px", border: '1px solid #ddd'
      }} >
        <Table id="table-to-xls1" stickyHeader size="small" aria-label="a dense table"
          sx={{
            '& .MuiTableCell-root': {
              padding: '6px 8px !important',
            },
          }}
        >
          {/* //excel header */}
          {/* <TableHead style={{ display: 'none', fontWeight: 'bold' }}>
                  <TableRow style={{ fontSize: '28px', fontWeight: '500', textAlign: 'left' }}>
                    <TableCell className="reportTD" colSpan={Math.floor(columnSummaryDefsForExcel.length / 2)} style={{ textAlign: 'left' }}>
                      Report For: Booking Report - Franchise To Own
                    </TableCell>
                    <TableCell className="reportTD" colSpan={columnSummaryDefsForExcel.length-Math.floor(columnSummaryDefsForExcel.length / 2)} style={{ textAlign: 'right',fontSize:'28px' }}>
                      Company Name : {loginData.strCompanyName}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={columnSummaryDefsForExcel.length}></TableCell>
                  </TableRow>
                  <TableRow >
                    {filterHeaderForFranchiseeToOwn.map((val, index) => {
                      return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                        colSpan={index !== 2 ? Math.floor(columnSummaryDefsForExcel.length / 6) : columnSummaryDefsForExcel.length - (Math.floor(columnSummaryDefsForExcel.length / 6) * 5)}
                      >{val.headerName}</TableCell>
                    })}
                  </TableRow>
                  <TableRow >
                    {filterHeaderForFranchiseeToOwn.map((val, index) => {
                      return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefsForExcel.length / 6) : columnSummaryDefsForExcel.length - (Math.floor(columnSummaryDefsForExcel.length / 6) * 5)}>{filterData[val.dataKey]}</TableCell>
                    })}
                  </TableRow>
                  <TableRow >
                    {filterHeaderForFranchiseeToOwn1.map((val, index) => {
                      return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefsForExcel.length / 6) : columnSummaryDefsForExcel.length - (Math.floor(columnSummaryDefsForExcel.length / 6) * 5)}>{val.headerName}</TableCell>
                    })}

                  </TableRow>
                  <TableRow >
                    {filterHeaderForFranchiseeToOwn1.map((val, index) => {
                      return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefsForExcel.length / 6) : columnSummaryDefsForExcel.length - (Math.floor(columnSummaryDefsForExcel.length / 6) * 5)}>{filterData[val.dataKey]}</TableCell>
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={columnSummaryDefsForExcel.length}></TableCell>
                  </TableRow>
                </TableHead> */}
          <TableHead style={{ position: `sticky`, top: `0`, zIndex: 2 }}>
            <TableRow >
              {columnDefsCorporateRateMatrixHistoryTable?.map((col, index) => (
                <TableCell
                  key={`THR-${index}`}
                  sx={{
                    ...col.headerSx,
                    height: "44px",
                    color: '#000000',
                    fontSize: '12px',
                    fontWeight: '600',
                    // whiteSpace: 'pre',
                    padding: '4px 12px 4px 12px',
                    // lineHeight: 1.3
                    backgroundColor: '#DAEDFE',
                  }}
                  style={{ background: '#DAEDFE' }}//for excel header
                >
                  {col.headerName}
                </TableCell>))}
            </TableRow>
          </TableHead>
          {tableData?.length < 1 ? (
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
                        fontSize: '12px',
                        lineheight: '16px',
                        letterspacing: '0.24px',
                      }}
                    >
                      <span>No results found. Please refine your search parameters and search again.</span>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </>
          ) : tableData?.length >= 1 ? (
            <TableBody
              // className="filter-data-row"
              style={{
                textAlign: 'center',
                fontSize: '12px',
                lineheight: '16px',
                letterspacing: '0.24px',
                fontWeight: '500',
                marginLeft: '5px',
              }}
            >
              {tableData?.map((item, index) => (
                <InsideRowContent item={item} index={index} key={index} fontVal={'12px'} />
              ))}
            </TableBody>
          ) : (
            ''
          )}
        </Table>
      </TableContainer>
      {showModal && mdt.updateDemurrageChrgModal === modalType ? updateDemurrageChrgModal() : null}
    </>
  )
}

export default CorporateRateMatrixHistoryTable
