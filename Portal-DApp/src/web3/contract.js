import { ethers } from "ethers";
import ABI from "../abi/AcademicPortal.json";
import { getSigner } from "../utils/provider.js";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

if (!CONTRACT_ADDRESS) {
  throw new Error("CONTRACT_ADDRESS is not defined in .env");
}

// Debug once
console.log(
  "ABI FUNCTIONS:",
  ABI.filter(item => item.type === "function").map(item => item.name)
);

export async function getContract() {
  const signer = await getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
}

export async function getReadContract() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
}
