import { hashIPFS } from "./crypto";

export function buildQRPayload({
  contractAddress,
  studentWalletAddress,
  certificateId,
  certificateIPFSHash
}){
  return JSON.stringify({
    contractAddress,
    studentWalletAddress,
    certificateId,
    documentHash: hashIPFS(certificateIPFSHash),
  });
}

