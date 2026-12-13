
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmployeeThunk
} from "../redux/thunks/employeeThunks";
import {
  resetAddStatus
} from "../redux/slices/employeeSlice";

function AddEmployee() {

  const dispatch = useDispatch();

  const { addingEmployee, addError, addSuccess } = useSelector(
        (state) => state.employees
        
  );
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "",
    phone: "",
    department: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (addSuccess) {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        age: "",
        gender: "",
        phone: "",
        department: ""
      });

      dispatch(resetAddStatus());
    }
  }, [addSuccess, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    const age = Number(formData.age);

    if (!formData.age || !Number.isInteger(age) || age <= 0) {
      newErrors.age = "Enter a valid whole number for age";
    }

    if (age > 100) {
      newErrors.age = "Age cannot be greater than 100";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.department.trim()) {
      newErrors.department = "Department is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(resetAddStatus());

    if (!validateForm()) {
      return;
    }

    const employeeData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      age: Number(formData.age),
      gender: formData.gender.toLowerCase(),
      phone: formData.phone,
      company: {
        department: formData.department
      }
    };

    dispatch(addEmployeeThunk(employeeData))
 
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          <p>{errors.firstName}</p>
        </div>

        <div>
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <p>{errors.lastName}</p>
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <p>{errors.email}</p>
        </div>

        <div>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />
          <p>{errors.age}</p>
        </div>

        <div>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <p>{errors.gender}</p>
        </div>

        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <p>{errors.phone}</p>
        </div>

        <div>
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />
          <p>{errors.department}</p>
        </div>

        {addError && (
          <p style={{ color: "red" }}>
            Error: {addError}
          </p>
        )}

        {addSuccess && (
          <p style={{ color: "green" }}>
            Employee added successfully!
          </p>
        )}

<button type="submit" disabled={addingEmployee}>
  {addingEmployee ? "Adding Employee..." : "Add Employee"}
</button>
        </form>
    </div>
  );
}

export default AddEmployee;
