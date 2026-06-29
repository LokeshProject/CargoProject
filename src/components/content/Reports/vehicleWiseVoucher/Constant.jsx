import { xlCol, xlColq } from "../../../common/constants";

export const vehicleWiseVoucherColumns = [
    { headerName: 'SN', header: 'SN', exportHead: 'SN', field: 'SN', xlCol: xlCol, weight: 20, align: "left" },
    { headerName: 'DispatchDate-Time', header: 'DispatchDate-Time', exportHead: 'DispatchDate-Time', field: 'DispDate', xlCol: xlCol, isSortIcon: true, weight: 50, align: "left" },
    { headerName: 'Bus Master No', header: 'Bus Master No', exportHead: 'Bus Master No', field: 'BusMasterNo', xlCol: xlCol, isSortIcon: true, weight: 50, align: "left" },
    { headerName: 'Driver Name', header: 'Driver Name', exportHead: 'Driver Name', field: 'DriverName', xlCol: xlCol, isSortIcon: true, weight: 50, align: "left" },
    { headerName: 'Driver Number', header: 'Driver Number', exportHead: 'Driver Number', field: 'DriverNumber', xlCol: xlCol, isSortIcon: true, weight: 50, align: "left" },
    { headerName: 'Commission(%)', header: 'Commission(%)', exportHead: 'Commission(%)', field: 'CargoCommission', xlCol: xlColq, isSortIcon: true, weight: 50, align: "right" },
    { headerName: 'Units', header: 'Units', exportHead: 'Units', field: 'Units', xlCol: xlColq, isSortIcon: true, weight: 30, align: "right" },
    { headerName: 'Paid', header: 'Paid', exportHead: 'Paid', field: 'Paid', xlCol: xlColq, isSortIcon: true, weight: 30, align: "right" },
    { headerName: 'ToPay', header: 'ToPay', exportHead: 'ToPay', field: 'ToPay', xlCol: xlColq, isSortIcon: true, weight: 30, align: "right" },
    { headerName: 'Cartage', header: 'Cartage', exportHead: 'Cartage', field: 'Cartage', xlCol: xlColq, isSortIcon: true, weight: 30, align: "right" },
    { headerName: 'Document', header: 'Document', exportHead: 'Document', field: 'Document', xlCol: xlColq, isSortIcon: true, weight: 50, align: "right" },
    { headerName: 'Hamali', header: 'Hamali', exportHead: 'Hamali', field: 'Hamali', xlCol: xlColq, isSortIcon: true, weight: 30, align: "right" },
    { headerName: 'Total LR Amount', header: 'Total LR Amount', exportHead: 'Total LR Amount', field: 'TotalLrAmount', xlCol: xlColq, isSortIcon: true, weight: 50, align: "right" },
]
export const vehicleWiseVouchersummaryColumns = [
    { headerName: 'Summary', header: 'Summary', exportHead: 'Summary', field: 'Summary', xlCol: xlCol, weight: 20, align: "left" },
    { headerName: 'Amount', header: 'Amount', exportHead: 'Amount', field: 'Amount', xlCol: xlColq, weight: 50, align: "right" },
]