import axios from "axios";


const API = "http://localhost:5000/api/student";

export const getStudentProfile = (email) =>
  axios.get(`${API}/profile/${email}`);

export const updateStudentProfile = (email, data) =>
  axios.put(`${API}/profile/${email}`, data);
// export const updateProfile = (data) =>
//   axios.put("http://localhost:5000/api/student/update-profile", data);