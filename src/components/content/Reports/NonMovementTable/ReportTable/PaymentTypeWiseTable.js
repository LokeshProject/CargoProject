import React from 'react'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, useTheme } from '@mui/material'

const PaymentTypeWiseTable = (props) => {
    const { reportData, columnSummaryDefs, style} = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scroll' sx={{
            ...style,
            maxHeight: '50vh', marginBottom: "5px",
        }}>
            <Table sx={{ minWidth: '100%' }} stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        {columnSummaryDefs.map((col) =>
                            <TableCell style={{ ...col.headerSx, minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '12px', fontWeight: '600', color: '#444' }}>{col.headerName}</TableCell>
                        )}
                    </TableRow>
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {reportData.length > 0 && reportData.map((row, index) => {
                        return row.isRowData ?
                            <TableRow key={`DR-${index}`}>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '20px' }}>{row.sNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', minWidth: '100px' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '100px' }}>{row.TotalLRCount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '80px' }}>{row.TotalNOP}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '80px' }}>{row.TotalFreight}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '100px' }}>{row.TotalDocumentCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '80px' }}>{row.TotalCartageAmount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '80px' }}>{row.TotalHamaliCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '120px' }}>{row.TotalOperatorHamaliChg}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '120px' }}>{row.TotalValuation}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '100px' }}>{row.TotalOtherCharges}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '120px' }}>{row.TotalServiceTaxAmount}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', minWidth: '80px', color: '#0086FF', fontWeight: '600' }}>{row.TotalNetAmount}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: '12px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }} colSpan={row.colSpan}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRCount}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnits}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalFreight}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalDocCharge}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalCartage}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalHamali}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalOperatorHamali}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalValuationChg}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalOtherChg}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalBookingGST}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.totalNetAmt}</TableCell>
                                    </TableRow>
                                    : row.isNoData ?
                                        <TableRow>
                                            <TableCell colSpan={row.colSpan} align='center' style={{ minHeight: '36px', fontSize: '12px', fontWeight: 'bold' }}>{row.caption}</TableCell>
                                        </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default PaymentTypeWiseTable