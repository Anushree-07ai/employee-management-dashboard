
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../redux/thunks/employeeThunks";
import DataTable from "../components/DataTable/DataTable.jsx";

function EmployeeList() {

  const dispatch = useDispatch();

  const { employees, loading, error } = useSelector(
    (state) => state.employees
  );

  useEffect(() => {
    dispatch(fetchEmployees());
  
    const intervalId = setInterval(() => {
      dispatch(fetchEmployees());
    }, 60000);
  
    return () => {
      clearInterval(intervalId);
    };
  }, [dispatch]);

  if (loading) {
    return <h3>Loading employees...</h3>;
  }

  if (error) {
    return <h3>Error: {error}</h3>;
  }

  return (
    <div>
      <h2>Employee List</h2>

      <DataTable employees={employees} />

    </div>
  );
}

export default EmployeeList;
