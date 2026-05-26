import { useState } from "react";
import {getContract} from "../../web3/contract";

export default function EmployerRegister(){
const[form,setForm] = useState({
  companyName:"",
  gstin:"",
  website: "",
  contact: "",
  email: "",
  address: "",
});

const handleChange = (key, value)=>{
  setForm((prev)=>({
    ...prev,
    [key]: value,
  }));
};

const register = async ()=>{
  try{
    const profile = JSON.stringify(form);

    //TODO: Replace with real IPFS upload(Pinata/ web3.storage)
    const ipfsHash = "ipfs://EMPLOYEE_PROFILE_HASH";

    const Contract = await getContract();
    const tx = await contract.registerEmployer(ipfsHash);
    await tx.wait();

    alert("Employer registration on blockchain");

  }catch(err){
    console.error("Employer registration failed",err);
    alert("Registration failed. Please try again.");
  }
};

return (
  <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
    <h2 className="text-xl font-bold mb-4">Employer Registration</h2>

    {Object.keys(form).map((key)=>{
      <input key={key}
      type="text"
      placeholder={key}
      value={form[key]}
      className="border p-2 w-full mb-3 rounded"
      onChange={(e)=>handleChange(key,e.target.value)}
/>    })}

<button onClick={register}
className="bg-green-600 text-white w-full py-2 rounded">Register</button>
  </div>
);
}