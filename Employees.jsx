import { useEffect, useState } from "react";
import API from "../services/api";

function Employees() {

  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: ""
  });

  const [message, setMessage] = useState("");

  const loadEmployees = async () => {

    try {

      const response = await API.get("/employees");

      setEmployees(response.data);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Unable to load employees"
      );

    }

  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const addEmployee = async (e) => {

    e.preventDefault();
    setMessage("");

    try {

      await API.post("/employees", {
        ...form,
        salary: Number(form.salary)
      });

      setMessage("Employee added successfully!");

      setForm({
        employeeId: "",
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: ""
      });

      loadEmployees();

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Unable to add employee"
      );

    }

  };

  const deleteEmployee = async (id) => {

    if (!window.confirm("Delete this employee?")) {
      return;
    }

    try {

      await API.delete(`/employees/${id}`);

      setMessage("Employee deleted successfully");

      loadEmployees();

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Unable to delete employee"
      );

    }

  };

  return (

    <div className="page-content">

      <h3>Employee Management</h3>

      <p>Add and manage your company employees.</p>

      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      <div className="form-card">

        <h5>Add New Employee</h5>

        <form onSubmit={addEmployee}>

          <div className="row">

            {[
              ["employeeId", "Employee ID"],
              ["name", "Full Name"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["department", "Department"],
              ["designation", "Designation"],
              ["salary", "Salary"]
            ].map(([name, label]) => (

              <div className="col-md-6 mb-3" key={name}>

                <label>{label}</label>

                <input
                  className="form-control"
                  name={name}
                  type={name === "salary" ? "number" : "text"}
                  value={form[name]}
                  onChange={handleChange}
                  required
                />

              </div>

            ))}

          </div>

          <button className="btn btn-primary">
            Add Employee
          </button>

        </form>

      </div>

      <div className="table-card">

        <h5>Employee List</h5>

        <div className="table-responsive">

          <table className="table table-hover">

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {employees.map((employee) => (

                <tr key={employee._id}>

                  <td>{employee.employeeId}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>{employee.designation}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() =>
                        deleteEmployee(employee._id)
                      }
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No employees found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Employees;