import moment from "moment"

export const dispatchView = [
    { id: 0, name: 'Station Wise' },
    { id: 1, name: 'Vehicle Wise' },
]

export const PDFHeaderColumnsForStationWise = [
    { header: 'Date', exportHead: 'Date', field: 'Date', xlCol: { dataType: 'string', dataFormatter: null }, align: "left", isSortIcon: true },
    { header: 'Vehicle No', exportHead: 'Vehicle No', field: 'VehicleNo', xlCol: { dataType: 'string', dataFormatter: null }, align: "left", isSortIcon: true },
    { header: 'Qty', exportHead: 'Qty', field: 'Qty', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Freight', exportHead: 'Freight', field: 'Freight', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Freight GST', exportHead: 'Freight GST', field: 'F_S_Tax', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Cartage GST', exportHead: 'Cartage GST', field: 'C_S_Tax', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Operator Hamali', exportHead: 'Operator Hamali', field: 'OptHamali', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Hamali+OptHamali GST', exportHead: 'Hamali+OptHamali GST', field: 'OptHamaliGST', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Total', exportHead: 'Total', field: 'Total', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
]
export const StationWiseSummaryColumn = [
]
export const StationWiseMemoColumn = [
    { headerName: '', exportHead: '', field: 'Section', xlCol: { dataType: 'number', dataFormatter: null }, align: "left" },
    { headerName: '', exportHead: '', field: 'TotalAmount', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
]
export const VehicleWiseSummaryColumn = [
    { headerName: '', exportHead: '', field: 'PaymentType', xlCol: { dataType: 'number', dataFormatter: null }, align: "left" },
    { headerName: '', exportHead: '', field: 'Col', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Total_Quantity', exportHead: 'Total_Quantity', field: 'Total_Items', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Total_Amount', exportHead: 'Total_Amount', field: 'Total_Amount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },

]
export const excelHeader = [
    { headerName: 'Dispatch From Date', exportHead: 'Dispatch From Date', field: 'FromDate', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch To Date', exportHead: 'Dispatch To Date', field: 'ToDate', colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch From City', exportHead: 'Dispatch From City', field: 'FromCity', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Dispatch From Branch', exportHead: 'Dispatch From Branch', field: 'FromBranch', colspan: 2, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Dispatch View', exportHead: 'Dispatch View', field: 'DispatchView', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'To Station', exportHead: 'To Station', field: 'ToStation', colspan: 2, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'To Branch', exportHead: 'To Branch', field: 'ToBranch', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]
export const excelHeaderOne = [
    { headerName: 'Dispatch From Date', exportHead: 'Dispatch From Date', field: 'FromDate', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch To Date', exportHead: 'Dispatch To Date', field: 'ToDate', colspan: 1, xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dispatch From City', exportHead: 'Dispatch From City', field: 'FromCity', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Dispatch From Branch', exportHead: 'Dispatch From Branch', field: 'FromBranch', colspan: 2, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Dispatch View', exportHead: 'Dispatch View', field: 'DispatchView', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Select Vehicle', exportHead: 'Select Vehicle', field: 'VehicleNumber', colspan: 2, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', colspan: 1, xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]

export const PDFHeaderColumnsForVehicleWise = [
    { header: 'Date', exportHead: 'Date', field: 'Date', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { header: 'Station', exportHead: 'Station', field: 'Station', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { header: 'Branch', exportHead: 'Branch', field: 'Branch', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { header: 'Qty', exportHead: 'Qty', field: 'Qty', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'Freight', exportHead: 'Freight', field: 'Freight', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'FreightGST ', exportHead: 'FreightGST', field: 'F_S_Tax', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'CartageGST', exportHead: 'CartageGST', field: 'C_S_Tax', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'Operator Hamali', exportHead: 'Operator Hamali', field: 'OptHamali', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
    { header: 'Hamali+OptHamali GST', exportHead: 'Hamali+OptHamali GST', field: 'OptHamaliGST', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right", isSortIcon: true },
    { header: 'Total', exportHead: 'Total', field: 'Total', xlCol: { dataType: 'quantity', dataFormatter: null }, align: "right" },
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

