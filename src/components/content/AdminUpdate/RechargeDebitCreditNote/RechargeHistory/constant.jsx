import moment from "moment/moment"

export const branchHistoryCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    // { headerName: 'Co.\nID', exportHead: 'Co.\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    // { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nCity', exportHead: 'Branch\nCity', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nID', exportHead: 'Branch\nID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nName', exportHead: 'Branch\nName', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Payment\nMode', exportHead: 'Payment\nMode', field: 'PaymentMode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Bank\nName', exportHead: 'Bank\nName', field: 'BankName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: `Chq/DD/\nRef No.`, exportHead: `Chq/DD/\nRef No.`, field: 'chqNo', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Transaction\nDate & Time', exportHead: 'Transaction\nDate & Time', field: 'transactionDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Deposit\nDate & Time', exportHead: 'Deposit\nDate & Time', field: 'depositDate', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Current\nBalance', exportHead: 'Current\nBalance', field: 'CurrentBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1,minWidth: '100px', align: "right" },
    { headerName: 'Recharge\nAmt.', exportHead: 'Recharge\nAmt.', field: 'RechargeAmount', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Processing\nFees', exportHead: 'Processing\nFees', field: 'ProcessingFee', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Amount\nPaid', exportHead: 'Amount\nPaid', field: 'AmountPaid', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Closing\nBalance', exportHead: 'Closing\nBalance', field: 'ClosingBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Raised\nBy', exportHead: 'Raised\nBy', field: 'RaisedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Status', exportHead: 'Status', field: 'status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Reject Remarks', exportHead: 'Reject Remarks', field: 'RejectReason', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Accepted &\nRejected By', exportHead: 'Accepted &\nRejected By', field: 'AcceptedOrRejectedUser', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left", },
    { headerName: 'Accepted &\nRejected Date', exportHead: 'Accepted &\nRejected Date', field: 'AcceptedOrRejectedDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left",},
    // { headerName: 'Edit', exportHead: 'Edit', field: 'edit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },span:2,minWidth: '100px', align: "left" },
    { headerName: 'Action', exportHead: 'Action', field: 'Action', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" }
]
export const branchHistoryColForSTA = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    // { headerName: 'Co.\nID', exportHead: 'Co.\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    // { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nCity', exportHead: 'Branch\nCity', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nID', exportHead: 'Branch\nID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Branch\nName', exportHead: 'Branch\nName', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Payment\nMode', exportHead: 'Payment\nMode', field: 'PaymentMode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Bank\nName', exportHead: 'Bank\nName', field: 'BankName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: `Chq/DD/\nRef No.`, exportHead: `Chq/DD/\nRef No.`, field: 'chqNo', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Requested\nDate & Time', exportHead: 'Requested\nDate & Time', field: 'transactionDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1,minWidth: '100px', align: "left" },
    { headerName: 'Deposit\nDate & Time', exportHead: 'Deposit\nDate & Time', field: 'depositDate', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Current\nBalance', exportHead: 'Current\nBalance', field: 'CurrentBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1,minWidth: '100px', align: "right" },
    { headerName: 'Recharge\nAmt.', exportHead: 'Recharge\nAmt.', field: 'RechargeAmount', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Processing\nFees', exportHead: 'Processing\nFees', field: 'ProcessingFee', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Amount\nPaid', exportHead: 'Amount\nPaid', field: 'AmountPaid', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Closing\nBalance', exportHead: 'Closing\nBalance', field: 'ClosingBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2,minWidth: '100px', align: "right" },
    { headerName: 'Raised\nBy', exportHead: 'Raised\nBy', field: 'RaisedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Status', exportHead: 'Status', field: 'status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" },
    { headerName: 'Reject\nRemarks', exportHead: 'Reject\nRemarks', field: 'RejectReason', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '150px', align: "left" },
    { headerName: 'Accepted &\nRejected By', exportHead: 'Accepted &\nRejected By', field: 'AcceptedOrRejectedUser', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left", },
    { headerName: 'Accepted &\nRejected Date', exportHead: 'Accepted &\nRejected Date', field: 'AcceptedOrRejectedDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left",},
    // { headerName: 'Edit', exportHead: 'Edit', field: 'edit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },span:2,minWidth: '100px', align: "left" },
    { headerName: 'Action', exportHead: 'Action', field: 'Action', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2,minWidth: '100px', align: "left" }
]
export const partyHistoryCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Co.\nID', exportHead: 'Co.\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    // { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    // { headerName: 'Party\nCity', exportHead: 'Party\nCity', field: 'PartyCity', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Party\nID', exportHead: 'Party\nID', field: 'PartyID', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Party\nName', exportHead: 'Party\nName', field: 'Party', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Payment\nMode', exportHead: 'Payment\nMode', field: 'PaymentMode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Bank\nName', exportHead: 'Bank\nName', field: 'BankName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: `Chq/DD/\nRef No.`, exportHead: `Chq/DD/\nRef No.`, field: 'ReferenceNo', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Transaction\nDate & Time', exportHead: 'Transaction\nDate & Time', field: 'transactionDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left", minWidth: '200px' },
    { headerName: 'Deposit\nDate & Time', exportHead: 'Deposit\nDate & Time', field: 'depositDate', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Current\nBalance', exportHead: 'Current\nBalance', field: 'CurrentBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 1, align: "right" },
    { headerName: 'Recharge\nAmt.', exportHead: 'Recharge\nAmt.', field: 'RechargeAmount', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Processing\nFees', exportHead: 'Processing\nFees', field: 'ProcessingFees', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Amount\nPaid', exportHead: 'Amount\nPaid', field: 'AmountPaid', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Closing\nBalance', exportHead: 'Closing\nBalance', field: 'ClosingBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Raised\nBy', exportHead: 'Raised\nBy', field: 'RaisedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Status', exportHead: 'Status', field: 'RechargeStatus', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Reject\nRemarks', exportHead: 'Reject\nRemarks', field: 'RejectReason', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' },minWidth:150, span: 2,minWidth: '150px', align: "left" },
    { headerName: 'Accepted &\nRejected By', exportHead: 'Accepted &\nRejected By', field: 'AcceptOrRejectedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left", minWidth: '100px' },
    { headerName: 'Accepted &\nRejected Date', exportHead: 'Accepted &\nRejected Date', field: 'AcceptedOrRejectedDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left", minWidth: '100px' },
    // { headerName: 'Edit', exportHead: 'Edit', field: 'edit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Action', exportHead: 'Action', field: 'Action', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" }
]
export const partyHistoryColForSTA = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:50, span: 1, align: "left" },
    // { headerName: 'Co.\nID', exportHead: 'Co.\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    // { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party\nCity', exportHead: 'Party\nCity', field: 'PartyCity', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Party\nID', exportHead: 'Party\nID', field: 'PartyID', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Party\nName', exportHead: 'Party\nName', field: 'Party', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Payment\nMode', exportHead: 'Payment\nMode', field: 'PaymentMode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Bank\nName', exportHead: 'Bank\nName', field: 'BankName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: `Chq/DD/\nRef No.`, exportHead: `Chq/DD/\nRef No.`, field: 'ReferenceNo', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left" },
    { headerName: 'Requested\nDate & Time', exportHead: 'Requested\nDate & Time', field: 'transactionDateTime', xlCol: { dataType: 'number', dataFormatter: null,minWidth:150, halign: 'left' }, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Deposit\nDate & Time', exportHead: 'Deposit\nDate & Time', field: 'depositDate', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Current\nBalance', exportHead: 'Current\nBalance', field: 'CurrentBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 1, align: "right" },
    { headerName: 'Recharge\nAmt.', exportHead: 'Recharge\nAmt.', field: 'RechargeAmount', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Processing\nFees', exportHead: 'Processing\nFees', field: 'ProcessingFees', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Amount\nPaid', exportHead: 'Amount\nPaid', field: 'AmountPaid', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' },minWidth:150, span: 2, align: "right" },
    { headerName: 'Closing\nBalance', exportHead: 'Closing\nBalance', field: 'ClosingBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Raised\nBy', exportHead: 'Raised\nBy', field: 'RaisedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Status', exportHead: 'Status', field: 'RechargeStatus', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" },
    { headerName: 'Reject\nRemarks', exportHead: 'Reject\nRemarks', field: 'RejectReason', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' },minWidth:150, span: 2,minWidth: '150px', align: "left" },
    { headerName: 'Accepted &\nRejected By', exportHead: 'Accepted &\nRejected By', field: 'AcceptOrRejectedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left", minWidth: '100px' },
    { headerName: 'Accepted &\nRejected Date', exportHead: 'Accepted &\nRejected Date', field: 'AcceptedOrRejectedDateTime', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left", minWidth: '100px' },
    // { headerName: 'Edit', exportHead: 'Edit', field: 'edit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Action', exportHead: 'Action', field: 'Action', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' },minWidth:150, span: 2, align: "left" }
]
export const viewLimitUsagesCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "left" },
    { headerName: 'CompanyID', exportHead: 'CompanyID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company Name', exportHead: 'Company Name', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'right' }, span: 1, align: "left" },
    { headerName: 'Branch ID', exportHead: 'Branch ID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit Limit Type', exportHead: 'Credit Limit Type', field: 'CreditLimitType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit Limit', exportHead: 'Credit Limit', field: 'CreditLimit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: `Credit Usages`, exportHead: `Credit Usages`, field: 'LimitUsage', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit Usages in %', exportHead: 'Credit Usages in %', field: 'LimitUsageInPer', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right", minWidth: '120px' },
    { headerName: 'Remaining Credit', exportHead: 'Remaining Credit', field: 'CargoBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Status', exportHead: 'Status', field: 'Status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
]
export const viewLimitUsagesColForPDFExcel = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "left" },
    { headerName: 'Company\nID', exportHead: 'Company\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'right' }, span: 1, align: "left" },
    { headerName: 'Branch\nID', exportHead: 'Branch\nID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Branch\nName', exportHead: 'Branch\nName', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch\nCity', exportHead: 'Branch\nCity', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit Limit\nType', exportHead: 'Credit Limit\nType', field: 'CreditLimitType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit\nLimit', exportHead: 'Credit\nLimit', field: 'CreditLimit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: `Credit\nUsages`, exportHead: `Credit\nUsages`, field: 'LimitUsage', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit Usages\nin %', exportHead: 'Credit Usages\nin %', field: 'LimitUsageInPer', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right", minWidth: '120px' },
    { headerName: 'Remaining\nCredit', exportHead: 'Remaining\nCredit', field: 'CargoBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Status', exportHead: 'Status', field: 'Status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
]
export const partyViewLimitUsagesColForPDFExcel = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company\nID', exportHead: 'Company\nID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company\nName', exportHead: 'Company\nName', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party\nID', exportHead: 'Party\nID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Party\nName', exportHead: 'Party\nName', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party\nCity', exportHead: 'Party\nCity', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit Limit\nType', exportHead: 'Credit Limit\nType', field: 'CreditLimitType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit\nLimit', exportHead: 'Credit\nLimit', field: 'CreditLimit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: `Credit\nUsages`, exportHead: `Credit\nUsages`, field: 'LimitUsage', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit Usages\nin %', exportHead: 'Credit Usages\nin %', field: 'LimitUsageInPer', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right", minWidth: '120px' },
    { headerName: 'Remaining\nCredit', exportHead: 'Remaining\nCredit', field: 'CargoBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Status', exportHead: 'Status', field: 'Status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2, align: "right" },
]
export const partyViewLimitUsagesCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'CompanyID', exportHead: 'CompanyID', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company Name', exportHead: 'Company Name', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party ID', exportHead: 'Party ID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Party Name', exportHead: 'Party Name', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party City', exportHead: 'Party City', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Credit Limit Type', exportHead: 'Credit Limit Type', field: 'CreditLimitType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit Limit', exportHead: 'Credit Limit', field: 'CreditLimit', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: `Credit Usages`, exportHead: `Credit Usages`, field: 'LimitUsage', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Credit Usages in %', exportHead: 'Credit Usages in %', field: 'LimitUsageInPer', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right", minWidth: '120px' },
    { headerName: 'Remaining Credit', exportHead: 'Remaining Credit', field: 'CargoBalance', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Status', exportHead: 'Status', field: 'Status', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 2, align: "right" },
]
export const viewLimitUsagesHeaderCol = [
    { headerName: 'Select Company', exportHead: 'Select Company', field: 'company', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'city', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'branch', xlCol: { dataType: 'string', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
]
export const branchRechargeFilterCol = [
    { headerName: 'Select Company', exportHead: 'Select Company', field: 'company', colSpan: 4, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'From Date', exportHead: 'From Date', field: 'fromDate', colSpan: 4, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'toDate', colSpan: 4, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'city', colSpan: 3, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'branch', colSpan: 4, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
]
export const debitCreditFilterCol = [
    { headerName: 'Select Company', exportHead: 'Select Company', field: 'company', colSpan: 3, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Type', exportHead: 'Transaction Type', field: 'transType', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'city', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'branch', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Date', exportHead: 'Transaction Date', field: 'fromDate', colSpan: 2, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
]
export const debitCreditPartyFilterCol = [
    { headerName: 'Select Company', exportHead: 'Select Company', field: 'company', colSpan: 3, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Type', exportHead: 'Transaction Type', field: 'transType', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party City', exportHead: 'Party City', field: 'city', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party Name', exportHead: 'Party Name', field: 'branch', colSpan: 2, xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Date', exportHead: 'Transaction Date', field: 'fromDate', colSpan: 2, xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
]
export const PdfFooter = (data, userData, totalPagesExp) => {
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
    doc.text(str, doc.internal.pageSize.width - data.settings.margin.left + 130, pageHeight - 5, 'right')
    doc.setFont('Roboto', 'bold')
    doc.text(`Report By : ${userData.strUserName} [ ${userData.strBranchName} ]`, 30, pageHeight - 5)
    doc.text(
        `Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`,
        doc.internal.pageSize.width / 2 -
        (doc.getStringUnitWidth(`Report Time : ${moment(new Date()).format('DD MMM YYYY, ddd, HH:mm')}`) * doc.internal.getFontSize()) / 2 +
        90,
        pageHeight - 5
    )
}
export const debitCreditBranchCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Date', exportHead: 'Transaction Date', field: 'TranDate', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company ID ', exportHead: 'Company ID ', field: 'CompanyID', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company Name', exportHead: 'Company Name', field: 'CompanyName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch ID', exportHead: 'Branch ID', field: 'BranchCode', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Branch City', exportHead: 'Branch City', field: 'CityName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Type', exportHead: 'Transaction Type', field: 'TransactionalType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: `Transaction Amount`, exportHead: `Transaction Amount`, field: 'Amount', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Remark', exportHead: 'Remark', field: 'Remarks', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Request By', exportHead: 'Request By', field: 'UserName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
]
export const debitCreditPartyCol = [
    { headerName: 'S/N', exportHead: 'S/N', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Date', exportHead: 'Transaction Date', field: 'TranDate', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company ID ', exportHead: 'Company ID ', field: 'CompanyId', xlCol: { dataType: 'string', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Company Name', exportHead: 'Company Name', field: 'CompanyName', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party ID', exportHead: 'Party ID', field: 'PartyId', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 2, align: "left" },
    { headerName: 'Party Name', exportHead: 'Party Name', field: 'Party', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Party City', exportHead: 'Party City', field: 'PartyCity', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: 'Transaction Type', exportHead: 'Transaction Type', field: 'TransactionType', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
    { headerName: `Transaction Amount`, exportHead: `Transaction Amount`, field: 'TransactionAmt', xlCol: { dataType: 'number', dataFormatter: null, halign: 'right' }, span: 1, align: "right" },
    { headerName: 'Remark', exportHead: 'Remark', field: 'Remark', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left", minWidth: '100px' },
    { headerName: 'Request By', exportHead: 'Request By', field: 'RequestedBy', xlCol: { dataType: 'number', dataFormatter: null, halign: 'left' }, span: 1, align: "left" },
]

export const transactionalTypeOpt = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Debit Note' },
    { id: 2, name: 'Credit Note' },
]