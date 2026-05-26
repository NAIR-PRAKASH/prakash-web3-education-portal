import QRCode from "react-qr-code";
import { buildQRPayload } from "../../utils/qrPayload";

const CertificateCard = ({ certi, contractAddress, studentAddress }) => {
  if (!certi) return null;

  const qrData = buildQRPayload({
    contractAddress,
    studentWalletAddress: studentAddress,
    certificateId: certi.id.toString(), // IMPORTANT
    certificateIPFSHash: certi.ipfsHash,
  });

  return (
    <div className="p-4 border rounded shadow-sm">
      <h3 className="font-semibold mb-2">
        Certificate #{certi.id.toString()}
      </h3>

      <QRCode value={qrData} size={180} />
    </div>
  );
};

export default CertificateCard;
