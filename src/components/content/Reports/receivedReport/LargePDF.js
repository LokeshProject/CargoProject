
import { StyleSheet, Text, View } from '@react-pdf/renderer'
import GeneratePDF from "../../../common/GeneratePDF"
import { useTheme } from '@mui/material'
import moment from 'moment'
import { colors, pdfHeaderColumn1, pdfHeaderColumn2 } from './constants'
import { style } from '@mui/system'


const styles = StyleSheet.create({
    dataRow: {
        flexDirection: "row",
        borderBottom: "1pt solid #A6A8AB",
    },
    dataCell: {
        flex: 1,
        fontSize: '12px',
        fontWeight: 500,
        paddingVertical: 8,
        paddingHorizontal: 5,
        color: '#444'

    },
    headerCell: {
        backgroundColor: '#BFE1FF',
        flex: 1,
        fontSize: '12px',
        fontWeight: 600,
        paddingVertical: 8,
        paddingHorizontal: 5,
        color: "#444"
    },
    subHeadingRow: {
        flex: 1,
        fontSize: '12px',
        fontWeight: 600,
        paddingVertical: 8,
        paddingHorizontal: 5,
        color: "#444",

    },
    dataSubRow: {
        textAlign: 'right',
        borderBottom: "1pt solid #A6A8AB",
        backgroundColor: '#f1f9ff',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
})

export const PaymentWiseLargePdf = ({ data, headerData }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <GeneratePDF width={'100%'} height={"440px"} size={[1100, 1400]} reportName={'Received Report'} generateDate={`${moment(headerData.fromDate).format('DD-MMM-YYYY')} To ${moment(headerData.toDate).format('DD-MMM-YYYY')}`} reportView={`Report View: Receive Report`} isSubHeading={true} title={"BranchWise Collection Report"}>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn1?.map((val) => <Text style={styles.headerCell}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.dataCell}>{headerData?.company}</Text>
                    <Text style={styles.dataCell}>{headerData?.fromDate}</Text>
                    <Text style={styles.dataCell}>{headerData?.toDate}</Text>
                    <Text style={styles.dataCell}>{headerData?.selSourceCity}</Text>
                    <Text style={styles.dataCell}>{headerData?.selSourceBranch}</Text>
                    <Text style={styles.dataCell}>{headerData?.selReceivedCity}</Text>
                    <Text style={styles.dataCell}>{headerData?.selReceivedBranch}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn2?.map((val) => <Text style={styles.headerCell}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={styles.dataCell}>{headerData?.paymentType}</Text>
                    <Text style={styles.dataCell}>{headerData?.bookingType}</Text>
                    <Text style={styles.dataCell}>{headerData?.receiveType}</Text>
                    <Text style={styles.dataCell}>{headerData?.reportView}</Text>
                    <Text style={styles.dataCell}>{headerData?.reportOptions}</Text>
                    <Text style={styles.dataCell}>{headerData?.showOnlyAutoRec}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB", marginTop: '20pt' }}>
                <View style={{ border: "1pt solid #A6A8AB" }}>
                    {data?.length < 1 ? (
                        <>
                            <View style={styles.dataRow}>
                                <Text style={{ ...styles.dataCell, width: '100%', textAlign: 'center', color: "red" }}>No results found. Please refine your search parameters and search again.</Text>
                            </View>
                        </>
                    ) :
                        <>
                            {data?.map((item, index) => {
                                return (
                                    <>
                                        {
                                            item?.isHeading ?
                                                <>
                                                    <View key={`SHRT-${index}`} style={{ ...styles.dataSubRow, backgroundColor: tableHeaderColor?.isHeadingColor }}>
                                                        <Text style={{ ...styles.subHeadingRow, textAlign: "left", }} >{item?.SN}</Text>
                                                        <Text style={{ ...styles.subHeadingRow, textAlign: "center", }} >{item?.Freight}</Text>
                                                        <Text style={styles.subHeadingRow} >{item?.OtherChgs} </Text>
                                                    </View>
                                                </> :
                                                item?.isSubHeading ?
                                                    <>
                                                        <View key={`SHRT-${index}`} style={{ ...styles.dataSubRow, backgroundColor: tableHeaderColor.isSubHeadingColor }}>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "left", }} >{item?.SN}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "left", }} >{item?.PaymentType}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.NOP}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.Freight}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.CartageAmt}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.HamaliChgs}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.OtherChgs}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.ServiceTaxAmount}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.Valuation}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", textAlign: "right", }} >{item?.NetAmount} </Text>
                                                        </View>
                                                    </> :
                                                    item?.isTotal ?
                                                        <>
                                                            <View key={`TOR-${index}`} style={styles.dataRow}>
                                                                <Text style={{ ...styles.dataCell, minWidth: "205px", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.SN}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.NOP}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Freight}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.CartageAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.HamaliChgs}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.OtherChgs}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.ServiceTaxAmount}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Valuation}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.NetAmount}</Text>
                                                            </View>
                                                        </>
                                                        :
                                                        <>
                                                            <View key={`TD-${index}`} style={styles.dataRow}>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "left", }} >{item?.SN}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", }} ><Text className='status' style={{ backgroundColor: colors[item.PaymentTypeID], display: "inline-block", paddingLeft: "10px", paddingRight: "10px" }}>{item.PaymentType}</Text></Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.NOP}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.Freight}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.CartageAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.HamaliChgs}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.OtherChgs}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.ServiceTaxAmount}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.Valuation}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "100px", textAlign: "right", }} >{item?.NetAmount} </Text>
                                                            </View>
                                                        </>
                                        }
                                    </>
                                )
                            }
                            )}
                        </>
                    }
                </View>
            </View>
        </GeneratePDF >

    )
}

export const SummaryLargePdf = ({ data, headerData, tableHeader }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <GeneratePDF width={'100%'} height={"440px"} size={[2270, 1400]} reportName={'Received Report'} generateDate={`${moment(headerData.fromDate).format('DD-MMM-YYYY')} To ${moment(headerData.toDate).format('DD-MMM-YYYY')}`} reportView={`Report View: Receive Report`} isSubHeading={true} title={"BranchWise Collection Report"}>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn1?.map((val) => <Text style={{ ...styles.headerCell, fontSize: "18px" }}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.company}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.fromDate}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.toDate}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selSourceCity}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selSourceBranch}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selReceivedCity}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selReceivedBranch}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn2?.map((val) => <Text style={{ ...styles.headerCell, fontSize: "18px" }}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.paymentType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.bookingType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.receiveType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.reportView}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.reportOptions}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.showOnlyAutoRec}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB", marginTop: '20pt' }}>
                <View style={styles.dataRow}>
                    {/* {tableHeader?.map((val, i) => <Text style={{ ...styles.headerCell, textAlign:i==0?"center":val.align,minWidth:i==0?"20":i==4?"100px":'50px' }}>{val?.headerName}</Text>)} */}
                    <Text style={{ ...styles.headerCell, fontSize: "18px", textAlign: "left" }}>{`Received Branch:${headerData?.selReceivedBranch}`}</Text>
                    <Text style={{ ...styles.headerCell, fontSize: "18px", textAlign: "left" }}>{`Source City:${headerData?.selSourceCity}`}</Text>
                    <Text style={{ ...styles.headerCell, fontSize: "18px", textAlign: "left" }}>{`Received City:${headerData?.selReceivedCity}`}</Text>
                </View>
                <View style={{ border: "1pt solid #A6A8AB" }}>
                    {data?.length < 1 ? (
                        <>
                            <View style={styles.dataRow}>
                                <Text style={{ ...styles.dataCell, width: '100%', textAlign: 'center', color: "red" }}>No results found. Please refine your search parameters and search again.</Text>
                            </View>
                        </>
                    ) :
                        <>
                            {data?.map((item, index) => {
                                return (
                                    <>
                                        {
                                            item?.isHeading ? "" :
                                                item?.isSubHeading ?
                                                    <>
                                                        <View key={`SHRT-${index}`} style={{ ...styles.dataSubRow, backgroundColor: tableHeaderColor.isSubHeadingColor }}>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "80px", textAlign: "left" }} >{item?.SN}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "150px", textAlign: "left" }} >{item?.VehicleNo}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "150px", textAlign: "left" }} >{item?.DriverNameNo}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "280px", textAlign: "left" }} >{item?.SrceDestBranch}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "280px", textAlign: "left" }} >{item?.DispCityBranch}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "280px", textAlign: "left" }} >{item?.RecdCityBranch}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.NOP}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.Freight}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.Cartage}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.Hamali}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.OtherChg}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.ServiceTaxAmount}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.Valuation}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.paidAmt}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.ToPayCod}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.FOCAmt}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.OnAcc}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.SelfAmt}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.DDDVAmt}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, backgroundColor: tableHeaderColor?.isSubHeadingColor, fontSize: "18px", minWidth: "70px", textAlign: "right" }} >{item?.NetAmount}</Text>
                                                        </View>
                                                    </> :
                                                    item?.isTotal ?
                                                        <>
                                                            <View key={`TOR-${index}`} style={styles.dataRow}>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "1230px", }}>{item?.SN}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.NOP}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.Freight}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.Cartage}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.Hamali}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.OtherChg}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.ServiceTaxAmount}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.Valuation}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.paidAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.ToPayCod}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.FOCAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.OnAcc}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.SelfAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.DDDVAmt}</Text>
                                                                <Text style={{ ...styles.dataCell, textAlign: "right", backgroundColor: tableHeaderColor?.isTotalColor, fontSize: "18px", minWidth: "70px", }}>{item?.NetAmount}</Text>
                                                            </View>
                                                        </>
                                                        :
                                                        <>
                                                            <View key={`TD-${index}`} style={styles.dataRow}>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "80px", textAlign: "left" }} >{item?.SN}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "150px", textAlign: "left" }} >{item?.VehicleNo}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "150px", textAlign: "left" }} >{item?.DriverNameNo}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "280px", textAlign: "left" }} >{item?.SrceDestBranch}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "280px", textAlign: "left" }} >{item?.DispCityBranch}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "280px", textAlign: "left" }} >{item?.RecdCityBranch}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.NOP}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.Freight}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.Cartage}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.Hamali}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.OtherChg}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.ServiceTaxAmount}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.Valuation}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.paidAmt}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.ToPayCod}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.FOCAmt}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.OnAcc}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.SelfAmt}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.DDDVAmt}</Text>
                                                                <Text style={{ ...style.dataCell, flex: "1", minWidth: "70px", textAlign: "right" }} >{item?.NetAmount}</Text>
                                                            </View>
                                                        </>
                                        }
                                    </>
                                )
                            }
                            )}
                        </>
                    }
                </View>
            </View>
        </GeneratePDF >

    )
}

export const DetailLargePdf = ({ data, headerData }) => {
    const theme = useTheme()
    const { tableHeaderColor } = theme
    return (
        <GeneratePDF width={'100%'} height={"440px"} size={[2250, 1400]} reportName={'Received Report'} generateDate={`${moment(headerData.fromDate).format('DD-MMM-YYYY')} To ${moment(headerData.toDate).format('DD-MMM-YYYY')}`} reportView={`Report View: Receive Report`} isSubHeading={true} title={"BranchWise Collection Report"}>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn1?.map((val) => <Text style={{ ...styles.headerCell, fontSize: "18px" }}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.company}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.fromDate}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.toDate}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selSourceCity}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selSourceBranch}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selReceivedCity}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.selReceivedBranch}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB" }}>
                <View style={styles.dataRow}>
                    {pdfHeaderColumn2?.map((val) => <Text style={{ ...styles.headerCell, fontSize: "18px" }}>{val?.exportHead}</Text>)}
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.paymentType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.bookingType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.receiveType}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.reportView}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.reportOptions}</Text>
                    <Text style={{ ...styles.dataCell, fontSize: "18px" }}>{headerData?.showOnlyAutoRec}</Text>
                </View>
            </View>
            <View style={{ border: "1pt solid #A6A8AB", marginTop: '20pt' }}>
                <View style={{ border: "1pt solid #A6A8AB" }}>
                    {data?.length < 1 ? (
                        <>
                            <View style={styles.dataRow}>
                                <Text style={{ ...styles.dataCell, width: '100%', textAlign: 'center', color: "red" }}>No results found. Please refine your search parameters and search again.</Text>
                            </View>
                        </>
                    ) :
                        <>
                            {data?.map((item, index) => {
                                return (
                                    <>
                                        {
                                            item?.isHeading ?
                                                <>
                                                    <View key={`SHRT-${index}`} style={{ ...styles.dataSubRow, backgroundColor: tableHeaderColor?.isHeadingColor }}>
                                                        <Text style={{ ...styles.subHeadingRow, fontSize: "18px",textAlign: "left" }}>{item?.SN}</Text>
                                                        <Text style={{ ...styles.subHeadingRow, fontSize: "18px",textAlign: "right" }}>{item?.SBDB}</Text>
                                                        <Text style={{ ...styles.subHeadingRow, fontSize: "18px",textAlign: "right" }}>{item?.PaymentType} </Text>
                                                        <Text style={{ ...styles.subHeadingRow, fontSize: "18px",textAlign: "left" }}></Text>
                                                    </View>
                                                </> :
                                                item?.isSubHeading ?
                                                    <>
                                                        <View key={`SHRT-${index}`} style={{ ...styles.dataSubRow, backgroundColor: tableHeaderColor.isSubHeadingColor }}>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", fontSize: "18px", textAlign: "left", }}>{item?.SN}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.LR}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.ChBill}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.DispDT}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.RcvdDT}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "150px", fontSize: "18px", textAlign: "left", }}>{item?.VD}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.SBDB}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.SD}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.RcvdD}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "150px", fontSize: "18px", textAlign: "left", }}>{item?.PaymentType} </Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "150px", fontSize: "18px", textAlign: "left", }}>{item?.ItemType}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", fontSize: "18px", textAlign: "left", textAlign: "right", }}>{item?.NOP}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.Freight}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.Cartage}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.Hamali}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.OtherChg}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.ServiceTaxAmount}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.Valuation}</Text>
                                                            <Text style={{ ...styles.subHeadingRow, minWidth: "70px", textAlign: "right", fontSize: "18px", }}>{item?.NetAmount}</Text>
                                                        </View>
                                                    </> :
                                                    item?.isTotal ?
                                                        <>
                                                            <View key={`TOR-${index}`} style={styles.dataRow}>
                                                                <Text style={{ ...styles.dataCell, minWidth: "1590px", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor, textAlign: "right", }}>{item?.SN}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.NOP}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Freight}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Cartage}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Hamali}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.OtherChg}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.ServiceTaxAmount}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.Valuation}</Text>
                                                                <Text style={{ ...styles.dataCell, minWidth: "70px", textAlign: "right", fontSize: "18px",backgroundColor: tableHeaderColor?.isTotalColor }}>{item?.NetAmount}</Text>
                                                            </View>
                                                        </>
                                                        :
                                                        <>
                                                            <View key={`TD-${index}`} style={styles.dataRow}>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "left", }}>{item?.SN}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item.LR}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.ChBill}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.DispDT}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "100px", fontSize: "18px", textAlign: "left", }}>{item?.RcvdDT}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "150px", fontSize: "18px", textAlign: "left", }}>{item?.VD}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.SBDB}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.SD}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "200px", fontSize: "18px", textAlign: "left", }}>{item?.RcvdD}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "150px", fontSize: "18px", textAlign: "left", }} title={item.PaymentType}><Text className='status' style={{fontSize:"18px", backgroundColor: colors[`${item.PaymentTypeInt}`], width: "100px", }}>{item.PaymentType}</Text> </Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "150px", fontSize: "18px", textAlign: "left", }}>{item?.ItemType}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item.NOP}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.Freight}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.Cartage}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.Hamali}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.OtherChg}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.ServiceTaxAmount}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.Valuation}</Text>
                                                                <Text  style={{...styles.dataCell, minWidth: "70px", fontSize: "18px", textAlign: "right", }}>{item?.NetAmount}</Text>
                                                            </View>
                                                        </>
                                        }
                                    </>
                                )
                            }
                            )}
                        </>
                    }
                </View>
            </View>
        </GeneratePDF >

    )
}