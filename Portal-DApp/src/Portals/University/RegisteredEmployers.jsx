import { useNavigate } from "react-router-dom";

export default function RegisteredEmployers() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      {/* Back button */}
      

      <h2 className="text-2xl font-bold mb-3">Registered Employers</h2>

      <p className="text-gray-600 mb-4">
        Employers registered on the blockchain.
      </p>

      {/* Demo content */}
      <div className="border p-4 rounded mb-2">
        <p><b>Company:</b> ABC Technologies</p>
        <p><b>Wallet:</b> 0x91c3...e721</p>
      </div>

      <div className="border p-4 rounded">
        <p><b>Company:</b> XYZ Solutions</p>
        <p><b>Wallet:</b> 0x7a21...b91f</p>
      </div><br/>

      <button
        className="mb-4 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-300 cursor-pointer"
        onClick={() => navigate("/university/dashboard")}
      >
        Back to Dashboard
      </button>
      
    </div>

    
  )
  
}
