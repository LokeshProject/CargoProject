// components/LastLRDisplay.js
import { useAtom, useAtomValue } from 'jotai'
import { companySettingsAtom, fetchLastLRAtom, lastLRAtom } from './jotaiState/commonStateAtoms'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { copyToClipboard, isEmpty } from './helper'

const LastLRDisplay = () => {
  const lastLR = useAtomValue(lastLRAtom)
  const loginData = useSelector((state) => state?.common?.loginData)
  const { intCompanyID, intBranchID, intUserID } = loginData
  const [, getLastLR] = useAtom(fetchLastLRAtom)
  useEffect(() => {
    if (!isEmpty(loginData)) {
      getLastLR({ intBranchID, intCompanyID, intUserID })
      const timer = setInterval(() => getLastLR(loginData), 30000)
      return () => clearInterval(timer)
    }
  }, [loginData])
  return (
    <div
      style={{
        backgroundColor: '#E5F5F3',
        width: '100%',
        color: '#F00',
        fontSize: 13,
        padding: '11px 14px',
        borderRadius: '4px',
        fontWeight: 700,
        cursor: 'pointer',
      }}
      className="ellipsis"
    >
      {lastLR?.LRNO ? (
        <>
          <span onClick={() => copyToClipboard(lastLR.LRNO)}>Last LR: {lastLR.LRNO}</span>
          <span onClick={() => copyToClipboard(lastLR.FormattedLRNo)} style={{ marginLeft: '10px', color: 'rgba(255, 0, 0, 0.8)' }}>
            ({lastLR.FormattedLRNo})
          </span>
        </>
      ) : (
        'Last LR:0'
      )}
    </div>
  )
}

export default LastLRDisplay
