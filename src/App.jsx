import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/navbar"
import LandingPage from "./pages/landingpage"
import Footer from "./components/footer"
import LoginPage from "./pages/loginpage"
import Aboutus from "./pages/aboutus"
import AttendanceUser from "./pages/attendanceuser"
import Featureuser from "./pages/featuresuser"
import Payroll from "./pages/payrolluser"
import Transferuser from "./pages/transferuser"
import { RecruitmentPage } from "./pages/recuritment"
import { CitizenCornerPage } from "./pages/employeecorner"
import { TransferAdminPage } from "./pages/transferandgravianceadmin"
import { PerformancePage } from "./pages/performancetracking"
import { PayrollPage } from "./pages/payrolladmin"
import { AttendancePage } from "./pages/attendanceadmin"

function App() {

  return (
    <BrowserRouter>
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      <Navbar/>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/aboutus" element={<Aboutus/>}/>
        <Route path="/attendanceuser" element={<AttendanceUser/>}/>
        <Route path="/userfeature" element={<Featureuser/>}/>
        <Route path="/payrolluser" element={<Payroll/>}/>
        <Route path="/transferuser" element={<Transferuser/>}/>
        <Route path="/Recruitment" element={<RecruitmentPage/>}/>
        <Route path="/employeecorner" element={<CitizenCornerPage/>}/>
        <Route path="/admintranfer" element={<TransferAdminPage/>}/>
        <Route path="/Performance" element={<PerformancePage/>}/>
        <Route path="/payrolladmin" element={<PayrollPage/>}/>
        <Route path="/attendanceadmin" element={<AttendancePage/>}/>
      </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App
