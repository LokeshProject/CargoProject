import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, useTheme } from '@mui/material'
import React from 'react'
import { backGroundColor } from '../../../../common/helper'

const LRWiseDetailedTable = (props) => {
    const { reportData, tableRef, columnSummaryDefs, style, filterData, loginData, matchFields, selectedFields ,UseFormattedLRinReports} = props
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <TableContainer ref={tableRef} className='scroll' component={Paper} sx={{
            ...style,
            maxHeight: '50vh', marginBottom: "5px",
        }} >
            <Table sx={{ minWidth: '1400px' }} stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        <TableCell style={{
                            minHeight: '36px',
                            backgroundColor: '#BFE1FF',
                            color: '#454646',
                            fontSize: '12px',
                            fontWeight: '700',
                            textAlign: 'left',
                        }}
                            colSpan={columnSummaryDefs.length}
                        >
                            Non Movement Report - LR Wise Detailed Status
                        </TableCell>
                    </TableRow>
                    <TableRow sx={{ verticalAlign: 'top' }}>
                        {columnSummaryDefs.map((col, index) => (
                            <TableCell
                                key={`THR-${index}`}
                                style={{
                                    ...col.headerSx,
                                    minHeight: '36px',
                                    backgroundColor: tableHeaderColor?.isHeadingColor,
                                    color: '#444',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap',
                                    whiteSpace: 'pre-line'
                                }}
                            >
                                {col.header}
                            </TableCell>))}
                    </TableRow>
                </TableHead>
                <TableBody sx={{ overflow: 'scroll', height: '100%' }}>
                    {reportData.length > 0 && reportData.map((row, index) => {
                        return row.isRowData ?
                            <TableRow key={`DR-${index}`} sx={{ verticalAlign: 'top' }}>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '30px', }}>{row.srNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', minWidth: '130px', maxWidth: '130px' }}>
                                    <Tooltip title={UseFormattedLRinReports===2?row.FormattedLRNO:row.FullLRNo} placement="top-start">
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#157AFF', textDecorationLine: "underline", display: 'block', fontWeight: '600' }}>
                                            {UseFormattedLRinReports===2?row.FormattedLRNO:row.FullLRNo}&nbsp;
                                        </span>
                                    </Tooltip>
                                    <span>{row.ManualLRNo}&nbsp;</span>
                                </TableCell>
                                {
                                    UseFormattedLRinReports === 3 &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', minWidth: '100px' }}>
                                        <span>{row.FormattedLRNO}</span>
                                    </TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', minWidth: '100px' }}>
                                    <span style={{ display: 'block' }}>{row.BookingDate}</span>
                                    <span style={{ display: 'block' }}>{row.BookingTime}</span>
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '130px' }}>
                                    <Tooltip title={row.BookingBranch} placement="top-start">
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.BookingBranch}</span>
                                    </Tooltip>
                                    <Tooltip title={row.DestinationBranch} placement="top-start">
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.DestinationBranch}</span>
                                    </Tooltip>
                                </TableCell>
                                {selectedFields.hasOwnProperty('Sender') &&

                                    <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '130px' }}>
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.Sender}</span>
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.SenderContactNo}</span>
                                    </TableCell>
                                }
                                {selectedFields.hasOwnProperty('Receiver') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '130px' }}>
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.Receiver}</span>
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.ReceiverContactNo}</span>
                                    </TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '130px' }}>
                                    <Tooltip title={row.CurrentCity} placement="top-start">
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.CurrentCity}</span>
                                    </Tooltip>
                                    <Tooltip title={row.CurrentBranch} placement="top-start">
                                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{row.CurrentBranch}</span>
                                    </Tooltip>
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', maxWidth: '200px', whiteSpace: 'nowrap' }}>
                                    <span
                                        style={{
                                            backgroundColor: backGroundColor[row.LastStatus],
                                            padding: '2px 6px 1px 6px',
                                            whiteSpace: 'nowrap',
                                            display: 'inline-flex',
                                            borderRadius: '10px',
                                            fontWeight: '500',
                                        }}
                                    >{row.LastStatus}</span>
                                    <span style={{ display: 'block', paddingLeft: '6px' }}>{row.DaysInterval}</span>
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', minWidth: '100px' }}>
                                    <span>{row.LastTransactionTime}</span>
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '110px', paddingTop: '12px' }}>{row.BookedByUser}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '110px', paddingTop: '12px' }}>{row.NOP}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.Freight}</TableCell>
                                {selectedFields.hasOwnProperty('DocumentCharges') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.DocumentCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('CartageAmount') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.CartageAmount}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('HamaliCharges') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.HamaliCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('OperatorHamaliChg') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.OperatorHamaliChg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('Valuation') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.Valuation}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('OtherCharges') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.OtherCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('ServiceTaxAmount') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px' }}>{row.ServiceTaxAmount}</TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '12px', width: '50px', paddingTop: '12px', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: "77px", fontSize: '12px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={index1 !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3}>{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                :row.isHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, position: 'sticky', top: "77px", fontSize: '12px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={obj.colSpan}>{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                    :row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }} colSpan={Object.keys(matchFields).length+1}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.NOP}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Freight}</TableCell>
                                        {selectedFields.hasOwnProperty('DocumentCharges') &&

                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DocumentCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('CartageAmount') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.CartageAmount}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('HamaliCharges') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.HamaliCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('OperatorHamaliChg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.OperatorHamaliChg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('Valuation') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Valuation}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('OtherCharges') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.OtherCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('ServiceTaxAmount') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ServiceTaxAmount}</TableCell>
                                        }
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '12px', fontWeight: 'bold', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                                    </TableRow>
                                    : row.isNoData ?
                                        <TableRow>
                                            <TableCell colSpan={row.colSpan} align='center' style={{ minHeight: '36px', fontSize: '12px', fontWeight: 'bold' }}>{row.caption}</TableCell>
                                        </TableRow> : null
                    })}
                </TableBody>
            </Table >

        </TableContainer >
    )
}

export default LRWiseDetailedTable