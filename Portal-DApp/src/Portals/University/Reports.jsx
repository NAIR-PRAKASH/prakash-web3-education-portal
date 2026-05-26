import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";

export default function BlockchainReports() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const contract = await getContract();

        const events = await contract.queryFilter(
          contract.getEvent("CertificateIssued"),
          0,
          "latest"
        );

        const formatted = events.map((e) => ({
          student: e.args[0],
          certId: Number(e.args[1]),
          hash: e.args[2],
          txHash: e.transactionHash,
        }));

        setCerts(formatted);
      } catch (err) {
        console.error("Report error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  if (loading) return <p>Loading reports...</p>;

  if (certs.length === 0)
    return <p>No certificates issued yet.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Blockchain Reports</h2>
      {certs.map((c, i) => (
        <div key={i} className="border p-3 mb-2 rounded">
          <p>Student: {c.student}</p>
          <p>Certificate ID: {c.certId}</p>
          <p>IPFS Hash: {c.hash}</p>
          <p className="text-xs">TX: {c.txHash}</p>
        </div>
      ))}
    </div>
  );
}
