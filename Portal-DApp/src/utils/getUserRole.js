import{getContract}from "../web3/contract";

export async function getUserRole(address){
  try{
    const contract = await getContract();
    const role = await contract.roles(address);
    return Number(role);
  }catch(err){
    console.Error("getUserRole failed:", err);
  return 0;
  }
}