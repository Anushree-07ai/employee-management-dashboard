import { createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees,addEmployeeAPI } from "../../services/employeeService";
//GET
export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",

  async () => {
    const data = await getEmployees();

    return data;
  }
);
//POST
export const addEmployeeThunk = createAsyncThunk(
    "employees/addEmployee",
    async (employeeData) => {
      const data = await addEmployeeAPI(employeeData);
      return data;
    }
  );
