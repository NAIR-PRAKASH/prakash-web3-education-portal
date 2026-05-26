import {Html5QrcodeScanner}from "html5-qrcode";
import {useEffect}from"react";

export default function QRScanner({onScan}){
  useEffect(()=>{
    const scanner = new Html5QrcodeScanner("reader", {fps: 10,qrbox: 250});

    scanner.reader(
      (decodedText)=> {
        try{
          const data = JSON.parse(decodedText);
          onScan(data);
        }catch(err){
          console.error("Failed to parse QR code:", err);
        }finally {
          scanner.clear().catch((err)=>console.error("Failed to clear scanner:", err));
        }
      },
      (err)=>console.log("QR Scanning error:", err)
    );

    //cleanup unmount
    return ()=>{
      scanner.clear().catch((err)=>console.error("Failed to clear scanner on unmount:", err));
    };
  },[onScan]);

  return<div id="reader" />;


}