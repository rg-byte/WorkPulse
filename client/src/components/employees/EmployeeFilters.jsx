import { Search } from "lucide-react";

const field =
  "rounded-lg border border-slate-300 bg-slate-50 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100";

export default function EmployeeFilters({ search, onSearch, department, onDepartment, status, onStatus, sort, onSort, departments }) {
  return (
    <div className="grid gap-3 border-b border-slate-100 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-[1fr_auto_auto_auto]">
      <div className="relative sm:col-span-2 lg:col-span-1">
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name, email, ID or designation"
          className={`${field} w-full pl-10 pr-3`}
        />
      </div>

      <select value={department} onChange={(e) => onDepartment(e.target.value)} className={`${field} px-3`}>
        <option value="">All departments</option>
        {departments.map((d) => (
          <option key={d._id} value={d._id}>{d.name}</option>
        ))}
      </select>

      <select value={status} onChange={(e) => onStatus(e.target.value)} className={`${field} px-3`}>
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <select value={sort} onChange={(e) => onSort(e.target.value)} className={`${field} px-3`}>
        <option value="-createdAt">Newest added</option>
        <option value="fullname">Name (A-Z)</option>
        <option value="-salary">Salary (high to low)</option>
        <option value="salary">Salary (low to high)</option>
        <option value="-joiningDate">Recently joined</option>
        <option value="joiningDate">Earliest joined</option>
      </select>
    </div>
  );
}