import axios from "axios";

const API = "http://localhost:5000/api/domain-selected";

export const registerDomain = (data) =>
  axios.post(`${API}/register`, data);