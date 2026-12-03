import { useEffect, useState } from "react";
import { Users, UserCheck, UserX, Building2, Wallet, TrendingUp } from "lucide-react";
import StatCard from "../components/ui/StatCard";
import { getSummary, getByDepartment, getRecentJoiners } from "../api/reportApi";
import { parseError } from "../api/http";
import { formatCurrency, formatDate, initials } from "../utils/format";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [joiners, setJoiners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [s, d, j] = await Promise.all([getSummary(), getByDepartment(), getRecentJoiners(90)]);
        setSummary(s.data);
        setDepartments(d.data);
        setJoiners(j.data);
      } catch (err) {
        setError(parseError(err).messages[0]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const cards = summary
    ? [
        { icon: Users, label: "Total employees", value: summary.totalEmployees, tone: "indigo" },
        { icon: UserCheck, label: "Active", value: summary.activeEmployees, tone: "emerald" },
        { icon: UserX, label: "Inactive", value: summary.inactiveEmployees, tone: "rose" },
        { icon: Building2, label: "Departments", value: summary.totalDepartments, tone: "violet" },
        { icon: Wallet, label: "Active payroll", value: formatCurrency(summary.payroll), tone: "amber" },
        { icon: TrendingUp, label: "Average salary", value: formatCurrency(summary.avgSalary), tone: "sky" },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">Dashboard</h1>
        <p className="mt-1 text-slate-500">A live view of your workforce, straight from the database.</p>
      </div>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-200" />
            ))
          : cards.map((c) => <StatCard key={c.label} {...c} />)}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-100 bg-white shadow-sm lg:col-span-2">
          <h2 className="border-b border-slate-100 px-6 py-4 text-lg font-bold text-slate-800">By department</h2>
          {departments.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">No employee data yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Department</th>
                    <th className="px-6 py-3">Employees</th>
                    <th className="px-6 py-3">Active</th>
                    <th className="px-6 py-3">Payroll</th>
                    <th className="px-6 py-3">Avg salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {departments.map((d) => {
                    const share = summary?.totalEmployees ? (d.employees / summary.totalEmployees) * 100 : 0;
                    return (
                      <tr key={d.department}>
                        <td className="px-6 py-4 font-semibold text-slate-800">{d.department}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="w-4 font-medium text-slate-700">{d.employees}</span>
                            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                              <div className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500" style={{ width: `${share}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{d.active}</td>
                        <td className="px-6 py-4 text-slate-600">{formatCurrency(d.payroll)}</td>
                        <td className="px-6 py-4 text-slate-600">{formatCurrency(d.avgSalary)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white shadow-sm">
          <h2 className="border-b border-slate-100 px-6 py-4 text-lg font-bold text-slate-800">Joined in the last 90 days</h2>
          {joiners.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">No new joiners in this period.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {joiners.slice(0, 6).map((e) => (
                <li key={e._id} className="flex items-center gap-3 px-6 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                    {initials(e.fullname)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800">{e.fullname}</p>
                    <p className="truncate text-xs text-slate-500">
                      {e.designation} · {e.department?.name || "-"}
                    </p>
                  </div>
                  <span className="ml-auto shrink-0 text-xs text-slate-400">{formatDate(e.joiningDate)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}