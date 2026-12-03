import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency, formatDate, initials } from "../../utils/format";
import { iconBtn, iconBtnDanger } from "../ui/styles";

const StatusBadge = ({ status }) => (
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
    }`}
  >
    {status === "active" ? "Active" : "Inactive"}
  </span>
);

export default function EmployeeTable({ employees, loading, onEdit, onDelete }) {
  if (!loading && employees.length === 0) {
    return (
      <div className="px-6 py-16 text-center">
        <p className="text-lg font-semibold text-slate-700">No employees found</p>
        <p className="mt-1 text-sm text-slate-500">Try changing the search or filters, or add a new employee.</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto transition-opacity ${loading ? "opacity-50" : ""}`}>
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-6 py-3">Employee</th>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Department</th>
            <th className="px-6 py-3">Designation</th>
            <th className="px-6 py-3">Salary</th>
            <th className="px-6 py-3">Joined</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {employees.map((e) => (
            <tr key={e._id} className="transition hover:bg-indigo-50/40">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                    {initials(e.fullname)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{e.fullname}</p>
                    <p className="text-slate-500">{e.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 font-medium text-slate-700">{e.employeeId}</td>
              <td className="px-6 py-4">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {e.department?.name || "-"}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-600">{e.designation}</td>
              <td className="px-6 py-4 font-medium text-slate-700">{formatCurrency(e.salary)}</td>
              <td className="px-6 py-4 text-slate-600">{formatDate(e.joiningDate)}</td>
              <td className="px-6 py-4"><StatusBadge status={e.status} /></td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-1">
                  <button onClick={() => onEdit(e)} className={iconBtn} aria-label={`Edit ${e.fullname}`} title="Edit">
                    <Pencil size={17} />
                  </button>
                  <button onClick={() => onDelete(e)} className={iconBtnDanger} aria-label={`Delete ${e.fullname}`} title="Delete">
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}