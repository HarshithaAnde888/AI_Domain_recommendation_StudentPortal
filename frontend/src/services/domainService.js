import axios from "axios";

const API = "http://localhost:5000/api/domains";

export const getDomains = () => axios.get(API);
//export const addDomain = (data) => axios.post(API, data);
export const getDomainById = (id) => axios.get(`${API}/${id}`);
export const addDomain = (data) => {
  const token = localStorage.getItem("token");

  return axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${token}` // ✅ THIS FIXES 401
    }
  });
};