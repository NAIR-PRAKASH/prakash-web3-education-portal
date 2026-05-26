import { useEffect, useState } from "react";
import{useNavigate} from "react-router-dom";

export default function UniversityDashboard() {
  const [account, setAccount] = useState("");
  const [loading, setLoading] = useState(true);
 const navigate = useNavigate();

 <button className="mb-4 px-3 py-1 bg-600 text-white rounded"
 onClick={()=>navigate("/university/dashboard")}>Return to Dashboard</button>


  useEffect(() => {
    async function loadAccount() {
      try {
        const [addr] = await window.ethereum.request({ method: "eth_accounts" });
        setAccount(addr || "Wallet not connected");
      } catch (err) {
        console.error(err);
        setAccount("Wallet error");
      } finally {
        setLoading(false);
      }
    }
    loadAccount();
  }, []);

  if (loading) return <div className="p-6">Loading dashboard...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">University Admin Dashboard</h2>
      <p className="text-sm text-gray-500 mb-3">
        Connected Wallet: {account}
      </p>
      <p className="text-gray-600">
        All actions will be executed directly on BlockChain.
      </p> 

      <div className="space-y-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
        onClick={()=>navigate("/university/courses")}
>Manage Courses</button><br/>

<button className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
onClick={()=>navigate("/university/issue")}>Issue Certificate</button><br/>

<button className="px-4 py-2 bg-yellow-600 text-white rounded cursor-pointer" 
onClick={()=> navigate("/university/requests")}>Student Request</button><br/>


<button className="px-4 py-2 bg-blue-400 text-white rounded cursor-pointer"
onClick={()=>navigate("/university/reports")}>Blockchain Reports</button><br/>

<button className="px-4 py-2 bg-gray-700 text-white rounded cursor-pointer"
onClick={()=>navigate("/university/employers")}>Registered Employers</button>
    </div>
    </div>
  );
}
