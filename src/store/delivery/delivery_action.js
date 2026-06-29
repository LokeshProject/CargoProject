import * as types from '../action_types'

export function DeliveryChargeData(key, data) {
  let type
  switch (key) {
    case types.DEL_SECT_DATA:
      type = types.DEL_SECT_DATA
      break
    case 'Extra_Hamali':
      type = types.EXTRA_HAMALI
      break
    case 'Del_Hamali':
      type = types.DEL_HAMALI
      break
    case 'Demurage':
      type = types.DEMURAGE
      break
    case 'Del_Cartage':
      type = types.DEL_CARTAGE
      break
    case 'Delivery_GST':
      type = types.DELIVERY_GST
      break
    case 'Discount':
      type = types.DISCOUNT
      break
    default:
      break
  }
  return {
    key,
    data,
    type,
  }
}


