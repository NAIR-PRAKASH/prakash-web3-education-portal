import {ethers} from "ethers";
import AcademicPortal from "../abi/AcademicPortal.json";

const SEPOLIA_CHAIN_ID = "0Xaa36a7";

//connect wallet and returns provider, signer,and address.
//It will throw errors if MetaMask is not installed or wrong network.

export async function connectWallet(){
  if(!window.ethereum){
    throw new Error("METAMASK_NOT_INSTALLED");
  }

  //Check network
  const chainId = await window.ethereum.request({method: "eth_chainId"});
  if(chainId !== SEPOLIA_CHAIN_ID){
    throw new error("Please switch metamask to Sepolia Test Network");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);

  try{
    await provider.send("eth_requestAccounts",[]);
  }catch(err){
    throw new Error("USER_REJECTED_WALLET_CONNECTION");
  }

  const Signer = await provider.getSigner();
  const address = await Signer.getAddress();

  return{provider,Signer,address};
}