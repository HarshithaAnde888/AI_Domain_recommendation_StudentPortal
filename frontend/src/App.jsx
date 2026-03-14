import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Page from "./components/Landingpage"
import Register from "./pages/auth/Register";
import StudentDashboard from "./pages/students/StudentDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Domains from "./pages/students/Domains"
import DomainDetails from "./pages/students/DomainDetails"
import Recommendation from "./pages/students/Recommendation";
import RecommDetails from "./pages/students/RecommDetails"
import AddDomain from "./pages/admin/AddDomain"
import ManageDomains from "./pages/admin/ManageDomain"
import TeacherDashboard from "./pages/teacher/TeacherDashboard"
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import MyDomain from "./pages/students/MyDomain";
import MyCertificate from "./pages/students/MyCertificate";
import MyProfile from "./pages/students/MyProfile";
import ProfileView from "./pages/students/ProfileView";
import TeacherProfileView from "./pages/teacher/TeacherProfileView"
import TMyProfile from "./pages/teacher/MyProfile"
import Course from "./pages/students/Course"
import AI from "./pages/students/ai"
export default function  App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Page />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
       <Route path="/ai" element={<AI />} />
       

  <Route path="/my-domain" element={<MyDomain />} />
  <Route path="/my-certificate" element={<MyCertificate />} />
  <Route path="/my-profile" element={<MyProfile />} />
  <Route path="/profile" element={<ProfileView />} />
  <Route path="/teacher/profile" element={<TeacherProfileView />} />
<Route path="/teacher/myprofile" element={<TMyProfile />} />
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
                  <Route path="/student/domains" element={<Domains />} />
          <Route path="/student/domain/:id" element={<DomainDetails />} />
          <Route path="/student/recommend" element={<Recommendation />} />
          <Route path="/student/recomm/:id" element={<RecommDetails />} />
          <Route path="/admin/add-domain" element={<AddDomain />} />
          <Route path="/admin/manage-domains" element={<ManageDomains />} />
          <Route path="/course" element={<Course />} />

                </Routes> 
                
       
          

    </BrowserRouter>
  );
}
