//SPDX-License-Identifier:MIT
pragma solidity ^0.8.27;

/*
MVP: Academic Decentralized Portal
Roles: Student | Employer | University
Network: Polygon Testnet -> Mainnet
*/

contract AcademicPortal {

    /* -------------------- ROLES -------------------- */

    enum Role { NONE, STUDENT, EMPLOYER, UNIVERSITY }
    enum CourseLevel{UG,PG}

    address public universityAdmin;
    bool public paused;



    mapping(address => Role) public roles;
    mapping(address => bool)public verifiedEmployers;

    address[] public studentList;
    uint256 public studentCount;    

    constructor() {
        universityAdmin = msg.sender;
        roles[msg.sender] = Role.UNIVERSITY;
    }

    modifier onlyUniversity() {
        require(roles[msg.sender] == Role.UNIVERSITY, "University only");
        _;
    }

    modifier onlyStudent(){
        require(roles[msg.sender]==Role.STUDENT,"Student only");
        _;
    }

    modifier onlyEmployer(){
        require(roles[msg.sender]==Role.EMPLOYER && verifiedEmployers[msg.sender],"Employer not verified");
        _;
    }

    
modifier whenNotPaused() {
        require(!paused, "Contract paused");
        _;
    }

    /* -------------------- EVENTS -------------------- */

    event StudentRegistered(address indexed student, string profileHash);
    event EmployerRegistered(address indexed employer, string profileHash);
    event EmployerVerified(address indexed employer);

    event CertificateIssued(address indexed student, uint256 certId, string hash);
    event CertificateRevoked(address indexed student, uint256 certId);
    event CertificateApproved(address indexed student, uint256 certId);
    
    event AccessRequested(address indexed employer, address indexed student, uint256 certId);
    event AccessApproved(address indexed employer, address indexed student, uint256 certId);
    event VerificationPaid(address indexed employer, address indexed student, uint256 certId);

    event AccessBlocked(address indexed employer, address indexed student, uint256 certId);
    event ConsentGranted(address indexed student, uint256 certId);

    event CourseAdded(uint256 indexed courseId, string name, CourseLevel level);
    event CourseDisabled(uint256 indexed courseId);

    event Withdrawn(uint256 amount);
    event Paused(bool status);

    /* -------------------- STUDENTS -------------------- */

    struct Student {
        bool registered;
        string profileHash;
    }

    mapping(address => Student) public students;

    function registerStudent(address _student, string memory _profileHash)
        external
        onlyUniversity
    {
        require(!students[_student].registered, "Already registered");

        students[_student] = Student(true, _profileHash);
        roles[_student] = Role.STUDENT;

        studentList.push(_student);
        studentCount++;

        emit StudentRegistered(_student, _profileHash);
    }

    /* -------------------- EMPLOYERS -------------------- */

    struct Employer {
        bool registered;
        string profileHash;
    }

    mapping(address => Employer) public employers;

    function registerEmployer(address _employer, string memory _profileHash) external {
        require(!employers[_employer].registered, "Already registered");

        employers[_employer] = Employer(true, _profileHash);
        roles[_employer] = Role.EMPLOYER;

        emit EmployerRegistered(_employer, _profileHash);
    }

    function verifyEmployer(address _employer) external onlyUniversity {
        verifiedEmployers[_employer] = true;
        emit EmployerVerified(_employer);
    }


// Courses

struct Course {
    uint256 id;
    string name;
    CourseLevel level;
    bool active;
}

uint256 public courseCount;
mapping(uint256 => Course)public courses;
mapping(CourseLevel => uint256[]) private coursesByLevel;

function addCourse(string memory _name, CourseLevel _level) external onlyUniversity whenNotPaused{
    require(bytes(_name).length > 0, "Course name required");
    courseCount++;

    courses[courseCount]=Course({
        id:courseCount,
        name: _name,
        level: _level,
        active: true
    });

    coursesByLevel[_level].push(courseCount);

    emit CourseAdded(courseCount, _name, _level);
}

function getCoursesByLevel(CourseLevel _level)external view returns(Course[]memory){
    uint256[]memory ids = coursesByLevel[_level];
    Course[]memory result = new Course[](ids.length);

    for(uint256 i=0; i < ids.length; i++){
        result[i]=courses[ids[i]];
    }

    return result;
}

function disableCourse(uint256 _courseId)external onlyUniversity {
    courses[_courseId].active = false;
    emit CourseDisabled(_courseId);
}


    //Certificates

    struct Certificate {
        string hash;
        bool active;
    }

    struct CertificateVersion {
        string hash;
        uint256 issuedAt;
    }

    mapping(address => mapping(uint256 => Certificate)) public certificates;
    mapping(address => mapping(uint256 => CertificateVersion[])) public certificateHistory;
    mapping(address => uint256) public certificateCount;

    function issueCertificate(address _student, string memory _hash)
        external
        onlyUniversity
    {
        require(students[_student].registered, "Student not registered");

        certificateCount[_student]++;
        uint256 certId = certificateCount[_student];

        certificates[_student][certId] = Certificate(_hash, true);
        certificateHistory[_student][certId].push(
            CertificateVersion(_hash, block.timestamp)
        );

        emit CertificateIssued(_student, certId, _hash);
    }

    function revokeCertificate(address _student, uint256 _certId)
        external
        onlyUniversity
    {
        certificates[_student][_certId].active = false;
        emit CertificateRevoked(_student, _certId);
    }

    function approveCertificate(address _student, uint256 _certId)external onlyUniversity{
       require(students[_student].registered, "Student not registered");
       Certificate storage cert = certificates[_student][_certId];
       require(cert.active, "Certificate inactive");
       emit CertificateApproved(_student, _certId); 
    }

    // Consent

    mapping(address => mapping(uint256 => bool)) public studentConsent;

    function giveConsent(uint256 _certId) external onlyStudent {
        studentConsent[msg.sender][_certId] = true;
        emit ConsentGranted(msg.sender, _certId);
    }

    //AccessRequest

    struct AccessRequest {
        uint256 requestTime;
        bool approved;
        bool paid;
        bool blocked;
    }

    mapping(address => mapping(address => mapping(uint256 => AccessRequest))) public requests;

    uint256 public verificationFee = 0.01 ether;
    uint256 public accessDuration = 7 days;

    function requestAccess(address _student, uint256 _certId)
        external
        onlyEmployer
        whenNotPaused
    {
        require(studentConsent[_student][_certId], "Consent required");

        requests[msg.sender][_student][_certId] = AccessRequest(
            block.timestamp, false, false, false
        );

        emit AccessRequested(msg.sender, _student, _certId);
    }

    function approveRequest(
        address _employer,
        address _student,
        uint256 _certId
    ) external onlyUniversity {
        AccessRequest storage r = requests[_employer][_student][_certId];
        require(block.timestamp <= r.requestTime + 24 hours, "Approval expired");

        r.approved = true;
        emit AccessApproved(_employer, _student, _certId);
    }

    function payForVerification(address _student, uint256 _certId)
        external
        payable
        onlyEmployer
    {
        AccessRequest storage r = requests[msg.sender][_student][_certId];

        require(r.approved, "Not approved");
        require(!r.paid, "Already paid");
        require(msg.value == verificationFee, "Wrong fee");

        r.paid = true;
        emit VerificationPaid(msg.sender, _student, _certId);
    }

    function blockEmployer(address _employer, uint256 _certId)
        external
        onlyStudent
    {
        AccessRequest storage r = requests[_employer][msg.sender][_certId];
        require(block.timestamp >= r.requestTime + 72 hours, "Too early");

        r.blocked = true;
        emit AccessBlocked(_employer, msg.sender, _certId);
    }

    function verifyCertificate(address _student, uint256 _certId)
        external
        view
        returns (string memory)
    {
        AccessRequest storage r = requests[msg.sender][_student][_certId];

        require(r.paid, "Not paid");
        require(!r.blocked, "Blocked");
        require(block.timestamp <= r.requestTime + accessDuration, "Access expired");
        require(certificates[_student][_certId].active, "Certificate inactive");

        return certificates[_student][_certId].hash;
    }

    //Admin

    function setFee(uint256 _fee) external onlyUniversity {
        verificationFee = _fee;
    }

    function pause(bool _status) external onlyUniversity {
        paused = _status;
        emit Paused(_status);
    }

    function withdraw() external onlyUniversity {
        uint256 bal = address(this).balance;
        require(bal > 0,"No balance");

        (bool success, )= payable(universityAdmin).call {value:bal}("");
        require(success, "Transfer failed");
        
        emit Withdrawn(bal);
    }
} 