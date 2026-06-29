export const columnDefs = [
  { headerName: 'Select', field: 'Select', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'S/N', field: 'srNo', headerSx: { textAlign: 'right', minWidth: "40px" }, showfilter: false },
  { headerName: 'Company Name', field: 'CompanyName', headerSx: { textAlign: 'left', minWidth: "160px" }, showfilter: true },
  { headerName: 'Branch ID', field: 'BranchID', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Branch Code', field: 'BranchCode', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch Name ', field: 'BranchName', headerSx: { textAlign: 'left', minWidth: "122px" }, showfilter: true },
  { headerName: 'City', field: 'CityName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'State', field: 'StateName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch Type', field: 'BranchType', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Bus GSTIN', field: 'GSTN', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'CargoGSTIN', field: 'CargoGSTNO', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'Br. Manager', field: 'BranchManagerName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Mobile No.', field: 'ContactNo1', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Branch Created', field: 'CreatedDatetime', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Modified On', field: 'ModifiedDatetime', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Modified By', field: 'ModifiedByUser', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Status', field: 'Status', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Edit', field: 'Edit', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
]

export const BranchPageTabIds = (index) => {
  return {
    id: `BranchPage-tab-${index}`,
    'aria-controls': `BranchPage-tabpanel-${index}`,
  }
}
//export const BranchPageTab = ['BRANCH Details',  'Branch Cargo Config.', 'Branch Report Config.', 'Branch Directory Config.', 'Branch Cargo Other Config.']
export const BranchPageTabFromURL = ['BRANCH Details', 'Branch Bus Config.', 'Branch Directory Config.', 'Branch Report Config']
export const BranchPageTab = ['BRANCH Details', 'Branch Cargo Config.', 'Branch Cargo Other Config.', 'Branch Directory Config.']

export const BrnhCargoConfigCol = [
  { headerName: 'Charge\nType', disaledInput: 'Screen', field: 'ChargeTypeName', headerSx: { textAlign: 'left', minWidth: "140px", position: 'sticky', left: 0, zIndex: 4 } },
  { headerName: 'On\nScreen', disaledInput: 'Screen', field: 'Screen', headerSx: { textAlign: 'left', minWidth: "85px", position: 'sticky', left: '140px', zIndex: 4, borderRight: '0.5px solid #A6A8AB' } },
  { headerName: 'Paid\nBkg.', disaledInput: 'Booking', field: 'CommOnPaidBooking', headerSx: { textAlign: 'right', minWidth: "60px" }, isBookingType: true },
  { headerName: 'Paid\nDel', disaledInput: 'Delivery', field: 'CommOnPaidDelivery', headerSx: { textAlign: 'right', minWidth: "60px" }, isBookingType: false },
  { headerName: 'Paid Manu.\nBkg.', disaledInput: 'Booking', field: 'CommOnPaidManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'Paid Manu.\nDel.', disaledInput: 'Delivery', field: 'CommOnPaidManDelivery', headerSx: { textAlign: 'right', minWidth: "94px" }, isBookingType: false },
  { headerName: 'To Pay\nBkg.', disaledInput: 'Booking', field: 'CommOnTopayBooking', headerSx: { textAlign: 'right', minWidth: "85px" }, isBookingType: true },
  { headerName: 'To Pay\nDel.', disaledInput: 'Delivery', field: 'CommOnTopayDelivery', headerSx: { textAlign: 'right', minWidth: "80px" }, isBookingType: false },
  { headerName: 'To Pay\nManu. Bkg.', disaledInput: 'Booking', field: 'CommOnTopayManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'To Pay\nManu. Del.', disaledInput: 'Delivery', field: 'CommOnTopayManDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'To Pay\nDDDV. Bkg.', disaledInput: 'Booking', field: 'CommOnDDDVBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'To Pay\nDDDV. Del.', disaledInput: 'Delivery', field: 'CommOnDDDVDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'On Acc.\nBkg.', disaledInput: 'Booking', field: 'CommOnOnAccBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'On Acc.\nDel.', disaledInput: 'Delivery', field: 'CommOnOnAccDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'On Acc.\nManu. Bkg.', disaledInput: 'Booking', field: 'CommOnOnAccManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'On Acc.\nManu. Del.', disaledInput: 'Delivery', field: 'CommOnOnAccManDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'COD\nBkg.', disaledInput: 'Booking', field: 'CommOnCODBooking', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: true },
  { headerName: 'COD\nDel.', disaledInput: 'Delivery', field: 'CommOnCODDelivery', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: false },
  { headerName: 'Self\nBkg.', disaledInput: 'Booking', field: 'CommOnSelfBooking', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: true },
  { headerName: 'Self\nDel.', disaledInput: 'Delivery', field: 'CommOnSelfDelivery', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: false },
  { headerName: 'FOC\nBkg.', disaledInput: 'Booking', field: 'CommOnFOCBooking', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: true },
  { headerName: 'FOC\nDel.', disaledInput: 'Delivery', field: 'CommOnFOCDelivery', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: false },
]
export const BrnhCommissionForAllHeader = [
  { headerName: 'Branch\nCode', disaledInput: 'Screen', field: 'BranchID', headerSx: { textAlign: 'left', minWidth: "140px", position: 'sticky', left: 0, zIndex: 4 } },
  { headerName: 'Branch\nName', disaledInput: 'Screen', field: 'BranchName', headerSx: { textAlign: 'left', minWidth: "140px", position: 'sticky', left: 0, zIndex: 4 } },
  { headerName: 'Charge\nType', disaledInput: 'Screen', field: 'ChargeTypeName', headerSx: { textAlign: 'left', minWidth: "140px", position: 'sticky', left: 0, zIndex: 4 } },
  { headerName: 'On\nScreen', disaledInput: 'Screen', field: 'Screen', headerSx: { textAlign: 'left', minWidth: "85px", position: 'sticky', left: '140px', zIndex: 4, borderRight: '0.5px solid #A6A8AB' } },
  { headerName: 'Paid\nBkg.', disaledInput: 'Booking', field: 'CommOnPaidBooking', headerSx: { textAlign: 'right', minWidth: "60px" }, isBookingType: true },
  { headerName: 'Paid\nDel', disaledInput: 'Delivery', field: 'CommOnPaidDelivery', headerSx: { textAlign: 'right', minWidth: "60px" }, isBookingType: false },
  { headerName: 'Paid Manu.\nBkg.', disaledInput: 'Booking', field: 'CommOnPaidManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'Paid Manu.\nDel.', disaledInput: 'Delivery', field: 'CommOnPaidManDelivery', headerSx: { textAlign: 'right', minWidth: "94px" }, isBookingType: false },
  { headerName: 'To Pay\nBkg.', disaledInput: 'Booking', field: 'CommOnTopayBooking', headerSx: { textAlign: 'right', minWidth: "85px" }, isBookingType: true },
  { headerName: 'To Pay\nDel.', disaledInput: 'Delivery', field: 'CommOnTopayDelivery', headerSx: { textAlign: 'right', minWidth: "80px" }, isBookingType: false },
  { headerName: 'To Pay\nManu. Bkg.', disaledInput: 'Booking', field: 'CommOnTopayManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'To Pay\nManu. Del.', disaledInput: 'Delivery', field: 'CommOnTopayManDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'To Pay\nDDDV. Bkg.', disaledInput: 'Booking', field: 'CommOnDDDVBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'To Pay\nDDDV. Del.', disaledInput: 'Delivery', field: 'CommOnDDDVDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'On Acc.\nBkg.', disaledInput: 'Booking', field: 'CommOnOnAccBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'On Acc.\nDel.', disaledInput: 'Delivery', field: 'CommOnOnAccDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'On Acc.\nManu. Bkg.', disaledInput: 'Booking', field: 'CommOnOnAccManBooking', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: true },
  { headerName: 'On Acc.\nManu. Del.', disaledInput: 'Delivery', field: 'CommOnOnAccManDelivery', headerSx: { textAlign: 'right', minWidth: "96px" }, isBookingType: false },
  { headerName: 'COD\nBkg.', disaledInput: 'Booking', field: 'CommOnCODBooking', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: true },
  { headerName: 'COD\nDel.', disaledInput: 'Delivery', field: 'CommOnCODDelivery', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: false },
  { headerName: 'Self\nBkg.', disaledInput: 'Booking', field: 'CommOnSelfBooking', headerSx: { textAlign: 'right', minWidth: "66px" }, isBookingType: true },
  { headerName: 'Self\nDel.', disaledInput: 'Delivery', field: 'CommOnSelfDelivery', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: false },
  { headerName: 'FOC\nBkg.', disaledInput: 'Booking', field: 'CommOnFOCBooking', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: true },
  { headerName: 'FOC\nDel.', disaledInput: 'Delivery', field: 'CommOnFOCDelivery', headerSx: { textAlign: 'right', minWidth: "75px" }, isBookingType: false },
]

// export const BrnhCargConfigCheckBox = [
//   { name: "Has Tax For Offline Booking", field: 'CargoHasSTaxOfflineBooking', gridSize: 12 },
//   { name: "Has Crossing Branch", field: 'CargoHasCrossing', gridSize: 12 },
//   { name: "Is Godown Branch?", field: 'IsCargoGodownBranch', gridSize: 12 },
//   { name: "Has Sticker", field: 'CargoHasSticker', gridSize: 12 },
// //{ name: "Has Laser Print for Billty", field: 'CargoHasBilltyLaserPrint', gridSize: 12 },
//   { name: "Has Laser Print for Report", field: 'CargoHasLaserPrinter', gridSize: 12 },
//   { name: "Has Delivery Manual Branch", field: 'CargoHasDeliveryManual', gridSize: 12 },
//   { name: "Has Branch Receive", field: 'CargoHasBranchReceive', gridSize: 12 },
//   { name: "Has Delivery Branch", field: 'CargoHasDelivery', gridSize: 12 },
//   { name: "Accepts Bus Luggage", field: 'AcceptBusLuggage', gridSize: 12 },
//   { name: "Accepts Cargo Luggage", field: 'AcceptCargoLuggage', gridSize: 12 },
//   { name: "Allow To-Pay Booking", field: 'CargoAllowToPayBooking', gridSize: 12 },
//   { name: "Disable Cartage (Booking Page)", field: 'DisablePickupCartage', gridSize: 12 },
//   { name: "Disable Cartage (Delivery Page)", field: 'DisableDeliveryCartage', gridSize: 12 },
// ]
export const BrnhCargConfigCheckBox = [
  { name: "Allow Offline Booking", text: 'If check, offline booking allowed for this branch', field: 'IsOfflineBooking', gridSize: 12 },
  { name: "Has Tax For Offline Booking", text: 'GST will be applicable for all the offiline Booking', field: 'CargoHasSTaxOfflineBooking', gridSize: 12 },
  { name: "Has Crossing Branch", text: 'Allows Branch to do Crossing Dispatch and Crossing Receive', field: 'CargoHasCrossing', gridSize: 12 },
  { name: "Is Godown Branch?", text: 'Allows Branch to accept Godown Transfer entries of Undelivered Goods', field: 'IsCargoGodownBranch', gridSize: 12 },
  { name: "Has Sticker", text: 'Allows Branch to print Stickers after Luggage Booking', field: 'CargoHasSticker', gridSize: 12 },
  { name: "Has Short Reprint Memo", text: 'If checked, short print allowed for delivery memo', field: 'IsShortReprint', gridSize: 12 },
]
export const BrnhCargConfigCheckBox1 = [
  { name: "Has Branch Receive", text: 'Allows Branch Transfer for Selected Branch. If Unchecked,\nbranch name will be disappeared \nfrom Transfer To Branch List', field: 'CargoHasBranchReceive', gridSize: 12 },
  { name: "Has Delivery Branch", text: 'Allows Delivery for Selected Branch, If Unchecked, branch nae \nwill be disappeared from Destination Branch List', field: 'CargoHasDelivery', gridSize: 12 },
  { name: "Has Delivery Manual Branch", text: 'Allows Offline Delivery for Selected Branch. If Unchecked, branch\n name will be disappeared from Offline Booking > Booking Branch List', field: 'CargoHasDeliveryManual', gridSize: 12 },
  { name: "Accepts Bus Luggage", text: 'Allows Branch to accept LRs Dispatched in Vehicle Type: B (Bus)', field: 'AcceptBusLuggage', gridSize: 12 },
  { name: "Include Branch in Reports ", text: 'Enabling this Branch Name will appear in all reports.', field: 'CargoIncludeInAllBranchesRpt', gridSize: 12 },
  { name: "Include Branch In BusCargo Collection", text: 'Enabling this branch name will apper in Bus & Cargo Collection Report', field: 'AddInBusCargoCollectionReport', gridSize: 12 },
]
export const BrnhCargConfigCheckBox2 = [
  { name: "Accepts Cargo Luggage", text: 'Allow Branch to accept LRs Dispatched in\n Vehicle Type: C(cargo) & X (Bus & Cargo)', field: 'AcceptCargoLuggage', gridSize: 12 },
  { name: "Allow To-Pay Booking", text: 'Allows Branch to accept Topay \nBookings from Other Branches', field: 'CargoAllowToPayBooking', gridSize: 12 },
  { name: "Disable Pickup Cartage (Booking Page)", text: 'Pickup Cartage field will remain \ndisabled for all the Bookings', field: 'DisablePickupCartage', gridSize: 12 },
  { name: "Disable Misc. Cartage (Booking Page)", text: 'Misc. Cartage field will remain \ndisabled for all the Bookings', field: 'DisableMiscellaneousCartage', gridSize: 12 },
  { name: "Disable Drop (Booking Page)", text: 'Drop Cartage field will remain \ndisabled for all the Bookings', field: 'DisableBookingDeliveryCartage', gridSize: 12 },
  { name: "Disable Cartage (Delivery Page)", text: 'Cartage field will remain\ndisabled for all the Deliveries', field: 'DisableDeliveryCartage', gridSize: 12 },
]
export const BrnhCargConfigCheckBox3 = [
  { name: "Photo Mandatory", text: 'Photo Will be mandatory \nfor all Booking and Deliveries', field: 'IsPhotoIDProofCompulsory', gridSize: 12 },
  { name: "ID Proof Mandatory", text: 'ID Proof Will be mandatory \nfor all Booking and Deliveries', field: 'IsSenderIDProof', gridSize: 12 },
  { name: "Disable Photo & ID Image Upload", text: 'Photo & ID Image Upload Button will remain\ndisabled for all Booking and Deliveries', field: 'DisablePhotoIDUpload', gridSize: 12 },
  { name: "Has Branch GST", text: '', field: 'CargoHasSTax', gridSize: 12 },
  { name: "Allow Multiuser Login in Maven", text: 'Enabling this multiple users of same branch can login in maven with single mobile device.', field: 'IsOneIMEIDeviceOneUser', gridSize: 12 },

]

export const requiredLabelTxt = (label) => (
  <span>
    {label}
    <span style={{ color: 'red', paddingLeft: '5px' }}>*</span>
  </span>
)

export const statusOpt = [
  { id: -1, name: 'Show All' },
  { id: 1, name: 'Active' },
  { id: 0, name: 'InActive' },
]

export const BrnhTypeOpt = [
  { id: 1, name: 'Only Bus' },
  { id: 2, name: 'Only Cargo' },
  { id: 3, name: 'Bus and Cargo' },
]
export const BrnhStatusOpt = [
  { id: 1, name: 'Active' },
  { id: 0, name: 'InActive' },
]

export const brnhDetailsValidation = [
  { field: 'BranchCode', focusId: "branch_code", errMessage: 'Please Enter Branch Code' },
  { field: 'BranchName', focusId: "branch_name", errMessage: 'Please Enter Branch Name' },
  { field: 'BranchManagerName', focusId: "manager_name", errMessage: 'Please Enter Manager Name' },
  { field: 'ContactNo1', focusId: "branch_contact1", errMessage: 'Please Enter Branch Contact1' },
  { field: 'ContactNo2', focusId: "branch_contact2", errMessage: 'Please Enter Branch Contact2' },
  { field: 'EmailID', focusId: "manager_mail", errMessage: 'Please Enter Branch Manager Mail ID' },
  { field: 'Address', focusId: "branch_address", errMessage: 'Please Enter Branch Address' },
  { field: 'Pincode', focusId: "pinCode", errMessage: 'Please Enter PinCode' },
]
export const AmtAndPerOpt = [
  { id: 1, name: 'Percentage' },
  { id: 2, name: 'Amount' }
]
export const CreditLimitOpt = [
  { id: 1, name: "Prepaid" },
  { id: 2, name: "Postpaid" },
]
export const CreditLimitTypeOpt = [
  { id: 1, name: "Limited" },
  { id: 2, name: "Unlimited" },
]

export const bookingTypeOpt = [
  { id: 1, name: "Paid Only" },
  { id: 2, name: "Paid & ToPay" },
]

export const BranchCommissionList = [
  { label: "Own City", id: "own_cityB", field: "BranchConOwnCity", valueField: ["BrchBkgOwnCityCommPer", "BrchBkgOwnCityCommAmt"], tooltipTitle: "From City is same as Branch City", nextId: "percentageBO", prevId: "goBtn", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageBO", field: "BranchConOwnCity", valueField: ["BrchBkgOwnCityCommPer", "BrchBkgOwnCityCommAmt"], tooltipTitle: "", nextId: "ownROCM", prevId: "own_cityB", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Own Route, Other City", id: "ownROCM", field: "BranchConOwnRouter", valueField: ["BrchBkgOwnRouteOthCityCommPer", "BrchBkgOwnRouteOthCityCommAmt"], tooltipTitle: "From City is not same as Branch City,and Branch City is in the Trip/Service.", nextId: "percentageBOC", prevId: "percentageBO", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageBOC", field: "BranchConOwnRouter", valueField: ["BrchBkgOwnRouteOthCityCommPer", "BrchBkgOwnRouteOthCityCommAmt"], tooltipTitle: "", nextId: "other_routeB", prevId: "ownROCM", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Other Route", id: "other_routeB", field: "BranchConOthRouter", valueField: ["BrchBkgOthRouteCommPer", "BrchBkgOthRouteCommAmt"], tooltipTitle: "From City is not same as Branch City,and Branch City is in the Trip/Service.", nextId: "percentageBOR", prevId: "percentageBOC", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageBOR", field: "BranchConOthRouter", valueField: ["BrchBkgOthRouteCommPer", "BrchBkgOthRouteCommAmt"], tooltipTitle: "", nextId: "own_cityA", prevId: "other_routeB", iconsfield: "crossIcon", isDropDown: false, md: 2 },
]

export const BranchCommissionAgentList = [
  { label: "Own City", id: "own_cityA", field: "BranchAgentOwnCity", valueField: ["AgentBkgOwnCityCommPer", "AgentBkgOwnCityCommAmt"], tooltipTitle: "From City is same as Branch City of user.", nextId: "percentageAOC", prevId: "percentageBOR", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageAOC", field: "BranchAgentOwnCity", valueField: ["AgentBkgOwnCityCommPer", "AgentBkgOwnCityCommAmt"], tooltipTitle: "", nextId: "other_cityA", prevId: "own_cityA", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Own Route, Other City", id: "other_cityA", field: "BranchAgentOwnRouter", valueField: ["AgentBkgOwnRouteOthCityCommPer", "AgentBkgOwnRouteOthCityCommAmt"], tooltipTitle: "From City is not same as Branch City of user, and Branch City is in the Trip/Service.", nextId: "percentageAROC", prevId: "percentageAOC", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageAROC", field: "BranchAgentOwnRouter", valueField: ["AgentBkgOwnRouteOthCityCommPer", "AgentBkgOwnRouteOthCityCommAmt"], tooltipTitle: "", nextId: "other_routerA", prevId: "other_cityA", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Other Route", id: "other_routerA", field: "BranchAgentOthRouter", valueField: ["AgentBkgOthRouteCommPer", "AgentBkgOthRouteCommAmt"], tooltipTitle: "Branch City of user is not part of bus Trip/ Service.", nextId: "percentageAORO", prevId: "percentageAROC", iconsfield: "infoTitle", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageAORO", field: "BranchAgentOthRouter", valueField: ["AgentBkgOthRouteCommPer", "AgentBkgOthRouteCommAmt"], tooltipTitle: "", nextId: "return_booking", prevId: "other_routerA", iconsfield: "crossIcon", isDropDown: false, md: 2 },
]

export const otherCommissionList = [
  { label: "Return Booking", id: "return_booking", field: "ReturnBooking", valueField: ["RefundIC_CommPer", "RefundIC_CommAmt"], tooltipTitle: "", nextId: "percentageRB", prevId: "percentageAORO", iconsfield: "", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageRB", field: "ReturnBooking", valueField: ["RefundIC_CommPer", "RefundIC_CommAmt"], tooltipTitle: "", nextId: "online_agentNA", prevId: "return_booking", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Online Agent (Non API)", id: "online_agentNA", field: "onlineAgentNon", valueField: ["OnlineAgentNonAPICommPer", "OnlineAgentNonAPICommAmt"], tooltipTitle: "", nextId: "percentageOANA", prevId: "percentageRB", iconsfield: "", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageOANA", field: "onlineAgentNon", valueField: ["OnlineAgentNonAPICommPer", "OnlineAgentNonAPICommAmt"], tooltipTitle: "", nextId: "online_agentA", prevId: "online_agentNA", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Online Agent(API)", id: "online_agentA", field: "onlineAgent", valueField: ["OnlineAgentAPICommPer", "OnlineAgentAPICommAmt"], tooltipTitle: "", nextId: "percentageOAA", prevId: "percentageOANA", iconsfield: "", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageOAA", field: "onlineAgent", valueField: ["OnlineAgentAPICommPer", "OnlineAgentAPICommAmt"], tooltipTitle: "", nextId: "non_report", prevId: "online_agentA", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Non Report", id: "non_report", field: "NonReport", valueField: ["NonReportCommPer", "NonReportCommAmt"], tooltipTitle: "", nextId: "percentageNR", prevId: "percentageOAA", iconsfield: "", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageNR", field: "NonReport", valueField: ["NonReportCommPer", "NonReportCommAmt"], tooltipTitle: "", nextId: "cancellation_charge", prevId: "non_report", iconsfield: "crossIcon", isDropDown: false, md: 2 },
  { label: "Cancellation Charge", id: "cancellation_charge", field: "CancellationCharge", valueField: ["BranchCCCommPer", "BranchCCCommAmt"], tooltipTitle: "", nextId: "percentageCC", prevId: "percentageNR", iconsfield: "", isDropDown: true, md: 2 },
  { label: ["Percentage", "Amount"], id: "percentageCC", field: "CancellationCharge", valueField: ["BranchCCCommPer", "BranchCCCommAmt"], tooltipTitle: "", nextId: "own_way", prevId: "cancellation_charge", iconsfield: "crossIcon", isDropDown: false, md: 2 },
]

export const ServiceChargeList = [
  { label: "One Way", id: "own_way", field: "ownWay", valueField: ["ServiceChargePct", "ServiceChargePerSeat"], tooltipTitle: "", nextId: "percentageOW", prevId: "percentageCC", iconsfield: "", isDropDown: true, md: 3 },
  { label: ["Percentage", "Amount"], id: "percentageOW", field: "ownWay", valueField: ["ServiceChargePct", "ServiceChargePerSeat"], tooltipTitle: "", nextId: "return", prevId: "own_way", iconsfield: "crossIcon", isDropDown: false, md: 3 },
  { label: "Return", id: "return", field: "return", valueField: ["ServiceChargePctRt", "ServiceChargePerSeatRt"], tooltipTitle: "", nextId: "percentageR", prevId: "percentageOW", iconsfield: "", isDropDown: true, md: 3 },
  { label: ["Percentage", "Amount"], id: "percentageR", field: "return", valueField: ["ServiceChargePctRt", "ServiceChargePerSeatRt"], tooltipTitle: "", nextId: "gst", prevId: "return", iconsfield: "crossIcon", isDropDown: false, md: 3 },
]

export const PhoneBookRupeesList = [
  { label: "Branch Phone Bkg.", id: "Branch_phone_bkg", field: "Branchphonebkg", valueField: ["ChargeOnPhoneBkg", "ChargeOnPhoneBkgRs"], tooltipTitle: "", nextId: "percentageBPB", prevId: "Chrg_phone_book", iconsfield: "", isDropDown: true, md: 6 },
  { label: ["Percentage", "Amount"], id: "percentageBPB", field: "Branchphonebkg", valueField: ["ChargeOnPhoneBkg", "ChargeOnPhoneBkgRs"], tooltipTitle: "", nextId: "cancelBtn", prevId: "Branch_phone_bkg", iconsfield: "crossIcon", isDropDown: false, md: 6 },
]


export const BranchBusObject = {
  BranchConOwnCity: '',
  BranchConOwnRouter: '',
  BranchConOthRouter: '',
  BranchAgentOwnCity: '',
  BranchAgentOwnRouter: '',
  BranchAgentOthRouter: '',
  ReturnBooking: '',
  onlineAgentNon: '',
  onlineAgent: '',
  NonReport: '',
  CancellationCharge: '',
  ownWay: '',
  return: "",
  BrchBkgOwnCityCommPer: '',
  BrchBkgOwnCityCommAmt: '',
  BrchBkgOwnRouteOthCityCommPer: '',
  BrchBkgOwnRouteOthCityCommAmt: '',
  BrchBkgOthRouteCommPer: '',
  BrchBkgOthRouteCommAmt: '',
  AgentBkgOwnCityCommPer: '',
  AgentBkgOwnCityCommAmt: '',
  AgentBkgOwnRouteOthCityCommPer: '',
  AgentBkgOwnRouteOthCityCommAmt: '',
  AgentBkgOthRouteCommPer: '',
  AgentBkgOthRouteCommAmt: '',
  RefundIC_CommPer: '',
  RefundIC_CommAmt: '',
  OnlineAgentNonAPICommPer: '',
  OnlineAgentNonAPICommAmt: '',
  OnlineAgentAPICommPer: '',
  OnlineAgentAPICommAmt: '',
  NonReportCommPer: '',
  NonReportCommAmt: '',
  BranchCCCommPer: '',
  BranchCCCommAmt: '',
  ServiceChargePct: '',
  ServiceChargePerSeat: '',
  ServiceChargePctRt: '',
  ServiceChargePerSeatRt: '',
  BusTaxPct: '',
  BusHasCGST: 0,
  BusHasSGST: 0,
  BusHasIGST: 0,
  BranchCreditLimit: 0,
  Branchphonebkg: '',
  ChargeOnPhoneBkg: '',
  ChargeOnPhoneBkgRs: '',
  GSTN: "",
  IsBranchCreditLimit: 0,
  creditLimit: '',
  creditLimitType: '',
  IsBookingWithoutGST: 0,
}

export const BookingModalOpt = [
  { id: 2, name: "Booking Datewise" },
  { id: 1, name: "Journey Datewise" }
]
export const BookingTypeOpt = [
  { id: 1, name: "Confirm", value: 'C' },
  { id: 2, name: "Phone", value: 'P' },
  { id: 3, name: "Agent", value: 'A' },
  { id: 4, name: "Branch", value: 'B' }
]
export const CancellationModalOpt = [
  { id: 0, name: "Journey Datewise" },
  { id: 1, name: "Cancellation Datewise" }
]

export const BranchwiseCollReportOpt = [
  { label: "Branch Booking Mode", id: "BracnhBookMode", field: "BrWiseIsJDt", nextId: "branch_Canc_mode", prevId: "BranchWiseCheck", bookModal: true, md: 2.8 },
  { label: "Branch Cancellation Mode", id: "branch_Canc_mode", field: "BrWiseCanMode", nextId: "agent_Book_mode", prevId: "BracnhBookMode", bookModal: false, md: 2.8 },
  { label: "Agent Booking Mode", id: "agent_Book_mode", field: "AgentIsJDt", nextId: "agent_canc_mode", prevId: "branch_Canc_mode", bookModal: true, md: 2.8 },
  { label: "Agent Cancellation Mode", id: "agent_canc_mode", field: "AgentCanMode", nextId: "franchiseeCheck", prevId: "agent_Book_mode", bookModal: false, md: 2.9 },
]

export const FranchiseeCollReportOpt = [
  { label: "Franchisee Booking Mode", id: "franchisee_book_mode", field: "FranchiseeIsJDt", nextId: "franchisee_canc_mode", prevId: "franchiseeCheck", bookModal: true, md: 2.8 },
  { label: "Franchisee Cancellation Mode", id: "franchisee_canc_mode", field: "FranchiseeCanMode", nextId: "Quota_Branch", prevId: "franchisee_book_mode", bookModal: false, md: 2.8 },
]
export const BookingType = [
  { label: "BookingType", id: "booking_type", field: "", nextId: "", prevId: "franchisee_canc_mode", bookModal: true, md: 2.8 },
]
export const BusReportConfiguration = [
  { label: 'Is Quota Branch (Branch will be able to see only seats/trips which are allocated as quota)', id: "Quota_Branch", field: 'IsQuotaBranch', nextId: 'booking_chart', prevId: 'franchisee_canc_mode', md: 8 },
  { label: 'Include in Bus Memo', id: "bus_memo", field: 'IsIncludeBookingInMemo', nextId: 'agent_comm', prevId: 'isFranchisee', md: 4 },
  { label: 'Is Franchisee (Branch will be treated as Franchisee, and included in Franchisee Collection Report)', id: "isFranchisee", field: 'IsFranchise', nextId: 'bus_memo', prevId: 'booking_chart', md: 8 },
  { label: 'Show Only Own Booking in Booking Chart', id: "booking_chart", field: 'IsShowOwnBookingsOnly', nextId: 'isFranchisee', prevId: 'Quota_Branch', md: 4 },
  { label: 'Skip Agent Comm. in Franchisee Reports (Agent Comm.will not be considered in Franchisee Report)', id: "agent_comm", field: 'SkipSharedChartAgentComm', nextId: 'cargo_and_busMemo', prevId: 'bus_memo', md: 8 },
  { label: 'Show Own Booking In Chart, but All Booking in Inquiry', id: "booking_inquiry", field: 'ShowAllBranchBkgPNRIninq', nextId: 'isFranchisee', prevId: 'Quota_Branch', md: 4 },

]

export const BranchReportObject = {
  IsBrWiseConfig: 0,
  BrWiseIsJDt: '',
  BrWiseCanMode: '',
  AgentIsJDt: '',
  AgentCanMode: '',
  IsFranchiseeConfig: 0,
  FranchiseeIsJDt: '',
  FranchiseeCanMode: '',
  IsQuotaBranch: 0,
  IsFranchise: 0,
  SkipSharedChartAgentComm: 0,
  IsShowOwnBookingsOnly: 0,
  IsIncludeBookingInMemo: 0,
  IsCargoAndBusMemo: 0,
  IsActive: 0,
  ShowAllBranchBkgPNRIninq: 0,
  DefaultBookingType: {},
}

export const BrnhDirectoryBusTravel = [
  { filter: false, label: "Booking Customer Name", id: "book_cust_nameB", field: 'TravelCustBookingConName', nextId: 'book_cust_contact1', prevId: 'bus_trvel', md: 6 },
  { filter: true, label: "Booking Customer Contact No.", id: "book_cust_contact1", field: 'TravelCustBookingConNumber', nextId: 'service_contact_name', prevId: 'book_cust_nameB', md: 6 },
  { filter: false, label: "Service Contact Name", id: "service_contact_name", field: 'TravelServiceConName', nextId: 'service_contact', prevId: 'book_cust_contact1', md: 6 },
  { filter: true, label: "Service Contact No.", id: "service_contact", field: 'TravelServiceConNumber', nextId: 'contact_agent_name', prevId: 'service_contact_name', md: 6 },
  { filter: false, label: "Contact Agent Name", id: "contact_agent_name", field: 'TravelForAgnConName', nextId: 'contact_agent_contact', prevId: 'service_contact', md: 6 },
  { filter: true, label: "Contact Agent Contact No.", id: "contact_agent_contact", field: 'TravelForAgnConNumber', nextId: 'Branch_incharge_name', prevId: 'contact_agent_name', md: 6 },
  { filter: false, label: "Branch Incharge Name", id: "Branch_incharge_name", field: 'TravelBranchIncName', nextId: 'brnh_Incharge_contact', prevId: 'contact_agent_contact', md: 6 },
  { filter: true, label: "Branch Incharge Contact No.", id: "brnh_Incharge_contact", field: 'TravelBranchIncNumber', nextId: 'branch_emailID', prevId: 'Branch_incharge_name', md: 6 },
  { filter: false, label: "Branch Incharge Email ID", id: "branch_emailID", field: 'TravelBranchIncEmailID', nextId: 'remarks', prevId: 'brnh_Incharge_contact', md: 6 },
  { filter: false, label: "Remarks", id: "remarks", field: 'TravelRemarks', nextId: 'cargoCheck', prevId: 'branch_emailID', md: 6 },
]

export const BrnhDirectoryCargo = [
  { filter: false, label: "Booking Contact Name", id: "Book_customerC", field: 'CargoBookingConName', nextId: 'Book_cus_contactC', prevId: 'cargoCheck', md: 6 },
  { filter: true, label: "Booking Contact No", id: "Book_cus_contactC", field: 'CargoBookingConNumber', nextId: 'service_contactC', prevId: 'Book_customerC', md: 6 },
  { filter: false, label: "Service Agent Name", id: "service_contactC", field: 'CargoServiceConName', nextId: 'service_contactNoC', prevId: 'Book_cus_contactC', md: 6 },
  { filter: true, label: "Service Agent Contact No.", id: "service_contactNoC", field: 'CargoServiceConNumber', nextId: 'contact_agent_nameC', prevId: 'service_contactC', md: 6 },
  { filter: false, label: "Delivery Contact Name ", id: "contact_agent_nameC", field: 'CargoDeliveryConName', nextId: 'contact_agent_contactC', prevId: 'service_contactNoC', md: 6 },
  { filter: true, label: "Delivery Contact No.", id: "contact_agent_contactC", field: 'CargoDeliveryConNumber', nextId: 'branch_incharge_nameC', prevId: 'contact_agent_nameC', md: 6 },
  { filter: false, label: "Branch Incharge Name", id: "branch_incharge_nameC", field: 'CargoBranchIncName', nextId: 'Branch_inChrg_contactNOC', prevId: 'contact_agent_contactC', md: 6 },
  { filter: true, label: "Branch Incharge Contact No.", id: "Branch_inChrg_contactNOC", field: 'CargoBranchIncNumber', nextId: 'Branch_inChrg_emailIDC', prevId: 'branch_incharge_nameC', md: 6 },
  { filter: false, label: "Branch Incharge Email ID", id: "Branch_inChrg_emailIDC", field: 'CargoBranchIncEmailID', nextId: 'RemarkC', prevId: 'Branch_inChrg_contactNOC', md: 6 },
  { filter: false, label: "Remarks", id: "RemarkC", field: 'CargoRemarks', nextId: 'book_brnh', prevId: 'Branch_inChrg_emailIDC', md: 6 },
]

export const BrnhDirectoryObject = {
  AreaStreet: "",
  Pin: "",
  Locality: "",
  landmark: "",
  ContactNo1: "",
  ContactNo2: "",
  HelplineNumber: "",
  WorkingHourFrom: "",
  WorkingHourTo: "",
  Latitude: "",
  Longitude: "",
  TravelCustBookingConName: "",
  TravelCustBookingConNumber: "",
  TravelServiceConName: "",
  TravelServiceConNumber: "",
  TravelForAgnConName: "",
  TravelForAgnConNumber: "",
  TravelBranchIncName: "",
  TravelBranchIncNumber: "",
  TravelBranchIncEmailID: "",
  TravelRemarks: "",
  CargoBookingConName: "",
  CargoBookingConNumber: "",
  CargoServiceConName: "",
  CargoServiceConNumber: "",
  CargoDeliveryConName: "",
  CargoDeliveryConNumber: "",
  CargoBranchIncName: "",
  CargoBranchIncNumber: "",
  CargoBranchIncEmailID: "",
  CargoRemarks: "",
  IsCargoBooking: 0,
  IsCargoDelivery: 0,
  IsMasterBranch: 0,
  IsBranchActive: 0,
  hasTravel: 0,
  hasCargo: 0,
  CityDistrict: ''
}

export const brnhDirectoryValidation = [
  { field: 'AreaStreet', focusId: "branch_address", errMessage: 'Please Enter Branch Address' },
  { field: 'Pin', focusId: "pincode", errMessage: 'Please Enter Pincode' },
  { field: 'CityDistrict', focusId: "City_district", errMessage: 'Please Enter City District' },
  { field: 'Locality', focusId: "locality", errMessage: 'Please Enter Locality' },
  // { field: 'landmark', focusId: "landmark", errMessage: 'Please Enter landmark' },
  { field: 'ContactNo1', focusId: "branchContact1", errMessage: 'Please Enter Branch Contact 1' },
  { field: 'ContactNo2', focusId: "branchContact2", errMessage: 'Please Enter Branch Contact 2' },
  { field: 'HelplineNumber', focusId: "helpline", errMessage: 'Please Enter Helpline No.' },
  { field: 'Latitude', focusId: "latitude", errMessage: 'Please Enter Latitude' },
  { field: 'Longitude', focusId: "longitude", errMessage: 'Please Enter Longitude' },
]


export const CargoAccBnhInfo = '(I) Child Branch can use Balance of Accounting Branch incase of Insufficient Child Balance\n(II) In case of Child Branch LR Refund, Amount will be reverse to Accounting Branch with amount debited from Accounting Branch balance for that particular Booking.\n(III) In case of Child Branch Recharge, Accounting Branch will be credited first with total debited amount (Utilized by Child Branch), and remaining amount will be credited to Child Branch.'

export const BrnchCargoConfigObject = {
  CargoHasSTaxOfflineBooking: 0,
  CargoHasCrossing: 0,
  IsCargoGodownBranch: 0,
  CargoHasSticker: 0,
  IsOfflineBooking: 0,
  IsShortReprint: 0,
  CargoHasBilltyLaserPrint: 0,
  CargoHasLaserPrinter: 0,
  CargoHasDeliveryManual: 0,
  CargoHasBranchReceive: 0,
  CargoHasDelivery: 0,
  AcceptBusLuggage: 0,
  AcceptCargoLuggage: 0,
  CargoAllowToPayBooking: 0,
  DisableDeliveryCartage: 0,
  IsPhotoIDProofCompulsory: 0,
  IsSenderIDProof: 0,
  DisablePhotoIDUpload: 0,
  DisablePickupCartage: 0,
  CargoCommPct: '',
  BusCommPct: '',
  MaxLRNo: '',
  CargoHasCGST: 0,
  CargoHasSGST: 0,
  CargoHasIGST: 0,
  IsDefaultRateIncreasedBy: 0,

  IsMinFreightPerParcel: 0,
  MinFreightPerParcel: '',
  IsMaxFreightPerParcel: 0,
  MaxFreightPerParcel: '',

  CargoFranchiseeName: '',
  CargoGSTNO: '',
  CreditLimit: '',
  CargoCreditLimit: '',
  PaidCreditLimit: '',
  TopayCreditLimit: '',


  IsLRPenaltyOnFreight: 0,
  ChargeType: '',
  LRPenaltyOnFreightPer: '',
  LRPenaltyOnFreightAmt: '',
  PenaltyAfterMinutes: '',
  IsDocChgAsLrPenalty: 0,
  IsCargoCreditLimit: 0,
  RateType: "",
  DefaultRateIncreaseAmt: '',
  DefaultRateIncreasePer: '',
  CargoTaxPct: 0,
  cargoAccBrnh: '',
  BookingFTLComm: 0,
  DeliveryFTLComm: 0,
  CreditLimitPayType: '',
  CargoHasSTax: 0,
  AddInBusCargoCollectionReport: 0,
  IsOneIMEIDeviceOneUser: 0,
}

export const BrnchOtherCargoConfigObject = {
  CargoHasSTaxOfflineBooking: 0,
  CargoHasCrossing: 0,
  IsCargoGodownBranch: 0,
  CargoHasSticker: 0,
  CargoHasLaserPrinter: 0,
  CargoHasDeliveryManual: 0,
  CargoHasBranchReceive: 0,
  CargoHasDelivery: 0,
  AcceptBusLuggage: 0,
  AcceptCargoLuggage: 0,
  CargoAllowToPayBooking: 0,
  DisableDeliveryCartage: 0,
  DisablePickupCartage: 0,
  CargoCommPct: '',
  BusCommPct: '',
  MaxLRNo: '',
  CargoHasCGST: 0,
  CargoHasSGST: 0,
  CargoHasIGST: 0,
  IsDefaultRateIncreasedBy: 0,

  IsMinFreightPerParcel: 0,
  MinFreightPerParcel: '',
  IsMaxFreightPerParcel: 0,
  MaxFreightPerParcel: '',

  CargoFranchiseeName: '',
  CargoGSTNO: '',
  CreditLimit: '',
  CargoCreditLimit: '',
  PaidCreditLimit: '',
  TopayCreditLimit: '',


  IsLRPenaltyOnFreight: 0,
  ChargeType: '',
  LRPenaltyOnFreightPer: '',
  LRPenaltyOnFreightAmt: '',
  PenaltyAfterMinutes: '',
  IsDocChgAsLrPenalty: 0,
  IsCargoCreditLimit: 0,
  RateType: "",
  DefaultRateIncreaseAmt: '',
  DefaultRateIncreasePer: '',
  CargoTaxPct: 0,
  cargoAccBrnh: '',

  CargoHasBilltyLaserPrint: 0,
  CargoStandardTicketFormatID: 0,
  DeliveryPrintFormatID: 0,
  IsBookingCustomerCopy: 0,
  IsBookingBranchCopy: 0,
  IsBookingDriverCopy: 0,
  IsDeliveryCustomerCopy: 0,
  IsDeliveryBranchCopy: 0,
  IsDeliveryDriverCopy: 0,
  //Booking and Delivery OTP
  HasRecOtpBkg: 0,
  RecBkgOtpAll: 0,
  RecBkgOtpOnAcc: 0,
  HasRecOtpDel: 0,
  RecDelOtpAll: 0,
  RecDelOtpOnAcc: 0,
  IsRecipientDeliveryOTP: 0,
}
export const GstModalObject = {
  BuildingName: '',
  City: '',
  CompanyName: '',
  CompanyType: '',
  DoorNo: '',
  FloorNo: '',
  GSTIN: '',
  Lattitude: '',
  Longitude: '',
  Pincode: '',
  State: '',
  Status: '',
  Street: '',
  Tradename: '',
  errorModal: false
}

export const bkngPrintOpt = [
  { id: 1, name: "Customer Copy" },
  { id: 2, name: "Branch Copy" },
  { id: 3, name: "Driver Copy" },
]
export const cargoConfigCol = [
  { headerName: 'Chrg Type', exportHead: 'Charge Type', field: 'ChargeTypeName', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Screen', exportHead: 'Screen', field: 'Screen', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Paid Bkg', exportHead: 'Paid Bkg', field: 'CommOnPaidBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Paid Del', exportHead: 'Paid Del', field: 'CommOnPaidDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Paid Man Bkg', exportHead: 'Paid Man Bkg', field: 'CommOnPaidManBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Paid Man Del', exportHead: 'Paid Man Del', field: 'CommOnPaidManDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay Bkg ', exportHead: 'To Pay Bkg', field: 'CommOnTopayBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay Del', exportHead: 'To Pay Del', field: 'CommOnTopayDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay Man Bkg ', exportHead: 'To Pay Man Bkg', field: 'CommOnTopayManBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay Man Del', exportHead: 'To Pay Man Del', field: 'CommOnTopayManDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay DDVV Bkg ', exportHead: 'To Pay DDVV Bkg', field: 'CommOnDDDVBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'To Pay DDVV Del', exportHead: 'To Pay DDVV Del', field: 'CommOnDDDVDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'On Acct Bkg ', exportHead: 'On Acct Bkg', field: 'CommOnOnAccBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'On Acct Del', exportHead: 'On Acct Del', field: 'CommOnOnAccDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'On Acct Man Bkg ', exportHead: 'On Acct Man Bkg', field: 'CommOnOnAccManBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'On Acct Man Del', exportHead: 'On Acct Man Del', field: 'CommOnOnAccManDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'COD Bkg ', exportHead: 'COD Bkg', field: 'CommOnCODBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'COD Del', exportHead: 'COD Del', field: 'CommOnCODDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Self Bkg ', exportHead: 'Self Bkg', field: 'CommOnSelfBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Self Del', exportHead: 'Self Del', field: 'CommOnSelfDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'FOC Bkg ', exportHead: 'FOC Bkg', field: 'CommOnFOCBooking', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'FOC Del', exportHead: 'FOC Del', field: 'CommOnFOCDelivery', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]

export const calculateDynamicFormatLandscape = (desiredWidth) => {
  // Standard A4 landscape aspect ratio: width / height = 297 / 210
  const a4LandscapeAspectRatio = 1122 / 793;

  // Calculate the height based on the aspect ratio
  const dynamicHeight = Math.round(desiredWidth / a4LandscapeAspectRatio);

  return [desiredWidth, dynamicHeight];
};
export const calculateDynamicFormatPortrait = (desiredWidth) => {
  // Standard A4 Portrait aspect ratio: width / height = 297 / 210
  const a4LandscapeAspectRatio = 793 / 1122;

  // Calculate the height based on the aspect ratio
  const dynamicHeight = Math.round(desiredWidth / a4LandscapeAspectRatio);

  return [desiredWidth, dynamicHeight];
};
export const calculateTotalTableWidth = (columns) => {
  let totalWidth = 0;

  columns.forEach((column) => {
    const minCellWidth = column.pdfColSx.minCellWidth;
    totalWidth += minCellWidth;
  });

  return totalWidth;
};

export const generateDynamicColumnStyles = (columnCount, Size) => {
  let columnStyles = {};
  let columnIndex = 0
  // Iterate through each header configuration in BranchTransferHeader
  columnCount.forEach((headerConfig) => {
    if (headerConfig?.isSelected) {
      columnStyles[columnIndex] = { ...headerConfig?.pdfColSx, ["fontSize"]: Size };
      columnIndex += 1
    }

  });

  return columnStyles;
}

export const headerColumnDefs = [
  { headerName: 'Company Name', exportHead: 'Company Name', field: 'CompanyName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
  { headerName: 'State', exportHead: 'State', field: 'State', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
  { headerName: 'City', exportHead: 'City', field: 'City', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right" },
  { headerName: 'Branch', exportHead: 'Branch', field: 'Branch', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left" },
]
export const otherCargoCol1Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cargo Accounting Branch', exportHead: 'Cargo Accounting Branch', field: 'AccountingBranch', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cargo Franchisee Name', exportHead: 'Cargo Franchisee Name', field: 'CargoFranchiseeName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cargo Booking GSTIN', exportHead: 'Cargo Booking GSTIN', field: 'CargoGSTNO', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cargo Max LR NO', exportHead: 'Cargo Max LR NO', field: 'MaxLRNo', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol2Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is Limit?', exportHead: 'Is Limit?', field: 'isCreditLimit', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Credit Limit', exportHead: 'Credit Limit', field: 'creditLimitVal', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cr. Limit Amount', exportHead: 'Cr. Limit Amount', field: 'CargoCreditLimit', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Stop Booking Type', exportHead: 'Stop Booking Type', field: 'stopBkngType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'In-ToPay Limit', exportHead: 'In-ToPay Limit', field: 'PaidCreditLimit', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol3Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Penalty Type', exportHead: 'Penalty Type', field: 'penaltyType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Penalty\nCharge Type ', exportHead: 'Penalty\nCharge Type', field: 'penaltyChargeType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Penalty\nCharge Value', exportHead: 'Penalty\nCharge Value', field: 'chargeValue', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cancel After Minute', exportHead: 'Cancel After Minute', field: 'penaltyAfterMin', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]

export const otherCargoCol4Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is Commission?', exportHead: 'Is Commission?', field: 'comissionVal', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Bus % ', exportHead: 'Bus %', field: 'BusCommPct', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Cargo %', exportHead: 'Cargo %', field: 'CargoCommPct', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is FTL Comm?', exportHead: 'Is FTL Comm?', field: 'ftlCommVal', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'FTL Booking Comm.', exportHead: 'FTL Booking Comm.', field: 'BookingFTLComm', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'FTL Delivery Comm.', exportHead: 'FTL Delivery Comm.', field: 'DeliveryFTLComm', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol5Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is Min Freight\nPer Parcel?', exportHead: 'Is Min Freight\nPer Parcel?', field: 'isMinFreight', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Minimum Freight\nParcel (Amt)', exportHead: 'Minimum Freight\nParcel (Amt)', field: 'MinFreightPerParcel', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is Max Freight\nPer Parcel?', exportHead: 'Is Max Freight\nPer Parcel?', field: 'isMaxFreight', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Maximum Freight\nParcel (Amt)', exportHead: 'Maximum Freight\nParcel (Amt)', field: 'MaxFreightPerParcel', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol6Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is GST?', exportHead: 'Is GST?', field: 'isGST', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'GST %', exportHead: 'GST %', field: 'CargoTaxPct', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'CGST', exportHead: 'CGST', field: 'cgst', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'SGST', exportHead: 'SGST', field: 'sgst', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'IGST', exportHead: 'IGST', field: 'igst', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol7Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Is Freight Increased?', exportHead: 'Is Freight Increased?', field: 'isRateIncresed', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Increased Type', exportHead: 'Increased Type', field: 'increaseType', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Increase in Freight', exportHead: 'Increase in Freight', field: 'increaseBy', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]
export const otherCargoCol8Defs = [
  { headerName: 'SN', exportHead: 'SN', field: 'SN', xlCol: { dataType: 'number', dataFormatter: null }, pdfColSx: { halign: 'roght', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 37, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, }, span: 3, align: "left" },
  { headerName: 'Branch Code', exportHead: 'Branch Code', field: 'BranchCode', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 50, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Branch Name', exportHead: 'Branch Name', field: 'BranchName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'City', exportHead: 'City', field: 'CityName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'State', exportHead: 'State', field: 'StateName', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "right", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Booking Print Options', exportHead: 'Booking Print Options', field: 'bkngPrintOptions', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Booking Print Copies ', exportHead: 'Booking Print Copies', field: 'bkngPrintCopy', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Delivery Print Options', exportHead: 'Delivery Print Options', field: 'DelPrintOptions', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
  { headerName: 'Delivery Print Copies', exportHead: 'Delivery Print Copies', field: 'delPrintCopy', xlCol: { dataType: 'string', dataFormatter: null }, span: 3, align: "left", pdfColSx: { halign: 'left', textColor: [0, 0, 0], fontSize: 16, minCellWidth: 100, cellPadding: 6, font: 'Roboto', fontStyle: "normal", valign: 'top', minCellHeight: 36, } },
]

export const BranchMasterExcelColDefs = [
  { headerName: 'S/N', field: 'SrNo', headerSx: { textAlign: 'right', minWidth: "40px" }, showfilter: false },
  { headerName: 'Branch Code', field: 'BranchCode', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch Name ', field: 'BranchName', headerSx: { textAlign: 'left', minWidth: "122px" }, showfilter: true },
  //no
  { headerName: 'Parent Branch', field: 'AccountingBranch', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Latitude', field: 'Latitude', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Longitude', field: 'Longitude', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },

  { headerName: 'Branch Type', field: 'BranchType', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'CargoGSTIN', field: 'CargoGSTNO', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'Br. Manager', field: 'BranchManagerName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Mobile No.', field: 'ContactNo1', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Branch Contact1', field: 'ContactNo2', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch Address', field: 'Address', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'City', exportHead: 'City', field: 'CityName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'State', field: 'StateName', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'PIN Code', field: 'Pincode', headerSx: { textAlign: 'left', minWidth: "100px" }, showfilter: true },
  { headerName: 'Branch Created Date', field: 'CreatedDatetime', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Is GST?', field: 'isGST', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  //
  { headerName: 'GST%', field: 'CargoTaxPct', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },
  { headerName: 'CGST?', field: 'cgst', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'SGST?', field: 'sgst', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'IGST?', field: 'igst', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Is Limit?', field: 'isCreditLimit', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Credit Limit', field: 'creditLimitVal', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Cr. Limit Amount', field: 'CargoCreditLimit', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },
  { headerName: 'Stop Booking Type', field: 'stopBkngType', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'In-Topay Limit', field: 'PaidCreditLimit', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },

  { headerName: 'Cargo Accounting Branch', field: 'AccountingBranch', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },

  { headerName: 'Cargo Franchisee Name', field: 'CargoFranchiseeName', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Cargo Max LR NO', field: 'MaxLRNo', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },
  //penalty col
  { headerName: 'Penalty Type', field: 'penaltyType', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Penalty Charge Type', field: 'penaltyChargeType', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Penalty Charge Value', field: 'chargeValue', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },
  { headerName: 'Cancel After Minute', field: 'penaltyAfterMin', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },

  //commission column
  { headerName: 'Is Commission?', field: 'comissionVal', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'Bus %', field: 'BusCommPct', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },
  { headerName: 'Cargo %', field: 'CargoCommPct', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },
  { headerName: 'Is PTL Comm?', field: 'ptlCommVal', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'PTL Booking Comm.', field: 'BookingPTLComm', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },
  { headerName: 'PTL Delivery Comm.', field: 'DeliveryPTLComm', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },
  { headerName: 'Is FTL Comm?', field: 'ftlCommVal', headerSx: { textAlign: 'left', minWidth: "130px" }, showfilter: true },
  { headerName: 'FTL Booking Comm.', field: 'BookingFTLComm', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },
  { headerName: 'FTL Delivery Comm.', field: 'DeliveryFTLComm', headerSx: { textAlign: 'right', minWidth: "130px" }, showfilter: true },

  //freight cols
  { headerName: 'Is Min Freight Per Parcel?', field: 'isMinFreight', headerSx: { textAlign: 'left', minWidth: "80px" }, showfilter: true },
  { headerName: 'Minimum Freight Parcel (Amt)', field: 'MinFreightPerParcel', headerSx: { textAlign: 'right', minWidth: "80px" }, showfilter: true },
  { headerName: 'Is Max Freight Per Parcel?', field: 'isMaxFreight', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Maximum Freight Parcel (Amt)', field: 'MaxFreightPerParcel', headerSx: { textAlign: 'right', minWidth: "60px" }, showfilter: false },
  //print options
  { headerName: 'Booking Print Options', field: 'bkngPrintOptions', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Booking Print Copies', field: 'bkngPrintCopy', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Delivery Print Options', field: 'DelPrintOptions', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Delivery Print Copies', field: 'delPrintCopy', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  //checkboxes
  { headerName: 'Has Tax For Offline Booking', field: 'CargoHasSTaxOfflineBooking', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Has Crossing Branch', field: 'CargoHasCrossing', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Is Godown Branch?', field: 'IsCargoGodownBranch', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Has Sticker', field: 'CargoHasSticker', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },

  { headerName: 'Has Branch Receive', field: 'CargoHasBranchReceive', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Has Delivery Branch', field: 'CargoHasDelivery', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Has Delivery Manual Branch', field: 'CargoHasDeliveryManual', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Accepts Bus Luggage', field: 'AcceptBusLuggage', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },

  { headerName: 'Accepts Cargo Luggage', field: 'AcceptCargoLuggage', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Allow To-Pay Booking', field: 'CargoAllowToPayBooking', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Disable Cartage (Booking Page)', field: 'DisablePickupCartage', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Disable Cartage (Delivery Page)', field: 'DisableDeliveryCartage', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },

  { headerName: 'Photo Mandatory', field: 'IsPhotoIDProofCompulsory', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'ID Proof Mandatory', field: 'IsSenderIDProof', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },
  { headerName: 'Disable Photo & ID Image Upload', field: 'DisablePhotoIDUpload', headerSx: { textAlign: 'left', minWidth: "60px" }, showfilter: false },

]
