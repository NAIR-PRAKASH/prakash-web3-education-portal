import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";

export default function Employers() {
  const [employers, setEmployers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEmployers() {
      try {
        const contract = await getContract();

        // Example placeholder: fetch employer count if your contract supports it
        const count = await contract.employerCount();
        const list = [];

        for (let i = 1; i <= count; i++) {
          const emp = await contract.employers(i); // adjust according to your contract
          list.push(emp);
        }

        setEmployers(list);
      } catch (err) {
        console.error("Failed to load employers:", err);
      } finally {
        setLoading(false);
      }
    }

    loadEmployers();
  }, []);

  if (loading) return <div className="p-6">Loading employers...</div>;

  return (
    <div className="p-6">
      <h3 className="font-bold text-lg mb-4">Registered Employers</h3>
      {employers.length === 0 ? (
        <p className="text-gray-500">No employers registered yet.</p>
      ) : (
        <ul className="list-disc pl-5 text-gray-700">
          {employers.map((emp, index) => (
            <li key={index}>{emp.name || emp}</li>
          ))}
        </ul>
      )}
      <p className="text-gray-500 mt-2">
        Employer data is immutable and verified on-chain
      </p>
    </div>
  );
}
