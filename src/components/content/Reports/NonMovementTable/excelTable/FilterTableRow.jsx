import { TableCell, TableRow } from '@mui/material'
import React from 'react'

const FilterTableRow = ({ filterData, colSpan }) => {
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
        <>
            <TableRow >
                {filterHeader.map((val, index) => {
                    return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left',color:'#444' }} colSpan={colSpan[index]}>{val.headerName}</TableCell>
                })}

            </TableRow>
            <TableRow >
                {filterHeader.map((val, index) => {
                    return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left',fontWeight:"500",color:'#444' }} colSpan={colSpan[index]}>{filterData[val.dataKey]}</TableCell>
                })}
            </TableRow>
            <TableRow >
                {filterHeader1.map((val, index) => {
                    return <TableCell key={`FTR-${index}`} style={{ backgroundColor: '#BFE1FF', fontSize: '24px', fontWeight: '600', textAlign: 'left',color:'#444' }} colSpan={colSpan[index]}>{val.headerName}</TableCell>
                })}

            </TableRow>
            <TableRow >
                {filterHeader1.map((val, index) => {
                    return <TableCell key={`FTR-${index}`} style={{ fontSize: '24px', textAlign: 'left',fontWeight:"500",color:'#444' }} colSpan={colSpan[index]}>{filterData[val.dataKey]}</TableCell>
                })}
            </TableRow>
        </>
    )
}

export default FilterTableRow