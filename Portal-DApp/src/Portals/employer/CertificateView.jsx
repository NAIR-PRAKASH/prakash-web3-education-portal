import{useEffect, useState} from "react";
import {getReadContract} from "../../web3/contract";

export default function CertificateView({student, certiId}) {
  const[hash, setHash] = useState("");
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null);

  
useEffect(()=>{
  async function verify(){
    try{
      const contract = await getReadContract();
      if(!contract) throw new Error("Failed to connect to blockchain");

      const result = await contract.verifyCertificate(student, certiId);
      setHash(result);
    }catch(err){
      console.error("Certificate Verification failed:", err);
      setError("Unable to verify certificate");
    }finally{
      setLoading(false);
    }
  }

  verify();
}, [student,certiId]);

if(loading)return<div>Loading certificate...</div>;
if(error)return<div className="text-red-600">{error}</div>;

return(
  <div className="p-6 border rounded shadow-sm bg-white">
    <h3 className="font-bold mb-2">Verified Certificate</h3>
    <p className="break-all">{hash || "No certificate found"}</p>
  </div>
);
}