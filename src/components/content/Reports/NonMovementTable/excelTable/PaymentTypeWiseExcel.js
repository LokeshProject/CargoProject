import React from 'react'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, useTheme } from '@mui/material'
import FilterTableRow from './FilterTableRow'

const PaymentTypeWiseExcel = (props) => {
    const { reportData, columnSummaryDefs, id, style, filterData, loginData } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scroll' sx={{
            ...style,
            maxHeight: '50vh', marginBottom: "5px", display: 'none'
        }}>
            <Table id={id} sx={{ minWidth: '100%' }} stickyHeader size="small" aria-label="a dense table">
                <TableHead >
                    <TableRow>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'left' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Report For: Non - Movement </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'right' }} colSpan={7}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow >
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Collection Date: {filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear}</h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={7}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Report View: Summary</h3>
                        </TableCell>
                    </TableRow>
                    <FilterTableRow filterData={filterData} colSpan={[3, 3, 3, 4]} />
                    <TableRow>
                        <TableCell colSpan={13}></TableCell>
                    </TableRow>
                </TableHead>
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        {columnSummaryDefs.map((col) =>
                            <TableCell style={{ ...col.headerSx, minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}>{col.headerName}</TableCell>
                        )}
                    </TableRow>
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {reportData.length > 0 && reportData.map((row, index) => {
                        return row.isRowData ?
                            <TableRow key={`DR-${index}`}>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '20px' }}>{row.sNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '100px' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '100px' }}>{row.TotalLRCount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '80px' }}>{row.TotalNOP}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '80px' }}>{row.TotalFreight}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '100px' }}>{row.TotalDocumentCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '80px' }}>{row.TotalCartageAmount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '80px' }}>{row.TotalHamaliCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '120px' }}>{row.TotalOperatorHamaliChg}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '120px' }}>{row.TotalValuation}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '100px' }}>{row.TotalOtherCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '120px' }}>{row.TotalServiceTaxAmount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', minWidth: '80px', color: '#0086FF', fontWeight: '600' }}>{row.TotalNetAmount}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }} colSpan={row.colSpan}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRCount}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnits}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalFreight}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalDocCharge}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalCartage}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalHamali}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalOperatorHamali}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalValuationChg}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalOtherChg}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalBookingGST}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.totalNetAmt}</TableCell>
                                    </TableRow>
                                    : row.isNoData ?
                                        <TableRow>
                                            <TableCell colSpan={row.colSpan} align='center' style={{ minHeight: '36px', fontSize: '24px', fontWeight: 'bold' }}>{row.caption}</TableCell>
                                        </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default PaymentTypeWiseExcel