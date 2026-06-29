export const headerColumnDefs = [
  { headerName: 'Source City', exportHead: 'Source City', field: 'sourceCity', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '593px', textAlign: 'left'} },
  { headerName: 'Destination City', exportHead: 'Destination City', field: 'destinationCity', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '593px', textAlign: 'left'} },
]
export const columnDefsTwo = [
  { headerName: 'LR Number', exportHead: 'LR Number', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Offline LR No.', exportHead: 'Offline LR No.', field: 'ManualLRNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Source City', exportHead: 'Source City', field: 'SourceCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Destination City', exportHead: 'Destination City', field: 'DestinationCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Current Branch', exportHead: 'Current Branch', field: 'CurrentBranch', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Receive Date', exportHead: 'Receive Date', field: 'ReceiptDate', xlCol: { dataType: 'date', dataFormatter: null } },
  { headerName: 'Total Units', exportHead: 'Total Units', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null } },
  { headerName: 'LR Due Amount', exportHead: 'LR Due Amount', field: 'TotalDues', xlCol: { dataType: 'number', dataFormatter: null } },
  { headerName: 'Branch For Delivery Transfer', exportHead: 'Branch For Delivery Transfer', field: '', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Transfer By Vehicle No', exportHead: 'Transfer By Vehicle No', field: '', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Driver Name', exportHead: 'Driver Name', field: 'DriverName', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Transfer Remarks If Any', exportHead: 'Transfer Remarks If Any', field: '', xlCol: { dataType: 'string', dataFormatter: null } },
]

export const columnDefsThree = [
  { headerName: 'LR Number', exportHead: 'LR Number', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Offline LR No.', exportHead: 'Offline LR No.', field: 'ManualLRNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Payment Type', exportHead: 'Payment Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Source City', exportHead: 'Source City', field: 'SourceCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Destination City', exportHead: 'Destination City', field: 'DestinationCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Destination Branch', exportHead: 'Destination Branch', field: 'DestinationBranch', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Current Branch', exportHead: 'Current Branch', field: 'CurrentBranch', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Receive Date', exportHead: 'Receive Date', field: 'ReceiptDate', xlCol: { dataType: 'date', dataFormatter: null } },
  { headerName: 'Total Units', exportHead: 'Total Units', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null } },
  { headerName: 'LR Due Amount', exportHead: 'LR Due Amount', field: 'TotalDues', xlCol: { dataType: 'number', dataFormatter: null } },
  { headerName: 'Other Branch Incharge Name', exportHead: 'Other Branch Incharge Name', field: 'OtherBranchInchargeName', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Branch Incharge Contact Number', exportHead: 'Branch Incharge Contact Number', field: 'OtherBranchIncContactNo', xlCol: { dataType: 'number', dataFormatter: null } },
  { headerName: 'Received By Vehicle Number', exportHead: 'Received By Vehicle Number', field: 'VehicleNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { headerName: 'Driver Number - Name', exportHead: 'Driver Number - Name', field: 'DriverName', xlCol: { dataType: 'string', dataFormatter: null } }
]
export const columnStylesOne={
  0:{ halign: 'center', font: 'Roboto', fontSize: 16},
  1:{cellWidth: 128, halign: 'left', font: 'Roboto', fontSize: 16},
  2:{cellWidth: 100, halign: 'left', font: 'Roboto', fontSize: 16},
  3:{cellWidth: 100, halign: 'left', font: 'Roboto', fontSize: 16},
  4:{cellWidth: 100, halign: 'left', font: 'Roboto', fontSize: 16},
  5:{ halign: 'left', font: 'Roboto', fontSize: 16},
  6:{ halign: 'left', font: 'Roboto', fontSize: 16},
  7:{ halign: 'right', font: 'Roboto', fontSize: 16},
  8:{ halign: 'right', font: 'Roboto', fontSize: 16},
  9:{ halign: 'right', font: 'Roboto', fontSize: 16},
  10:{ halign: 'right', font: 'Roboto', fontSize: 16},
  11:{ halign: 'right', font: 'Roboto', fontSize: 16},
  12:{ halign: 'right', font: 'Roboto', fontSize: 16},
  13:{ halign: 'right', font: 'Roboto', fontSize: 16},
  14:{ halign: 'right', font: 'Roboto', fontSize: 16},
  15:{ halign: 'right', font: 'Roboto', fontSize: 16},
  16:{ halign: 'right', font: 'Roboto', fontSize: 16},
  17:{ halign: 'right', font: 'Roboto', fontSize: 16},
}
export const columnStylesTwo = {
  0: {  halign: 'center', font: 'Roboto', fontSize: 16 },
  1: { cellWidth: 135, halign: 'left', font: 'Roboto', fontSize: 16 },
  2: {  halign: 'left', font: 'Roboto', fontSize: 16 },
  3: { cellWidth: 168, halign: 'left', font: 'Roboto', fontSize: 16 },
  4: { cellWidth: 168, halign: 'left', font: 'Roboto', fontSize: 16 },
  5: {  halign: 'right', font: 'Roboto', fontSize: 16 },
  6: {  halign: 'right', font: 'Roboto', fontSize: 16 },
  7: { cellWidth: 108, halign: 'left', font: 'Roboto', fontSize: 16 },
  8: { cellWidth: 106, halign: 'left', font: 'Roboto', fontSize: 16 },
  9: { cellWidth: 105, halign: 'left', font: 'Roboto', fontSize: 16 },
  10: { cellWidth: 107, halign: 'left', font: 'Roboto', fontSize: 16 },
}

export const columnStylesThree = {
  0: {  halign: 'center', font: 'Roboto', fontSize: 16},
  1: { cellWidth: 135, halign: 'left', font: 'Roboto', fontSize: 16 },
  2: {  halign: 'left', font: 'Roboto', fontSize: 16 },
  3: { cellWidth: 168, halign: 'left', font: 'Roboto', fontSize: 16 },
  4: { cellWidth: 168, halign: 'left', font: 'Roboto', fontSize: 16 },
  5: {  halign: 'right', font: 'Roboto', fontSize: 16 },
  6: {  halign: 'right', font: 'Roboto', fontSize: 16 },
  7: { cellWidth: 106, halign: 'left', font: 'Roboto', fontSize: 16 },
  8: { cellWidth: 106, halign: 'left', font: 'Roboto', fontSize: 16 },
  9: { cellWidth: 105, halign: 'left', font: 'Roboto', fontSize: 16 },
  10: { cellWidth: 106, halign: 'left', font: 'Roboto', fontSize: 16 },
}

export const columnDefsThreeA = [
  { headerName: 'S/N', exportHead: 'S/N', field: 'srNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '32px', textAlign: 'center'} },
  { headerName: 'LR No.\nMan LR No. Offline', exportHead: 'LR No.\nMan LR No. Offline', field: 'LRNOManual', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '135px', textAlign: 'left'} },
  { headerName: 'Pymt. Type\nRcv. Date', exportHead: 'Pymt. Type\nRcv. Date', field: 'PaymentTypeDate', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Dst. City\nDst. Branch', exportHead: 'Dst. City\nDst. Branch', field: 'DstCityBr', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Src. City\nCurrent Branch', exportHead: 'Src. City\nCurrent Branch', field: 'SrCityBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Total Units', exportHead: 'Total Units', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '74px', textAlign: 'right'} },
  { headerName: 'LR Due\nAmount', exportHead: 'LR Due\nAmount', field: 'TotalDues', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '74px', textAlign: 'right'} },
  { headerName: 'Other Branch\nIncharge Name', exportHead: 'Other Branch\nIncharge Name', field: 'OtherBranchInchargeName', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '106px', textAlign: 'left'} },
  { headerName: 'Branch Incharge\nContact Number', exportHead: 'Branch Incharge\nContact Number', field: 'OtherBranchIncContactNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '106px', textAlign: 'left'} },
  { headerName: 'Received By\nVehicle Number', exportHead: 'Received By\nVehicle Number', field: 'VehicleNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '105px', textAlign: 'left'} },
  { headerName: 'Driver Number\nDriver Name', exportHead: 'Driver Number\nDriver Name', field: 'DriverNoName', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '106px', textAlign: 'left'} }
]
export const columnDefsTwoA = [
  { headerName: 'S/N', exportHead: 'S/N', field: 'srNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '32px', textAlign: 'center'} },
  { headerName: 'LR No.\nMan LR No. Offline', exportHead: 'LR No.\nMan LR No. Offline', field: 'LRNOManual', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '135px', textAlign: 'left'} },
  { headerName: 'Pymt. Type\nRcv. Date', exportHead: 'Pymt. Type\nRcv. Date', field: 'PaymentTypeDate', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Dst. City\nDst. Branch', exportHead: 'Dst. City\nDst. Branch', field: 'DstCityBr', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Src. City\nCurrent Branch', exportHead: 'Src. City\nCurrent Branch', field: 'SrCityBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '148px', textAlign: 'left'} },
  { headerName: 'Total Units', exportHead: 'Total Units', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '74px', textAlign: 'right'} },
  { headerName: 'LR Due\nAmount', exportHead: 'LR Due\nAmount', field: 'TotalDues', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '74px', textAlign: 'right'} },
  { headerName: 'Branch For\nDel. Trans.', exportHead: 'Branch For\nDel. Trans.', field: 'BranchForDelTrans', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '108px', textAlign: 'left'} },
  { headerName: 'Trans. By\nVehicle No', exportHead: 'Trans. By\nVehicle No', field: 'TransByVehicleNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '106px', textAlign: 'left'} },
  { headerName: 'Driver\nName', exportHead: 'Driver\nName', field: 'DriverName', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '105px', textAlign: 'left'} },
  { headerName: 'Transfer\nRemarks', exportHead: 'Transfer\nRemarks', field: 'Remarks', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '107px', textAlign: 'left'} }
]

export const columnDefsOneA = [
  { headerName: 'S/N', exportHead: 'S/N', field: 'srNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '30px', textAlign: 'center'} },
  { headerName: 'LR No.\nMan LR No.', exportHead: 'LR No.\nMan LR No.', field: 'LRNOManual', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '128px', textAlign: 'left'} },
  { headerName: 'Pymt. Type', exportHead: 'Pymt. Type', field: 'PaymentTypeVehicle', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Src. City\nSrc. Br.', exportHead: 'Src. City\nSrc. Br.', field: 'SrCityBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Dst. City\nDst. Br', exportHead: 'Dst. City\nDst. Brh', field: 'DstCityBranch', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Receiver Name\nReceiver No.', exportHead: 'Receiver Name\nReceiver No.', field: 'sendRec', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Rcvr. Date\n& Challan', exportHead: 'Rcvr. Date\n& Challan', field: 'rcvDateChallan', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  // { headerName: 'Rcvr.By\nRcvr.No.', exportHead: 'Rcvr.By\nRcvr.No.', field: 'rcvrByNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  // { headerName: 'ID Proof\nID No.', exportHead: 'ID Proof\nID No.', field: 'idProofNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Total\nUnits', exportHead: 'Total\nUnits', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '55px', textAlign: 'right'} },
  { headerName: 'LR Due\nAmt.', exportHead: 'LR Due\nAmt.', field: 'TotalDues', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '55px', textAlign: 'right'} },
  { headerName: 'Del.\nCart', exportHead: 'Del.\nCart', field: 'AdditionalDeliveryCartage', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '45px', textAlign: 'right'} },
  { headerName: 'Del.\nHam.', exportHead: 'Del.\nHam.', field: 'DeliveryChg', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '45px', textAlign: 'right'} },
  { headerName: 'Del. Op.\nHam.', exportHead: 'Del. Op.\nHam.', field: 'ExtraHamli', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '45px', textAlign: 'right'} },
  { headerName: 'Dem.\nChrg.', exportHead: 'Dem.\nChrg.', field: 'DemurrageChg', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '47px', textAlign: 'right'} },
  { headerName: 'Disc.\nDel.', exportHead: 'Disc.\nDel.', field: 'Discount', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '45px', textAlign: 'right'} },
  { headerName: 'Del.\nGST', exportHead: 'Del.\nGST', field: 'DeliveryGST', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '45px', textAlign: 'right'} },
  { headerName: 'Net\nAmt.', exportHead: 'Net\nAmt.', field: 'finalAmount', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '50px', textAlign: 'right'} },
]

export const dynamicTableStyles = {
  0: {cellWidth: 236, halign: 'left', font: 'Roboto', fontSize: 18 },
  1: {cellWidth: 236, halign: 'left', font: 'Roboto', fontSize: 18 },
  2: {cellWidth: 236, halign: 'left', font: 'Roboto', fontSize: 18 },
  3: {cellWidth: 236, halign: 'left', font: 'Roboto', fontSize: 18 },
  4: {cellWidth: 236, halign: 'left', font: 'Roboto', fontSize: 18 }
}
const dynamicHeaderDefs = [
  { header: 'Source City', dataKey: 'sourceCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Destination City', dataKey: 'destinationCity', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Payment Type', dataKey: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Challan No', dataKey: 'ChallanNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'LR No', dataKey: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Offline LR No', dataKey: '', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Pincode', dataKey: 'PinCode', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Sender', dataKey: 'Sender', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Sender No', dataKey: 'SenderMobileNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Sender GSTIN', dataKey: 'SenderGSTN', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Sender Email Id', dataKey: 'SenderEmailID', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Receiver', dataKey: 'RecName', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Receiver No', dataKey: 'RecMobileNo', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Receiver Email Id', dataKey: 'ReceiverEmailID', xlCol: { dataType: 'string', dataFormatter: null } },
  { header: 'Receiver GSTIN', dataKey: 'ReceiverGSTN', xlCol: { dataType: 'string', dataFormatter: null } },
]

export const columnDefsForExeFormat = [
   { headerName: 'S/N', exportHead: 'S/N', field: 'srNo', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '30px', textAlign: 'center'} },
  { headerName: 'LRNO', exportHead: 'LRNO', field: 'LRNO', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '128px', textAlign: 'left'} },
  { headerName: 'Sender Name', exportHead: 'Sender Name', field: 'Sender', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Receiver Name', exportHead: 'Receiver Name', field: 'RecName', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Receiver Contact', exportHead: 'Receiver Contact', field: 'RecMobileNo', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'From City', exportHead: 'From City', field: 'SourceCity', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'To City', exportHead: 'To City', field: 'DestinationCity', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Pay Type', exportHead: 'Pay Type', field: 'PaymentType', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
  { headerName: 'Units', exportHead: 'Units', field: 'Units', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '55px', textAlign: 'right'} },
  { headerName: 'Total OutStanding', exportHead: 'Total OutStanding', field: 'finalAmount', xlCol: { dataType: 'number', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'right'} },
  { headerName: 'Sign of Receiver with Rubber Stamp', exportHead: 'Sign of Receiver with Rubber Stamp', field: 'sign', xlCol: { dataType: 'string', dataFormatter: null }, headerSx:{minWidth: '100px', textAlign: 'left'} },
]

export const exeColumnStyles = {
  0: { cellWidth: 50, halign: 'center', font: 'Roboto', fontSize: 16 },
  1: { cellWidth: 100, halign: 'left', font: 'Roboto', fontSize: 16 },
  2: { cellWidth: 120, halign: 'left', font: 'Roboto', fontSize: 16 },
  3: { cellWidth: 120, halign: 'left', font: 'Roboto', fontSize: 16 },
  4: { cellWidth: 100, halign: 'left', font: 'Roboto', fontSize: 16 },
  5: { cellWidth: 105, halign: 'left', font: 'Roboto', fontSize: 16 },
  6: { cellWidth: 105, halign: 'left', font: 'Roboto', fontSize: 16 },
  7: { cellWidth: 75, halign: 'left', font: 'Roboto', fontSize: 16 },
  8: { cellWidth: 55, halign: 'right', font: 'Roboto', fontSize: 16 },
  9: { cellWidth: 120, halign: 'right', font: 'Roboto', fontSize: 16 },
  10: { cellWidth: 230, halign: 'left', font: 'Roboto', fontSize: 16 },
}