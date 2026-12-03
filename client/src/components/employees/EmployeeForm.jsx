import { useState } from "react";
import FormField from "../ui/FormField";
import { btnPrimary, btnSecondary, inputClass } from "../ui/styles";
import { toInputDate } from "../../utils/format";

const blank = {
  employeeId: "", fullname: "", email: "", phone: "",
  department: "", designation: "", salary: "", joiningDate: "", status: "active",
};

export default function EmployeeForm({ employee, departments, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    employee
      ? {
          employeeId: employee.employeeId,
          fullname: employee.fullname,
          email: employee.email,
          phone: employee.phone || "",
          department: employee.department?._id || "",
          designation: employee.designation,
          salary: String(employee.salary),
          joiningDate: toInputDate(employee.joiningDate),
          status: employee.status,
        }
      : blank
  );
  const [errors, setErrors] = useState({ messages: [], fields: {} });
  const [submitting, setSubmitting] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // props shared by every input: name, value, onChange and the error-aware style
  const f = (name) => ({
    name,
    value: form[name],
    onChange: change,
    className: inputClass(!!errors.fields[name]),
  });

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await onSubmit(form);
    if (result) setErrors(result);
    setSubmitting(false);
  };

  const banner = errors.messages.filter((m) => !Object.values(errors.fields).includes(m));

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {banner.length > 0 && (
        <ul className="list-inside list-disc rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {banner.map((m, i) => <li key={i}>{m}</li>)}
        </ul>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Employee ID" error={errors.fields.employeeId}>
          <input {...f("employeeId")} placeholder="EMP-001" />
        </FormField>
        <FormField label="Full name" error={errors.fields.fullname}>
          <input {...f("fullname")} placeholder="Riya Sangal" />
        </FormField>
        <FormField label="Email" error={errors.fields.email}>
          <input {...f("email")} type="email" placeholder="riya@example.com" />
        </FormField>
        <FormField label="Phone (optional)" error={errors.fields.phone}>
          <input {...f("phone")} placeholder="10-digit mobile number" />
        </FormField>

        <FormField label="Department" error={errors.fields.department}>
          <select {...f("department")}>
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d._id} value={d._id}>{d.name}</option>
            ))}
          </select>
          {departments.length === 0 && (
            <p className="mt-1 text-xs text-amber-600">No departments yet. Add one on the Departments page first.</p>
          )}
        </FormField>
        <FormField label="Designation" error={errors.fields.designation}>
          <input {...f("designation")} placeholder="Software Engineer" />
        </FormField>

        <FormField label="Salary (INR)" error={errors.fields.salary}>
          <input {...f("salary")} type="number" min="0" placeholder="50000" />
        </FormField>
        <FormField label="Joining date" error={errors.fields.joiningDate}>
          <input {...f("joiningDate")} type="date" />
        </FormField>

        <FormField label="Status" error={errors.fields.status}>
          <select {...f("status")}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </FormField>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className={btnSecondary}>Cancel</button>
        <button type="submit" disabled={submitting} className={btnPrimary}>
          {submitting ? "Saving..." : employee ? "Save changes" : "Add employee"}
        </button>
      </div>
    </form>
  );
}