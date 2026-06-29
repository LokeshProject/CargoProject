export const sourceHeader = [
    { headerName: '', field: "", headerSx: { minWidth: "40px", textAlign: 'right' }, showfilter: false, nextId: "", prevId: "" },
    { headerName: 'Source', field: "Source", headerSx: { minWidth: "250px", textAlign: 'left' }, showfilter: false, nextId: "", prevId: "" },
    { headerName: 'PAID', field: "IsPaid", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsPaidMan", prevId: "" },
    { headerName: 'PAID Manual', field: "IsPaidMan", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsTopay", prevId: "IsPaid" },
    { headerName: 'TOPAY', field: "IsTopay", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsTopayMan", prevId: "IsPaidMan" },
    { headerName: 'TOPAY Manual', field: "IsTopayMan", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsDDDV", prevId: "IsTopay" },
    { headerName: 'TOPAY DDDV', field: "IsDDDV", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsOnAcc", prevId: "IsTopayMan" },
    { headerName: 'ONACCOUNT', field: "IsOnAcc", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsOnAccMan", prevId: "IsDDDV" },
    { headerName: 'ONACCOUNT Manual', field: "IsOnAccMan", headerSx: { minWidth: "140px", textAlign: 'center' }, showfilter: false, nextId: "IsCOD", prevId: "IsOnAcc" },
    { headerName: 'COD', field: "IsCOD", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsSelf", prevId: "IsOnAccMan" },
    { headerName: 'SELF', field: "IsSelf", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "IsFOC", prevId: "IsCOD" },
    { headerName: 'FOC', field: "IsFOC", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: "", prevId: "IsSelf" },
]
export const destinationHeader = [
    { headerName: '', field: "", headerSx: { minWidth: "40px", textAlign: 'right' }, showfilter: false, nextId: '', prevId: '' },
    { headerName: 'Destination', field: "Cityname", headerSx: { minWidth: "250px", textAlign: 'left' }, showfilter: true, nextId: '', prevId: '' },
    { headerName: 'PAID', field: "IsPaid", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsPaidMan', prevId: 'IsFOC' },
    { headerName: 'PAID Manual', field: "IsPaidMan", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsTopay', prevId: 'IsPaid' },
    { headerName: 'TOPAY', field: "IsTopay", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsTopayMan', prevId: 'IsPaidMan' },
    { headerName: 'TOPAY Manual', field: "IsTopayMan", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsDDDV', prevId: 'IsTopay' },
    { headerName: 'TOPAY DDDV', field: "IsDDDV", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsOnAcc', prevId: 'IsTopayMan' },
    { headerName: 'ONACCOUNT', field: "IsOnAcc", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsOnAccMan', prevId: 'IsDDDV' },
    { headerName: 'ONACCOUNT Manual', field: "IsOnAccMan", headerSx: { minWidth: "140px", textAlign: 'center' }, showfilter: false, nextId: 'IsCOD', prevId: 'IsOnAcc' },
    { headerName: 'COD', field: "IsCOD", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsSelf', prevId: 'IsOnAccMan' },
    { headerName: 'SELF', field: "IsSelf", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: 'IsFOC', prevId: 'IsCOD' },
    { headerName: 'FOC', field: "IsFOC", headerSx: { minWidth: "100px", textAlign: 'center' }, showfilter: false, nextId: '', prevId: 'IsSelf' },
]

