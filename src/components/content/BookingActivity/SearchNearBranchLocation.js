import React, { useState, useEffect, useRef } from 'react'
import { incrementGmapAPiCounter, saveRecentNearBranchSearches, } from '../../common/helper'
import * as iid from '../../common/bookingElementId'
let autoComplete

const loadScript = (url, callback) => {
  let script = document.createElement('script')
  script.type = 'text/javascript'

  if (script.readyState) {
    script.onreadystatechange = function () {
      if (script.readyState === 'loaded' || script.readyState === 'complete') {
        script.onreadystatechange = null
        callback()
      }
    }
  } else {
    script.onload = () => {
      // console.log('from there')
      callback()
    }
  }
  script.src = url
  document.getElementsByTagName('head')[0].appendChild(script)
}
function MyScriptLoaded() {
  const url = 'https://maps.googleapis.com/maps/api/js?key'
  var scripts = document.getElementsByTagName('script')
  for (var i = scripts.length; i--; ) {
    if (scripts[i].src.includes(url)) return true
  }
  return false
}
function handleScriptLoad(updateQuery, autoCompleteRef,setAddress) {
  const options = {
    fields: ['formatted_address', 'geometry', 'name'],
    strictBounds: false,
    types: ['establishment'],
  }
  try {
    autoComplete = new window.google.maps.places.Autocomplete(autoCompleteRef.current, options)
    autoComplete.setFields(['address_components', 'formatted_address'])
    autoComplete.addListener('place_changed', () => handlePlaceSelect(updateQuery,setAddress))
  } catch (err) {
    console.log(err)
  }
}
async function handlePlaceSelect(updateQuery,setAddress) {
  let place = autoComplete.getPlace();
  place.GMapAddress=JSON.stringify(place);
  place.isd=`+91`;
  const postalCode  = place.formatted_address.match(/\d{6}/)||false;
  place.pincode=postalCode?postalCode:'';
  incrementGmapAPiCounter();
  setAddress(place);
  saveRecentNearBranchSearches(place);
  updateQuery('')
}

function SearchNearBranchLocation(props) {
  const {setAddress,label="",nearestBranchObj} =props;
  const [query, setQuery] = useState('')
  const autoCompleteRef = useRef(null)
  const APIKEY=JSON.parse(sessionStorage.getItem('APIKEY')) || ""
  useEffect(() => {
    if (MyScriptLoaded()) {
      handleScriptLoad(setQuery, autoCompleteRef,setAddress);
    } else {
      loadScript(`https://maps.googleapis.com/maps/api/js?key=${APIKEY}&libraries=places`, () =>
        handleScriptLoad(setQuery, autoCompleteRef,setAddress)
      )
    }
  }, [])
  return (
    <div className="input--content">
      <input
        id={iid.gmapInputId}
        className="googleAutoComplete"
        ref={autoCompleteRef}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={label}
        value={query}
        lebel={label}
      />
    </div>
  )
}

export default SearchNearBranchLocation
