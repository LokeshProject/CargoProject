import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, useTheme } from '@mui/material'
import React from 'react'
import FilterTableRow from './FilterTableRow'
import { backGroundColor } from '../../../../common/helper'

const LRWiseDetailedExcel = (props) => {
    const { reportData, columnSummaryDefs, id, style, filterData, loginData, selectedFields,UseFormattedLRinReports } = props
    const theme = useTheme()
    const { tableHeaderColor } = theme

    const mainHeader = ['srNo', 'FullLRNo', 'BookingDateTime', 'BookingBranch', 'Sender', 'Receiver', 'PaymentType', 'CurrentCity', 'LastStatus', 'LastTransactionTime']
    if (UseFormattedLRinReports === 3) {
        const lrIndex = mainHeader.indexOf('FullLRNo');
        if (lrIndex !== -1) {
            mainHeader.splice(lrIndex + 1, 0, 'FormattedLRNO');
        }
    }
    const filteredHeaders = columnSummaryDefs.filter(header => mainHeader.includes(header.field));
    const filterHeader = [
        { headerName: 'State', dataKey: "stateName" },
        { headerName: 'City', dataKey: "cityName" },
        { headerName: 'Branch', dataKey: "BranchName" },
        { headerName: 'Payment Type', dataKey: "paymentTypeName" },
    ]
    const filterHeader1 = [
        { headerName: 'Report Option', dataKey: "reportOption" },
        { headerName: 'Crossing Transaction', dataKey: "crossingTransactions" },
        { headerName: 'LR Status', dataKey: "Status" },
        { headerName: '', dataKey: "" },
    ]
    return (
        <TableContainer className='scroll' component={Paper} sx={{
            ...style,
            maxHeight: '50vh', marginBottom: "5px", display: 'none'
        }} >
            <Table id={id} sx={{ minWidth: '1400px' }} stickyHeader size="small" aria-label="a dense table">
                <TableHead >
                    <TableRow>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'left' }} colSpan={columnSummaryDefs.length / 2}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Report For: Non - Movement </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'right' }} colSpan={columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow sx={{ display: 'none' }}>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={columnSummaryDefs.length / 2}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Collection Date: {filterData.IncludeDate ? `${filterData.FromDate} to ${filterData.ToDate}` : filterData.financialYear}</h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Report View: Detailed</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                                colSpan={index !== 2 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - (Math.floor(columnSummaryDefs.length / 4) * 3)}
                            >{val.headerName}</TableCell>
                        })}

                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - (Math.floor(columnSummaryDefs.length / 4) * 3)}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - (Math.floor(columnSummaryDefs.length / 4) * 3)}>{val.headerName}</TableCell>
                        })}

                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - (Math.floor(columnSummaryDefs.length / 4) * 3)}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={20}></TableCell>
                    </TableRow>
                </TableHead>
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        <TableCell style={{
                            minHeight: '36px',
                            backgroundColor: '#BFE1FF',
                            color: '#454646',
                            fontSize: '24px',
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
                                    fontSize: '24px',
                                    fontWeight: '600',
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
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', width: '50px', }}>{row.srNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '130px' }}>
                                    {UseFormattedLRinReports === 2?row.FormattedLRNO:row.FullLRNo}&nbsp;
                                </TableCell>
                                {
                                    UseFormattedLRinReports === 3 &&
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '130px' }}>
                                    {row.FormattedLRNO}&nbsp;
                                </TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '130px' }}>
                                    {row.ManualLRNo}&nbsp;
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '100px' }}>
                                    {row.BookingDate}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '100px' }}>
                                    {row.BookingTime}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                    {row.BookingBranch}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                    {row.DestinationBranch}
                                </TableCell>
                                {selectedFields.hasOwnProperty('Sender') &&
                                    <>
                                        <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                            {row.Sender}
                                        </TableCell>
                                        <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                            {row.SenderContactNo}
                                        </TableCell>
                                    </>
                                }
                                {selectedFields.hasOwnProperty('Receiver') &&
                                    <>
                                        <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                            {row.Receiver}
                                        </TableCell>
                                        <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                            {row.ReceiverContactNo}
                                        </TableCell>
                                    </>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px' }}>{row.PaymentType}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                    {row.CurrentCity}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '130px' }}>
                                    {row.CurrentBranch}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '200px', whiteSpace: 'nowrap' }}>
                                    {row.LastStatus}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', maxWidth: '200px', whiteSpace: 'nowrap' }}>
                                    {row.DaysInterval}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'left', fontSize: '24px', minWidth: '100px' }}>
                                    <span>{row.LastTransactionTime}</span>
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.BookedByUser}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.NOP}</TableCell>
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.Freight}</TableCell>
                                {selectedFields.hasOwnProperty('DocumentCharges') &&

                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.DocumentCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('CartageAmount') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.CartageAmount}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('HamaliCharges') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.HamaliCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('OperatorHamaliChg') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.OperatorHamaliChg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('Valuation') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.Valuation}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('OtherCharges') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.OtherCharges}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('ServiceTaxAmount') &&
                                    <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px' }}>{row.ServiceTaxAmount}</TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', textAlign: 'right', fontSize: '24px', width: '110px', paddingTop: '12px', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                            </TableRow>
                            : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: "77px", fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index}`} colSpan={index1 !== 3 ? Math.floor(columnSummaryDefs.length / 4) : columnSummaryDefs.length - Math.floor(columnSummaryDefs.length / 4) * 3} >{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow>
                                :row.isHeadingRow ?
                                    <TableRow key={`SH-${index}`}>
                                    {row.isHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, position: 'sticky', top: "77px", fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={obj.colSpan}>{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                    </TableRow>
                                :row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }} colSpan={filteredHeaders.length+1}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.NOP}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Freight}</TableCell>
                                        {selectedFields.hasOwnProperty('DocumentCharges') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DocumentCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('CartageAmount') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.CartageAmount}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('HamaliCharges') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.HamaliCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('OperatorHamaliChg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.OperatorHamaliChg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('Valuation') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Valuation}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('OtherCharges') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.OtherCharges}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('ServiceTaxAmount') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ServiceTaxAmount}</TableCell>
                                        }
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                                    </TableRow>
                                    : row.isNoData ?
                                        <TableRow>
                                            <TableCell colSpan={columnSummaryDefs.length} align='center' style={{ minHeight: '36px', fontSize: '24px', fontWeight: 'bold' }}>{row.caption}</TableCell>
                                        </TableRow> : null
                    })}
                </TableBody>
            </Table >

        </TableContainer >
    )
}

export default LRWiseDetailedExcel