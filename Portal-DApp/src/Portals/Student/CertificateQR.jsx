import QRCode from "react-qr-code";
import { buildQRPayload } from "../../utils/qrPayload";

export default function CertificateQR({ certiHash, certiId, studentAddress }) {
  const qrData = buildQRPayload({
    contractAddress: import.meta.env.VITE_CONTRACT_ADDRESS,
    studentWalletAddress: studentAddress,
    certificateId: certiId.toString(),
    certificateIPFSHash: certiHash,
  });

  return (
    <div className="p-4 border rounded">
      <QRCode value={qrData} />
      <p className="mt-2 text-sm break-all">{qrData}</p>
    </div>
  );
}
