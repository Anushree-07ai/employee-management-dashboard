
import { useState } from "react";

function DataTable({ employees }) {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc"
  });

  const [searchTerm, setSearchTerm] = useState("");

  const [genderFilter, setGenderFilter] = useState("");

  const [departmentFilter, setDepartmentFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

const employeesPerPage = 10;

const clearFilters = () => {
  setSearchTerm("");
  setGenderFilter("");
  setDepartmentFilter("");
  setCurrentPage(1);
};

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "asc"
          ? "desc"
          : "asc"
    }));
  };

  const filteredEmployees = employees.filter((employee) => {
    const searchText = searchTerm.toLowerCase();
  
    return (
      (genderFilter === "" || employee.gender?.toLowerCase() === genderFilter.toLowerCase()) &&
(departmentFilter === "" || employee.company?.department?.toLowerCase() === departmentFilter.toLowerCase()) &&
      (
        String(employee.id).toLowerCase().includes(searchText) ||
        employee.firstName?.toLowerCase().includes(searchText) ||
        employee.lastName?.toLowerCase().includes(searchText) ||
        employee.email?.toLowerCase().includes(searchText) ||
        employee.gender?.toLowerCase().includes(searchText) ||
        String(employee.age).toLowerCase().includes(searchText) ||
        employee.phone?.toLowerCase().includes(searchText) ||
        employee.company?.department?.toLowerCase().includes(searchText)
      )
    );
  });

  const getSortValue = (employee, key) => {
    if (key === "department") {
      return employee.company?.department || "N/A";
    }

    return employee[key];
  };

  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const valueA = getSortValue(a, sortConfig.key);
    const valueB = getSortValue(b, sortConfig.key);

    if (typeof valueA === "number" && typeof valueB === "number") {
      return sortConfig.direction === "asc"
        ? valueA - valueB
        : valueB - valueA;
    }

    const comparison = String(valueA ?? "").localeCompare(
      String(valueB ?? ""),
      undefined,
      { sensitivity: "base" }
    );

    return sortConfig.direction === "asc"
      ? comparison
      : -comparison;

      
  });
  const indexOfLastEmployee = currentPage * employeesPerPage;

  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
  
  const currentEmployees = sortedEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );
  
  const totalPages = Math.ceil(sortedEmployees.length / employeesPerPage);
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return "↕";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <div className="table-container">
      <div className="table-search">
      <input
        type="text"
        placeholder="Search employees..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />
    </div>
    <div className="filter-container">
  <label htmlFor="genderFilter">Filter by Gender: </label>

  <select
    id="genderFilter"
    value={genderFilter}
    onChange={(e) => {
      setGenderFilter(e.target.value);
      setCurrentPage(1);
    }}
  >
    <option value="">All</option>
    <option value="female">Female</option>
    <option value="male">Male</option>
  </select>
  <div className="filter-container">
  <label htmlFor="departmentFilter">Filter by Department: </label>

  <select
    id="departmentFilter"
    value={departmentFilter}
    onChange={(e) => {
      setDepartmentFilter(e.target.value);
      setCurrentPage(1);
    }}
  >
    <option value="">All</option>
    <option value="engineering">Engineering</option>
    <option value="sales">Sales</option>
    <option value="marketing">Marketing</option>
    <option value="human resources">Human Resources</option>
    <option value="support">Support</option>
  </select>
</div>
<button onClick={clearFilters}>
  Clear Filters
</button>
</div>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("id")}>
              Employee ID {getSortIcon("id")}
            </th>
            <th onClick={() => handleSort("firstName")}>
              First Name {getSortIcon("firstName")}
            </th>
            <th onClick={() => handleSort("lastName")}>
              Last Name {getSortIcon("lastName")}
            </th>
            <th onClick={() => handleSort("email")}>
              Email {getSortIcon("email")}
            </th>
            <th onClick={() => handleSort("gender")}>
              Gender {getSortIcon("gender")}
            </th>
            <th onClick={() => handleSort("age")}>
              Age {getSortIcon("age")}
            </th>
            <th onClick={() => handleSort("phone")}>
              Phone {getSortIcon("phone")}
            </th>
            <th onClick={() => handleSort("department")}>
              Department {getSortIcon("department")}
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedEmployees.length > 0 ? (
            currentEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>{employee.gender}</td>
                <td>{employee.age}</td>
                <td>{employee.phone}</td>
                <td>{employee.company?.department || "N/A"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No employees found.</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="pagination">
  <button
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
  >
    Previous
  </button>

  <span>
    Page {currentPage} of {totalPages}
  </span>

  <button
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPages}
  >
    Next
  </button>
</div>
    </div>
  );
}

export default DataTable;
