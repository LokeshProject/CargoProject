import { Button, Divider, Typography } from '@mui/material'
import { Box, Stack } from '@mui/system'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { connect } from 'react-redux'
import { GetRequest } from '../../common/api'
import LoaderScreen from '../../common/loader'
import { urls } from '../../common/constants'
import DropDownMultiSelect from '../../common/dropDownMultiSelect'
import DropDownOA from '../../common/dropDownOA'
import Modal from '../../common/modal'
import { Item } from '../../common/snippets'
import { RadioItem } from '../../helpers/radioItem'
import SearchNearBranchLocation from './SearchNearBranchLocation'
import { getMapDistance, getRecentNearBranchSearches, savedNearestBranchList } from '../../common/helper'
import DotLoader from '../../common/dotLoader'
import { getNearestBranches, selectedNearestBrnch } from '../../../store/booking/booking_action'
import { updateAlert } from '../../../store/common/common_action'
const NearestBranchModal = React.memo((props) => {
    const { updateModal, states, getNearestBranches, selectedNearestBrnch,updateAlert } = { ...props }
    const { common, booking } = states
    const { loginData, gmapKey } = { ...common }
    const { nearestStates, nearestBranches } = { ...booking }
    const recentAddressList = getRecentNearBranchSearches()
    const savedAddressList = savedNearestBranchList()
    const [nearestBranchObj, setNearestBranchObj] = useState('')
    const [selectedBranch, setSelectedBranch] = useState("")
    const [selectedCities, setSelectedCities] = useState("")
    const [selectedState, setSelectedStates] = useState("")
    const [branchesData, setBranchesData] = useState([])
    const [sortbranchesData, setSortBranchesData] = useState([])
    const [cities, setCities] = useState([])
    const [loadingBranches, setLoadingBranches] = useState({});
    const [isMapsApiLoaded, setIsMapsApiLoaded] = useState(false);
    const [load, setLoad] = useState(false)
    const [isValidApiKey, setIsValidApiKey] = useState('check');
    const APIKEY = JSON.parse(sessionStorage.getItem('APIKEY')) || ""
    const getCities = (data) => {
        setLoad(true)
        GetRequest(urls.getNearCityList, {
            CompanyID: loginData?.intCompanyID,
            StateID: data?.StateID,
        })
            .then((res) => {
                setLoad(false)
                if (res.status == 'Success') {
                    setCities(res.Data?.Table.filter((item)=>item.CityID!==loginData.intBranchCityID))
                } else {
                    setCities([])
                }
            })
            .catch((err) => {
                setLoad(false)
            })
    }
    const loadScript = (url, callback) => {
        let script = document.createElement('script')
        script.type = 'text/javascript'

        if (script.readyState) {
            script.onreadystatechange = function () {
                if (script.readyState === 'loaded' || script.readyState === 'complete') {
                    script.onreadystatechange = null
                    // setIsLoaded(true)
                    callback()
                }
            }
        } else {
            script.onload = () => {
                callback()
            }
        }
        script.src = url
        document.getElementsByTagName('head')[0].appendChild(script)
    }
    function MyScriptLoaded() {
        const url = `https://maps.googleapis.com/maps/api/js?key`
        var scripts = document.getElementsByTagName('script')
        for (var i = scripts?.length; i--;) {
            if (scripts[i].src.includes(url)) return true
        }
        return false
    }

    const getBranchKM = (val, i) => {
      if (!isMapsApiLoaded) return

      const origin = {
        latitude: nearestBranchObj?.geometry?.location?.lat,
        longitude: nearestBranchObj?.geometry?.location?.lng,
      }

      const destination = {
        latitude: val?.Googlelatitude,
        longitude: val?.GoogleLongitude,
      }

      setLoadingBranches((prevLoading) => ({
        ...prevLoading,
        [i]: true,
      }))

      getMapDistance({ origin, destination, apiKey: APIKEY })
        .then((res) => {
          const distanceText = res?.routes?.[0]?.distanceMeters ? `${(res.routes[0].distanceMeters / 1000).toFixed(1)} km` : 'N/A'

          setBranchesData((prevData) => prevData.map((branch, index) => (index === i ? { ...branch, km: distanceText } : branch)))
        })
        .catch((err) => {
          console.error('Error fetching distance:', err)
          setBranchesData((prevData) => prevData.map((branch, index) => (index === i ? { ...branch, km: 'ERROR' } : branch)))
        })
        .finally(() => {
          setLoadingBranches((prevLoading) => ({
            ...prevLoading,
            [i]: false,
          }))
        })
    }

    useEffect(() => {
      const APIKEYVALID = JSON.parse(sessionStorage.getItem('APIKEYVelid')) || false
      if (APIKEYVALID === true) {
        setIsValidApiKey('valid')
      } else {
        setLoad(true)
        if (isMapsApiLoaded) {
          const originLatLong = { latitude: 22.9671, longitude: 76.0595 }
          const destinationLatLong = { latitude: 22.7196, longitude: 75.8577 }
          getMapDistance({
            origin: originLatLong,
            destination: destinationLatLong,
            apiKey: APIKEY,
          })
            .then((res) => {
              sessionStorage.setItem('APIKEYVelid', JSON.stringify(true))
              setIsValidApiKey('valid')
            })
            .catch((err) => {
              console.error('Error fetching distance:', err)
              setIsValidApiKey('invalid')
            })
            .finally(() => {
              setLoad(false)
            })
        } else {
          updateAlert(true, 'API Kay is not Loaded', '')
        }
      }
    }, [isMapsApiLoaded])
    useEffect(() => {
        let timeoutId = null;
        if (isMapsApiLoaded && isValidApiKey === 'check') {
            timeoutId = setTimeout(() => {
                if (isValidApiKey === 'valid') {
                    setLoad(false);
                    setIsValidApiKey('valid');
                } else {
                    setLoad(false);
                    setIsValidApiKey('invalid');
                }
            }, 5000);
        }
    
        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, [isMapsApiLoaded, isValidApiKey]);
    
    useEffect(() => {
        if (!MyScriptLoaded()) {
            loadScript(`https://maps.googleapis.com/maps/api/js?key=${APIKEY}&libraries=places`, () => {
                setIsMapsApiLoaded(true);
            })
        } else {
            setIsMapsApiLoaded(true);
        }
    }, [])
    useEffect(() => {
        if (branchesData?.length > 0) {
            const sortedData = branchesData.slice().sort((a, b) => {
                if (a.km === 'NA') return 1; // 'NA' should be at the end
                if (b.km === 'NA') return -1; // 'NA' should be at the end

                // Extract numerical value from km (e.g., '10 km' -> 10)
                const aKmValue = parseFloat(a.km?.replace(/[^0-9.-]+/g, ''));
                const bKmValue = parseFloat(b.km?.replace(/[^0-9.-]+/g, ''));

                return aKmValue - bKmValue;
            });
            setSortBranchesData(sortedData);
        }
    }, [branchesData])
    useEffect(() => {
        if (nearestBranches.length > 0) {
            const branchDataWithLoading = nearestBranches.map((branch) => ({
                ...branch,
                km: null,
            }));
            setBranchesData(branchDataWithLoading);
            setLoadingBranches({});

            nearestBranches.forEach((branch, index) => {
                setLoadingBranches((prevLoading) => ({
                    ...prevLoading,
                    [index]: true,
                }));

                getBranchKM(branch, index);
            });
        }
    }, [nearestBranches]);

    const GoClick = () => {
        let selCities = ""
        if (selectedCities !== "") {
            const cities = selectedCities.map((val) => val.CityID)
            selCities = cities.join('^').toString()
        }
        const obj = {
            CompanyID: loginData?.intCompanyID,
            StateID: selectedState?.StateID,
            CityIDs: selCities
        }
        getNearestBranches(obj)
    }
    const bookCargo = () => {
        updateModal(false)
        selectedNearestBrnch(selectedBranch)
    }
    return (
        <>
            {load && <LoaderScreen />}
            {isValidApiKey !== "check" ?
                <Modal
                    headTxt={isValidApiKey === "valid" ? "Get Nearest Branch" : "Api Key Invalid"}
                    width={isValidApiKey === "valid" ? '60%' : "25%"}
                    updateModal={updateModal}
                    modalClass="model--container NearestBranchModal"
                >
                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{ background: '#FFF' }}
                        className="nearestBranch-ov"
                    >
                        {isValidApiKey === "valid" ? <>
                            <Box className="nearestBranch-ov-left">
                                <Item className='lef-side'>
                                    <div className={'input--wrapper'} style={{ width: '100%' }}>
                                        <SearchNearBranchLocation onChange={() => null} setAddress={setNearestBranchObj} nearestBranchObj={nearestBranchObj} label="Search for Area, Street Name of Receiver" />
                                    </div>
                                    <div className='left_dropdowns'>
                                        <Item>
                                            <DropDownOA
                                                id={"nearStates"}
                                                defaultvalue={selectedState?.StateName || ""}
                                                data={nearestStates || []}
                                                value={selectedState?.StateName || ""}
                                                width="100%"
                                                searchPlaceholder={'Search Near By State'}
                                                label={`Near By State`}
                                                dataKey={`StateName`}
                                                idKey={`StateID`}
                                                onReset = {()=>{setSelectedStates(''); getCities(''); setSelectedCities(''); setBranchesData([])}}
                                                onSelect = {(value) => { setSelectedStates(value); getCities(value); setSelectedCities(""); setBranchesData([]) }}
                                            />
                                        </Item>
                                        <Item>
                                            <DropDownMultiSelect
                                                label={'Select Cities'}
                                                data={cities?.filter((val)=>val.CityID!==loginData?.intBranchCityID) || []}
                                                multiSelect={true}
                                                defaultvalue={selectedCities || ""}
                                                width="100%"
                                                dataKey={`CityName`}
                                                idKey={`CityID`}
                                                searchPlaceholder={'Search Select Cities'}
                                                onSelect={(value) => setSelectedCities(value)}
                                            />
                                        </Item>
                                    </div>
                                </Item>
                                {recentAddressList.length ? (
                                    <>
                                        <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
                                        <Item>
                                            <Box className="bold dark">Recent Searches</Box>
                                            <Box className="scroll">
                                                {recentAddressList.map((el, index) => (
                                                    <RadioItem
                                                        key={'item1211' + index}
                                                        value={el}
                                                        selected={nearestBranchObj}
                                                        texthead={el.name}
                                                        textbody={el.formatted_address}
                                                        onChange={setNearestBranchObj}
                                                    />
                                                ))}
                                            </Box>
                                        </Item>
                                    </>
                                ) : ''}
                                {savedAddressList.length ? (
                                    <>
                                        <Divider sx={{ flexGrow: 1, borderWidth: '1px', marginRight: '0px' }}></Divider>
                                        <Item>
                                            <Box className="bold dark">Saved Address</Box>
                                            <Box className="scroll">
                                                {savedAddressList.map((el, index) => (
                                                    <RadioItem
                                                        key={'item1211' + index}
                                                        value={el}
                                                        selected={nearestBranchObj}
                                                        texthead={el.isd + ' ' + el.contact}
                                                        textbody={el.formatted_address}
                                                        onChange={setNearestBranchObj}
                                                    />
                                                ))}
                                            </Box>
                                        </Item>
                                    </>
                                ) : ''}
                            </Box>
                            <Box className="nearestBranch-ov-right">
                                <Item className="right-side">
                                    <Stack direction="row" className="selected-address">
                                        <Box className="selected-address-data">
                                            {nearestBranchObj?.contact && <Typography className="bold"> {`${nearestBranchObj?.isd} ${nearestBranchObj?.contact}`}</Typography>}
                                            <Typography>{nearestBranchObj?.formatted_address}</Typography>
                                        </Box>
                                    </Stack>
                                    <Button
                                        variant="contained"
                                        disabled={nearestBranchObj === "" || selectedState === "" || selectedCities === ""}
                                        style={{
                                            width: '10%',
                                            height: '41px',
                                            marginLeft: '12px',
                                            marginTop: '2px',
                                            backgroundColor: nearestBranchObj === "" || selectedState === "" || selectedCities === "" ? "#cccccc" : '#fe5200',
                                            fontSize: '15px',
                                            textTransform: 'Uppercase',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                        }}
                                        onClick={() => GoClick()}
                                    >
                                        GO
                                    </Button>
                                </Item>
                                <Item className='branchesList'>
                                    <Box style={{ minHeight: "250px" }}>
                                        {sortbranchesData?.length ? (
                                            <Item>
                                                <Box className="Rside-heading">Get Nearest Branch From Selected Location</Box>
                                                <Box className="scroll">
                                                    {sortbranchesData.map((el, index) => (
                                                        <Box className="lists">
                                                            <RadioItem
                                                                key={'item1211' + index}
                                                                value={el}
                                                                selected={selectedBranch}
                                                                texthead={el.BranchName}
                                                                onChange={setSelectedBranch}
                                                            />
                                                            {loadingBranches[index] ? (
                                                                <span className="nearBranch-loader">
                                                                    <DotLoader />
                                                                </span>
                                                            ) : (
                                                                <Typography>{el.km}</Typography>
                                                            )}
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Item>
                                        ) : ""}
                                    </Box>
                                    <Box className="button">
                                        <Button
                                            variant="contained"
                                            disabled={selectedBranch === ""}
                                            style={{
                                                width: '100%',
                                                height: '50px',
                                                backgroundColor: selectedBranch === "" ? "#cccccc" : "#fe5200",
                                                fontSize: '15px',
                                                textTransform: 'Uppercase',
                                                color: '#fff',
                                                fontWeight: 'bold',
                                                marginTop: "10px"
                                            }}
                                            onClick={() => bookCargo()}
                                        >
                                            Book Cargo For Selected Branch
                                        </Button>
                                    </Box>
                                </Item>
                            </Box>
                        </> :
                            <>
                                <Stack
                                    direction="row"
                                    spacing={2}
                                    sx={{ background: '#FFF' }}
                                    className="envalidApi"
                                >
                                    <Box className="envalidApiContent">
                                        <Box className="message">API Key is Invalid. </Box>
                                        <Box className="message">Please check API Key Status!</Box>
                                        <Box className="okButton">
                                            <Button
                                                variant="contained"
                                                style={{
                                                    width: '20%',
                                                    height: '41px',
                                                    backgroundColor: '#fe5200',
                                                    fontSize: '15px',
                                                    textTransform: 'Uppercase',
                                                    color: '#fff',
                                                    fontWeight: 'bold',
                                                }}
                                                onClick={() => updateModal(false, "APIKEYUPDATEMODAL")}
                                            >
                                                OK
                                            </Button>
                                        </Box>
                                    </Box>
                                </Stack>
                            </>
                        }

                    </Stack>
                </Modal> : ""}
        </>
    )
})
const mapStateToProps = (states) => ({ states })
const mapDispatchToProps = {
    getNearestBranches,
    selectedNearestBrnch,
    updateAlert
}

export default connect(mapStateToProps, mapDispatchToProps)(NearestBranchModal)