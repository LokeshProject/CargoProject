import { xlCol } from '../../common/constants'

export const oldSummaryColumns = [
    { headerName: 'Head', exportHead: 'Head', field: 'Head', xlCol, align: 'left' },
    { headerName: 'Transaction Type', exportHead: 'Transaction Type', field: 'TransactionType', xlCol, align: 'left'},
    { headerName: 'Transaction Amount', exportHead: 'Transaction Amount', field: 'TransactionAmount', align: 'right', xlCol: { dataType: 'number' } },
    { headerName: 'Total Amount', exportHead: 'Total Amount', field: 'TotalAmount', align: 'right', xlCol: { dataType: 'number' } },
]

export const newSummaryColumns = [
    { headerName: 'Details (Debit Transaction)', exportHead: 'Details (Debit Transaction)', field: 'Head', xlCol, align: 'left' },
    { headerName: 'Total Amount', exportHead: 'Total Amount', field: 'TransactionType', xlCol: { dataType: 'number' }, align: 'right' },
    { headerName: 'Details (Credit Transactions)', exportHead: 'Details (Credit Transactions)', field: 'TransactionAmount', xlCol, align: 'left' },
    { headerName: 'Total Amount', exportHead: 'Total Amount', field: 'TotalAmount', xlCol: { dataType: 'number' }, align: 'right' },
]

export const buildOldSummaryTableData = (tableData) => {
    const T = tableData?.Table?.[0] || {}
    const T1 = tableData?.Table1?.[0] || {}
    const T2 = tableData?.Table2?.[0] || {}

    const openingBalance = T1?.ClosingBalance ?? 0
    const netbooking = (T.collection ?? 0) - (T.cartage ?? 0) + (T.demurrage ?? 0) - (T.commission ?? 0) - (T.incmg_commission ?? 0)
    const netReceivable1 = (T.incoming_topay ?? 0) - (T.outgoing_topay ?? 0)
    const netReceivable2 = (T.debitnote ?? 0) + (T.BalanceOut ?? 0) + (T.FailedTransPenalty ?? 0) + (T.LRPenalty ?? 0) - (T.creditnote ?? 0) - (T.BalanceIn ?? 0)
    const PaymentReceived = T.pymt_rcvd ?? 0
    const finalAmount = openingBalance + netbooking + netReceivable1 + netReceivable2 - PaymentReceived
    const closingBalance = T2?.ClosingBalance ?? 0
    const creditLimit = T1?.BranchCreditLimit ?? 0

    return [
        { Head: 'Opening Balance (A)', TransactionType: 'A = G (Closing of Prev. Day)', TransactionAmount: '', TotalAmount: openingBalance, dataType: 'entry' },
        { Head: '', TransactionType: 'Collection (a)', TransactionAmount: T.collection ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Cartage (b)', TransactionAmount: T.cartage ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Demurrage (c)', TransactionAmount: T.demurrage ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Booking Commission (d)', TransactionAmount: T.commission ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Delivery Commission (e)', TransactionAmount: T.incmg_commission ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: 'Net Booking (B)', TransactionType: 'B = ( a - b + c - d - e )', TransactionAmount: '', TotalAmount: netbooking, dataType: 'entry' },
        { Head: '', TransactionType: 'Add: Incoming ToPay (f)', TransactionAmount: T.incoming_topay ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Less: Outgoing ToPay (g)', TransactionAmount: T.outgoing_topay ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: 'Net Receivable (C)', TransactionType: 'C = ( f - g )', TransactionAmount: '', TotalAmount: netReceivable1, dataType: 'entry' },
        { Head: '', TransactionType: 'Debit Note (h)', TransactionAmount: T.debitnote ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Balance Out (h1)', TransactionAmount: T.BalanceOut ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Failed Transaction Penalty (h2)', TransactionAmount: T.FailedTransPenalty ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Refund LR Penalty (h3)', TransactionAmount: T.LRPenalty ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Credit Note (i)', TransactionAmount: T.creditnote ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: '', TransactionType: 'Balance In (i1)', TransactionAmount: T.BalanceIn ?? 0, TotalAmount: '', dataType: 'entry' },
        { Head: 'Net Collectable (D)', TransactionType: 'D = ( h+h1+h2+h3-i-i1 )', TransactionAmount: '', TotalAmount: netReceivable2, dataType: 'entry' },
        { Head: 'Payment Received (E)', TransactionType: 'E = Amt. Recd.', TransactionAmount: '', TotalAmount: PaymentReceived, dataType: 'entry' },
        { Head: 'Final Amount (F)', TransactionType: 'F = ( A + B + C + D - E )', TransactionAmount: '', TotalAmount: finalAmount.toFixed(2), dataType: 'entry' },
        { Head: '', TransactionType: 'On-Account Collection (j)', TransactionAmount: '', TotalAmount: T.onacc_bkg ?? 0, dataType: 'entry' },
        { Head: 'Closing Balance (G)', TransactionType: 'G = F - (j)', TransactionAmount: '', TotalAmount: closingBalance, dataType: 'entry' },
        { Head: '', TransactionType: '', TransactionAmount: 'Credit Limit', TotalAmount: creditLimit, dataType: 'entry' },
        { Head: '', TransactionType: '', TransactionAmount: 'Usable Balance', TotalAmount: parseFloat(closingBalance - creditLimit).toFixed(2), dataType: 'entry' },
    ]
}

export const buildNewSummaryTableData = (tableData) => {
    const T = tableData?.Table?.[0] || {}
    const T1 = tableData?.Table1?.[0] || {}
    const T2 = tableData?.Table2?.[0] || {}

    const openingBalance = T1?.ClosingBalance ?? 0
    const closingBalance = T2?.ClosingBalance ?? 0
    const creditLimit = T1?.BranchCreditLimit ?? 0

    const debitTotal = (T.collection ?? 0) + (T.demurrage ?? 0) + (T.incoming_topay ?? 0) + (T.debitnote ?? 0) + (T.BalanceOut ?? 0) + (T.FailedTransPenalty ?? 0) + (T.LRPenalty ?? 0)
    const creditTotal = (T.cartage ?? 0) + (T.commission ?? 0) + (T.incmg_commission ?? 0) + (T.outgoing_topay ?? 0) + (T.creditnote ?? 0) + (T.BalanceIn ?? 0) + (T.pymt_rcvd ?? 0) + (T.onacc_bkg ?? 0)

    return [
        { Head: 'Opening Balance', TransactionType: openingBalance, TransactionAmount: '', TotalAmount: '', dataType: 'entry' },
        { Head: 'Total Collection Amount', TransactionType: T.collection ?? 0, TransactionAmount: 'Cartage Commission', TotalAmount: T.cartage ?? 0, dataType: 'entry' },
        { Head: 'Demurrage Charges', TransactionType: T.demurrage ?? 0, TransactionAmount: 'Booking Commission', TotalAmount: T.commission ?? 0, dataType: 'entry' },
        { Head: 'Incoming ToPay Amount', TransactionType: T.incoming_topay ?? 0, TransactionAmount: 'Delivery Commission', TotalAmount: T.incmg_commission ?? 0, dataType: 'entry' },
        { Head: 'Debit Note', TransactionType: T.debitnote ?? 0, TransactionAmount: 'Outgoing ToPay Amount', TotalAmount: T.outgoing_topay ?? 0, dataType: 'entry' },
        { Head: 'Balance Out', TransactionType: T.BalanceOut ?? 0, TransactionAmount: 'Credit Note', TotalAmount: T.creditnote ?? 0, dataType: 'entry' },
        { Head: 'Failed Transaction Penalty', TransactionType: T.FailedTransPenalty ?? 0, TransactionAmount: 'Balance In', TotalAmount: T.BalanceIn ?? 0, dataType: 'entry' },
        { Head: 'Refund LR Penalty', TransactionType: T.LRPenalty ?? 0, TransactionAmount: 'Recharge', TotalAmount: T.pymt_rcvd ?? 0, dataType: 'entry' },
        { Head: '', TransactionType: '', TransactionAmount: 'On-Account Collection', TotalAmount: T.onacc_bkg ?? 0, dataType: 'entry' },
        { Head: 'Total Amount', TransactionType: debitTotal, TransactionAmount: 'Total Amount', TotalAmount: creditTotal, dataType: 'total',align: { Head: 'left', TransactionType: 'right',TransactionAmount: 'left', TotalAmount: 'right' } },
        { Head: 'Closing Balance', TransactionType: closingBalance, TransactionAmount: '', TotalAmount: '', dataType: 'entry' },
        { Head: 'Credit Limit', TransactionType: creditLimit, TransactionAmount: '', TotalAmount: '', dataType: 'entry' },
        { Head: 'Usable Balance', TransactionType: parseFloat(closingBalance - creditLimit).toFixed(2), TransactionAmount: '', TotalAmount: '', dataType: 'entry' },
    ]
}