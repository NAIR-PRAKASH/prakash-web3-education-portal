import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";

export default function CertificatesList({ role, wallet }) {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setLoading(true);
        const contract = await getContract();

        // Assuming contract has a function getAllCertificates()
        const allCerts = await contract.getAllCertificates();

        // Structure example from smart contract:
        // [{id, student, ipfsHash, approved}]
        let filteredCerts = allCerts;

        if (role === "STUDENT") {
          // Student sees only their own certificates
          filteredCerts = allCerts.filter(c => c.student.toLowerCase() === wallet.toLowerCase());
        }

        setCertificates(filteredCerts);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch certificates");
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [role, wallet]);

  if (loading) return <p className="text-center mt-4">Loading certificates...</p>;
  if (certificates.length === 0) return <p className="text-center mt-4">No certificates found</p>;

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <h3 className="text-lg font-bold mb-4">Certificates List</h3>

      {certificates.map(cert => (
        <div
          key={cert.id}
          className="border p-3 rounded mb-2 flex justify-between items-center"
        >
          <div>
            <p><span className="font-semibold">ID:</span> {cert.id}</p>
            <p><span className="font-semibold">Student:</span> {cert.student}</p>
            <p><span className="font-semibold">IPFS Hash:</span> {cert.ipfsHash.slice(0, 20)}...</p>
            <p>
              <span className="font-semibold">Status:</span>{" "}
              {cert.approved ? "Approved" : "Pending"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
