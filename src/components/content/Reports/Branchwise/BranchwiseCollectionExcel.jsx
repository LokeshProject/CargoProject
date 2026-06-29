import React from 'react'
import { Paper, TableContainer, Table, TableHead, TableCell, useTheme, TableRow, TableBody, Tooltip, Typography } from '@mui/material'
import moment from 'moment'

const SummaryTable = (props) => {
    const { index, row, columnDefs,UseToPayAsCOD } = props;
    return row.isDataRow ?
        <TableRow key={`DR-${index}`}>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.transaction}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.PaidAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.PaidManAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.TopayAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.TopayManAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.DDDVAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.OnAccAmt).toLocaleString('en-IN')}</TableCell>
            {UseToPayAsCOD!==1&&<TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.CODAmt).toLocaleString('en-IN')}</TableCell>}
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.SelfAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.FOCAmt).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.totalAmt).toLocaleString('en-IN')}</TableCell>
        </TableRow>
        : row.isHeaderRow ?
            <TableRow key={`TH-${index}`}>
                {columnDefs.map((col, index) => (
                    <TableCell size='small' style={{ ...col.headerSx, minHeight: '36px', backgroundColor: '#daedfe', fontSize: '24px', fontWeight: 'bold', color: '#444' }} key={`tth-${col.field}${index}`}>{col.headerName}</TableCell>
                ))}
            </TableRow>
            : row.isSubHeadingRow ?
                <TableRow key={`SHRT-${index}`}>
                    {row.isSubHeadingData.map((obj, index) => (
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#f1f9ff', fontSize: '24px', fontWeight: 'bold', textAlign: obj.align, color: '#444' }} key={`SH-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                    ))}
                </TableRow>
                : row.isTotalRow ?
                    <TableRow key={`TOH-${index}`}>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }}>{row.caption}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalPaid).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalPaidManual).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalToPay).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalToPayManual).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalToPayDDDV).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalOnAccount).toLocaleString('en-IN')}</TableCell>
                        {UseToPayAsCOD!==1&&<TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalCOD).toLocaleString('en-IN')}</TableCell>}
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalSelfBooking).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalFOC).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalAmt).toLocaleString('en-IN')}</TableCell>
                    </TableRow>
                    : row.isNoData ?
                        <TableRow key={`RR-${index}`}>
                            <TableCell size='small' colSpan={row.colSpan} align='center' style={{ minHeight: '36px', fontSize: '24px' }}>{row.caption}</TableCell>
                        </TableRow>
                        : null
}
const DetailedTable = (props) => {
    const { index, row, columnDetailedBok, columnDetailedDel, columnDetailedRef } = props;
    return row.isDataRow ?
        <TableRow key={`DR-${index}`}>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{row.SNo}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.LRNO}&nbsp;</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.Date}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.SourceCity}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.DestinationCity}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.PaymentType}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.ConsignmentType}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.Quantity).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.Freight).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.OtherCharges).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.GST).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px' }}>{Number(row.NetAmount).toLocaleString('en-IN')}</TableCell>
            <TableCell size='small' style={{ minHeight: '36px', width: '600px', textAlign: 'left', fontSize: '24px' }}>{row.Remarks}</TableCell>
        </TableRow>
        : row.isHeaderRow ? row.isBooking ?
            <TableRow key={`TH-${index}`}>
                {columnDetailedBok.map((col) => (
                    <TableCell size='small' style={{ ...col.headerSx, minHeight: '36px', position: 'sticky', top: "58px", backgroundColor: '#daedfe', fontSize: '24px', fontWeight: 'bold', color: '#444' }} key={`th-${col.field}`}>{col.headerName}</TableCell>
                ))}
            </TableRow> : row.isDelivery ? <TableRow key={`TH-${index}`}>
                {columnDetailedDel.map((col) => (
                    <TableCell size='small' style={{ ...col.headerSx, minHeight: '36px', position: 'sticky', top: "58px", backgroundColor: '#daedfe', fontSize: '24px', fontWeight: 'bold', color: '#444' }} key={`th-${col.field}`}>{col.headerName}</TableCell>
                ))}
            </TableRow> : row.isRefund ? <TableRow key={`TH-${index}`}>
                {columnDetailedRef.map((col) => (
                    <TableCell size='small' style={{ ...col.headerSx, minHeight: '36px', position: 'sticky', top: "58px", backgroundColor: '#daedfe', fontSize: '24px', fontWeight: 'bold', color: '#444' }} key={`th-${col.field}`}>{col.headerName}</TableCell>
                ))}
            </TableRow> : null
            : (row.isSubHeadingRow||row.isSupHeadingRow) ?
                <TableRow key={`SHRT-${index}`}>
                    {row.isSubHeadingData.map((obj, index) => (
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#f1f9ff', position: 'sticky', top: "30px", fontSize: '24px', fontWeight: 'bold', color: '#444', textAlign: obj.align }} key={`SH-${index}`} colSpan={obj.colSpan} >{`${obj.caption}${obj.value}`}</TableCell>
                    ))}
                </TableRow>
                : row.isTotalRow ?
                    <TableRow key={`TOR-${index}`}>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444', textAlign: 'right' }} colSpan={row.colSpan}>{row.caption}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalUnits).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalFreight).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalOtherCharges).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalGST).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{Number(row.totalAmt).toLocaleString('en-IN')}</TableCell>
                        <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#eeeeee', fontSize: '24px', fontWeight: 'bold', color: '#444' }} align='right'>{''}</TableCell>
                    </TableRow>
                    : row.isNoData ?
                        <TableRow key={`RR-${index}`}>
                            <TableCell size='small' colSpan={row.colSpan} align='center' style={{ minHeight: '36px', fontSize: '24px' }}>{row.caption}</TableCell>
                        </TableRow>
                        : null
}

const BranchwiseCollectionExcel = (props) => {
    const { generatereport, loginData, filterData, filterHeader, columnSummaryDefs, columnDetailedBok, tableData, columnDetailedDel, columnDetailedRef,UseToPayAsCOD } = props
    return (
        <TableContainer component={Paper} className='scroll' style={{ maxHeight: '55vh', marginBottom: "22px", display: 'none' }} >
            <Table id="BranchwiseCollection" sx={{ width: '100%' }} stickyHeader aria-label="sticky table">
                <TableHead style={{ display: 'none' }}>
                    <TableRow>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '28px', }}>Report For: Branchwise Collection</h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={generatereport ? 5 : 7}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '28px', }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Collection Date: {moment(filterData.FromDate).format('DD-MMM-YYYY')} To {moment(filterData.ToDate).format('DD-MMM-YYYY')}</h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={generatereport ? 5 : 7}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Report View: {generatereport ? 'Summary' : 'Detailed'}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', minHeight: '36px', textAlign: 'left' }} colSpan={val.colSpan}>{val.headerName}</TableCell>
                        })}
                    </TableRow>
                    <TableRow>
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', minHeight: '36px', textAlign: 'left' }} colSpan={val.colSpan}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        <TableCell colSpan={13}></TableCell>
                    </TableRow>
                </TableHead>
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        {generatereport ? <TableCell size='small' style={{ backgroundColor: '#bfe1ff', fontSize: '24px', fontWeight: 'bold', textAlign: 'left', minHeight: '36px' }} colSpan={columnSummaryDefs.length}>Summary View ({filterData.BranchName})</TableCell>
                            : <TableCell size='small' style={{ minHeight: '36px', backgroundColor: '#bfe1ff', fontSize: '24px', fontWeight: 'bold', textAlign: 'left' }} colSpan={columnDetailedBok.length}>Detailed View (Individual Branch)</TableCell>}
                    </TableRow>
                    {tableData.length == 0 &&
                        <TableRow>
                            {tableData.length == 0 ?
                                generatereport ?
                                    columnSummaryDefs.map((col) => (
                                        <TableCell size='small' sx={{ minHeight: '36px' }} style={{ ...col.headerSx, backgroundColor: '#daedfe', color: '#444' }} key={`th-${col.field}`}>{col.headerName}</TableCell>
                                    ))
                                    :
                                    columnSummaryDefs.map((col) => (
                                        <TableCell size='small' sx={{ minHeight: '36px' }} style={{ ...col.headerSx, backgroundColor: '#daedfe', color: '#444' }} key={`th-${col.field}`}>{col.headerName}</TableCell>
                                    )) : null}
                        </TableRow>
                    }
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {tableData.length > 0 ? tableData.map((row, index) => (generatereport ? <SummaryTable UseToPayAsCOD={UseToPayAsCOD} row={row} index={index} columnDefs={columnSummaryDefs} /> : <DetailedTable row={row} index={index} columnDetailedBok={columnDetailedBok} columnDetailedDel={columnDetailedDel} columnDetailedRef={columnDetailedRef} />)) :
                        <TableRow>
                            <TableCell size='small' sx={{ minHeight: '36px' }} colSpan={generatereport ? columnSummaryDefs.length : columnDetailedBok.length} align='center'>
                                <Typography variant='body1' sx={{ fontSize: '24px', fontWeight: 'bold' }}>
                                    No Records
                                </Typography>
                            </TableCell>
                        </TableRow>
                    }
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default BranchwiseCollectionExcel