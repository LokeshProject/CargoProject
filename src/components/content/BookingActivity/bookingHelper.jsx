import { validateAadhar, validateDL, validatePan } from "../../common/helper";

export const updateModalData = (ModalData, setModalData, newValue, dataType = 'send', dataKey = 'IdProof',focusValue=0) => {
  // Create a shallow copy of the ModalData using the spread operator
  const updatedModalData = { ...ModalData };

  // Update the specific value in the copied object
  updatedModalData[dataType] = {
    ...updatedModalData[dataType],
    [dataKey]: newValue,
		autoFocus:focusValue
  };

  // Call the setModalData function with the updated object
  setModalData(updatedModalData);
};
export const valdiateIDNumber = (val, idType) => {
	if (idType === 'Aadhar Card') {
		return validateAadhar(val)
	}
	if (idType === 'PAN Card') {
		return validatePan(val)
	}
	if (idType === 'Driving Licence') {
		return validateDL(val)
	}
	if (idType === 'Other') {
		return true
	}
	return true
}
export const validateAndSaveIdNumber=(ModalData, setModalData, newValue,idType,handleAlert,sendRec='send')=>{
	if (valdiateIDNumber(newValue, idType) || newValue.length === 0) {
		updateModalData(ModalData, setModalData,newValue,sendRec,'IdProof',3)
	}else{
		handleAlert("Invalid "+idType)
	}
}