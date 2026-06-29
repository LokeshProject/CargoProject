export const columnDefs = [
  { headerName: 'Select', field: 'Select', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'SN', field: "SN", headerSx: { minWidth: "30px" }, showfilter: false },
  { headerName: 'Company Name', field: "CompanyName", headerSx: { minWidth: "140px" }, showfilter: true },
  { headerName: 'Branch Name', field: "BranchName", headerSx: { minWidth: "122px" }, showfilter: true },
  { headerName: 'Br. Code', field: "BranchCode", headerSx: { minWidth: "80px" }, showfilter: true },
  { headerName: 'State', field: "Statename", headerSx: { minWidth: "90px" }, showfilter: true },
  { headerName: 'City', field: "CityName", headerSx: { minWidth: "90px" }, showfilter: true },
  { headerName: 'User ID', field: "UserID", headerSx: { minWidth: "80px" }, showfilter: true },
  { headerName: 'User Name', field: "UserName", headerSx: { minWidth: "140px" }, showfilter: true },
  { headerName: 'Mobile No.', field: "ContactNo", headerSx: { minWidth: "80px" }, showfilter: true },
  { headerName: 'Role Right', field: "RoleName", headerSx: { minWidth: "120px" }, showfilter: true },
  { headerName: 'Crew Name', field: "CrewType", headerSx: { minWidth: "100px" }, showfilter: true },
  { headerName: 'Crew Type', field: "CrewName", headerSx: { minWidth: "125px" }, showfilter: true },
  { headerName: 'Status', field: "IsActive", headerSx: { minWidth: "63px" }, showfilter: false },
  { headerName: 'Edit', field: "Btn", headerSx: { minWidth: "63px" }, showfilter: false },
  { headerName: 'DownloadQR', field: "dwnQR", headerSx: { minWidth: "63px" }, showfilter: false },
]
export const statusOpt = [{ name: "Active", id: 1 }, { name: "InActive", id: 0 }]
export const crewTypeData = [{ name: "Driver", id: 1 }, { name: "Conductor", id: 0 }]
export const ApprAuthority = [{ name: "Approval from Senior Management", id: 1 }, { name: "Approval from Higher Management", id: 2 }]
export const userRollColumnDefs = [
  { headerName: 'S/N ', field: "S/N ", headerSx: { minWidth: "30px" }, showfilter: false },
  { headerName: 'Roll ID', field: "RoleID", headerSx: { minWidth: "48px" }, showfilter: false },
  { headerName: 'Category Name', field: "RoleName", headerSx: { minWidth: "120px" }, showfilter: true },
  { headerName: 'Description', field: "Description", headerSx: { minWidth: "150px" }, showfilter: true },
  { headerName: 'Menu Rights', field: "Statename", headerSx: { minWidth: "110px" }, showfilter: false },
  { headerName: 'Luggage Rights', field: "CityName", headerSx: { minWidth: "135px" }, showfilter: false },
  { headerName: 'Booking,Account,QR and Special Rights ', field: "UserID", headerSx: { minWidth: "300px" }, showfilter: false },
  { headerName: 'Modified By User', field: "ModifiedByUserName", headerSx: { minWidth: "80px" }, showfilter: true },
  { headerName: 'Modified By Branch Name', field: "ModifiedByBranchName", headerSx: { minWidth: "165px" }, showfilter: true },
  { headerName: 'Modified Date & Time', field: "RoleName", headerSx: { minWidth: "135px" }, showfilter: false },
  { headerName: 'Status', field: "CrewType", headerSx: { minWidth: "36px" }, showfilter: false },
  { headerName: 'Edit', field: "Btn", headerSx: { minWidth: "60px" }, showfilter: false },
]

export const UserRollRightsPageTab = ['Luggage BOOKING RIGHTS ', 'CASH BOOK RIGHTS',]
export const BookAccSpecialTabs = ['Bus Booking Rights ', 'Special Rights', 'Accounting Rights', 'QR Transaction Rights']

export const UserRollRightPageTabIds = (index) => {
  return {
    id: `UserRollRightPage-tab-${index}`,
    'aria-controls': `UserRollRightPage-tabpanel-${index}`,
  }
}
export const LuggBookRightscolumn = [
  { headerName: 'Transactions Type', field: "Transactions Type", headerSx: { textAlign: "left", minWidth: "168px" }, showfilter: true },
  { headerName: 'Paid', field: "Paid", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: true },
  { headerName: 'Paid Manual', field: "Paid Manual", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'To Pay', field: "To Pay", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'To Pay Manual', field: "To Pay Manual", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'On Account', field: "On Account", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'OnAcc. Manual', field: "OnAcc. Manual", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'FOC', field: "FOC", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'COD', field: "COD", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'Self', field: "Self", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'To Pay DDDV', field: "To Pay DDDV", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },

]

export const URRBRMidLeftData = [
  { heading: 'Allow Fare Change on Booking Page', dropValue: "Limited", dropId: 1, FInpLabel: "Rs", SInpLabel: "%", FInpVal: 10, SInpVal: 0, dropField: "AllowFareChange", amtField: "LimitOnFareChange", perField: "LimitOnFareChangePer" },
  { heading: 'Allow Hamali Edit on Booking Page', dropValue: "Limited", dropId: 1, FInpLabel: "Rs/Unit", SInpLabel: "Rs/LR", FInpVal: 10, SInpVal: 0, dropField: "AllowHamaliEdit", amtField: "MaxHamaliPerUnit", perField: "MaxHamaliPerLR" },
  { heading: 'Allow Opt.Hamali Edit on Bkg.Page', dropValue: "Limited", dropId: 1, FInpLabel: "Rs/Unit", SInpLabel: "Rs/LR", FInpVal: 10, SInpVal: 0, dropField: "AllowOperatorHamaliEdit", amtField: "MaxOperatorHamaliPerUnit", perField: "MaxOperatorHamaliPerLR" },
  { heading: 'Allow Del. Charge Edit on Del. Page', dropValue: "Limited", dropId: 1, FInpLabel: "Rs", SInpLabel: "%", FInpVal: 10, SInpVal: 0, dropField: "AllowDelChgChange", amtField: 0, perField: "LimitOnDelChange" },
  { heading: 'Allow Dem. Charge Edit on Del. Page', dropValue: "Limited", dropId: 1, FInpLabel: "Rs", SInpLabel: "%", FInpVal: 10, SInpVal: 0, dropField: "AllowDemChgChange", amtField: 0, perField: "LimitOnDemChange" },
]
export const accessName = {
  NO_RIGHTS: 0,
  LIMITED: 1,
  UNLIMITED: 2
}
export const accessNameV2 = {
  NOT_ENABLED: 0,
  NO_RIGHTS: 1,
  LIMITED: 2,
  UNLIMITED: 3
}
export const URRBRMidLeftDropData = [
  { dropValue: 'No Rights', dropId: accessName.NO_RIGHTS },
  { dropValue: 'Limited', dropId: accessName.LIMITED, },
  { dropValue: 'Unlimited', dropId: accessName.UNLIMITED, },
]

export const URRBRMidLeftDropDataV2 = [
  { dropValue: 'Not Enabled', dropId: accessNameV2.NOT_ENABLED },
  { dropValue: 'No Rights', dropId: accessNameV2.NO_RIGHTS },
  { dropValue: 'Limited', dropId: accessNameV2.LIMITED, },
  { dropValue: 'Unlimited', dropId: accessNameV2.UNLIMITED, },
]
export const dashboardAccessLevels = [
  {name:"Logged In User", id: 0},
  {name:"All User of Own Branch", id: 1},
  {name:"All Branch of All Cities", id: 4},
  {name:"All Companies of Group", id: 5},
]

// export const URRBRMidFCheckBoxList = [
//   { label: 'Branch Inquiry', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchDetSMS", isTableData: false },
//   { label: 'Branch Incharge', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchInchargeRights", isTableData: false },
//   { label: 'Allow RollBack', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowRollBack", isTableData: false },
//   { label: 'Allow Dispatch', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDispatch", isTableData: true, field2: "Allowed", BookingRightsID: 3 },
//   { label: 'Allow Cancel Dispatch', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelDispatch", isTableData: true, field2: "Allowed", BookingRightsID: 5 },
//   { label: 'Allow Receive', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AloowReceive", isTableData: true, field2: "Allowed", BookingRightsID: 4 },
//   { label: 'Allow LIT Receive', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowLitReceive", isTableData: false },
//   { label: 'Allow Branch Transfer', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchTrans", isTableData: true, field2: "Allowed", BookingRightsID: 8 },
//   { label: 'Allow Update (Limited)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdate", isTableData: false },
//   { label: 'Allow Update (All Field)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateAll", isTableData: false },
//   { label: 'Allow Delivery RCM', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "IsDeliveryRCM", isTableData: false },
//   { label: 'Allow Booking RCM', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "IsBookingRCM", isTableData: false },
// ]
export const URRBRMidFCheckBoxList = [
  { label: 'Branch Inquiry', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchDetSMS", isTableData: false },
  { label: 'Allow Offline Booking', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowOfflineBook", isTableData: true, field2: "Allowed", BookingRightsID: 11 },
  { label: 'Allow Branch Transfer', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchTrans", isTableData: true, field2: "Allowed", BookingRightsID: 8 },
  { label: 'Allow Branch Transfer Rec.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchTransRec", isTableData: true, field2: "Allowed", BookingRightsID: 9 },
  { label: 'Allow Dispatch', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDispatch", isTableData: true, field2: "Allowed", BookingRightsID: 3 },
  { label: 'Allow Dispatch Godown', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDispatchGodown", isTableData: false },
  { label: 'Allow Cancel Dispatch', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelDispatch", isTableData: true, field2: "Allowed", BookingRightsID: 5 },
  { label: 'Allow Receive', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AloowReceive", isTableData: true, field2: "Allowed", BookingRightsID: 4 },
  { label: 'Allow LIT Receive', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowLitReceive", isTableData: false },
  { label: 'Allow Short Receipt', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowShortReceipt", isTableData: false },
  { label: 'Allow ToPay Delivery Disc.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDeliveryDisc", isTableData: false },
  { label: 'Allow Cancel Delivery', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelDelivery", isTableData: true, field2: "Allowed", BookingRightsID: 10 },
  { label: 'Allow User Selection', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchselection", isTableData: false, field2: "Allowed", BookingRightsID: 10 },
  { label: 'Allow Export PDF', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowPrintandPdf", isTableData: false },


]
// export const URRBRMidSCheckBoxList = [
//   { label: 'Admin. Update Cancel Disp.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminCancelDispatch", isTableData: false },
//   { label: 'Admin. Update Cancel Rec.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminCancelReceive", isTableData: false },
//   { label: 'Admin. Update Disp. Chng.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminDispatchChange", isTableData: false },
//   { label: 'Allow ToPay Delivery Disc.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDeliveryDisc", isTableData: false },
//   { label: 'View All User Out For Del.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUserViewAllDelivery", isTableData: false },
//   { label: 'View All Branch Out For Del.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUserChangeBranch", isTableData: false },
//   { label: 'Allow Branch Transfer Rece.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchTransRec", isTableData: true, field2: "Allowed", BookingRightsID: 9 },
//   { label: 'Allow Cancel Delivery', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelDelivery", isTableData: true, field2: "Allowed", BookingRightsID: 10 },
//   { label: 'Allow Offline Booking', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowOfflineBook", isTableData: true, field2: "Allowed", BookingRightsID: 11 },
//   { label: 'Allow Update EWB/Dest.Br.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "UpdateEwbDestBr", isTableData: true, field2: "Allowed", BookingRightsID: 12 },
//   { label: 'Allow Update Demurrage', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateDem", isTableData: true, field2: "Allowed", BookingRightsID: 13 },
//   { label: 'Allow Dispatch Godown', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowDispatchGodown", isTableData: false },
// ]
export const URRBRMidSCheckBoxList = [
  { label: 'Admin Cancel Dispatch.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminCancelDispatch", isTableData: false },
  { label: 'Admin Cancel Receive', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminCancelReceive", isTableData: false },
  { label: 'Admin Dispatch Change', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminDispatchChange", isTableData: false },
  { label: 'Admin Destination Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminDestinationChange", isTableData: false },
  { label: 'Admin Sender/Receiver Change', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminSendAndRecChange", isTableData: false },
  { label: 'Allow RollBack LR', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowRollBack", isTableData: false },
  { label: 'Allow Update Eway Bill Number', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "UpdateEwbDestBr", isTableData: true, field2: "Allowed", BookingRightsID: 12 },
  { label: 'Allow Update Demurrage Charge', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateDem", isTableData: true, field2: "Allowed", BookingRightsID: 13 },
  { label: 'Allow Show Additional', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowShowAdditional", isTableData: false },
  { label: 'Allow Update (Limited)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdate", isTableData: false },
  { label: 'Allow Update (All Field)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateAll", isTableData: false },
  { label: 'Allow Update of Other Branch', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateOtherBranches", isTableData: false },
  { label: 'Mark as Lost', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowMarkAsLost", isTableData: false },
  { label: 'Allow Group of Companies', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowGroupofCompanies", isTableData: false },
]
// export const URRBRMidThCheckBoxList = [
//   { label: 'Allow Update of Other Branch', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUpdateOtherBranches", isTableData: false },
//   { label: 'Allow Reprint', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowReprint", isTableData: false },
//   { label: 'Allow View All Br. Report', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowViewAllBranchReport", isTableData: false },
//   { label: 'Allow View All Br. City Report', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowViewAllBranchOfCityReport", isTableData: false },
//   { label: 'Allow Export Excel', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowExportExcel", isTableData: false },
//   { label: 'Allow Short Receipt', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowShortReceipt", isTableData: false },
//   { label: 'Allow Party Booking', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowPartyBooking", isTableData: false },
//   { label: 'Allow Party Voucher', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowPartyVoucher", isTableData: false },
//   { label: 'Allow All Branch LR Cancel', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAllBranchLRCancel", isTableData: false },
//   { label: 'Allow Show Additional', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowShowAdditional", isTableData: false },
//   { label: 'Admin Update Dest.Chng.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminDestinationChange", isTableData: false },
//   { label: 'Admin Update Send/Rec. Chng.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAdminSendAndRecChange", isTableData: false },
//   { label: 'Allow Cancel thru Any Br. & User', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelThruAnyBrAndUser", isTableData: false },
// ]
export const URRBRMidThCheckBoxList = [
  { label: 'Allow Party Booking', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowPartyBooking", isTableData: false },
  { label: 'Allow Party Voucher', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowPartyVoucher", isTableData: false },
  { label: 'Allow Delivery RCM', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "IsDeliveryRCM", isTableData: false },
  { label: 'Allow Booking RCM', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "IsBookingRCM", isTableData: false },
  { label: 'Branch Incharge', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowBranchInchargeRights", isTableData: false },
  { label: 'All Branch All City Report', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowViewAllBranchReport", isTableData: false },
  { label: 'All Branch Own City Report', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowViewAllBranchOfCityReport", isTableData: false },
  { label: 'Allow Reprint', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowReprint", isTableData: false },
  { label: 'Allow Export Excel', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowExportExcel", isTableData: false },
  { label: 'Allow All Branch LR Cancel', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowAllBranchLRCancel", isTableData: false },
  // { label: 'Allow Cancel thru Any Br. & User', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowCancelThruAnyBrAndUser", isTableData: false },
  { label: 'View All User Out For Del.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUserViewAllDelivery", isTableData: false },
  { label: 'View All Branch Out For Del.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowUserChangeBranch", isTableData: false },
  { label: 'Disallow Fare Reduction', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "DisallowFareReduction", isTableData: false },
  { label: 'Allow Export Commi. Master', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8, field: "AllowExportCommission", isTableData: false },
]

export const URRCBRLeftCheckBoxList = [
  { label: 'Allow Cashbook Bank Pay', id: "Quota_Branch", Active: 1, field: "AllowCBBankPay", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3 },
  { label: 'Allow Cashbook Entry Own Branch', id: "Quota_Branch", Active: 1, field: "AllowCBEntryOwnBranch", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9 },
  { label: 'Allow Cashbook Bank Receive', id: "Quota_Branch", Active: 0, field: "AllowCBBankReceive", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3 },
  { label: 'Allow Cashbook Entry All Branch', id: "Quota_Branch", Active: 0, field: "AllowCBEntryAllBranch", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9 },
  { label: 'Allow Cashbook Ledger Pay', id: "Quota_Branch", Active: 0, field: "AllowCBLadgerPay", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3 },
  { label: 'Allow Cashbook Entry Franchisee', id: "Quota_Branch", Active: 1, field: "AllowCBEntryFranchise", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9 },
  { label: 'Allow Cashbook Ledger Receive', id: "Quota_Branch", Active: 1, field: "AllowCBLadgerReceive", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3 },
  { label: 'Allow Cashbook Bank To Bank Settlment', id: "Quota_Branch", Active: 0, field: "AllowCBBankToBank", nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9 },

]

export const BookAccSpecialcolumn = [
  { headerName: 'Transactions Type', field: "BookingRightsName", headerSx: { textAlign: "left", minWidth: "212px" }, disableField: [], prevId: "", nextId: "", id: "" },
  { headerName: 'Confirm', field: "Confirm", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [2, 3], prevId: "BBRGuest", nextId: "BBRPhone", id: "BBRConfirm" },
  { headerName: 'Phone', field: "Phone", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [12, 13], prevId: "BBRConfirm", nextId: "BBRAgentConfirm", id: "BBRPhone" },
  { headerName: 'Agent Confirm', field: "AgentConfirm", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [2, 3, 12, 13], prevId: "BBRPhone", nextId: "BBRAgentPhone", id: "BBRAgentConfirm" },
  { headerName: 'Agent Phone', field: "AgentPhone", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [12, 13], prevId: "BBRAgentConfirm", nextId: "BBRBranchConfirm", id: "BBRAgentPhone" },
  { headerName: 'Branch Confirm', field: "BranchConfirm", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [2, 3], prevId: "BBRAgentPhone", nextId: "BBRBranchPhone", id: "BBRBranchConfirm" },
  { headerName: 'Branch Phone', field: "BranchPhone", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [12, 13], prevId: "BBRBranchConfirm", nextId: "BBRBranchPhone", id: "BBRBranchPhone" },
  { headerName: 'Guest', field: "Guest", headerSx: { textAlign: "left", minWidth: "100px" }, disableField: [2, 3], prevId: "BBRBranchPhone", nextId: "BBRConfirm", id: "BBRGuest" },

]

export const BookAccSpecialCheckBoxList = [
  { label: 'Allow Expense Entry Change', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3, field: "AllowExpenseEntryChange" },
  { label: 'Allow Expense Entry Approval', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9, field: "AllowExpenseEntryApproval" },
  { label: 'Allow Journal Entry Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3, field: "AllowJournalEntryChange" },
  { label: 'Allow Journal Entry Approval', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9, field: "AllowJournalEntryApproval" },
  { label: 'Allow Receipt Voucher Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3, field: "AllowReceiptVoucherChange" },
  { label: 'Allow Receipt Voucher Approval', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9, field: "AllowReceiptVoucherApproval" },
  { label: 'Allow Contra Entry Change', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3, field: "AllowContraEntryChange" },
  { label: 'Allow Contra Entry Approval', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9, field: "AllowContraEntryApproval" },
  { label: 'Allow Any Division', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 3, field: "AllowAnyDivision" },
  { label: 'Allow Backdate Entry For Expense And Receipt', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 9, field: "AccountingReportBackdateDaysRestriction" },
]

export const QRTransactionColumn = [
  { headerName: 'Booking ', field: "Booking ", headerSx: { textAlign: "left", minWidth: "150px" }, showfilter: true },
  { headerName: 'User', field: "User", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch', field: "Branch", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
  { headerName: 'Company', field: "Company", headerSx: { textAlign: "left", minWidth: "100px" }, showfilter: false },
]
export const QRTransactionTableData = [
  { Booking: 'Self', User: 1, Branch: 1, Company: 1, field1: "AllowQRUserSelf", field2: "AllowQRBranchSelf", field3: "AllowQRCompany" },
  { Booking: 'Other', User: 0, Branch: 0, field1: "AllowQRUserOther", field2: "AllowQRBranchOther", field3: "" },
  { Booking: 'Same City', User: 1, Branch: 0, field1: "AllowQRUserSameCity", field2: "AllowQRBranchSameCity", field3: "" },
]

export const MaxSeatsBookData = [{ value: "Un Limited", id: 0 }, { value: "1", id: 1 }, { value: "2", id: 2 }, { value: "3", id: 3 }, { value: "4", id: 4 },
{ value: "5", id: 5 }, { value: "6", id: 6 }, { value: "7", id: 7 }, { value: "8", id: 8 }, { value: "9", id: 9 }, { value: "10", id: 10 }, { value: "11", id: 11 }]
export const busSheduleData = [{ value: "No Rights", id: 0 }, { value: "All", id: 1 }, { value: "Own Route", id: 2 }]
export const FBUserModifyData = [{ value: "Online Booking", id: 1 }, { value: "Off Line Booking", id: 0 }, { value: "Both", id: -1 }]
export const fareChngBookPageData = [{ value: 'Limited', id: 1, }, { value: 'Un Limited', id: 2, }, { value: 'No Rights', id: 0 }, { value: 'Limited Excl. Aisle', id: 3 }, { value: 'Unlimited for Aisle', id: 4 }, { value: 'No Right V2', id: 5 }, { value: 'Limited V2', id: 6 }, { value: 'Unlimited V2', id: 7 }]
export const allowCancelChrgData = [{ value: 'Limited', id: 1, }, { value: 'No Rights', id: 0 }]
export const allowRSTTData = [{ value: 'Own Branch', id: 1, }, { value: 'Other Branch', id: 2, }, { value: 'Both', id: -1, }]
export const DisableChartTransferData = [{ value: 'Disable Chart Transfer After Depature', id: 1, }, { value: 'Disable Chart Transfer On Same Day', id: 2, }, { value: 'Disable Chart Transfer On Future Date', id: 3, }]
export const disChartTraData = [
  { value: "1", id: 1 }, { value: "2", id: 2 }, { value: "3", id: 3 }, { value: "4", id: 4 },
  { value: "5", id: 5 }, { value: "6", id: 6 }, { value: "7", id: 7 }, { value: "8", id: 8 },
  { value: "9", id: 9 }, { value: "10", id: 10 }, { value: "11", id: 11 }, { value: "12", id: 12 },
  { value: "13", id: 13 }, { value: "14", id: 14 }, { value: "15", id: 15 }, { value: "16", id: 16 },
  { value: "17", id: 17 }, { value: "18", id: 18 }, { value: "19", id: 19 }, { value: "20", id: 20 },
  { value: "21", id: 21 }, { value: "22", id: 22 }, { value: "23", id: 23 }, { value: "24", id: 24 },
  { value: "25", id: 25 }, { value: "26", id: 26 }, { value: "27", id: 27 }, { value: "28", id: 28 },
  { value: "29", id: 29 }, { value: "30", id: 30 }, { value: "31", id: 31 }, { value: "32", id: 32 },
  { value: "33", id: 33 }, { value: "34", id: 34 }, { value: "35", id: 35 }, { value: "36", id: 36 },
  { value: "37", id: 37 }, { value: "38", id: 38 }, { value: "39", id: 39 }, { value: "40", id: 40 },
  { value: "41", id: 41 }, { value: "42", id: 42 }, { value: "43", id: 43 }, { value: "44", id: 44 },
  { value: "45", id: 45 }, { value: "46", id: 46 }, { value: "47", id: 47 }, { value: "48", id: 48 },
  { value: "49", id: 49 }, { value: "50", id: 50 }, { value: "51", id: 51 }, { value: "52", id: 52 },
  { value: "53", id: 53 }, { value: "54", id: 54 }, { value: "55", id: 55 }, { value: "56", id: 56 },
  { value: "57", id: 57 }, { value: "58", id: 58 }, { value: "59", id: 59 }, { value: "60", id: 60 }
]
export const URRSpecialRightsLeftData = [
  { heading: 'Allow Reprint of Seat Trans. Tickets', label: "", dropValue: "Own Branch", dropId: 1, Active: 1, IsDrop: 1, IsInp: 0, data: allowRSTTData, disabled: true, field: "allowReprintSTTicket" },
  { heading: 'Allow Reprint of Chart Trans. Ticket', label: "", dropValue: "Own Branch", dropId: 1, Active: 1, IsDrop: 1, IsInp: 0, data: allowRSTTData, disabled: true, field: "allowReprintCTTicket" },
  { heading: 'Allow Booking After Minutes', label: "Min.(Same Day)", dropValue: "0", dropId: 1, Active: 1, IsDrop: 0, InpValue: "0", IsInp: 1, data: disChartTraData, disabled: false, field: "allowBookAfterMin" },
  { heading: 'Allow Cancel After Minutes', label: "Min.(Same Day)", dropValue: "0", dropId: 3, Active: 1, IsDrop: 0, InpValue: "0", IsInp: 1, data: disChartTraData, disabled: false, field: "allowBookCancelrMin" },
  { heading: 'Allow Backdate Booking', label: "No. of Days", InpValue: "5", dropId: 2, Active: 1, IsDrop: 0, IsInp: 1, disabled: false, field: "allowBackDateBook" },
  { heading: 'Allow Backdate Cancellation', label: "No. of Days", InpValue: "5", dropId: 2, Active: 1, IsDrop: 0, IsInp: 1, disabled: false, field: "allowBackDateCancel" },
  { heading: 'Disable Backdate Selection ', label: "No. of Days", InpValue: "5", dropId: 2, Active: 1, IsDrop: 0, IsInp: 1, disabled: false, field: "allowBackDateSelection" },
  { heading: 'Allow Max Seats Bookings', label: "", dropValue: "Own Route", dropId: 2, Active: 1, IsDrop: 1, IsInp: 0, data: MaxSeatsBookData, disabled: true, field: "allowMaxSeatBook" },
  { heading: 'Allow Bus Schedule', label: "", dropValue: "Own Route", dropId: 2, Active: 1, IsDrop: 1, IsInp: 0, data: busSheduleData, disabled: true, field: "allowBusShedule" },
  { heading: 'Allow bus payments', label: "", dropValue: "Own Route", dropId: 2, Active: 1, IsDrop: 1, IsInp: 0, data: busSheduleData, disabled: true, field: "allowBusPayment" },
  { heading: 'Allow Stop Booking', label: "", dropValue: "Own Route", dropId: 2, Active: 1, IsDrop: 1, IsInp: 0, data: busSheduleData, disabled: true, field: "allowStopBook" },
  { heading: 'No. Of Phone Booking Allowed', label: "", dropValue: "Own Route", dropId: 2, Active: 1, IsDrop: 1, IsInp: 0, data: MaxSeatsBookData, disabled: true, field: "allowNoOfPhoneBook" },

]

export const URRSpecialRightsCheckBoxList = [
  { label: 'Allow Arrangement Transfer', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowArrangeMentTrans" },
  { label: 'Allow Inspection', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowInspaction" },
  { label: 'Allow Cancel Chart Rights For User', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowCancelChartRightForUser" },
  { label: 'Allow Boarded', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowBoarded" },
  { label: 'Allow Unboarded', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowUnBoarded" },
  { label: 'Allow PNR Invalidate', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowPNRInvalidate" },
  { label: 'Allow Vehicle Maintenance', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowVehicleMaintenance" },
  { label: 'Change Payment Mode', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "ChangePayMode" },
  { label: 'Allow Pkp/Drp Change In Trip Schedule', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowPkpDropChange" },
  { label: 'Allow Add Quota', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowCheckQuota" },
  { label: 'Allow Remove Quota', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowRemoveQuota" },
  { label: 'Allow Prepaid Agents Booking', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowPrePaidAgentsBook" },
  { label: 'Allow Net Rate Payout For Agent Bkg.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowNetRatePayOut" },
  { label: 'Allow Full Refund (Other Tickets)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowFullRefundOther" },
  { label: 'Allow Full Refund (Agent Tickets)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowFullRefundAgent" },
  { label: 'Allow Voucher Deletion', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowVoucherDeletion" },
  { label: 'Allow Voucher Write-Off', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowVoucherWriteOff" },
  { label: 'Allow Refund Agent Ticket', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowRefundAgentTicket" },
  { label: 'Allow Seat Wise Pricing', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowSeatWisePricing" },
  { label: 'Allow Seat Lock / Unlock', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowSeatLockUnLock" },
  { label: 'Allow Generate Online Agent Voucher', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowGenOnliAgentVoucher" },
  { label: 'Allow Voucher Net Actual Amt. Chng.', id: "Quota_Branch", Active: 1, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowVoucherNetActAmt" },
  { label: 'Allow Voucher Actual Amt. Chng.', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowVoucherActAmt" },
  { label: 'Allow Transaction Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowTransactionChange" },
  { label: 'Allow Finish Chart Fare Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowFinishChartFareChange" },
  { label: 'Allow Modification On Phone To Confirm', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowModiPhoneToConfirm" },

  { label: 'Allow Auto Cancel Mins Change', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowCanMinChange" },
  { label: 'Allow Online Booking Modification', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowOnBookModify" },
  { label: 'Allow Online Full And Partial Refund (BBT)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowOnlineFRPR" },
  { label: 'Allow Online Full And Partial Refund (API)', id: "Quota_Branch", Active: 0, nextId: 'booking_chart', prevId: 'franchisee_canc_mode', field: "AllowOnlineFRPRAPI" },

]
export const headerColumnsMavenManagement = [
  { headerName: 'S/N', field: "SN", headerSx: { minWidth: "2.24%" }, showfilter: false },
  { headerName: `User\nName`, field: "UserName", headerSx: { minWidth: "9.99%" }, showfilter: true },
  { headerName: `Branch\nCode`, field: "BranchCode", headerSx: { minWidth: "5.99%" }, showfilter: true },
  { headerName: `Branch\nName`, field: "BranchName", headerSx: { minWidth: "11.2%" }, showfilter: true },
  // { headerName: `Company\nName`, field: "CompanyName", headerSx: { minWidth: "11.24%" }, showfilter: true },
  { headerName: `Mac\nAddress`, field: "DeviceID", headerSx: { minWidth: "20.49%" }, showfilter: true },
  { headerName: `Device\nIssuer Name`, field: "DeviceIssuerName", headerSx: { minWidth: "10.49%" }, showfilter: true },
  { headerName: `Reg. Date\n& Time`, field: "MavenAccessChangedDate", headerSx: { minWidth: "7.9%" }, showfilter: true },
  { headerName: `User Status\nChanged By`, field: "MavenAccessChangedBy", headerSx: { minWidth: "9.14%" }, showfilter: true },
  { headerName: `Rent\n+ GST`, field: "CompanyMavenRent", headerSx: { minWidth: "7.11%", textAlign: 'right' }, showfilter: true },
  { headerName: `User\nStatus`, field: "userStatus", headerSx: { minWidth: "4.48%", textAlign: 'center' }, showfilter: false },
  { headerName: `Device\nAccess`, field: "deviceAccess", headerSx: { minWidth: "4.48%", textAlign: 'center' }, showfilter: false },
  { headerName: `Edit`, field: "edit", headerSx: { minWidth: "6.49%", textAlign: 'center' }, showfilter: false },

]

export const headerColumnsUserAutoDeactivate = [
  { headerName: 'S/N', field: "SN", headerSx: { minWidth: "30px" }, showfilter: false },
  { headerName: `Category Name`, field: "RoleName", headerSx: { minWidth: "121px" }, showfilter: true },
  { headerName: `Description`, field: "Description", headerSx: { minWidth: "121px" }, showfilter: true },
  { headerName: `Modified By User`, field: "ModifiedByUserName", headerSx: { minWidth: "135px" }, showfilter: true },
  { headerName: `Modified By Branch Name`, field: "ModifiedByBranchName", headerSx: { minWidth: "150px" }, showfilter: true },
  { headerName: `Modified Date & Time`, field: "ModifiedDatetime", headerSx: { minWidth: "85px" }, showfilter: true },
  { headerName: `Deactivate in Days`, field: "expiryDays", headerSx: { minWidth: "85px", textAlign: 'right' }, showfilter: true },
  { headerName: `Policy Status`, field: "active", headerSx: { minWidth: "90px" }, showfilter: false },
  { headerName: `Edit`, field: "edit", headerSx: { minWidth: "105px", textAlign: 'center' }, showfilter: false }
]

export const userMacRequest = [
  { headerName: 'S/N', field: 'SN', widthPercent: 3.75, headerSx: { textAlign: 'right' }, showfilter: false },
  { headerName: 'Branch Code', field: 'BranchCode', widthPercent: 7.5, showfilter: true },
  { headerName: 'Branch Name ', field: 'BranchName', widthPercent: 16.75, showfilter: true },
  { headerName: 'Branch City', field: 'CityName', widthPercent: 12, showfilter: true },
  { headerName: 'Mac Address', field: 'GUID', widthPercent: 18.25, showfilter: true },
  { headerName: 'Mac Location', field: 'LocationCity', widthPercent: 12, showfilter: true },
  { headerName: 'Request Date & Time', field: 'RequestTime', widthPercent: 9, showfilter: false },
  { headerName: 'Accept/Reject Mac Request', field: 'AcceptRequest', widthPercent: 15, fixedWidth: 172, showfilter: false },
]

export const macAuthentication = [
  { headerName: 'S/N', field: 'SN', widthPercent: 3.75, headerSx: { textAlign: 'center' }, showfilter: false },
  { headerName: 'Branch City', field: 'CityName', widthPercent: 10.5, showfilter: true },
  { headerName: 'Branch Name ', field: 'BranchName', widthPercent: 21.3, showfilter: true },
  { headerName: 'Mac Address', field: 'guid', widthPercent: 23.25, showfilter: true },
  { headerName: 'Mac Location', field: 'locationcity', widthPercent: 12, showfilter: true },
  { headerName: 'Assign Mac', field: 'IsActive', headerSx: { textAlign: 'center' }, widthPercent: 7.5, showfilter: false },
  { headerName: 'Modified By User', field: 'ModifiedByUser', widthPercent: 12, showfilter: true },
  { headerName: 'Modified Date Time', field: 'ModifiedDate', widthPercent: 9.75, showfilter: false },
]
export const macManagement = [
  { headerName: 'S/N', field: 'SN', headerSx: { textAlign: 'center' }, widthPercent: 3.75, showfilter: false },
  { headerName: 'Branch City', field: 'CityName', widthPercent: 10.5, showfilter: true },
  { headerName: 'Branch Name ', field: 'BranchName', widthPercent: 21.3, showfilter: true },
  { headerName: 'Mac Address', field: 'GUID', widthPercent: 23.25, showfilter: true },
  { headerName: 'Mac Location', field: 'LocationCity', widthPercent: 12, showfilter: true },
  { headerName: 'Accepted By User', field: 'ModifiedByUser', widthPercent: 10, showfilter: true },
  { headerName: 'Accepted Date Time', field: 'ModifiedDateTime', widthPercent: 10, showfilter: false },
  { headerName: 'Status', field: 'IsActive', headerSx: { textAlign: 'center' }, widthPercent: 5, showfilter: false },
]
export const webCargoMACMgtHeader = [
  { headerName: 'S/N', field: 'SN', headerSx: { textAlign: 'center' }, widthPercent: 3.75, showfilter: false },
  { headerName: 'Company Name', field: 'CompanyName', headerSx: { textAlign: 'left' }, widthPercent: 3.75, showfilter: true },
  { headerName: 'Branch City', field: 'BranchCity', widthPercent: 10.5, showfilter: true },
  { headerName: 'Branch Name ', field: 'branchname', widthPercent: 21.3, showfilter: true },
  { headerName: 'Branch Code ', field: 'BranchCode', widthPercent: 21.3, showfilter: true },
  { headerName: 'Device Type', field: 'DeviceType', widthPercent: 21, showfilter: false },
  { headerName: 'Mac Address / IMEI', field: 'MacAddress', widthPercent: 21, showfilter: true },
  { headerName: 'Modified By User', field: 'ModifiedByUser', widthPercent: 10, showfilter: true },
  { headerName: 'Modified Date Time', field: 'ModifiedDateTime', widthPercent: 10, showfilter: false },
  // { headerName: 'Status', field: 'IsActive', headerSx: { textAlign:'center' }, widthPercent: 5, showfilter: false },
  { headerName: 'MAC Status', field: 'IsActive', widthPercent: 12, showfilter: false },
  { headerName: 'Edit', field: 'editBtn', headerSx: { textAlign: 'center' }, widthPercent: 5, showfilter: false },
]

export const macStatus = [
  { id: 0, name: 'InActive Mac' },
  { id: 1, name: 'Active Mac' },
  { id: 2, name: 'Both' },
]
export const deviceTypeList = [{
  id: 0,
  name: 'Phone'
},
{
  id: 1,
  name: 'Desktop'
}]