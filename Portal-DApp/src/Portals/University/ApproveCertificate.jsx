import { useState, useEffect } from "react";
import { getContract } from "../../web3/contract";

// Demo requests
const DEMO_REQUESTS = [
  { student: "0x4bd99b66afbb1279f51cc5d555861ab884863af1", certificateId: 1 },
  { student: "0x8c3e2f2a9b9d2f7b4a19c6e5d1c8b2a7c3f9d111", certificateId: 2 },
];

export default function ApproveCertificate({ userRole, userWallet }) {
  // userRole can be 'UNIVERSITY' or 'STUDENT'
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Use demo requests for now
    setRequests(DEMO_REQUESTS);
  }, []);

  const handleApprove = async (student, certificateId) => {
    if (userRole !== "UNIVERSITY") {
      alert(
        "Only the university can approve certificates. Students do not have this authority."
      );
      return;
    }

    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.approveCertificate(student, certificateId);
      await tx.wait();
      alert(`Certificate ID ${certificateId} approved for ${student}`);
      setRequests(requests.filter((r) => r.certificateId !== certificateId));
    } catch (err) {
      console.error(err);
      alert("Transaction failed or rejected. Ensure you are using the university wallet.");
    } finally {
      setLoading(false);
    }
  };

  if (requests.length === 0)
    return <p className="text-center mt-4">No requests to approve</p>;

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <h3 className="text-lg font-bold mb-4">Approve Certificates</h3>
      <p className="text-sm mb-4">
        Note: Only the university wallet can approve certificates. Students can
        only give consent and manage access.
      </p>
      {requests.map((req) => (
        <div
          key={req.certificateId}
          className="flex justify-between items-center border p-3 rounded mb-2"
        >
          <div>
            <p className="font-mono">Student: {req.student}</p>
            <p>Certificate ID: {req.certificateId}</p>
          </div>
          <button
            onClick={() => handleApprove(req.student, req.certificateId)}
            disabled={loading}
            className="bg-green-600 text-white px-3 py-1 rounded disabled:opacity-60"
          >
            {loading ? "Approving..." : "Approve"}
          </button>
        </div>
      ))}
    </div>
  );
}
