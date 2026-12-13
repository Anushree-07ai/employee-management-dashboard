
import { useSelector } from "react-redux";

function Dashboard() {
  const employees = useSelector(
    (state) => state.employees.employees
  );
  
  const lastRefreshed = useSelector(
    (state) => state.employees.lastRefreshed
  );

  return (
    <div>
      <h2>Employee Dashboard</h2>

      <h3>Total Employees: {employees.length}</h3>

      <p>
  Last Refreshed:{" "}
  {lastRefreshed
    ? new Date(lastRefreshed).toLocaleString("en-IN")
    : "Not refreshed yet"}
</p>

      <h3>Employees</h3>

      {employees.map((employee) => (
        <p key={employee.id}>
          {employee.firstName
            ? `${employee.firstName} ${employee.lastName}`
            : employee.name}
        </p>
      ))}
    </div>
  );
}

export default Dashboard;
