import "dotenv/config";
import config from "./config/config.js";
import connectDB from "./config/db.js";
import app from "./app.js";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
const start = async () => {
  try {
    await connectDB();
    app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

start();