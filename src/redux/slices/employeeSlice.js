
import { createSlice } from "@reduxjs/toolkit";
import {
  fetchEmployees,
  addEmployeeThunk
} from "../thunks/employeeThunks";

const initialState = {
  employees: [],
  newEmployees: [],
  lastRefreshed: null,

  // GET API states
  loading: false,
  error: null,

  // POST API states
  addingEmployee: false,
  addError: null,
  addSuccess: false
};

const employeeSlice = createSlice({
  name: "employees",

  initialState,

  reducers: {
    addEmployee: (state, action) => {
      state.employees.push(action.payload);
    },

    resetAddStatus: (state) => {
      state.addSuccess = false;
      state.addError = null;
    }
  },

  extraReducers: (builder) => {

    // GET API
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
      
        state.employees = [
          ...state.newEmployees,
          ...action.payload
        ];
      
        state.lastRefreshed = new Date().toISOString();
      })

      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    // POST API
    builder
      .addCase(addEmployeeThunk.pending, (state) => {
        state.addingEmployee = true;
        state.addError = null;
        state.addSuccess = false;
      })

      .addCase(addEmployeeThunk.fulfilled, (state, action) => {
        state.addingEmployee = false;

  state.newEmployees.unshift(action.payload);
  state.employees.unshift(action.payload);

  state.addSuccess = true;
      })

      .addCase(addEmployeeThunk.rejected, (state, action) => {
        state.addingEmployee = false;
        state.addError = action.error.message;
        state.addSuccess = false;
      });
  }
});

export const { addEmployee, resetAddStatus } = employeeSlice.actions;

export default employeeSlice.reducer;
