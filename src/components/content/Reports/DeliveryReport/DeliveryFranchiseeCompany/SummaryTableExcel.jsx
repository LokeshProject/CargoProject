import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, useTheme } from '@mui/material'
import React from 'react'
import { summaryColumn } from './DelFranchiseeConstant'

const SummaryTableExcel = ({ tableData, loginData, headerData,loginCountryId }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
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
        ReportView: "Summary",
    }
    let colspanColumn = [3, 3, 3, 2, 2]
    return (
        <TableContainer component={Paper} className='scrollBlue' style={{ maxHeight: '50vh', display: 'none' }} >
            <Table id='DeliveryFranchiseeSummary' style={{
                maxHeight: '50vh',
            }} stickyHeader size="small" aria-label="a dense table">
                <TableHead style={{ position: `sticky`, top: `0` }}>
                    <TableRow>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'left' }} colSpan={7}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Report For: Delivery Reports </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ minHeight: '36px', fontWeight: '500', textAlign: 'right' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', fontSize: '28px', }}>Company Name : {loginData?.strCompanyName}</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow >
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'left' }} colSpan={7}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Delivery Date: {headerData?.FromDate} To {headerData?.ToDate} </h3>
                        </TableCell>
                        <TableCell className="reportTD" style={{ fontWeight: '500', textAlign: 'right' }} colSpan={6}>
                            <h3 style={{ paddingLeft: '5px', minHeight: '36px', fontSize: '24px', }}>Report: Franchisee Deliveries</h3>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={summaryColumn.length}></TableCell>
                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }}
                                colSpan={index == 2 ? 4 : 3}
                            >{val.headerName}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        {filterHeader.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={index == 2 ? 4 : 3}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left', color: '#444' }} colSpan={colspanColumn[index]}>{val.headerName}</TableCell>
                        })}

                    </TableRow>
                    <TableRow >
                        {filterHeader1.map((val, index) => {
                            return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left', fontWeight: "500", color: '#444' }} colSpan={colspanColumn[index]}>{filterData[val.dataKey]}</TableCell>
                        })}
                    </TableRow>
                    <TableRow>
                        <TableCell colSpan={summaryColumn.length}></TableCell>
                    </TableRow>
                    <TableRow>
                        {summaryColumn.filter(col => !(loginCountryId === 2 && col.field === 'DelGST')).map((col) =>
                            <TableCell style={{ ...col.headerSx, minHeight: '36px', backgroundColor: tableHeaderColor?.isHeadingColor, fontSize: '24px', fontWeight: '600', color: '#444' }}>{col.header}</TableCell>
                        )}
                    </TableRow>
                </TableHead>
                <TableBody >
                    {tableData.length > 0 && tableData.map((row, index) => {
                        return row.isRowData ? <TableRow key={`TR-${index}`}>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.srNo}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'left', color: '#444' }}>{row.PaymentType}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.FreightCharge}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.KMFreight}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.BkgOthCharge}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.ExtraHameli}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.Demurrage}</TableCell>
                            {loginCountryId!==2&&<TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>}
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                            <TableCell style={{ minHeight: '36px', fontSize: '24px', textAlign: 'right', color: '#0086FF', fontWeight: '600' }}>{row.NetAmount}</TableCell>
                        </TableRow> : row.isSubHeadingRow ?
                            <TableRow key={`SH-${index}`}>
                                {row.isSubHeadingData.map((obj, index1) => (
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isSubHeadingColor, position: 'sticky', top: '30px', fontSize: '24px', fontWeight: '700', textAlign: obj.align, color: '#444' }} key={`SHD-${index1}`} colSpan={obj.colSpan}>{`${obj.caption}${obj.value}`}</TableCell>
                                ))}
                            </TableRow> : row.isTotalRow ?
                                <TableRow key={`TR-${index}`}>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'left', color: '#444' }} colSpan={2}>{row.caption}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ItemUnits}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.FreightCharge}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.KMFreight}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.BkgOthCharge}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelCart}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelHam}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.ExtraHameli}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.Demurrage}</TableCell>
                                    {loginCountryId!==2&&<TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelGST}</TableCell>}
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: 'bold', textAlign: 'right', color: '#444' }}>{row.DelDisc}</TableCell>
                                    <TableCell style={{ minHeight: '36px', backgroundColor: tableHeaderColor?.isTotalColor, fontSize: '24px', fontWeight: '700', textAlign: 'right', color: '#0086FF' }}>{row.NetAmount}</TableCell>
                                </TableRow> : null
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default SummaryTableExcel