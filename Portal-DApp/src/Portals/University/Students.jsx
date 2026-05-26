import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const contract = await getContract();

        // Example: assuming contract has studentCount() and students(index) mapping
        const count = await contract.studentCount();
        const list = [];

        for (let i = 1; i <= count; i++) {
          const student = await contract.students(i);
          list.push(student);
        }

        setStudents(list);
      } catch (err) {
        console.error("Failed to load students:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <div className="p-6">Loading students...</div>;

  return (
    <div className="p-6">
      <h3 className="font-bold text-lg mb-4">Registered Students</h3>
      {students.length === 0 ? (
        <p className="text-gray-500">No students registered yet.</p>
      ) : (
        <ul className="list-disc ml-6 text-gray-700">
          {students.map((stu, idx) => (
            <li key={idx}>{stu.name || stu}</li>
          ))}
        </ul>
      )}
      <p className="text-sm text-gray-500 mt-2">
        Data sourced directly from blockchain mappings
      </p>
    </div>
  );
}
