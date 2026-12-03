import express from "express";
import { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } from "../controllers/employeeController.js";

const employeeRoutes = express.Router();
employeeRoutes.post("/", createEmployee);
employeeRoutes.get("/", getAllEmployees);
employeeRoutes.get("/:id", getEmployeeById);
employeeRoutes.put("/:id", updateEmployee);
employeeRoutes.delete("/:id", deleteEmployee);
export default employeeRoutes;