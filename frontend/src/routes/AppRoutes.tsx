import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Students from "../pages/Students";
import Attendance from "../pages/Attendance";
import Classes from "../pages/Classes";
import Exams from "../pages/Exams";
import Fees from "../pages/Fees";
import Marks from "../pages/Marks";
import Notifications from "../pages/Notifications";
import School from "../pages/School";
import Users from "../pages/Users";
import Admissions from "../pages/Admission";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/school" element={<School />} />
        <Route path="/users" element={<Users />} />
        <Route path="/admissions" element={<Admissions />} />
      </Routes>
    </BrowserRouter>
  );
}
