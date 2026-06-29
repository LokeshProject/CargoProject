import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'
import { summaryColumn } from './DelFranchiseeConstant'

const SummaryTable = ({ tableData,loginCountryId }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scrollBlue' style={{ maxHeight: '55vh' }} >
            <Table stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        {summaryColumn.filter(col => !(loginCountryId === 2 && col.field === 'DelGST')).map((col, index) => (
                                <TableCell
                                    key={col.field || index}
                                    sx={{...col.headerSx,minHeight: '36px',backgroundColor: tableHeaderColor?.isHeadingColor,fontSize: '12px',fontWeight: '600',color: '#444',}}
                                >
                                    {col.header}
                                </TableCell>
                            ))}
                    </TableRow>
                </TableHead>
                <TableBody >
                    {tableData.length > 0 && tableData.map((row, index) => {
                        return row.isRowData ? <TableRow key={`TR-${index}`}>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.srNo}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', fontWeight: '500' }}>{row.PaymentType}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.ItemUnits}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.FreightCharge}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.KMFreight}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.BkgOthCharge}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelCart}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelHam}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.ExtraHameli}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.Demurrage}</TableCell>
                            {loginCountryId!==2&&<TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelGST}</TableCell>}
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelDisc}</TableCell>
                            <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                        </TableRow> : row.isSubHeadingRow ?
                            <TableRow key={`SH-${index}`}>
                                {row.isSubHeadingData.map((obj, index1) => (
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: '30px', fontSize: '12px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={obj.colSpan}>{`${obj.caption}${obj.value}`}</TableCell>
                                ))}
                            </TableRow> : row.isTotalRow ?
                                <TableRow key={`TR-${index}`}>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'left', color: '#444' }} colSpan={2}>{row.caption}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.FreightCharge}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.KMFreight}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.BkgOthCharge}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ExtraHameli}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Demurrage}</TableCell>
                                    {loginCountryId!==2&&<TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>}
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                                    <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#0086FF' }}>{row.NetAmount}</TableCell>
                                </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default SummaryTable