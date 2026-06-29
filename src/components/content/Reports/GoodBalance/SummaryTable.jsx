import React from 'react'
import { TableComponent } from '../../../common/TableComponent'
import { filterHeader, summaryHeader } from './constants'
import { Item } from '../../../common/snippets'

const SummaryTable = (props) => {

  const { tableData = [], headerData, reportName, reportOptions } = props
  const isDelivery = reportOptions?.optionId === 0
  const updatedSummaryHeader = summaryHeader.map(val => ({...val,align: val.xlCol?.dataType === 'quantity' ? 'right' : 'left',})).map((item) => {
    if (item.field === 'DestinationCity') {
      return {
        ...item,
        header: isDelivery ? 'Source\nCity' : 'Destination\nCity',
        exportHead: isDelivery ? 'Source\nCity' : 'Destination\nCity',
        field: isDelivery ? 'SourceCity' : 'DestinationCity'
      }
    }
    return item
  })
  const makeSummary = (data, groupKey) => {
    const branchMap = {}
    data.forEach(row => {
      const branch = row.SourceBranch
      if (!branchMap[branch]) branchMap[branch] = {}
      const city = row[groupKey]
      if (!branchMap[branch][city]) {
        branchMap[branch][city] = {
          cityName: city,

          PaidUnit: 0,
          PaidAmount: 0,

          ToPayUnit: 0,
          ToPayAmount: 0,

          OnAccountUnit: 0,
          OnAccountAmount: 0,

          TotalUnit: 0,
          TotalAmount: 0
        }
      }
      const rec = branchMap[branch][city]
      const items = Number(row.Items) || 0
      const amount = Number(row.NetAmount) || 0
      const type = Number(row.PaymentTypeID)
      if (type === 1) {
        rec.PaidUnit += items
        rec.PaidAmount += amount
      }
      else if (type === 2) {
        rec.ToPayUnit += items
        rec.ToPayAmount += amount
      }
      else if (type === 5) {
        rec.OnAccountUnit += items
        rec.OnAccountAmount += amount
      }
      rec.TotalUnit += items
      rec.TotalAmount += amount
    })
    return Object.entries(branchMap).map(([branch, cities]) => {
      const rows = Object.values(cities).map((r, i) => ({
        SN: i + 1,
        ...r
      }))
      const total = rows.reduce((t, r) => ({
        PaidUnit: t.PaidUnit + r.PaidUnit,
        PaidAmount: t.PaidAmount + r.PaidAmount,

        ToPayUnit: t.ToPayUnit + r.ToPayUnit,
        ToPayAmount: t.ToPayAmount + r.ToPayAmount,

        OnAccountUnit: t.OnAccountUnit + r.OnAccountUnit,
        OnAccountAmount: t.OnAccountAmount + r.OnAccountAmount,

        TotalUnit: t.TotalUnit + r.TotalUnit,
        TotalAmount: t.TotalAmount + r.TotalAmount
      }), {
        PaidUnit:0, PaidAmount:0,
        ToPayUnit:0, ToPayAmount:0,
        OnAccountUnit:0, OnAccountAmount:0,
        TotalUnit:0, TotalAmount:0
      })

      return { branch, rows, total }
    })
  }
  const buildTableRows = (summary, cityFieldName, totalLabel) => {
    const rows = []
    summary.forEach(branch => {
      rows.push({
        dataType: "header",
        SN: `Branch: ${branch.branch}`,
        colSpan: { SN: updatedSummaryHeader.length }
      })
      branch.rows.forEach(r => {
        rows.push({
          dataType: "entry",
          SN: r.SN,
          [cityFieldName]: r.cityName,
          PaidUnit: r.PaidUnit,
          PaidAmount: r.PaidAmount,
          ToPayUnit: r.ToPayUnit,
          ToPayAmount: r.ToPayAmount,
          OnAccountUnit: r.OnAccountUnit,
          OnAccountAmount: r.OnAccountAmount,
          TotalUnit: r.TotalUnit,
          TotalAmount: r.TotalAmount
        })
      })
      rows.push({
        dataType: "total",
        SN: totalLabel,
        colSpan: { SN: updatedSummaryHeader.findIndex(h => h.field === 'PaidUnit') },

        PaidUnit: branch.total.PaidUnit,
        PaidAmount: branch.total.PaidAmount,

        ToPayUnit: branch.total.ToPayUnit,
        ToPayAmount: branch.total.ToPayAmount,

        OnAccountUnit: branch.total.OnAccountUnit,
        OnAccountAmount: branch.total.OnAccountAmount,

        TotalUnit: branch.total.TotalUnit,
        TotalAmount: branch.total.TotalAmount
      })
    })
    return rows
  }
  const summary = makeSummary(tableData,isDelivery ? "SourceCity" : "DestinationCity")
  const finalTableData = buildTableRows(summary,isDelivery ? "SourceCity" : "DestinationCity",isDelivery ? "Total: Delivery Goods Balance" : "Total: Booking Goods Balance")
  return (
    <Item sx={{ padding: '0' }} className="reports">
      {finalTableData.length ? (
        <TableComponent
          reportName={reportName}
          criteriaHeaders={filterHeader}
          criteriaData={[headerData]}
          tableData={finalTableData}
          mainHeader={updatedSummaryHeader}
        />
      ) : null}
    </Item>
  )
}

export default SummaryTable