import React, { useRef } from 'react'
import { useState, useEffect } from 'react'
import '../../css/common/dropDown.scss'
import '../../css/modal.scss'
import { Button } from '@mui/material'
import LineInput from './lineinput'
import { useAtom } from 'jotai'
import { activeDropAtom, inputLRNumberAtom, showDropAtom } from './jotaiState/deliveryStateAtoms'
import * as iid from '../common/bookingElementId'
const LRInput = ({ fetchDeliveryDetails,fetchLrList }) => {
  const dropRef = useRef(null)
  const label = 'Enter LR Number'
  const [activeDrop, setActiveDrop] = useAtom(activeDropAtom)
  const [showDrop, setShowDrop] = useAtom(showDropAtom)
  const [focus, setFocus] = useState(false)
  const [blur, setBlur] = useState(true)
  const [inputLrNumber, setInputLrNumber] = useAtom(inputLRNumberAtom)

  const handleDrop = () => {
    setShowDrop(true)
    setActiveDrop(true)
  }
  const handleClickOutside = (e, close = false) => {
    if (close || !(dropRef && dropRef.current && dropRef.current.contains(e.target))) {
      if (close) e.stopPropagation()
      setShowDrop(false)
      setActiveDrop(false)
    }
  }

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  const handleLrNumber = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setInputLrNumber(e.target.value)
  }

  const keypress = (e) => {
    if (e.key === 'Enter') {
      setInputLrNumber(e.target.value)
      continueWithLrNumber(e)
    }
  }
  const continueWithLrNumber = (e) => {
    if (inputLrNumber) {
      e.stopPropagation()
      e.preventDefault()
      if (!inputLrNumber) {
        return false
      } else if (inputLrNumber.includes('/') || inputLrNumber.includes('\\')) {
        fetchDeliveryDetails(0, inputLrNumber)
        setShowDrop(false)
        setActiveDrop(false)
      } else {
        fetchLrList(inputLrNumber)
        setInputLrNumber('')
      }
    }
    setShowDrop(false)
  }


  return (
    <div className={`dropdown--wrapper inputDropdownCustomise ${activeDrop ? 'active' : ''}`} ref={dropRef} onClick={handleDrop}>
      {
        <input
          type="text"
          className={`inp--field`}
          onFocus={() => {
            setFocus(true)
            setBlur(false)
          }}
          onBlur={() => {
            setBlur(true)
            setFocus(false)
          }}
          value={!showDrop ? inputLrNumber : ''}
          readOnly
        />
      }
      <div className={`inp--label ${focus ? '' : inputLrNumber && blur && !showDrop ? ' filled' : ''}`}>{label}</div>
      {showDrop && (
        <>
          <div className="drop--wrapper drop-input-wrapper">
            <div className="drop-input-content drop--content">
              <div className={'input--wrapper'}>
                <LineInput
                  label={label}
                  type="text"
                  value={inputLrNumber || ''}
                  autoFocus={true}
                  onKeyPress={(e) => keypress(e)}
                  onChange={(e) => handleLrNumber(e)}
                  sx={{ margin: '8px', width: '100%' }}
                />
              </div>
              <Button className="continueBtn" onClick={(e) => continueWithLrNumber(e)}>
                Continue
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
export default LRInput
