import express from "express";
import { summaryReport, departmentReport, recentJoiners, exportEmployees } from "../controllers/reportController.js";

const reportRoutes = express.Router();
reportRoutes.get("/summary", summaryReport);
reportRoutes.get("/by-department", departmentReport);
reportRoutes.get("/recent-joiners", recentJoiners);
reportRoutes.get("/export", exportEmployees);
export default reportRoutes;