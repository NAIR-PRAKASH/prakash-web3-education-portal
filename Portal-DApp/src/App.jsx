import {BrowserRouter,Routes,Route,Navigate}from "react-router-dom";
import { useState, useEffect } from "react";
import { getUserRole } from "./utils/getUserRole";
import { ROLES } from "./utils/roles";
import { getSigner } from "./utils/provider";

// University Portal Components
import Courses from "./Portals/University/Courses";
import IssueCertificate from "./Portals/university/IssueCertificate";
import Requests from "./Portals/university/Requests";
import Students from "./Portals/university/Students";
import UniversityDashboard from "./Portals/University/Dashboard";
import BlockchainReports from "./Portals/University/BlockchainReports";
import RegisterEmployers from "./Portals/University/RegisteredEmployers";

// Student Portal Components
import RegisterStudent from "./Portals/Student/Register";
import DashboardStudent from "./Portals/Student/Dashboard";
import Certificates from "./Portals/Student/Certificates";

// Employer Portal Components
import EmployerDashboard from "./Portals/employer/Dashboard";
import EmployerRegister from "./Portals/employer/Register";
import RegisteredEmployers from "./Portals/University/RegisteredEmployers";


function App() {
  const [role, setRole] = useState(null);
  const [account, setAccount] = useState(null);

  useEffect(() => {
    async function loadRole() {
      try {
        const signer = await getSigner();
        const address = await signer.getAddress();
        setAccount(address);

        const r = await getUserRole(address);
        setRole(Number(r));
      } catch (err) {
        console.error(err);
        setRole(0); // fallback to NONE
      }
    }

    loadRole();
  }, []);

  if (role === null) return <div className="p-6">Connecting to blockchain...</div>;

  return(
    <BrowserRouter>
    <Routes>
      
      {role === ROLES.UNIVERSITY && (
        <>
        <Route path="/" element={<Navigate to="/university"/>}/>
        <Route path="/university" element={<UniversityDashboard/>}/>
        <Route path="/university/courses" element={<Courses/>}/>
        <Route path="/university/issue" element={<IssueCertificate/>}/>
        <Route path="/university/requests" element={<Requests/>}/>
       
        <Route path="/university/students" element={<Students/>}/>
        <Route path="/university/reports" element={<BlockchainReports/>}/>
        <Route path="/university/employers" element={<RegisteredEmployers/>}/>
        </>
      )}

      {role === ROLES.STUDENT && (
        <>
        <Route path= "/"element={<Navigate to= "/student" />}/>
        <Route path= "/student" element={<DashboardStudent/>}/>
        <Route path= "/student/certificates" element={<Certificates/>}/>
        <Route path= "/student/register" element={<RegisterStudent/>}/>
        </>
 
      )}

      {role === ROLES.EMPLOYER && (
        <>
        <Route path= "/"element={<Navigate to="/employer"/>}/>
        <Route path="/employer" element={<EmployerDashboard/>}/>
        <Route path="/employer/register" element={<EmployerRegister/>}/>
        </>
      )}

      <Route path="*" element={<div>Please Register</div>}/>

      </Routes>
      </BrowserRouter>
      
  );
}

export default App;
      
      
      
     