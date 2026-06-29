import {useSelector } from "react-redux"

const useCompanySetting=()=>{
    const companySettings = useSelector((state) => state?.common?.companySettings)
    return companySettings[0];
}
export default useCompanySetting;