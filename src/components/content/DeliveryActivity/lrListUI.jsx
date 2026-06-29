import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import { Button, Stack } from '@mui/material'
import Modal from '../../common/modal'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import LoaderScreen from '../../common/loader'
import {
  showListAtom,
  showDropAtom,
  activeDropAtom,
  filteredDeliveryListAtom,
  selectIdAtom,
} from '../../common/jotaiState/deliveryStateAtoms'
import { useAtom } from 'jotai'
import { lrListAtoms } from '../../common/jotaiState/commonStateAtoms'
import { paymentTypeColor } from '../../common/constants'

export const LrListUI = (props) => {
  const { SelectLrForDelivery ,header } = props
  const [, setShowList] = useAtom(showListAtom)
  const [, setShowDrop] = useAtom(showDropAtom)
  const [, setActiveDrop] = useAtom(activeDropAtom)
  const [, setCurrentList] = useAtom(lrListAtoms)
  const [currentList] = useAtom(filteredDeliveryListAtom)
  const [, setSelectId] = useAtom(selectIdAtom)

  const [searchData, setSearchData] = useState({})
  const [filtered, setFiltered] = useState([])
	const searchRef = useRef(null);
  const radioRef = useRef(null);
  const debounceTimer = useRef(null);

  const handleSearchData = (event, field) => {
    let value = event.target.value.toString() // Convert value to string
    setSearchData({ ...searchData, [field]: value })
		clearTimeout(debounceTimer.current);
		debounceTimer.current = setTimeout(() => {
      requestAnimationFrame(() => {
        if (document.activeElement !== searchRef.current) {
          radioRef.current?.focus();
        }
      });
    }, 2000);
  }
  useEffect(() => {
    const filterData = currentList.filter((row) => {
      return Object.entries(searchData).every(([key, value]) => {
        if (value === '') return true
        const rowValue = row?.[key]
        return rowValue != null && rowValue.toString().toLowerCase().includes(value.toString().toLowerCase())
      })
    })
    setFiltered(filterData)
  }, [searchData])

	useLayoutEffect(() => {
		if (currentList.length) {
			setTimeout(() => {
				requestAnimationFrame(() => {
					if (radioRef.current) {
						radioRef.current.focus();
					} else {
						console.warn('radioRef is still null');
					}
				});
			}, 0);
		}
	}, [currentList]);
	
  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      SelectLrForDelivery()
    }
  }
  const handleChecked = (value, id) => {
    setSelectId(id)
  }

  const close = () => {
    setShowList(false)
    setShowDrop(true)
    setActiveDrop(true)
    setCurrentList([])
  }
  return (
    <Modal headTxt={`List of LR for Delivery`} width={'95%'} updateModal={close}>
      <Stack sx={{ minHeight: 500, minWidth: 650 }}>
        <TableContainer className="lr-popup-table lrModel" component={Paper}>
          <Table style={{}} className="table1" size="small" aria-label="a dense table">
            <TableHead style={{ position: `sticky`, top: `0`, background: `white` }}>
              <TableRow style={{ background: '#d9edff' }}>
                {header.map((item, index) => (
                  <TableCell key={'sdefd' + index} s tyle={{ fontSize: '13px' }}>
                    {item.label}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell className="checkbox-ctrl"></TableCell>
                {header
                  .filter((item) => item.field !== 'Select')
                  .map((item) => (
                    <TableCell>
                      <div className="filter-input" style={{ fontSize: '13px' }}>
                        <input
                          className="field"
                          name="searchInput"
                          placeholder={'contains'}
                          value={searchData[item.field] || ''}
                          onChange={(e) => {
                            handleSearchData(e, item.field)
                          }}
                          style={{ width: '100px' }}
                        />
                        <FilterAltIcon />
                      </div>
                    </TableCell>
                  ))}
              </TableRow>
            </TableHead>
            {currentList === undefined ? (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={header.length}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginTop: '20px',
                        marginBottom: '20px',
                        color: 'red',
                        fontSize: '14px',
                      }}
                    >
                      <span>No results found. Please refine your search parameters and search again.</span>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody className="filter-data-row">
                {currentList ? (
                  filtered.map((data, index) => (
                    <TableRow key={index+"swrxxg"}>
                      {header.map((item, i) => {
                        return item.field === 'Select' ? (
                          <TableCell className="checkbox-ctrl" key={"dsfsew"+i}>
                            <input
                              type="radio"
                              id={index === 0 ? `checkboxLrDetails` : `checkboxLrDetails${index}`}
                              onChange={(e) => handleChecked(e.target.checked, data.BookingID)}
                              name="record"
                              defaultChecked={index === 0}
                              onKeyDown={(e) => onKeyDown(e)}
                              ref={index === 0 ? radioRef : null}
                            />
                          </TableCell>
                        ) : (
                          <TableCell>
                            <span
                              style={{ fontSize: '13px' }}
                              className={item.field === 'PaymentTypeDet' ? data.className : undefined}
                              title={data[item.field]}
                            >
                              {data[item.field]}
                            </span>
                          </TableCell>
                        )
                      })}
                    </TableRow>
                  ))
                ) : (
                  <Stack>
                    <LoaderScreen />
                  </Stack>
                )}
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </Stack>
      <Stack>
        <div className="modal-btn-grp">
          <span style={{ display: 'flex', marginRight: '610px' }}>
            {paymentTypeColor.map((val, i) => {
              return (
                <>
                  <span
                    style={{ marginLeft: '10px', backgroundColor: val.color, width: '13px', height: '13px', borderRadius: '50%' }}
                  ></span>
                  <span style={{ padding: '0px 7px', fontSize: '12px' }}>{val.value}</span>
                </>
              )
            })}
          </span>
          <Button className="cancel-btn" variant="outlined" color="error" onClick={close}>
            Cancel
          </Button>
          <Button
            className="select-lr-btn"
            id="selectLrButton"
            style={{ backgroundColor: '#fe5200' }}
            variant="contained"
            color="error"
            onClick={() => SelectLrForDelivery()}
          >
            Select LR For Delivery
          </Button>
        </div>
      </Stack>
    </Modal>
  )
}