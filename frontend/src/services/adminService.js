import axios from "axios";

const API = "http://localhost:5000/api/admin";

export const getAllStudents = async () => {
  return axios.get(`${API}/students`);
};
export const getTeacherRequests = () => axios.get(`${API}/teacher-requests`);
export const approveTeacher = (id) => axios.post(`${API}/approve-teacher/${id}`);
export const rejectTeacher = (id) => axios.delete(`${API}/reject-teacher/${id}`);
