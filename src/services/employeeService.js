
import axios from "axios";

const API_URL = "https://dummyjson.com/users";

// GET
export const getEmployees = async () => {
  const response = await axios.get(API_URL);

  return response.data.users;
};

// POST
export const addEmployeeAPI = async (employeeData) => {
  const response = await axios.post(
    `${API_URL}/add`,
    employeeData
  );

  return response.data;
};
