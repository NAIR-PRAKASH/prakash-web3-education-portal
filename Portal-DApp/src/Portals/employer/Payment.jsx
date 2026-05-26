import {getContract} from "../../web3/contract";
import {useState} from "react";
import {ethers} from "ethers";

export default function payment({student,certiId,fee}){
  const[loading, setLoading]=useState(false);
  const[error, setError] = useState(null);

  async function pay(){
    setLoading(true);
    setError(null);

    try{
      const contract = await getContract();
      const tx = await contract.payForVerification(student, certiId,{
value: ethers.BigNumber.from(fee),
      });

      await tx.wait();
      alert("Payment Successful on blockchain");
    }catch(err){
      console.error("Payment failed:",err);
      setError("Payment failed.Please try again.");
    }finally{
      setLoading(false);
    }
  }

  return(
    <div>
      <button onClick={pay}
      disabled={loading}
      className={`px-4 py-2 text-white ${loading ? "bg-gray-400" : "bg-blue-600"}`}
>{loading ? "Processing..." : "Pay Now"}</button> 
{error && <p className="text-red-600 mt-2">{error}</p>}
   </div>
  )
}