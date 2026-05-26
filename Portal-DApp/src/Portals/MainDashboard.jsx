import { useState, useEffect } from "react";
import Register from "./Student/Register";
import IssueCertificate from "./University/IssueCertificate";
import ApproveCertificate from "./University/ApproveCertificate";
import CertificatesList from "./University/CertificatesList";
import { getContract } from "../web3/contract";



export default function MainDashboard() {
  const [role, setRole] = useState(""); // STUDENT / UNIVERSITY
  const [wallet, setWallet] = useState("");

  useEffect(() => {
    const detectRole = async () => {
      try {
        const contract = await getContract();
        const signer = await contract.runner.getAddress();
        setWallet(signer);

        const r = await contract.roles(signer);
        if (r === 1) setRole("STUDENT");
        else if (r === 2) setRole("UNIVERSITY");
        else setRole("NONE");
      } catch (err) {
        console.error(err);
      }
    };
    detectRole();
  }, []);

  if (role === "NONE")
    return <p className="text-center mt-10">You are not registered yet.</p>;

  return (
    <div className="p-6">
      <header className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Academic Portal</h1>
        <p className="font-mono">{wallet}</p>
      </header>

      {role === "STUDENT" && (
        <>
          <Register />
          <CertificatesList />
        </>
      )}

      {role === "UNIVERSITY" && (
        <>
          <IssueCertificate />
          <ApproveCertificate />
          <CertificatesList />
        </>
      )}
    </div>
  );
}
