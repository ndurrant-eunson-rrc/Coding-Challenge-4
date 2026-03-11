import express, { Express, Request, Response } from "express";
import projectRoutes from "./api/v1/routes/projectRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";

const app: Express = express();

app.use(express.json());

// Health check endpoint
app.get("/api/v1/health", (req: Request, res: Response) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// API Routes
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/admin", adminRoutes);

// error handling middleware
app.use(errorHandler);

export default app;