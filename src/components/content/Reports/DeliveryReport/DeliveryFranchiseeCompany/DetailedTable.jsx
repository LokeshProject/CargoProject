import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'
import TableCellTooltip from '../../../../common/TableCellTooltip'
import CustomTooltip from '../../../../common/CustomTooltip'

const DetailedTable = ({ tableData, columnDefs, selectedFields, matchFields, allowFormatLR }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer component={Paper} className='scrollBlue' style={{ maxHeight: '55vh' }} >
            <Table stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        <TableCell colSpan={columnDefs.length} sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '12px', fontWeight: '600', color: '#444' }}>Delivery Report</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody >
                    {tableData.length > 0 && tableData.map((row, index) => {
                        return row.isHeading ?
                            <TableRow>
                                {columnDefs.map((col) =>
                                    <TableCell sx={{ ...col.headerSx, whiteSpace: 'pre-line', verticalAlign: 'top', position: 'sticky', top: '60px', minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '12px', fontWeight: '600', color: '#444' }}>{col.header}</TableCell>
                                )}
                            </TableRow>
                            : row.isRowData ? <TableRow key={`TR-${index}`} sx={{ verticalAlign: 'top' }}>
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.srNo}</TableCell>
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', fontWeight: '500', maxWidth: '140px' }}>
                                    <CustomTooltip title={row?.LRNO} data={row?.LRNO} placement={'bottom-start'} />
                                    <span>{row?.ManLR}</span>
                                </TableCell>
                                {allowFormatLR === 3 && <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', fontWeight: '500', maxWidth: '140px' }}>
                                    {row?.FormattedLRNO}
                                </TableCell>}
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', fontWeight: '500', minWidth: '100px', whiteSpace: 'pre-line' }}>
                                    {row?.DelDate}
                                </TableCell>

                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                    <CustomTooltip title={row?.SrcCity} data={row?.SrcCity} placement={'bottom-start'} />
                                    <CustomTooltip title={row?.SrcBr} data={row?.SrcBr} placement={'bottom-start'} />
                                </TableCell>
                                {selectedFields.hasOwnProperty('DispByCity') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                        <CustomTooltip title={row?.DispByCity} data={row?.DispByCity} placement={'bottom-start'} />
                                        <CustomTooltip title={row?.DispByBr} data={row?.DispByBr} placement={'bottom-start'} />
                                    </TableCell>
                                }
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                    <CustomTooltip title={row?.SndrName} data={row?.SndrName} placement={'bottom-start'} />
                                    <CustomTooltip title={row?.SndrNo} data={row?.SndrNo} placement={'bottom-start'} />
                                </TableCell>
                                {selectedFields.hasOwnProperty('SndrGSTIN') &&

                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                        <CustomTooltip title={row?.SndrGSTIN} data={row?.SndrGSTIN} placement={'bottom-start'} />
                                        <CustomTooltip title={row?.SndrEmail} data={row?.SndrEmail} placement={'bottom-start'} />
                                    </TableCell>
                                }
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                    <CustomTooltip title={row?.RcvrName} data={row?.RcvrName} placement={'bottom-start'} />
                                    <CustomTooltip title={row?.RcvrNo} data={row?.RcvrNo} placement={'bottom-start'} />
                                </TableCell>
                                {selectedFields.hasOwnProperty('RcvrGSTIN') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px', fontWeight: '500' }}>
                                        <CustomTooltip title={row?.RcvrGSTIN} data={row?.RcvrGSTIN} placement={'bottom-start'} />
                                        <CustomTooltip title={row?.RcvrEmail} data={row?.RcvrEmail} placement={'bottom-start'} />
                                    </TableCell>
                                }
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'left', color: '#444', minWidth: '100px', maxWidth: '100px', fontWeight: '500' }}>
                                    <CustomTooltip title={row?.DelItem} data={row?.DelItem} placement={'bottom-start'} />
                                    <CustomTooltip title={row?.Item} data={row?.Item} placement={'bottom-start'} />
                                </TableCell>

                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.ItemUnits}</TableCell>
                                {selectedFields.hasOwnProperty('FrtChrg') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.FrtChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('KMFrtChrg') &&

                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.KMFrtChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('BkgOthChrg') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.BkgOthChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelCart') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelCart}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelHam') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelHam}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('ExtHam') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.ExtHam}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DemChrg') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DemChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelGST') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelGST}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelDisc') &&
                                    <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#444', fontWeight: '500' }}>{row.DelDisc}</TableCell>
                                }
                                <TableCell sx={{ minHeight: '36px', fontSize: '12px', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmt}</TableCell>
                            </TableRow> : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: '30px', fontSize: '12px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={index1 === 2 ? columnDefs.length - Math.floor(columnDefs.length / 3) * 2 : Math.floor(columnDefs.length / 3)}>{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow> : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }} colSpan={Object.keys(matchFields).length}>{row.caption}</TableCell>
                                        <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                                        {selectedFields.hasOwnProperty('FrtChrg') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.FrtChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('KMFrtChrg') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.KMFrtChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('BkgOthChrg') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.BkgOthChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelCart') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelHam') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('ExtHam') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ExtHam}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DemChrg') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DemChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelGST') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelDisc') &&
                                            <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                                        }
                                        <TableCell sx={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: '700', textAlign: 'right', color: '#0086FF' }}>{row.NetAmt}</TableCell>
                                    </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default DetailedTable