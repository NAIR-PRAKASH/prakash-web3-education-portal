import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";
import { getSigner } from "../../utils/provider";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCertificates() {
      try {
        const signer = await getSigner();
        const account = await signer.getAddress();

        const contract = await getContract();

        const countBN = await contract.studentcertificateCount(account);
        const count = Number(countBN); // BigInt → Number

        const list = [];

        for (let i = 1; i <= count; i++) {
          const cert = await contract.certificates(account, i);

          list.push({
            id: i,
            ipfsHash: cert.ipfsHash, // adapt to your struct
          });
        }

        setCertificates(list);
      } catch (err) {
        console.error("Failed to load certificates:", err);
        setError("Failed to load certificates");
      } finally {
        setLoading(false);
      }
    }

    loadCertificates();
  }, []);

  if (loading) {
    return <div className="p-6">Loading certificates...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Certificates</h2>

      {certificates.length === 0 && (
        <p>No certificates found.</p>
      )}

      {certificates.map((c) => (
        <div key={c.id} className="border p-4 mb-3 rounded">
          <p><strong>Certificate ID:</strong> {c.id}</p>
          <p className="break-all">
            <strong>IPFS Hash:</strong> {c.ipfsHash}
          </p>
        </div>
      ))}
    </div>
  );
}
