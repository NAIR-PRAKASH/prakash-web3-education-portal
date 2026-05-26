import { useEffect, useState } from "react";
import { getContract } from "../../web3/contract";

// Demo certificates for preview/demo
const DEMO_CERTIFICATES = [
  {
    student: "0x4bd99b66afbb1279f51cc5d555861ab884863af1",
    certId: 1,
    hash: "QmX7K9abc1234567890abcdef1234567890abcd",
  },
  {
    student: "0x8c3e2f2a9b9d2f7b4a19c6e5d1c8b2a7c3f9d111",
    certId: 2,
    hash: "QmZ8L2xyz9876543210fedcba0987654321fedc",
  },
];

export default function BlockchainReports({ useDemo = true }) {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    if (useDemo) {
      // Demo mode: show dummy certificates
      setCertificates(DEMO_CERTIFICATES);
      return;
    }

    // Real blockchain fetch (future)
    const fetchCertificates = async () => {
      try {
        const contract = await getContract();

        // Fetch past CertificateIssued events
        const events = await contract.queryFilter(
          contract.filters.CertificateIssued()
        );

        const certData = events.map((event) => ({
          student: event.args.student,
          certId: event.args.certId.toNumber(),
          hash: event.args.hash,
        }));

        setCertificates(certData);
      } catch (err) {
        console.error("Error fetching certificates:", err);
      }
    };

    fetchCertificates();
  }, [useDemo]);

  if (certificates.length === 0) {
    return (
      <div className="text-center mt-6 text-gray-600">
        No certificates issued yet.
        <br />
        Reports are derived from immutable blockchain events.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded shadow mt-6 max-w-3xl mx-auto">
      <h3 className="text-lg font-bold mb-4 text-center">Blockchain Reports</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Certificate ID</th>
            <th className="border px-4 py-2">Student Wallet</th>
            <th className="border px-4 py-2">Certificate Hash (IPFS)</th>
          </tr>
        </thead>
        <tbody>
          {certificates.map((cert) => (
            <tr key={cert.certId} className="text-center">
              <td className="border px-4 py-2">{cert.certId}</td>
              <td className="border px-4 py-2 font-mono">{cert.student}</td>
              <td className="border px-4 py-2 font-mono">{cert.hash.slice(0, 20)}...</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
