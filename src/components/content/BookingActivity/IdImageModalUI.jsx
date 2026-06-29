import { Stack, Box } from '@mui/material'
import Button from '@mui/material/Button'
import { updateModal } from '../../../store/common/common_action'
import * as iid from '../../common/bookingElementId'
import Modal from '../../common/modal'
import { connect } from 'react-redux'
import { useEffect, useRef, useState } from 'react'
import { focusElemnt } from '../../common/helper'
const IdImageModalUI = (props) => {
  const {updateModal,modalType,saveCallback,ModalData:ModalDataProps,modalDataChange} = props
  const { isRecve, setIsRecve } = useState(modalType)
  const [ModalData, setModalData] = useState(ModalDataProps)
  const [receiverImage, setReceiverImage] = useState(ModalDataProps?.recPic?.IdProofFile)
  const [senderImage, setSenderImage] = useState(ModalDataProps?.sendPic?.IdProofFile)
  const Lbl = modalType ? `Receiver` : `Sender`
  const file = modalType ? receiverImage : senderImage
  const buttonref=useRef(null)
  useEffect(() => {
    if (buttonref) {
      buttonref.current.focus()
    }
  }, [buttonref])
  const updateImageDisplay = (e, key) => {
    let ModalDataL = Object.assign({}, ModalData)
    switch (key) {
      case 'senIdProof':
        ModalDataL.send = {
          ...ModalDataL.send,
          IdProofFile: e.target.files[0],
        }
        break
      case 'senPic':
        updateModal(true, ModalDataL.sendPic.id)
        setSenderImage(e.target.files[0])
        ModalDataL.sendPic = { ...ModalDataL.sendPic, IdProofFile: e.target.files[0] }
        //setFile(URL.createObjectURL(e.target.files[0]))
        break
      case 'recIdProof':
        ModalDataL.rec = { ...ModalDataL.rec, IdProofFile: e.target.files[0] }
        //setFile(URL.createObjectURL(e.target.files[0]))
        break
      case 'recPic':
        updateModal(true, ModalDataL.recPic.id)
        setReceiverImage(e.target.files[0])
        ModalDataL.recPic = { ...ModalDataL.recPic, IdProofFile: e.target.files[0] }
        //setFile(URL.createObjectURL(e.target.files[0]))
        break
      default:
        break
    }
    setModalData(ModalDataL)
    modalDataChange(ModalDataL)
    props.senderImg(senderImage)
    props.receiverImg(receiverImage)
  }
  const saveActn = (isRecve = false, actnType) => {
    const sel = isRecve ? 'rec' : 'send'
    let ModalDataL = Object.assign({}, ModalData)
    switch (actnType) {
      case 'idPrf':
        ModalDataL[sel] = { ...ModalDataL[sel], isSaved: true }
        break
      case 'Pic':
        ModalDataL[`${sel}Pic`] = { ...ModalDataL[`${sel}Pic`], isSaved: true }
      default:
        break
    }
    setModalData(ModalDataL)
    props.senderImg(senderImage)
    props.receiverImg(receiverImage)
    modalDataChange(ModalDataL)
  }
  useEffect(()=>{
    setTimeout(() => {
      focusElemnt('imagePreviewOk')
    }, 0);
  },[])
  return (
    <Modal headTxt={`Upload ${Lbl} Image`} width={'30%'} updateModal={updateModal}>
      <Stack direction="column" sx={{ padding: '15px' }}>
        <Box
          sx={{
            width: '100%',
            padding: '12px 0px',
            marginBottom: '20px',
            position: 'relative',
          }}
        >
          <div
            className={'input--wrapper'}
            style={{
              display: 'flex',
              justifyContent: 'center',
              width: '100%',
              height: '30vh',
            }}
          >
            {/* <img style={{ position: 'absolute', maxHeight: '100%', maxWidth: '100%' }} 
                                        src={file} /> */}
            <label htmlFor="upload-photo1" style={{ display: 'contents' }}>
              <input
                style={{ display: 'none' }}
                id="upload-photo1"
                name="upload-photo1"
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => {
                  updateImageDisplay(e, isRecve ? 'recPic' : 'senPic')
                }}
              />

              <img
                style={{
                  position: 'absolute',
                  maxHeight: '100%',
                  maxWidth: '100%',
                }}
                // src=""
                src={URL.createObjectURL(file)}
              />
            </label>

            <div style={{ padding: '12px 0px', color: '#666' }}>{/* Drag images to adjust */}</div>
          </div>
        </Box>
        <Box sx={{ width: '100%', margin: '12px 0px' }}>
          <Button
            variant="contained"
            id={"imagePreviewOk"}
            onClick={(e) => {
              saveActn(isRecve, 'Pic')
              updateModal()
              setTimeout(() => {
                focusElemnt('idImageViewLink')
              }, 500)
            }}
            ref={buttonref}
            className="btn btn-primary"
            sx={{
              width: '100%',
              padding: '10px',
              letterSpacing: '2px',
            }}
          >
            SAVE
          </Button>
        </Box>
      </Stack>
    </Modal>
  )
}
const mapStateToProps = (data) => ({ data })

const mapDispatchToProps = { updateModal }
export default connect(mapStateToProps, mapDispatchToProps)(IdImageModalUI)
