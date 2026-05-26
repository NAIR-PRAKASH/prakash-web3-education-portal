import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";
import { getSigner } from "../../utils/provider";

export default function Dashboard() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStudent() {
      try {
        const signer = await getSigner();
        const address = await signer.getAddress();

        const contract = await getContract();
        const data = await contract.student(address);

        setStudent(data);
      } catch (err) {
        console.error("Failed to load student data:", err);
        setError("Failed to load student data");
      } finally {
        setLoading(false);
      }
    }

    loadStudent();
  }, []);

  if (loading) {
    return <div className="p-6">Loading blockchain data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  if (!student) {
    return <div className="p-6">Student not found</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Student Dashboard</h2>

      <p>
        <strong>Profile Hash:</strong>{" "}
        <span className="break-all">{student.profileHash}</span>
      </p>

      <p>
        <strong>Registered:</strong>{" "}
        {student.registered ? "Yes" : "No"}
      </p>
    </div>
  );
}
