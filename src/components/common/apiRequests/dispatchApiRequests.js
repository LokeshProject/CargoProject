const string = 'string'
export const GetLuggageToDispatchV2 = {
  //method post
  intFromCityID: 0,
  intFromBranchID: 0,
  intToCityID: 0,
  intToBranchID: 0,
  intCompanyID: 0,
  intConsignmentType: 0,
  isLRNoAddSearch: 0,
  isManualLRNo: 0,
  strLRNo: string,
  intDateMode: 0,
  intDateDD: 0,
  intDateMM: 0,
  intDateYYYY: 0,
  intPaymentTypeID: 0,
  intSourceCityID: 0,
}
export const DispatchInsertV2 = {
  //method post
  intFromCityID: 0,
  intToCityID: 0,
  intFromBranchID: 0,
  intToBranchID: 0,
  intCompanyID: 0,
  strVehicleType: string,
  strVehicleNo: string,
  strRemarks: string,
  intUserID: 0,
  strBookingIDs: string,
  intVehicleID: 0,
  intDriverId: 0,
  strLRNos: string,
  intVoucherNo: 0,
  strSealNo: string,
  TripID: 0,
  ChartDate: string,
  IsChangeDestinationBranch: 0,
  intIsApp: 2,
}

export const GetCargoCrossingBranches = {
  //method post
  intCompanyID: 0,
  intBranchID: 0,
  intUserID: 0,
  intCrossingCityID: 0,
  intToBranchID: 0,
  IsGodown: false,
  intCargoParentCompanyID: 0,
}
export const GetDestinationBranch = {
  //method post
  intCompanyID: 0,
  intBranchID: 0,
  intUserID: 0,
  intCityID: 0,
  intIsDestinationBranch: 0,
  intMode: 0,
  intBookingBranchID: 0,
}
export const GetDispatched={
  //method GET
  intFromCityID:0,
  intFromBranchID:0,
  intToCityID:0,
  dtFromDate:0,
  dtToDate:0,
  SourceCityID:0,
  DestinationCityID:0
}
export const GetLuggageToEditDispatch={
  //method GET
  intCompanyID:0,
  intUserID:0,
  intDispatchDetID:0
}
export const UpdateDispatch = {
  //method POST
  intDispatchID: 0,
  strVehicleNo: string,
  intToCityID: 0,
  intToBranchID: 0,
  strRemarks: string,
  intDriverID: 0,
  intVehicleID: 0,
  strsealNo: string,
  intTripID: 0,
  dtChartDate: string,
  intUserID: 0,
}
export const CancelDispatchInsertUpdate={
  //method POST
  strBookingIDs: string,
  strDispatchIDS: string,
  intIsShortReceipt: 0,
  intUsreID: 0,
  strComments: string
}
export const GetDispatchMemoData={
  intCompanyID:0,
  intFromCityID:0,
  intFromBranchID:0,
  intChallanNo:0,
  intUserID:0,
  // strDispatchIDs:0
}
export const GetLuggageToDispatchCheckingReport={
  intFromCityID:0,
  intFromBranchID:0,
  strToCityIDs:0,
  strToBranchIDs:0,
  intCompanyID:0,
  isDtWise:0,
  isbkgDtwise:0,
  fromdt:0,
  todt:0,
}

export const GetBusAndCargoTripMaping = {
  intVehicleID:0,
  intMode:0,
  intFromCityID:0,
  intToCityID:0,
}