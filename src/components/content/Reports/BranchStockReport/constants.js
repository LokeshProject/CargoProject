import moment from "moment"
import { colors } from "../../../common/helper";

export const branchStockReportViewData = [
    { view: "All", id: -1 },
    { view: 'Online', id: 1 },
    { view: 'Offline', id: 2 },
]
export const reportOption = [
    { Option: 'Pending Dispatch', optionId: 0, optionType: 'PendingDispatch' },
    { Option: 'Pending Delivery', optionId: 1, optionType: 'PendingDelivery' },
    // { Option: 'Crossing Goods Balance', optionId: 2 },
]
export const reportGroupByOption = [
    { Option: 'With Payment Type', optionId: 0 },
    { Option: 'Without Payment Type', optionId: 1 },
    // { Option: 'Crossing Goods Balance', optionId: 2 },
]
export const GoodBalReprtPayType = [
    { typeId: 0, name: "All", uniqKey: "All" },
    { typeId: 1, name: "Paid", uniqKey: "PAID" },
    { typeId: 2, name: "To Pay", uniqKey: "TOPAY" },
    { typeId: 3, name: "FOC", uniqKey: "FOC" },
    { typeId: 4, name: "COD", uniqKey: "COD" },
    { typeId: 5, name: "On Account", uniqKey: "OnAcc" },
    { typeId: 6, name: "Paid (Manual)", uniqKey: "PAID" },
    { typeId: 7, name: "To Pay (Manual)", uniqKey: "TOPAY" },
    { typeId: 8, name: "Self", uniqKey: "Self" },
    { typeId: 9, name: "To Pay DDDV", uniqKey: "ToPayDDDV" },
    { typeId: 10, name: "On Account (Manual)", uniqKey: "OnAcc" }
];

export const TicketFormatStructure = {
    FormatID: 1,
    CompanyID: 0,
    IsLogo: 0,
    LogoUrl: '',
    IsHelpline: 0,
    Helpline: '',
    IsWebsite: 0,
    Website: '',
    IsRulesAndRegulations: 1,
    RulesAndRegulations: '',
    IsDeclarationBooking: 0,
    DeclarationBooking: '',
    IsDeclarationDelivery: 0,
    DeclarationDelivery: '',
}
export const pdfHeaderColumn = [
    { headerName: 'Source Branch', exportHead: 'Source Branch', field: 'sourceBranch', xlCol: { dataType: 'number', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Destination City', exportHead: 'Destination City', field: 'destinationCity', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'destinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report View', exportHead: 'Report View', field: 'reportView', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report Options', exportHead: 'Report Options', field: 'reportOptions', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report Group By', exportHead: 'Report Group By', field: 'reportGroupBy', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
]
export const excelHeader = [
    { headerName: 'From Date', exportHead: 'From Date', field: 'selSelectedCity', xlCol: { dataType: 'number', dataFormatter: null }, span: 1, align: "left" },
    { headerName: 'To Date', exportHead: 'To Date', field: 'selSelectedCity', xlCol: { dataType: 'number', dataFormatter: null }, span: 1, align: "left" },
    { headerName: 'Source Branch', exportHead: 'Source Branch', field: 'sourceBranch', xlCol: { dataType: 'number', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Destination City', exportHead: 'Destination City', field: 'destinationCity', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'destinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report View', exportHead: 'Report View', field: 'reportView', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report Options', exportHead: 'Report Options', field: 'reportOptions', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
    { headerName: 'Report Group By', exportHead: 'Report Group By', field: 'reportGroupBy', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
]

// export const PDFHeaderColumns = [
//     { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'number', dataFormatter: null }, align: "left" },
//     { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Qty ItemDetails', exportHead: 'Qty ItemDetails', field: 'QtyItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
//     { headerName: 'Freight', exportHead: 'Freight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
//     { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
//     { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
//     { headerName: 'NetAmount', exportHead: 'NetAmount', field: 'NetAmount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },  
// ]
export const PDFHeaderColumnsWithPayType = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: false },
    { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left',  isSortIcon: true },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right',  isSortIcon: true},
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
]
export const PDFHeaderColumnsWithPayTypeFormattedLRNO = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: false },
    { headerName: 'Formatted LRNO', exportHead: 'Formatted LRNO', field: 'FormattedLRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
]
export const PDFHeaderColumnsWithPayTypeForBoth = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: false  },
    { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Formatted LRNO', exportHead: 'Formatted LRNO', field: 'FormattedLRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right' , isSortIcon: true },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
]
export const PDFHeaderColumnsWithoughtPayType = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: false  },
    { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left' , isSortIcon: true },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Type', exportHead: 'Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true  },
]
export const PDFHeaderColumnsWithoughtPayTypeFormattedLRNO = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: false  },
    { headerName: 'Formatted LRNO', exportHead: 'Formatted LRNO', field: 'FormattedLRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true  },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Type', exportHead: 'Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
]
export const PDFHeaderColumnsWithoughtPayTypeForBoth = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'Sr', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left' , isSortIcon: false},
    { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Formatted LRNO', exportHead: 'Formatted LRNO', field: 'FormattedLRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Booking Date ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Quantity ', exportHead: 'Quantity ', field: 'TotalQuantity', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Type', exportHead: 'Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true},
    { headerName: 'Item Details', exportHead: 'ItemDetails', field: 'ItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: 'left', isSortIcon: true },
    { headerName: 'Total Freight', exportHead: 'TotalFreight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
    { headerName: 'TotalNet', exportHead: 'TotalNet', field: 'TotalNet', xlCol: { dataType: 'number', dataFormatter: null }, align: 'right', isSortIcon: true },
]
export const PDFHeaderColumnsForEx = [
    { headerName: 'Sr', exportHead: 'Sr', field: 'SN', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'LR No.', exportHead: 'LR No ', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'BookingDate ', exportHead: 'Booking Date ', field: 'BookingDate', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Dest. Branch', exportHead: 'Dest. Branch', field: 'DestBranch', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Sender', exportHead: 'Sender', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Receiver', exportHead: 'Receiver', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Qty ItemDetails', exportHead: 'Qty ItemDetails', field: 'QtyItemDetails', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Type', exportHead: 'Type', field: 'type', xlCol: { dataType: 'string', dataFormatter: null }, align: "left" },
    { headerName: 'Freight', exportHead: 'Freight', field: 'TotalFreight', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
    { headerName: 'NetAmount', exportHead: 'NetAmount', field: 'NetAmount', xlCol: { dataType: 'number', dataFormatter: null }, align: "right" },
]

export const detailColumnsStyles = {
    0: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    1: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    2: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    3: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    4: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    5: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    6: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    7: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    8: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    9: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    10: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    11: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    12: { halign: 'right', cellWidth: 67, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    13: { halign: 'right', cellWidth: 67, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
}

export const detailColumnsStylesTwo = {
    0: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    1: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    2: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    3: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    4: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    5: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    6: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    7: { halign: 'left', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    8: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    9: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    10: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    11: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    12: { halign: 'right', minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
    13: { halign: 'right', cellWidth: 67, minCellHeight: 36, fontSize: 16, cellPadding: 6, valign: "middle", fontStyle: "normal", font: 'Roboto', textColor: [0, 0, 0] },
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
export const DetailsDrawCell = (data, UseFormattedLRinReports) => {
    var rows = data.table.body
    rows.map((val) => {
        // colors[item.PaymentTypeID - 1]
        val.cells[5].styles.fillColor = colors[val.raw.PaymentTypeID - 1]
        if (data.row.section === 'head') {
            if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                data.cell.styles.halign = "right"
            } else {
                data.cell.styles.halign = "left"
            }
        }
        if (val.raw.isTotal) {
            val.cells[0].colSpan = UseFormattedLRinReports === 3 ? 9 : 8
            val.cells[0].styles.font = 'Roboto'
            val.cells[0].styles.fontStyle = 'normal'
            val.cells[0].styles.fontS0ze = '16'
            val.cells[0].styles.textColor = [0, 0, 0]
            val.cells[0].styles.halign = 'right'
            val.cells[0].styles.fillColor = [238, 238, 238]
            if (UseFormattedLRinReports === 3) {
                for (let i = 8; i <= 12; i++) {
                    val.cells[i].colSpan = 1
                    val.cells[i].styles.font = 'Roboto'
                    val.cells[i].styles.fontStyle = 'normal'
                    val.cells[i].styles.fontSize = '16'
                    val.cells[i].styles.textColor = [0, 0, 0]
                    val.cells[i].styles.halign = i == 0 ? "left" : 'right'
                    val.cells[i].styles.fillColor = [238, 238, 238]
                }
            } else {
                for (let i = 8; i <= 11; i++) {
                    val.cells[i].colSpan = 1
                    val.cells[i].styles.font = 'Roboto'
                    val.cells[i].styles.fontStyle = 'normal'
                    val.cells[i].styles.fontSize = '16'
                    val.cells[i].styles.textColor = [0, 0, 0]
                    val.cells[i].styles.halign = i == 0 ? "left" : 'right'
                    val.cells[i].styles.fillColor = [238, 238, 238]
                }
            }

        }
        if (val.raw.isSubHeading) {
            val.cells[0].colSpan = UseFormattedLRinReports === 3 ? 13 : 12
            val.cells[0].styles.font = 'Roboto'
            val.cells[0].styles.fontStyle = 'normal'
            val.cells[0].styles.fontSize = '16'
            val.cells[0].styles.halign = 'left'
            val.cells[0].styles.fillColor = [233, 245, 255]
        }

    })
}
export const DetailsDrawCell2 = (data, UseFormattedLRinReports) => {
    var rows = data.table.body
    rows.map((val) => {
        // colors[item.PaymentTypeID - 1]
        val.cells[5].styles.fillColor = colors[val.raw.PaymentTypeID - 1]
        if (data.row.section === 'head') {
            if (['number', 'quantity', 'currency'].indexOf(data.column.raw.xlCol.dataType) !== -1) {
                data.cell.styles.halign = "right"
            } else {
                data.cell.styles.halign = "left"
            }
        }
        if (val.raw.isTotal) {
            val.cells[0].colSpan = UseFormattedLRinReports === 3 ? 10 : 9
            val.cells[0].styles.font = 'Roboto'
            val.cells[0].styles.fontStyle = 'normal'
            val.cells[0].styles.fontS0ze = '16'
            val.cells[0].styles.textColor = [0, 0, 0]
            val.cells[0].styles.halign = 'right'
            val.cells[0].styles.fillColor = [238, 238, 238]
            if (UseFormattedLRinReports === 3) {
                for (let i = 8; i <= 13; i++) {
                    val.cells[i].colSpan = 1
                    val.cells[i].styles.font = 'Roboto'
                    val.cells[i].styles.fontStyle = 'normal'
                    val.cells[i].styles.fontSize = '16'
                    val.cells[i].styles.textColor = [0, 0, 0]
                    val.cells[i].styles.halign = i == 0 ? "left" : 'right'
                    val.cells[i].styles.fillColor = [238, 238, 238]
                }
            } else {
                for (let i = 8; i <= 12; i++) {
                    val.cells[i].colSpan = 1
                    val.cells[i].styles.font = 'Roboto'
                    val.cells[i].styles.fontStyle = 'normal'
                    val.cells[i].styles.fontSize = '16'
                    val.cells[i].styles.textColor = [0, 0, 0]
                    val.cells[i].styles.halign = i == 0 ? "left" : 'right'
                    val.cells[i].styles.fillColor = [238, 238, 238]
                }
            }
        }
        if (val.raw.isSubHeading) {
            val.cells[0].colSpan = UseFormattedLRinReports === 3 ? 13 : 12
            val.cells[0].styles.font = 'Roboto'
            val.cells[0].styles.fontStyle = 'normal'
            val.cells[0].styles.fontSize = '16'
            val.cells[0].styles.halign = 'left'
            val.cells[0].styles.fillColor = [233, 245, 255]
        }

    })
}