import { getContract } from "../../web3/contract";

export default function EmployerRequests({ employer, certificateId }) {
  const blockEmployer = async () => {
    try {
      const contract = await getContract();
      const tx = await contract.blockEmployerAccess(
        employer,
        certificateId
      );
      await tx.wait();

      alert("Employer blocked on blockchain");
    } catch (err) {
      console.error("Failed to block employer:", err);
      alert("Transaction failed or rejected");
    }
  };

  return (
    <button
      onClick={blockEmployer}
      className="bg-red-600 text-white px-3 py-2 rounded"
    >
      Block Employer
    </button>
  );
}
