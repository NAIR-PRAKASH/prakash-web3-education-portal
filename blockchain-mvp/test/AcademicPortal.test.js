const {expect} = require("chai");
const {ethers} = require("hardhat");

describe("AcademicPortal", function(){
  let portal;
  let university, student, employer;

  beforeEach(async function () {
    [university, student,employer] = await ethers.getSigners();

    const AcademicPortal = await ethers.getContractFactory("AcademicPortal");
    portal = await AcademicPortal.deploy();
    await portal.waitForDeployment();
  });

  it("should complete full certificate access request flow", async function(){

    //Registration of student
    await portal.connect(university).registerStudent(
      student.address,
      "student-profile-ipfs-hash");
    

    const studentData = await portal.students(student.address);
    expect(studentData.registered).to.equal(true);

    //Registration of employer
    await portal.connect(employer).registerEmployer(
      employer.address,
      "employer-profile-ipfs-hash"
    );

    const employerData = await portal.employers(employer.address);
    expect(employerData.registered).to.equal(true);

    //Verify Employer
await portal.connect(university).verifyEmployer(employer.address);
expect(await portal.verifiedEmployers(employer.address)).to.equal(true);

    //Certificate issued by University
    await portal.connect(university).issueCertificate(
      student.address,
      "certificate-ipfs-hash"
    );

    const certi = await portal.certificates(student.address,1);
    expect(certi.active).to.equal(true);

    //Student give consent
    await portal.connect(student).giveConsent(1);
    expect(await portal.studentConsent(student.address,1)).to.equal(true);

    //Employer requests certificate access
    await portal.connect(employer).requestAccess(student.address,1);

    const request = await portal.requests(
      employer.address,
      student.address,1
    );

    expect(request.requestTime).to.be.gt(0);
    expect(request.approved).to.equal(false);

  });
});