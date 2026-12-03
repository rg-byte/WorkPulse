import mongoose from "mongoose";
import Department from "../models/Department.js";
import Employee from "../models/Employee.js";
import { validateDepartment } from "../utils/validate.js";
import handleError from "../utils/handleError.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export const createDepartment = async (req, res) => {
  try {
    const { errors, hasError } = validateDepartment(req.body);
    if (hasError) return res.status(400).json({ errors });

    const { name, description } = req.body;
    const department = await Department.create({ name, description });
    res.status(201).json(department);
  } catch (err) {
    handleError(res, err);
  }
};

// Each department comes back with its employee count
export const getAllDepartments = async (req, res) => {
  try {
    const [departments, counts] = await Promise.all([
      Department.find().sort({ name: 1 }).lean(),
      Employee.aggregate([{ $group: { _id: "$department", count: { $sum: 1 } } }]),
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));
    res.status(200).json(
      departments.map((d) => ({ ...d, employeeCount: countMap.get(String(d._id)) || 0 }))
    );
  } catch (err) {
    handleError(res, err);
  }
};

export const updateDepartment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid department id" });

    const { errors, hasError } = validateDepartment(req.body);
    if (hasError) return res.status(400).json({ errors });

    const department = await Department.findById(req.params.id);
    if (!department) return res.status(404).json({ message: "Department not found" });

    department.name = req.body.name;
    department.description = req.body.description;
    await department.save();
    res.status(200).json(department);
  } catch (err) {
    handleError(res, err);
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid department id" });

    const inUse = await Employee.exists({ department: req.params.id });
    if (inUse) {
      return res.status(400).json({ message: "Cannot delete a department that still has employees" });
    }

    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return res.status(404).json({ message: "Department not found" });
    res.status(200).json({ message: "Department deleted successfully" });
  } catch (err) {
    handleError(res, err);
  }
};