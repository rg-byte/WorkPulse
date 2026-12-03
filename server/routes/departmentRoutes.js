import express from "express";
import { createDepartment, getAllDepartments, updateDepartment, deleteDepartment } from "../controllers/departmentController.js";

const departmentRoutes = express.Router();
departmentRoutes.post("/", createDepartment);
departmentRoutes.get("/", getAllDepartments);
departmentRoutes.put("/:id", updateDepartment);
departmentRoutes.delete("/:id", deleteDepartment);
export default departmentRoutes;