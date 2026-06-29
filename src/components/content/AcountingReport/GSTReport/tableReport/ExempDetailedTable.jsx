import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'

const ExempDetailedTable = (props) => {
    const { id, columnSummaryDefs, reportData, tableRef } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer ref={tableRef} component={Paper} className='scroll' sx={{
            maxHeight: '50vh', marginBottom: "5px",
        }}
        >
            <Table id={id} stickyHeader size="small" aria-label="a dense table">
                <TableHead>
                    <TableRow style={{ border: 'none' }}>
                        {columnSummaryDefs.map((col, index) =>
                            <TableCell key={`TH-${index}`} colSpan={col.colSpan} sx={{ ...col.headerSx, whiteSpace: 'nowrap', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '12px', fontWeight: '600',color:'#444' }}><span style={{ borderBottom: col.borderBottom, display: 'block' }}>{col.headerName}</span></TableCell>
                        )}
                    </TableRow>
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {reportData.map((row, index) => {
                        return row.isRowData ? <TableRow key={`DR-${index}`}>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.LRNo}&nbsp;</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.SenderGSTN}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ReceiverGSTN}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.RecName}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.Sender}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ReceipeintGSTIN}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ReceiverName}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.InvoiceNumber}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.Invoicedate}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.InvoiceValue}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.PlaceofSupply}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ReverseCharge}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ApplicableTaxRate}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.InvoiceType}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'left', fontSize: '12px' }}>{row.ECommGSTIN}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.Rate}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.LoadingChrg}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.SafeDlvrChrg}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.CartageChrg}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.Freight}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.TaxableValue}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.CessAmount}</TableCell>
                            <TableCell sx={{ fontWeight: '500',color:'#444', textAlign: 'right', fontSize: '12px' }}>{row.ServiceTaxAmount}</TableCell>
                        </TableRow> : row.isNoData ?
                            <TableRow>
                                <TableCell colSpan={row.colSpan} align='center' sx={{ minHeight: '36px', fontSize: '12px', fontWeight: '500' }}>{row.caption}</TableCell>
                            </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default ExempDetailedTable