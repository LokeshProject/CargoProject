import * as types from '../action_types'
const initialState = {
  deliverySecData: { Extra_Hamali: '', Del_Hamali: '', Demurage: '', Del_Cartage: '', Delivery_GST: '' },
  discountData: { Discount: '' },
  delIdType: '',
  delIdNumber: '',
  delIdImg: false,
}

const deliveryReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.DEL_SECT_DATA:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, ...action.data },
      };
    case types.EXTRA_HAMALI:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, Extra_Hamali: action.data },
      };
    case types.DEL_HAMALI:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, Del_Hamali: action.data },
      };
    case types.DEMURAGE:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, Demurage: action.data },
      };
    case types.DEL_CARTAGE:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, Del_Cartage: action.data },
      };
    case types.DELIVERY_GST:
      return {
        ...state,
        deliverySecData: { ...state.deliverySecData, Delivery_GST: action.data },
      };
    case types.DISCOUNT:
      return {
        ...state,
        discountData: { ...state.discountData, Discount: action.data },
      };
    case types.DELIVERY_ID_TYPE:
      return {
        ...state,
        delIdType: action.data,
      };
    case types.DELIVERY_ID_NUMBER:
      return {
        ...state,
        delIdNumber: action.data,
      };
    case types.DELIVERY_ID_IMG:
      return {
        ...state,
        delIdImg: action.data,
      };
    default:
      return state;
  }
};
export default deliveryReducer;