import sha256 from "crypto-js/sha256";

export function hashIPFS(ipfsHash){
  return sha256(ipfsHash).toString();
}