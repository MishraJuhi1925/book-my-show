import axios from "axios";



const API_BASE_URL = "http://localhost:3001";


export const createTicket = async (data) => {
  return await axios.post(`${API_BASE_URL}/create-ticket`, data);
};