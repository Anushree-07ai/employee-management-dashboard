
import { Link, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

function App() {
  return (
    <div className="container">

      <h1>Employee Management System</h1>

      <nav>
        <Link to="/">Dashboard</Link> |
        <Link to="/employees">Employee List</Link> |
        <Link to="/employees/add">Add Employee</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/employees" element={<EmployeeList />} />

        <Route path="/employees/add" element={<AddEmployee />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

    </div>
  );
}

export default App;
