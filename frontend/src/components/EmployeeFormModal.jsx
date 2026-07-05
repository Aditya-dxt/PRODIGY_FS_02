import { useState, useEffect } from "react";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  jobTitle: "",
  salary: "",
  dateOfJoining: "",
  status: "active",
};

const DEPARTMENTS = ["Engineering", "Design", "Sales", "Marketing", "HR", "Finance", "Support"];

const EmployeeFormModal = ({ employee, onClose, onSave }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone || "",
        department: employee.department || "",
        jobTitle: employee.jobTitle || "",
        salary: employee.salary ?? "",
        dateOfJoining: employee.dateOfJoining ? employee.dateOfJoining.slice(0, 10) : "",
        status: employee.status || "active",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
    setServerError("");
  }, [employee]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Name must be at least 2 characters";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!/^\+?[0-9\s\-()]{7,15}$/.test(form.phone)) {
      next.phone = "Enter a valid phone number";
    }
    if (!form.department) {
      next.department = "Department is required";
    }
    if (!form.jobTitle.trim()) {
      next.jobTitle = "Job title is required";
    }
    if (form.salary === "" || Number(form.salary) < 0) {
      next.salary = "Enter a valid, non-negative salary";
    }
    if (!form.dateOfJoining) {
      next.dateOfJoining = "Date of joining is required";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSave({ ...form, salary: Number(form.salary) });
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{employee ? "Edit Employee" : "Add New Employee"}</h3>

        {serverError && <p className="form-error">{serverError}</p>}

        <form onSubmit={handleSubmit} className="employee-form">
          <div className="form-row">
            <div className="form-field">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="form-field">
              <label>Email</label>
              <input name="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
            <div className="form-field">
              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange}>
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Job Title</label>
              <input name="jobTitle" value={form.jobTitle} onChange={handleChange} />
              {errors.jobTitle && <span className="field-error">{errors.jobTitle}</span>}
            </div>
            <div className="form-field">
              <label>Salary (annual)</label>
              <input
                type="number"
                min="0"
                name="salary"
                value={form.salary}
                onChange={handleChange}
              />
              {errors.salary && <span className="field-error">{errors.salary}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Date of Joining</label>
              <input
                type="date"
                name="dateOfJoining"
                value={form.dateOfJoining}
                onChange={handleChange}
              />
              {errors.dateOfJoining && (
                <span className="field-error">{errors.dateOfJoining}</span>
              )}
            </div>
            <div className="form-field">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Saving..." : employee ? "Save Changes" : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeFormModal;
