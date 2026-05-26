const {ethers} = require("hardhat");

async function main(){
  const AcademicPortal = await ethers.getContractFactory("AcademicPortal");
  const portal = await AcademicPortal.deploy();
  await portal.waitForDeployment();

  console.log("AcademicPortal deployed to:", await portal.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitcode = 1;
});