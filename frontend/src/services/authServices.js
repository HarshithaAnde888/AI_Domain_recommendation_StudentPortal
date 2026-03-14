import axios from "axios";

export const registerUser = (data) =>
  axios.post("http://localhost:5000/api/auth/register", data, { withCredentials: true });

export const loginUser = (data) =>
  axios.post("http://localhost:5000/api/auth/login", data, { withCredentials: true });
export const requestTeacher = (data) =>
  axios.post("http://localhost:5000/api/auth/teacher-requests", data,{ withCredentials: true });
