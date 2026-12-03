import mongoose from "mongoose";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import { validateEmployee } from "../utils/validate.js";
import handleError from "../utils/handleError.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const SORTS = ["fullname", "-fullname", "salary", "-salary", "joiningDate", "-joiningDate", "createdAt", "-createdAt"];

// POST /api/employees
export const createEmployee = async (req, res) => {
  try {
    const { errors, hasError } = validateEmployee(req.body);
    if (hasError) return res.status(400).json({ errors });

    const { employeeId, fullname, email, phone, department, designation, salary, joiningDate, status } = req.body;

    if (!(await Department.exists({ _id: department }))) {
      return res.status(404).json({ message: "Department not found" });
    }

    const employee = await Employee.create({
      employeeId, fullname, email, phone, department, designation,
      salary: Number(salary), joiningDate, status,
    });
    res.status(201).json(employee);
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/employees?search=&department=&status=&designation=&minSalary=&maxSalary=&sort=&page=&limit=
export const getAllEmployees = async (req, res) => {
  try {
    const { search, department, status, designation, minSalary, maxSalary, sort } = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);

    const filter = {};

    if (typeof search === "string" && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [{ fullname: rx }, { email: rx }, { employeeId: rx }, { designation: rx }];
    }
    if (department !== undefined) {
      if (!isValidId(department)) return res.status(400).json({ message: "Invalid department id" });
      filter.department = department;
    }
    if (["active", "inactive"].includes(status)) filter.status = status;
    if (typeof designation === "string" && designation.trim()) {
      filter.designation = new RegExp(`^${escapeRegex(designation.trim())}$`, "i");
    }
    if (minSalary !== undefined || maxSalary !== undefined) {
      filter.salary = {};
      if (minSalary !== undefined) {
        if (Number.isNaN(Number(minSalary))) return res.status(400).json({ message: "minSalary must be a number" });
        filter.salary.$gte = Number(minSalary);
      }
      if (maxSalary !== undefined) {
        if (Number.isNaN(Number(maxSalary))) return res.status(400).json({ message: "maxSalary must be a number" });
        filter.salary.$lte = Number(maxSalary);
      }
    }

    const sortBy = SORTS.includes(sort) ? sort : "-createdAt";

    // Performance: paginate, use lean(), and run the list and the count at the same time
    const [data, total] = await Promise.all([
      Employee.find(filter)
        .populate("department", "name")
        .sort(sortBy)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Employee.countDocuments(filter),
    ]);

    res.status(200).json({ data, page, limit, total, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    handleError(res, err);
  }
};

// GET /api/employees/:id
export const getEmployeeById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid employee id" });
    const employee = await Employee.findById(req.params.id).populate("department", "name");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.status(200).json(employee);
  } catch (err) {
    handleError(res, err);
  }
};

// PUT /api/employees/:id
export const updateEmployee = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid employee id" });

    const { errors, hasError } = validateEmployee(req.body);
    if (hasError) return res.status(400).json({ errors });

    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    const { employeeId, fullname, email, phone, department, designation, salary, joiningDate, status } = req.body;

    if (!(await Department.exists({ _id: department }))) {
      return res.status(404).json({ message: "Department not found" });
    }

    employee.employeeId = employeeId;
    employee.fullname = fullname;
    employee.email = email;
    employee.phone = phone;
    employee.department = department;
    employee.designation = designation;
    employee.salary = Number(salary);
    employee.joiningDate = joiningDate;
    if (status) employee.status = status;

    await employee.save();
    res.status(200).json(employee);
  } catch (err) {
    handleError(res, err);
  }
};

// DELETE /api/employees/:id
export const deleteEmployee = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid employee id" });
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (err) {
    handleError(res, err);
  }
};