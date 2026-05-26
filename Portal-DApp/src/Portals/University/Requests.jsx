import { useState } from "react";
import { getContract } from "../../web3/contract";

export default function Requests({ employer, student, certiId }) {
  const [loading, setLoading] = useState(false);

  const handleApprove = async (approved) => {
    if (loading) return;

    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.approveRequest(employer, student, certiId, approved);
      await tx.wait();
      alert("Request processed on blockchain");
    } catch (err) {
      console.error(err);
      alert("Transaction failed or was rejected");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border p-4 rounded mb-3">
      <p className="mb-2">
        Request from {employer} for student {student}, Certificate ID: {certiId}
      </p>
      <button
        onClick={() => handleApprove(true)}
        disabled={loading}
        className="bg-green-600 text-white px-3 py-2 mr-2 rounded disabled:opacity-50"
      >
        {loading ? "Processing..." : "Approve"}
      </button>
    </div>
  );
}
