import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import handleError from "../utils/handleError.js";

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const activeOnly = (field) => ({ $cond: [{ $eq: ["$status", "active"] }, field, null] });

// GET /api/reports/summary  (payroll and average salary count active employees only)
export const summaryReport = async (req, res) => {
  try {
    const [stats, totalDepartments] = await Promise.all([
      Employee.aggregate([
        {
          $group: {
            _id: null,
            totalEmployees: { $sum: 1 },
            activeEmployees: { $sum: { $cond: [{ $eq: ["$status", "active"] }, 1, 0] } },
            payroll: { $sum: { $cond: [{ $eq: ["$status", "active"] }, "$salary", 0] } },
            avgSalary: { $avg: activeOnly("$salary") },
          },
        },
      ]),
      Department.countDocuments(),
    ]);

    const s = stats[0] || {};
    res.status(200).json({
      totalEmployees: s.totalEmployees || 0,
      activeEmployees: s.activeEmployees || 0,
      inactiveEmployees: (s.totalEmployees || 0) - (s.activeEmployees || 0),
      totalDepartments,
      payroll: round2(s.payroll || 0),
      avgSalary: round2(s.avgSalary || 0),
    });
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/reports/by-department
export const departmentReport = async (req, res) => {
  try {
    const rows = await Employee.aggregate([
      {
        $group: {
          _id: "$department",
          employees: { $sum: 1 },
          active: { $sum: { $cond: [{ $eq: ["$status", "active"] }, 1, 0] } },
          payroll: { $sum: { $cond: [{ $eq: ["$status", "active"] }, "$salary", 0] } },
          avgSalary: { $avg: activeOnly("$salary") },
        },
      },
      { $lookup: { from: "departments", localField: "_id", foreignField: "_id", as: "dept" } },
      { $unwind: "$dept" },
      { $project: { _id: 0, department: "$dept.name", employees: 1, active: 1, payroll: 1, avgSalary: 1 } },
      { $sort: { employees: -1, department: 1 } },
    ]);

    res.status(200).json(
      rows.map((r) => ({ ...r, payroll: round2(r.payroll), avgSalary: round2(r.avgSalary || 0) }))
    );
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/reports/recent-joiners?days=30
export const recentJoiners = async (req, res) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 365);
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const employees = await Employee.find({ joiningDate: { $gte: since } })
      .populate("department", "name")
      .sort({ joiningDate: -1 })
      .limit(50)
      .lean();
    res.status(200).json(employees);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/reports/export  (downloads a CSV file)
const cell = (v) => {
  let s = v === undefined || v === null ? "" : String(v);
  if (/^[=+\-@]/.test(s)) s = `'${s}`; // stops spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};

export const exportEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("department", "name").sort({ employeeId: 1 }).lean();

    const header = ["Employee ID", "Name", "Email", "Phone", "Department", "Designation", "Salary", "Joining Date", "Status"];
    const rows = employees.map((e) => [
      e.employeeId, e.fullname, e.email, e.phone, e.department?.name,
      e.designation, e.salary, e.joiningDate?.toISOString().slice(0, 10), e.status,
    ]);

    const csv = [header, ...rows].map((r) => r.map(cell).join(",")).join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=employees.csv");
    res.status(200).send(csv);
  } catch (err) {
    handleError(res, err);
  }
};