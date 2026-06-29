export const DispatchColoumn = [
    {
        id: 1,
        header: 'Sr. No.',
        exportHead: 'SR',
        field: 'srNo',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 2,
        header: 'Destination City',
        exportHead: 'Destination\nCity',
        field: 'ToCity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 3,
        header: 'Destination Branch',
        exportHead: 'Destination\nBranch',
        field: 'ToBranch',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 4,
        header: 'LRNo, ManualLR',
        exportHead: 'LRNo\nManualLR',
        field: 'LRNoManualLRNO',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 5,
        header: 'Dispatch\nDate & Time',
        exportHead: 'Dispatch\nDate & Time',
        field: 'DispatchDate',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 6,
        header: 'Sender Name',
        exportHead: 'Sender\nName',
        field: 'Sender',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 7,
        header: 'Receiver Name',
        exportHead: 'Receiver\nName',
        field: 'RecName',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 8,
        header: 'Receiver MobNo',
        exportHead: 'Receiver\nMobNo',
        field: 'RecMobileNo',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 9,
        header: 'ItemType (Quantity)',
        exportHead: 'ItemType\n(Quantity)',
        field: 'ItemAndQuantity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 10,
        header: 'Freight',
        exportHead: 'Freight',
        field: 'Freight',
        isSelected: false, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80

        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 11,
        header: 'GST',
        exportHead: 'GST',
        field: 'GST',
        isSelected: false, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 12,
        header: 'Other Charges',
        exportHead: 'Other\nCharges',
        field: 'otherCarge',
        isSelected: false, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 13,
        header: 'Net Amount',
        exportHead: 'Net Amount',
        field: 'total',
        isSelected: true, isDefault: true, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 14,
        header: 'PayType',
        exportHead: 'PayType',
        field: 'PaymentType',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 15,
        header: 'Comments',
        exportHead: 'Comments',
        field: 'Comments',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 16,
        header: 'EWB- NO',
        exportHead: 'EWB- NO',
        field: 'EWayBillNo',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 17,
        header: 'EWB Status',
        exportHead: 'EWB\nStatus',
        field: 'EWayBillStatus2',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
]
export const DispatchColoumnSTA = [
    {
        id: 1,
        header: 'Sr. No.',
        exportHead: 'SR',
        field: 'srNo',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 2,
        header: 'LRNo',
        exportHead: 'LRNo',
        field: 'LRNO',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 3,
        header: 'Destination City',
        exportHead: 'Destination City',
        field: 'ToCity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 4,
        header: 'Destination Branch',
        exportHead: 'Destination Branch',
        field: 'ToBranch',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 5,
        header: 'Receiver Name',
        exportHead: 'Receiver Name',
        field: 'RecName',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 6,
        header: 'Receiver MobNo',
        exportHead: 'Receiver MobNo',
        field: 'RecMobileNo',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 7,
        header: 'NOP',
        exportHead: 'NOP',
        field: 'Quantity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 8,
        header: 'Item Type',
        exportHead: 'Item Type',
        field: 'ItemType',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 9,
        header: 'Act. Weight',
        exportHead: 'Act. Weight',
        field: 'ActualWeight',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },  
    {
        id: 10,
        header: 'Total Amount',
        exportHead: 'Total Amount',
        field: 'total',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 11,
        header: 'EWB Status',
        exportHead: 'EWB Status',
        field: 'EWayBillStatus2',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
]

export const DispatchColoumnEXE = [
    {
        id: 1,
        header: 'Sr. No.',
        exportHead: 'SR',
        field: 'srNo',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 2,
        header: 'LRNo',
        exportHead: 'LRNo',
        field: 'LRNO',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 3,
        header: 'Sender Name',
        exportHead: 'Sender Name',
        field: 'Sender',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },

    {
        id: 4,
        header: 'Receiver Name',
        exportHead: 'Receiver Name',
        field: 'RecName',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 5,
        header: 'Receiver MobNo',
        exportHead: 'Receiver MobNo',
        field: 'RecMobileNo',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 6,
        header: 'NOP',
        exportHead: 'NOP',
        field: 'Quantity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 7,
        header: 'Item Type',
        exportHead: 'Item Type',
        field: 'ItemType',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 8,
        header: 'Act. Weight',
        exportHead: 'Act. Weight',
        field: 'ActualWeight',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },  
    {
        id: 9,
        header: 'Total Amount',
        exportHead: 'Total Amount',
        field: 'total',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 10,
        header: 'EWB Status',
        exportHead: 'EWB Status',
        field: 'EWayBillStatus2',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
]

export const checkingReportcolumnDefs = [

    {
        id: 0,
        header: 'LRNo',
        exportHead: 'LRNo',
        field: 'FormattedLRNo',
        xlCol: { dataType: 'number', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 1,
        header: 'Quantity',
        exportHead: 'NOP',
        field: 'Quantity',
        xlCol: { dataType: 'string', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 2,
        header: 'Sender Name',
        exportHead: 'Sender Name',
        field: 'Sender',
        xlCol: { dataType: 'string', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: false,
    },
    {
        id: 3,
        header: 'Receiver Name',
        exportHead: 'Receiver Name',
        field: 'RecName',
        xlCol: { dataType: 'string', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: false,
    },
    {
        id: 4,
        header: 'Cons.Type',
        exportHead: 'Cons.Type',
        field: 'MOPName',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 5,
        header: 'Actual Weight',
        exportHead: 'Actual Weight',
        field: 'ActualWeight',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 6,
        header: 'SourceCity',
        exportHead: 'SourceCity',
        field: 'FromCity',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 7,
        header: 'Dest.City',
        exportHead: 'Dest. City',
        field: 'ToCity',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: true,
    },
    {
        id: 8,
        header: 'Booking Date',
        exportHead: 'Booking Date',
        field: 'BookingDate',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: true,
        isMandatory: true,
    },
    {
        id: 9,
        header: 'Net Amount',
        exportHead: 'Net Amount',
        field: 'NetAmount',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: false,
    },
    {
        id: 10,
        header: 'Source Branch',
        exportHead: 'Source Branch',
        field: 'FromBranch',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: false,
    },
    {
        id: 11,
        header: 'Dest. Branch',
        exportHead: 'Dest. Branch',
        field: 'ToBranch',
        xlCol: { dataType: 'quantity', dataFormatter: null },
        isSelected: true,
        isDefault: false,
        isMandatory: false,
    },
]

export const DispatchColoumnForGajraj = [
    {
        id: 1,
        header: 'Sr. No.',
        exportHead: 'SR',
        field: 'srNo',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 2,
        header: 'LRNo',
        exportHead: 'LRNo',
        field: 'LRNO',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 3,
        header: 'Sender Name',
        exportHead: 'Sender Name',
        field: 'Sender',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 4,
        header: 'Sender No.',
        exportHead: 'Sender No.',
        field: 'SenderMoNo',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 100
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 5,
        header: 'Receiver Name',
        exportHead: 'Receiver Name',
        field: 'RecName',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 6,
        header: 'Receiver MobNo',
        exportHead: 'Receiver MobNo',
        field: 'RecMobileNo',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 7,
        header: 'NOP',
        exportHead: 'NOP',
        field: 'Quantity',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 40
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 8,
        header: 'Item Type',
        exportHead: 'Item Type',
        field: 'ItemType',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 9,
        header: 'Payment Type',
        exportHead: 'Payment Type',
        field: 'PaymentType',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },  
    {
        id: 10,
        header: 'Freight',
        exportHead: 'Freight',
        field: 'Freight',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },  
    {
        id: 11,
        header: 'Other Charges',
        exportHead: 'Other Charges',
        field: 'OtherCharges',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'number', dataFormatter: null, fontSize: 5 },
    },  
    {
        id: 12,
        header: 'Total Amount',
        exportHead: 'Total Amount',
        field: 'total',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'right', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'quantity', dataFormatter: null, fontSize: 5 },
    },
    {
        id: 13,
        header: 'Remarks',
        exportHead: 'Remarks',
        field: 'Comments',
        isSelected: true, isDefault: true, isMandatory: true,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    }, 
    {
        id: 14,
        header: 'EWB Status',
        exportHead: 'EWB Status',
        field: 'EWayBillStatus2',
        isSelected: true, isDefault: false, isMandatory: false,
        pdfColSx: {
            minCellHeight: 36, textColor: [0, 0, 0], cellPadding: 6, font: 'Roboto', valign: 'middle', halign: 'left', fontSize: 12, minCellWidth: 80
        }, xlCol: { dataType: 'string', dataFormatter: null, fontSize: 5 },
    },
]