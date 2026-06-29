export const PrfTypeoptions = ['Aadhar Card', 'Pan Card']
export const cnsgnmntSection = [
  { label: 'Consignment Type', id: 'consgmnt_type', width: '13%', value: '' },
  { label: 'Description', id: 'description', width: '13%', value: '' },
  { label: 'Pack Method', id: 'pack_method', width: '9%', value: '' },
  { label: 'Unit', id: 'unit', width: '8%', value: '' },
  { label: 'Goods Value', id: 'goods_value', width: '8%', value: '' },
  { label: 'Weight(Actual)', id: 'wt_actual', width: '8%', value: '' },
  { label: 'Weight(CFT)', id: 'wt_volume', width: '8%', value: '' },
  { label: 'Weight(Charge)', id: 'wt_charge', width: '8%', value: '' },
  { label: 'Rate', id: 'rate', width: '8%', value: '' },
  { label: 'Freight', id: 'freight', width: '8%', value: '' },
]
export const priceSection = [
  { label: 'Total Freight', id: 'TotalFreight', value: '' },
  { label: 'Coll. Cartage', id: 'CartageAmount', value: '' },
  { label: 'Drop Cartage', id: 'CartageDeliveryAmount', value: '' },
  { label: 'Hamali', id: 'HamaliCharges', value: '' },
  { label: 'Op Hamali', id: 'OperatorHamaliChg', value: '' },
  { label: 'Valuation', id: 'Insurance', value: '' },
  { label: 'Doc Fee', id: 'DocumentCharges', value: '' },
  { label: 'Pickup Fee', id: 'PickupCharge', value: '' },
  { label: 'Dropoff Fee', id: 'DropCharge', value: '' },
  { label: 'GST', id: 'ServiceTaxAmount', value: '' },
]
export const deliveryCharge = [
  { label: 'Extra Hamali', id: 'ExtraHamli', width: '8%', value: '' },
  { label: 'Del Hamali', id: 'dblHomeDeliveryChg', width: '8%', value: '' },
  { label: 'Demurage', id: 'Demurage', width: '8%', value: '' },
  { label: 'Drop Cartage', id: 'Del_Cartage', width: '8%', value: '' },
  { label: 'Delivery GST', id: 'Delivery_GST', width: '8%', value: '' },
]

export const lrListHeader = [
  {label:"Select",field:"Select"},
  {label:'LR No.',field:"LRNO"},
  {label:"LR No. (Format)",field:"FormattedLRNO"},
  {label:"LR No. (Manual)",field:"ManualLRNo"},
  {label:'LR No. (Status)',field:"LRStatus"},
  {label:"CurrentCity",field:"CurrentCity"},
  {label:"Booking Date And Time",field:"formattedDateTime"},
  {label:"Payment type",field:"PaymentTypeDet"},
  {label:'Sender Name',field:"Sender"},
  {label:'Receiver Name',field:"RecName"},
  {label:'Source City',field:"FromCity"},
  {label:'Destination City',field:"ToCity"},
]