import moment from "moment"

export const dispatchView = [
    {id:0,name:'Station Wise'},
    {id:1,name:'Vehicle Wise'},
]
export const reportView = [
    {id:0,name:'Default'},
    {id:1,name:'Memo'},
    { id: 2, name: 'Memo Summary' }
]

export const PDFHeaderColumnsForStationWise = [
    { headerName: 'Date', exportHead: 'Date', field: 'Date', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Vehicle No', exportHead: 'Vehicle No', field: 'vehicleNo', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Qty', exportHead: 'Qty', field: 'Qty', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Freight', exportHead: 'Freight', field: 'Freight', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Freight GST ', exportHead: 'Freight GST', field: 'F_S_Tax', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Cartage GST', exportHead: 'Cartage GST', field: 'C_S_Tax', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Operator Ham.', exportHead: 'Operator Ham.', field: 'OperatorHamaliChg', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Hamali + OptHamali GST', exportHead: 'Hamali + OptHamali GST', field: 'OptHamaliGST', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Paid', exportHead: 'Paid', field: 'PAID', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'To_Pay', exportHead: 'To_Pay', field: 'TO_PAY', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Total', exportHead: 'Total', field: 'Total', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]
export const StationWiseSummaryColumn = [
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: '', exportHead: '', field: '', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Total_Quantity', exportHead: 'Total_Quantity', field: 'Total_Items', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Total_Amount', exportHead: 'Total_Amount', field: 'Total_Amount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" }, 
]
export const StationWiseMemoColumn = [
    { headerName: 'Breakup',header: 'Breakup', exportHead: 'Breakup', field: 'Section', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Amount',header: 'Amount', exportHead: 'Amount', field: 'TotalAmount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]
export const VehicleWiseSummaryColumn = [
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: '', exportHead: '', field: '', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Total_Quantity', exportHead: 'Total_Quantity', field: 'Total_Items', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Total_Amount', exportHead: 'Total_Amount', field: 'Total_Amount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
   
]
export const excelHeader = [
    { headerName: 'Dispatch From Date', exportHead: 'Dispatch From Date', field: 'FromDate',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch To Date', exportHead: 'Dispatch To Date', field: 'ToDate',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch From City', exportHead: 'Dispatch From City', field: 'FromCity',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch From Branch', exportHead: 'Dispatch From Branch', field: 'FromBranch',colspan: 2, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch View', exportHead: 'Dispatch View', field: 'DispatchView',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'To Station', exportHead: 'To Station', field: 'ToStation',colspan: 2, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'To Branch', exportHead: 'To Branch', field: 'ToBranch',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Report View', exportHead: 'Report View', field: 'ReportView',colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
]

export const PDFHeaderColumnsForVehicleWise = [
    { headerName: 'Date', exportHead: 'Date', field: 'Date', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Station', exportHead: 'Station', field: 'ToCity', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Branch', exportHead: 'Branch', field: 'ToBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Qty', exportHead: 'Qty', field: 'Qty', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Freight', exportHead: 'Freight', field: 'Freight', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Freight GST ', exportHead: 'Freight GST', field: 'F_S_Tax', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Cartage GST', exportHead: 'Cartage GST', field: 'C_S_Tax', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Operator Ham.', exportHead: 'Operator Ham.', field: 'OperatorHamaliChg', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Hamali + OptHamali GST', exportHead: 'Hamali + OptHamali GST', field: 'OptHamaliGST', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Paid', exportHead: 'Paid', field: 'PAID', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'To_Pay', exportHead: 'To_Pay', field: 'TO_PAY', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Total', exportHead: 'Total', field: 'Total', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]
export const detailedColumnsMemoStyles = {
    0: { halign: 'right', minCellWidth: 35, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    1: { halign: 'right', minCellWidth: 80, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    2: { halign: 'right', minCellWidth: 60, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    3: { halign: 'right', minCellWidth: 125, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    4: { halign: 'right', minCellWidth: 130, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    5: { halign: 'right', minCellWidth: 150, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    6: { halign: 'right', minCellWidth: 68, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    7: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    
}
export const detailedColumnsStyles = {
    0: { halign: 'left', minCellWidth: 35, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    1: { halign: 'left', minCellWidth: 80, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    2: { halign: 'right', minCellWidth: 60, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    3: { halign: 'right', minCellWidth: 125, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    4: { halign: 'right', minCellWidth: 130, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    5: { halign: 'right', minCellWidth: 150, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    6: { halign: 'right', minCellWidth: 68, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    7: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    8: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    9: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    10: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    11: { halign: 'right', minCellWidth: 66, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    
}
export const summaryColumnsStyles = {
    0: { halign: 'right', minCellWidth: 35, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    1: { halign: 'right', minCellWidth: 80, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    2: { halign: 'right', minCellWidth: 60, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    3: { halign: 'right', minCellWidth: 125, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    
    
}

export const jsPdfHeaderFooter = (data, userData, totalPagesExp) => {
    const doc = data.doc
    // Footer
    var pageSize = doc.internal.pageSize
    var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
    var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

    var str = 'Page : ' + doc.internal.getNumberOfPages()
    if (typeof doc.putTotalPages === 'function') {
        str = str + ' of ' + totalPagesExp
    }
    doc.setFontSize(16)
    doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, "right")
    doc.setFont('Roboto', 'bold')
    doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
    doc.text(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`, (doc.internal.pageSize.width / 2) - (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize() / 2) + 90, pageHeight - 5)
}

export const StationWiseMemoCol = [
    { headerName: 'Qty', exportHead: 'Qty', field: 'Qty', xlCol: { dataType: 'number', dataFormatter: null,width:'100px'}, align: "left", },
    { headerName: 'Freight', exportHead: 'Freight', field: 'Freight', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Freight GST', exportHead: 'Freight GST', field: 'F_S_Tax', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Cartage GST', exportHead: 'Cartage GST', field: 'C_S_Tax', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Operator Hamali', exportHead: 'Operator Hamali', field: 'OptHamali', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Hamali + OptHamali GST', exportHead: 'Hamali + OptHamali GST', field: 'OptHamaliGST', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
    { headerName: 'Total', exportHead: 'Total', field: 'Total', xlCol: { dataType: 'number', dataFormatter: null,width:'100px' }, align: "right" },
]



export const memoSummaryHeader = [
  { name: `SN`, dataKey: `SN`, align: 'left', xlCol: { dataType: 'string'}},
  { name: `From City`, dataKey: `CityName`, align: 'left', xlCol: { dataType: 'string'} },
  { name: `To City`, dataKey: `ToCityName`, align: 'left', xlCol: { dataType: 'string'} },
  { name: `Section A Total (+)\n PAID AMT`, dataKey: `SectionA`, xlCol: { dataType: 'number'} },
  { name: `Section B Total (+)\n TOPAY AMT`, dataKey: `SectionB`, xlCol: { dataType: 'number'} },
  { name: `Section C Total (-)`, dataKey: `SectionC`, xlCol: { dataType: 'number'} },
  { name: `Section B Hamali (-)`, dataKey: `HamaliB`, xlCol: { dataType: 'number'} },
  { name: `Section B Fright Comm (-)`, dataKey: `FreightCommissionB`, xlCol: { dataType: 'number'} },
  { name: `Section B TDS On Comm (+)`, dataKey: `TDSOnCommB`, xlCol: { dataType: 'number'} },
  { name: `Section B GST On Comm (+)`, dataKey: `GSTOnComm`, xlCol: { dataType: 'number'} },
  { name: `Net Amount`, dataKey: `NetAmount`, xlCol: { dataType: 'number'} },
]