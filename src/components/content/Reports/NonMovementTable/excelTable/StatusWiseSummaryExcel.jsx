import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, useTheme } from '@mui/material'
import React from 'react'
import FilterTableRow from './FilterTableRow'
const StatusWiseSummaryExcel = (props) => {
    const { reportData, columnSummaryDefs, subColumnSummary, id, style, filterData, loginData } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scroll' style={{ maxHeight: '50vh', marginBottom: "5px" }} >
            <Table id={id} sx={{
                ...style,
                maxHeight: '50vh', marginBottom: "5px", display: 'none'
            }} stickyHeader size="small" aria-label="a dense table">
                <TableHead >
                    <TableRow>
                        <TableCell className="reportTD" style={{ minHeight: "36px", fontWeight: '500', textAlign: 'left' }} colSpan={8}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px' }}>Report For: Non - Movement </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ minHeight: "36px", fontWeight: '500', textAlign: 'right' }} colSpan={8}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px' }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow >
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={8}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px' }}>Collection Date: {filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear}</h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={8}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px' }}>Report View: Summary</h3>
                        </TableCell>
                    </TableRow>
                    <FilterTableRow filterData={filterData} colSpan={[4, 4, 4, 4]} />
                    <TableRow>
                        <TableCell colSpan={16}></TableCell>
                    </TableRow>
                </TableHead>
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow style={{ border: 'none' }}>
                        {columnSummaryDefs.map((col) =>
                            <TableCell colSpan={col.colSpan} style={{ ...col.headerSx, minHeight: "36px", whiteSpace: 'nowrap', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}><span style={{ borderBottom: col.borderBottom, display: 'block' }}>{col.headerName}</span></TableCell>
                        )}
                    </TableRow>
                    <TableRow style={{ border: 'none' }}>
                        {subColumnSummary.map((col) => {
                            return col.isSubColHeader ?
                                <TableCell style={{ ...col.headerSx, minHeight: "36px", padding: '0px 5px 5px 5px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}>{col.headerName}</TableCell>
                                : <TableCell style={{ ...col.headerSx, minHeight: "36px", backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600' }}></TableCell>
                        })}
                    </TableRow>
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {reportData.map((row, index) => {
                        return row.isRowData ?
                            <TableRow key={`DR-${index}`}>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '50px' }}>{row.sNo}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'left', fontSize: '24px', width: '220px' }}>{row.BookingBranch}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'left', fontSize: '24px', width: '220px' }}>{row.DestinationBranch}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'left', fontSize: '24px', width: '210px' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalLRB}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalUnitB}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalNetAmtB}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalLRD}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalUnitD}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalNetAmtD}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalLRR}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalUnitR}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalNetAmtR}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalLRDR}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalUnitDR}</TableCell>
                                <TableCell style={{ minHeight: "36px", textAlign: 'right', fontSize: '24px', width: '150px' }}>{row.totalNetAmtDR}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index) => (
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }} colSpan={row.colSpan}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRB}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnitB}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalNetAmtB}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRD}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnitD}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalNetAmtD}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRR}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnitR}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalNetAmtR}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalLRDR}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalUnitDR}</TableCell>
                                        <TableCell style={{ minHeight: "36px", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#444' }}>{row.totalNetAmtDR}</TableCell>
                                    </TableRow>
                                    : row.isNoData ?
                                        <TableRow>
                                            <TableCell colSpan={row.colSpan} align='center' style={{ minHeight: "36px", fontSize: '24px', fontWeight: 'bold' }}>{row.caption}</TableCell>
                                        </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default StatusWiseSummaryExcel