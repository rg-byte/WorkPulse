import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import departmentRoutes from "./routes/departmentRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS?.split(",") || "http://localhost:5173" }));
app.use(compression()); // smaller responses (Step 5: performance)
app.use(express.json());

app.use("/api/departments", departmentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/reports", reportRoutes);

app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

export default app;