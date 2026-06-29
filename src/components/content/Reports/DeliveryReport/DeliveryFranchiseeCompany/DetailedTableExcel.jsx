import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'
import TableCellTooltip from '../../../../common/TableCellTooltip'
import CustomTooltip from '../../../../common/CustomTooltip'

const DetailedTableExcel = ({loginCountryId, loginData, tableData, columnDefs, selectedFields, headerData, allowFormatLR }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    const mainHeader = ['srNo', 'LRNO', 'FormattedLRNO','DelDate', 'SrcCity', 'DispByCity', 'SndrName', 'SndrGSTIN', 'RcvrName', 'RcvrGSTIN', 'Item']
    const filteredHeaders = columnDefs.filter(header => mainHeader.includes(header.field));

    const filterHeader = [
        { headerName: 'Franchise Company', dataKey: "FranchiseCompany" },
        { headerName: 'Franchisee Del. City', dataKey: "FranchiseeDelCity" },
        { headerName: 'Franchisee Del. Branch', dataKey: "FranchiseeDelBranch" },
        { headerName: 'Own Booking City', dataKey: "OwnBookingCity" },
    ]
    const filterHeader1 = [
        { headerName: 'Own Booking Branch', dataKey: "OwnBookingBranch" },
        { headerName: 'Own Booking Branch User', dataKey: "OwnBookingBranchUser" },
        { headerName: 'Payment Type', dataKey: "PaymentType" },
        { headerName: 'Payment Mode', dataKey: "PaymentMode" },
        { headerName: 'Report View', dataKey: "ReportView" },
    ]

    const filterData = {
        FranchiseCompany: headerData?.FranchiseCompany,
        FranchiseeDelCity: headerData?.FranchiseeDelCity,
        FranchiseeDelBranch: headerData?.FranchiseeDelBranch,
        OwnBookingCity: headerData?.OwnBookingCity,
        OwnBookingBranch: headerData?.OwnBookingBranch,
        OwnBookingBranchUser: headerData?.OwnBookingBranchUser,
        PaymentType: headerData?.PaymentType,
        PaymentMode: headerData?.PaymentMode,
        ReportView: "Detailed",
    }
    return (
        <TableContainer component={Paper} className='scrollBlue' style={{ maxHeight: '50vh', display: 'none' }} >
            <Table id='DeliveryFranchiseeDetailed' sx={{
                maxHeight: '50vh',
            }} stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'left' }} colSpan={Math.floor(columnDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Report For: Delivery Reports </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'right' }} colSpan={columnDefs.length - Math.floor(columnDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow >
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={Math.floor(columnDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Delivery Date: {headerData?.FromDate} To {headerData?.ToDate} </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={columnDefs.length - Math.floor(columnDefs.length / 2)}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Report: Franchisee Deliveries</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={columnDefs.length}></TableCell>
                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                                colSpan={index !== 2 ? Math.floor(columnDefs.length / 4) : columnDefs.length - (Math.floor(columnDefs.length / 4) * 3)}
                            >{val.headerName}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnDefs.length / 4) : columnDefs.length - (Math.floor(columnDefs.length / 4) * 3)}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }} colSpan={index !== 2 ? Math.floor(columnDefs.length / 5) : columnDefs.length - (Math.floor(columnDefs.length / 5) * 4)}>{val.headerName}</TableCell>
                        })}

                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index !== 2 ? Math.floor(columnDefs.length / 5) : columnDefs.length - (Math.floor(columnDefs.length / 5) * 4)}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={columnDefs.length}></TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={columnDefs.length} style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}>Delivery Report</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody >
                    {tableData.length > 0 && tableData.map((row, index) => {
                        return row.isHeading ?
                            <TableRow>
                                {columnDefs.map((col) =>
                                    <TableCell style={{ whiteSpace: 'pre-wrap', verticalAlign: 'top', position: 'sticky', top: '60px', minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}>{col.header}</TableCell>
                                )}
                            </TableRow>
                            : row.isRowData ? <TableRow key={`TR-${index}`} sx={{ verticalAlign: 'top' }}>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.srNo}</TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', maxWidth: '140px' }}>
                                    {row?.LRNO}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', maxWidth: '140px' }}>
                                    {row?.ManLR}
                                </TableCell>
                                {allowFormatLR===3 && <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', maxWidth: '140px' }}>
                                    {row?.FormattedLRNO}
                                </TableCell>}
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '100px', whiteSpace: 'pre-line' }}>
                                    {row?.DelDate}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '100px', whiteSpace: 'pre-line' }}>
                                    {row?.DelDate}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.SrcCity}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.SrcBr}
                                </TableCell>
                                {selectedFields.hasOwnProperty('DispByCity') &&
                                    <>
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.DispByCity}
                                        </TableCell>
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.DispByBr}
                                        </TableCell>
                                    </>
                                }
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.SndrName}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.SndrNo}
                                </TableCell>
                                {selectedFields.hasOwnProperty('SndrGSTIN') &&
                                    <> 
                                       {loginCountryId!==2&&
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.SndrGSTIN}
                                        </TableCell>
                                        }
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.SndrEmail}
                                        </TableCell>
                                    </>
                                }
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.RcvrName}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                    {row?.RcvrNo}
                                </TableCell>
                                {selectedFields.hasOwnProperty('RcvrGSTIN') &&
                                    <>
                                    {loginCountryId!==2&&
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.RcvrGSTIN}
                                        </TableCell>
                                    }
                                        <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '120px', maxWidth: '120px' }}>
                                            {row?.RcvrEmail}
                                        </TableCell>
                                    </>
                                }
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '100px', maxWidth: '100px' }}>
                                    {row?.DelItem}
                                </TableCell>
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444', minWidth: '100px', maxWidth: '100px' }}>
                                    {row?.Item}
                                </TableCell>

                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                                {selectedFields.hasOwnProperty('FrtChrg') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.FrtChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('KMFrtChrg') &&

                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.KMFrtChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('BkgOthChrg') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.BkgOthChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelCart') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelHam') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('ExtHam') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.ExtHam}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DemChrg') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DemChrg}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelGST') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>
                                }
                                {selectedFields.hasOwnProperty('DelDisc') &&
                                    <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                                }
                                <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmt}</TableCell>
                            </TableRow> : row.isSubHeadingRow ?
                                <TableRow key={`SH-${index}`}>
                                    {row.isSubHeadingData.map((obj, index1) => (
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: '30px', fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={index1 === 2 ? columnDefs.length - Math.floor(columnDefs.length / 3) * 2 : Math.floor(columnDefs.length / 3)}>{`${obj.caption}${obj.value}`}</TableCell>
                                    ))}
                                </TableRow> : row.isTotalRow ?
                                    <TableRow key={`TR-${index}`}>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }} colSpan={Object.keys(filteredHeaders).length}>{row.caption}</TableCell>
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                                        {selectedFields.hasOwnProperty('FrtChrg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.FrtChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('KMFrtChrg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.KMFrtChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('BkgOthChrg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.BkgOthChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelCart') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelHam') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('ExtHam') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ExtHam}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DemChrg') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DemChrg}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelGST') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>
                                        }
                                        {selectedFields.hasOwnProperty('DelDisc') &&
                                            <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                                        }
                                        <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#0086FF' }}>{row.NetAmt}</TableCell>
                                    </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default DetailedTableExcel