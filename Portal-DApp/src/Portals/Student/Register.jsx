import { useState } from "react";
import { getContract } from "../../web3/contract";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    roll: "",
    enrollment: "",
    course: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const registerStudent = async () => {
    try {
      setLoading(true);

      // Create profile JSON (to upload to IPFS later)
      const profile = JSON.stringify(form);

      // Placeholder IPFS hash
      const ipfsHash = "ipfs://STUDENT_PROFILE_HASH";

      const contract = await getContract();
      const tx = await contract.registerStudent(ipfsHash);
      await tx.wait(); 

      alert("Student registered on blockchain");
    } catch (err) {
      console.error("Student registration failed:", err);
      alert("Registration failed or was rejected");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Student Registration</h2>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          className="border p-2 w-full mb-3 rounded"
          placeholder={key}
          value={form[key]}
          onChange={(e) => handleChange(key, e.target.value)}
        />
      ))}

      <button
        onClick={registerStudent}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 w-full rounded disabled:opacity-50"
      >
        {loading ? "Registering..." : "Register"}
      </button>
    </div>
  );
}
