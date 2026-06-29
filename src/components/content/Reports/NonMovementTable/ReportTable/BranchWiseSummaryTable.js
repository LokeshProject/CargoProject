import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'
const BranchWiseSummaryTable = (props) => {
    const { reportData, columnSummaryDefs} = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scroll' sx={{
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
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', width: '50px' }}>{row.srNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', width: '130px' }}>{row.BookingBranch}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', width: '130px' }}>{row.DestinationBranch}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', width: '100px' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '100px' }}>{row.NOP}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '100px', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: '12px', fontWeight: 'bold', fontWeight: '700', whiteSpace: 'nowrap', textAlign: obj.align, color: '#444' }} key={`SHD-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }} colSpan={row.colSpan}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnits}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#0086FF' }}>{row.totalNetAmt}</TableCell>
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

export default BranchWiseSummaryTable