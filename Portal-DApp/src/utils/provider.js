import {ethers} from "ethers";

//use sepolia chainid in hex format
const SEPOLIA_CHAIN_ID = "0xaa36a7";

//Returns a read-only provider
//wallet not pops up triggered.

export function getReadProvider(){
  if(!window.ethereum){
    throw new Error("MetaMask not installed");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

//Returns a signer for transaction
//prompt MetaMask conection when called

export async function getSigner(){
  if(!window.ethereum){
    throw new Error("MetaMask not installed");
  }

  //please check chainId
  const chainIdHex = await window.ethereum.request({method: "eth_chainId"});
  if(chainIdHex !== SEPOLIA_CHAIN_ID){
    throw new Error("Switch MetaMask to sepolia Test Network");
  }

  //check chainId
  const provider = new ethers.BrowserProvider(window.ethereum);

  //Request wallet connection
  await provider.send("eth_requestAccounts",[]);
  return provider.getSigner();
}

export async function getConnectedSigner(){
if(!window.ethereum)return null;

const provider = new ethers.BrowserProvider(window.ethereum);
const accounts = await provider.listAccounts();

if(accounts.length === 0)return null;

//Check chainId
const chainIdHex = await window.ethereum.request({method: "eth_chainId"});
if(chainIdHex !== SEPOLIA_CHAIN_ID)return null;

return provider.getSigner();
}