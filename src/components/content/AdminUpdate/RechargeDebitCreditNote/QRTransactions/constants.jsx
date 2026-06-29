export const columnDefs = [
    { header: 'S/N',headerName: 'S/N', field: 'srNo', headerSx: { textAlign: 'right',minWidth:'50px' }, showfilter:false ,allowSorting: true},
    { header: 'Provider',headerName: 'Provider', field: 'Provider', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Business',headerName: 'Business', field: 'Business', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Payment Type',headerName: 'Payment Type', field: 'PayType', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Mode',headerName: 'Mode', field: 'Mode', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Mode Value',headerName: 'Mode Value', field: 'ModeV', headerSx: { textAlign: 'left',minWidth:'150px' }, showfilter:false ,allowSorting: true},
    { header: 'Order ID',headerName: 'Order ID', field: 'OrderID', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction ID',headerName: 'Transaction ID', field: 'TranID', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Initiated On',headerName: 'Transaction Initiated On', field: 'TranIniOn', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Completed',headerName: 'Transaction Completed', field: 'TranCompOn', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Txn. Amount',headerName: 'Txn. Amount', field: 'TranAmt', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Fee',headerName: 'Transaction Fee', field: 'TranFee', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'GST',headerName: 'GST', field: 'GST', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'UTR No.',headerName: 'UTR No.', field: 'utrNo', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Status',headerName: 'Transaction Status', field: 'TranStaus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Payment Status',headerName: 'Payment Status', field: 'PaymentStatus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'LR/Recharge ID',headerName: 'LR/Recharge ID', field: 'PNR', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Trans. Date & Time',headerName: 'Trans. Date & Time', field: 'TransDate', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Consumed Amount',headerName: 'Consumed Amount', field: 'TranAmt', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement Status',headerName: 'Settlement Status', field: 'settelmentStatus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement ID',headerName: 'Settlement ID', field: 'settelmentId', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement Date Time',headerName: 'Settlement Date Time', field: 'settelmentDateTime', headerSx: { textAlign: 'left',minWidth:'130px' }, showfilter:false ,allowSorting: true},
    { header: 'Trans. By User',headerName: 'Trans. By User', field: 'BookedBy', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Action',headerName: 'Action', field: 'action', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
]

export const columnDefsExcel = [
    { header: 'S/N',headerName: 'S/N', field: 'srNo', headerSx: { textAlign: 'right',minWidth:'50px' }, showfilter:false ,allowSorting: true},
    { header: 'Provider',headerName: 'Provider', field: 'provider', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Business',headerName: 'Business', field: 'business', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Payment Type',headerName: 'Payment Type', field: 'paymentType', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Mode',headerName: 'Mode', field: 'mode', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Mode Value',headerName: 'Mode Value', field: 'modeValue', headerSx: { textAlign: 'left',minWidth:'150px' }, showfilter:false ,allowSorting: true},
    { header: 'Order ID',headerName: 'Order ID', field: 'orderId', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction ID',headerName: 'Transaction ID', field: 'transactionId', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Initiated On',headerName: 'Transaction Initiated On', field: 'txnInit', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Completed',headerName: 'Transaction Completed', field: 'txnComp', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Txn. Amount',headerName: 'Txn. Amount', field: 'txnAmt', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Fee',headerName: 'Transaction Fee', field: 'txnFee', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'GST',headerName: 'GST', field: 'gst', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'UTR No.',headerName: 'UTR No.', field: 'utrNo', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Transaction Status',headerName: 'Transaction Status', field: 'txnStatus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Payment Status',headerName: 'Payment Status', field: 'PaymentStatus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'LR/Recharge ID',headerName: 'LR/Recharge ID', field: 'LRNO', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Trans. Date & Time',headerName: 'Trans. Date & Time', field: 'TransDate', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Consumed Amount',headerName: 'Consumed Amount', field: 'txnAmt', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement Status',headerName: 'Settlement Status', field: 'settelmentStatus', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement ID',headerName: 'Settlement ID', field: 'settelmentId', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settlement Date Time',headerName: 'Settlement Date Time', field: 'settelmentDateTime', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Trans. By User',headerName: 'Trans. By User', field: 'bkdByUser', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
]
export const columnDefsOne = [
    { header: 'Provider',headerName: 'Provider', field: 'provider', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Product Name',headerName: 'Product Name', field: 'productName', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Settled Company/Branch',headerName: 'Settled Company/Branch', field: 'companyBranch', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'A/C Name',headerName: 'A/C Name', field: 'accName', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'A/C Number',headerName: 'A/C Number', field: 'accNo', headerSx: { textAlign: 'left',minWidth:'150px' }, showfilter:false ,allowSorting: true},
    { header: 'Bank Name',headerName: 'Bank Name', field: 'bankName', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'IFSC Code',headerName: 'IFSC Code', field: 'ifscCode', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Status',headerName: 'Status', field: 'status', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Action',headerName: 'Action', field: 'action', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
    { header: 'Modified By',headerName: 'Modified By', field: 'modifiedBy', headerSx: { textAlign: 'left',minWidth:'100px' }, showfilter:false ,allowSorting: true},
]
export const QRUpdateTbl1Data = [
    { provider: 'IDFC Bank', productName:'Cargo', companyBranch:'Maven Tech Services Pvt. Ltd.',accName:'test5', accNo:'30794994553',bankName:'SBI',ifscCode:'SBIN0012842',status:'test transfer of Rs. 1/-', modifiedBy:'Santosh', isEdit:true},
    { provider: 'IDFC Bank', productName:'Cargo', companyBranch:'Maven Tech Services Pvt. Ltd.',accName:'test5', accNo:'30794994553',bankName:'SBI',ifscCode:'SBIN0012842',status:'test transfer of Rs. 1/-', modifiedBy:'Santosh', isEdit:true},
]

export const providerList = [{id:2,name:'IDFC Bank'}]
export const businessList = [{id:3,name:'Cargo'}]
export const paymentTypeList = [
    { id: 1, name: 'Booking QR' },
    { id: 7, name: 'Delivery QR' },
    { id: 2, name: 'POS' },
    { id: 3, name: 'Maven' },
    { id: 4, name: 'Branch Recharge' },
    { id: 5, name: 'Agent Vouchers' },
    { id: 6, name: 'Party Recharge' },
]


export const headCellStyles = {
    borderStyle: 'solid',
    borderWidth: '0px 0px',
    backgroundColor: "#BFE1FF",
    fontFamily: 'Roboto',
    fontSize: '12px',
    fontWeight: 600,
    minCellHeight: '44px',
    padding: '7px 12px 7px 12px',
    whiteSpace: "nowrap",
    verticalAlign: 'top',
  }