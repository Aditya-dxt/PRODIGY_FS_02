import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import EmployeeFormModal from "../components/EmployeeFormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import api from "../api/axios";

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const res = await api.get("/employees", { params });
      setEmployees(res.data.employees);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    const timeout = setTimeout(fetchEmployees, 300); // debounce search
    return () => clearTimeout(timeout);
  }, [fetchEmployees]);

  const handleAddClick = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleSave = async (formData) => {
    if (editingEmployee) {
      await api.put(`/employees/${editingEmployee._id}`, formData);
    } else {
      await api.post("/employees", formData);
    }
    setShowForm(false);
    fetchEmployees();
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/employees/${deleteTarget._id}`);
      setDeleteTarget(null);
      fetchEmployees();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to delete employee");
      setDeleteTarget(null);
    }
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
      value
    );

  const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="page-header">
          <div>
            <h1>Employees</h1>
            <p className="page-subtitle">Manage employee records across your organization</p>
          </div>
          <button className="btn-primary" onClick={handleAddClick}>
            + Add Employee
          </button>
        </div>

        {errorMsg && <p className="form-error">{errorMsg}</p>}

        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="table-card">
          {loading ? (
            <p className="empty-state">Loading employees...</p>
          ) : employees.length === 0 ? (
            <p className="empty-state">No employees found. Add your first one to get started.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Job Title</th>
                  <th>Salary</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.jobTitle}</td>
                    <td>{formatCurrency(emp.salary)}</td>
                    <td>{formatDate(emp.dateOfJoining)}</td>
                    <td>
                      <span className={`status-badge ${emp.status}`}>{emp.status}</span>
                    </td>
                    <td className="row-actions">
                      <button className="btn-link" onClick={() => handleEditClick(emp)}>
                        Edit
                      </button>
                      <button className="btn-link danger" onClick={() => setDeleteTarget(emp)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {showForm && (
        <EmployeeFormModal
          employee={editingEmployee}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete Employee"
          message={`Are you sure you want to delete ${deleteTarget.name}? This cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default EmployeesPage;
