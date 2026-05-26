import { useState } from "react";
import { getContract } from "../../web3/contract";

const DEMO_STUDENTS = [
  {
    name: "Student A",
    address: "0x4bd99b66afbb1279f51cc5d555861ab884863af1",
  },
  {
    name: "Student B",
    address: "0x8c3e2f2a9b9d2f7b4a19c6e5d1c8b2a7c3f9d111",
  },
];

const DEMO_IPFS_HASHES = [
  "QmX7K9abc1234567890abcdef1234567890abcd",
  "QmZ8L2xyz9876543210fedcba0987654321fedc",
];

export default function IssueCertificate() {
  const [student, setStudent] = useState("");
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);

  const issueCertificate = async () => {
    if (!student || !hash) {
      alert("Please select student and certificate");
      return;
    }

    try {
      setLoading(true);
      const contract = await getContract();
      const tx = await contract.issueCertificate(student, hash);
      await tx.wait();
      alert("Certificate issued on blockchain");
      setStudent("");
      setHash("");
    } catch (err) {
      console.error(err);
      alert(err.reason || err.message || "Transaction failed");
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h3 className="font-bold text-lg mb-4">Issue Certificate</h3>

      <label className="block mb-1 font-medium">
        Student Wallet Address
      </label>
      <select
        className="border p-2 w-full mb-4 rounded"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      >
        <option value="">Select student</option>
        {DEMO_STUDENTS.map((s) => (
          <option key={s.address} value={s.address}>
            {s.name} — {s.address.slice(0, 6)}...
          </option>
        ))}
      </select>

      <label className="block mb-1 font-medium">
        Certificate IPFS Hash
      </label>
      <select
        className="border p-2 w-full mb-4 rounded"
        value={hash}
        onChange={(e) => setHash(e.target.value)}
      >
        <option value="">Select certificate</option>
        {DEMO_IPFS_HASHES.map((h) => (
          <option key={h} value={h}>
            {h.slice(0, 20)}...
          </option>
        ))}
      </select>

      <button
        onClick={issueCertificate}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 w-full rounded disabled:opacity-60"
      >
        {loading ? "Issuing..." : "Issue Certificate"}
      </button>
    </div>
  );
}
