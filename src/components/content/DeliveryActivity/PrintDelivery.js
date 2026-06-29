import React, { useEffect, useState } from "react"
import QRCode from "react-qr-code";
import { Button, Modal as MuiModal } from '@mui/material';
import { Box } from "@mui/system";
import "../../../css/modal.scss";
import { TicketLine } from "../../common/snippets";


export const PrintDelivery = ({ TticketFormatFontt, setShowPopPrint, showPopUpPrint, TticketFormatData, QRandLogoFormat, TticketFormatDimation, TticketFormatmatchData,ResetData ,handleClose,FormatFont}) => {
    // const { label, type = "text", id, width = '9%', value, readOnly = false } = { ...data }

    const style = {
      position: 'relative',
      left: '50%',
      bgcolor: 'background.paper',
      border: '2px solid #000',
      boxShadow: 24,
      p: 4,
    }
    // const TSUP = () => {
    // var divContents = document.getElementById("printcontent1")?.innerHTML;
    // var divContents1 = document.getElementById("printcontent2")?.innerHTML;
    // var divContents2 = document.getElementById("printcontent3")?.innerHTML;
    // var a = document.getElementById("modal");

    // var body = document.getElementById("body")?.innerHTML;


    // document.getElementById("body").innerHTML = [divContents,divContents2];

    // window.print();
    // document.getElementById("body").innerHTML = divContents1;

    // window.print();

    // document.getElementById("body").innerHTML = body;

    // setTimeout(()=>{
    //     document.getElementById("body").removeChild(a);


    //}
    const TSUP = () => {
        var divContents0 = document.getElementById('printcontent1')?.innerHTML
        var divContents1 = document.getElementById('printcontent2')?.innerHTML
        var divContents2 = document.getElementById('printcontent3')?.innerHTML
        var divContents3 = document.getElementById('printcontent4')?.innerHTML
        // var a = window.open('', '', 'height=700, width=900,position=absolute,left=700px,top=100px')
        // if (divContents0) {
        //   a.document.write(divContents0)
        //   a.print()
        // }
        // if (divContents1) {
        //   a.document.write(divContents1)
        //   a.print()
        // }
        // if (divContents2) {
        //   a.document.write(divContents2)
        //   a.print()
        // }
        // if (divContents3) {
        //   a.document.write(divContents3)
        //   a.print()
        // }
        // a.close()
        // Create a hidden iframe
        var iframe = document.createElement('iframe')
        iframe.style.display = 'none'
        document.body.appendChild(iframe)

        if (divContents0) {
          // Print content for printcontent1
          iframe.contentDocument.write(divContents0)
          iframe.contentDocument.close()
          iframe.contentWindow.print()
        }

        if (divContents1) {
          // Print content for printcontent2
          iframe.contentDocument.write(divContents1)
          iframe.contentDocument.close()
          iframe.contentWindow.print()
        }

        if (divContents2) {
          // Print content for printcontent3
          iframe.contentDocument.write(divContents2)
          iframe.contentDocument.close()
          iframe.contentWindow.print()
        }

        if (divContents3) {
          // Print content for printcontent4
          iframe.contentDocument.write(divContents3)
          iframe.contentDocument.close()
          iframe.contentWindow.print()
        }

        document.body.removeChild(iframe)
       handleClose()
       ResetData()
    }


    useEffect(() => {

        setTimeout(() => {
          document.getElementById('TSUP').click()
        }, 2000)
    }, []);
    const var1 = [];
    const var2 = [];
    const var3 = [];
    const var4 = [];

   
    const printerposition = TticketFormatData?.filter((item) => item.includes("--THERMAL-PRINT-SPLITTER--"))

    const position1 = printerposition ? printerposition[0]?.split("|")[3] : ""
    const label = printerposition ? printerposition[0]?.split("|")[1] : ""
    // TticketFormatData?.map((el, i) => {
    //     if (parseInt(el?.split("|")[3]) <= parseInt(position1)) {
    //         var1.push(el)
    //     } else if (parseInt(el?.split("|")[3]) >= parseInt(position1)) {
    //         var2.push(el)
    //         //   cout=false
    //     } else {
    //         var3.push(el)
    //     }
    // })
    if (position1) {
      TticketFormatData?.map((el, i) => {
        if (parseInt(el?.split('|')[3]) < parseInt(position1)) {
          var1.push(el)
        } else if (parseInt(el?.split('|')[3]) > parseInt(position1)) {
          var2.push(el)
          //   cout=false
        } else if (parseInt(el?.split('|')[3]) == parseInt(position1)) {
          var3.push(el)
        }
      })
    } else {
      TticketFormatData?.map((el, i) => {
        var1.push(el)
      })
    }
    return (
      <MuiModal
        open={showPopUpPrint}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        sx={{ overflow: 'scroll' }}
        // id="modal"
      >
        {/* <Box sx={style} style={{ width: `${TticketFormatDimation ? parseInt(TticketFormatDimation[1]) * 96 / 25.4 : "50"}px`, height: `${TticketFormatDimation ? parseInt(TticketFormatDimation[0]) * 96 / 25.4 : "50"}px`, }}> */}
        <Box
          className="boxx"
          sx={{...style, left: `calc(50% - ${TticketFormatDimation[1] / 2}mm)`, padding: '0', margin: '10px' }}
          style={{
            width: `${TticketFormatDimation ? TticketFormatDimation[1] : 0}mm`,
            height: `${TticketFormatDimation ? TticketFormatDimation[0] : 0}mm`,
            fontFamily: FormatFont
              ? `${FormatFont},Arial,Helvetica,"Segoe UI",Roboto,sans-serif`
              : '"Microsoft Sans Serif", Arial,Helvetica,"Segoe UI",Roboto, sans-serif',
          }}
        >
          <Box id="printcontent1">
            {var1?.map((item, i) => {
              return <TicketLine key={`${i}ticketpreviewkey`} item={item} index={i} TicketData={TticketFormatmatchData[0]} />
            })}
            {QRandLogoFormat?.map((item, i) => {
              return (
                // qrCode(item, i)
                <QrCode item={item} i={i} TticketFormatmatchData={TticketFormatmatchData} />
              )
            })}
          </Box>
          <Box id="printcontent2">
            {var2?.map((item, i) => {
              return <TicketLine key={`${i}ticketoitwspreviewkey`} item={item} index={i} TicketData={TticketFormatmatchData[0]} />
            })}
          </Box>
          <Box>
            {var3?.map((item, i) => {
              return <TicketLine key={`${i}tickeqqwtpreviewkey`} item={item} index={i} TicketData={TticketFormatmatchData[0]} />
            })}
          </Box>
          <Box id="printcontent3">
            {var4?.map((item, i) => {
              return <TicketLine key={`${i}ticketprevqguiewkey`} item={item} index={i} TicketData={TticketFormatmatchData[0]} />
            })}
          </Box>
          <Box id="printcontent4" className="box2"></Box>
          <Button id="TSUP" onClick={() => TSUP()} style={{ visibility: 'hidden' }}>
            TSUP
          </Button>
        </Box>
      </MuiModal>
    )
}

// export const TicketLine = (props) => {
//     const { item, index, TticketFormatmatchData } = { ...props }
//     return item?.split('|')[5] === 'V' ? (
//         <span

//             key={index + 'linekey'}
//             style={{

//                 position: 'absolute',
//                 fontSize: `${item?.split('|')[4]}px`,
//                 left: `${item?.split('|')[2]}px`,
//                 top: `${item?.split('|')[3]}px`,
//                 fontWeight: item?.split('|')[6] == 1 ? 'bold' : '',
//             }}
//         >
//             {TticketFormatmatchData ? TticketFormatmatchData[0][item?.split("|")[1]?.replace("@@", '').replace("@", '')] : ""}
//         </span>
//     ) : (
//         <span

//             key={index + 'linekey'}
//             style={{
//                 position: 'absolute',
//                 fontSize: `${item?.split('|')[4]}px`,
//                 left: `${item?.split('|')[2]}px`,
//                 top: `${item?.split('|')[3]}px`,
//                 fontWeight: item?.split('|')[6] == 1 ? 'bold' : '',
//             }}
//         >
//             {item?.split('|')[1]}
//         </span>
//     )
// }

export const QrCode = ({ item, TticketFormatmatchData }) => {
    // const { item,TticketFormatmatchData } = { ...props }
    return item?.split('|')[0] === 'QR' ? (
        <QRCode
            size={256}
            style={{
                position: 'absolute',
                left: `${item?.split('|')[1]}px`,
                top: `${item?.split('|')[2]}px`,
                height: `${item?.split('|')[3]}px`,
                width: `${item?.split('|')[4]}px`,
            }}
            value={`http://buscrs.com/CargoLrStatus/GetLRStatus?LRDetails=${TticketFormatmatchData[0]["BookingID"]}~${TticketFormatmatchData[0]["BookingBranchID"]}`}
            viewBox={`0 0 256 256`}
        />
    ) : ("")
}