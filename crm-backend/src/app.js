import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import customerRoutes from "./routes/customer.routes.js";
import dealRoutes from "./routes/deal.routes.js";
import taskRoutes from "./routes/task.routes.js";
// Add other routes as you create them
import callLogRoutes from "./routes/callLog.routes.js";
import followUpRoutes from "./routes/followUp.routes.js";
import meetingRoutes from "./routes/meeting.routes.js";
import companySettingsRoutes from "./routes/companySettings.routes.js";
import leadStatusRoutes from "./routes/lead.status.routes.js";
import pipelineStageRoutes from "./routes/pipelineStage.route.js";
import notificationSettingsRoutes from "./routes/notificationSettings.routes.js";
import userRoutes from "./routes/user.routes.js";
import reportRoutes from "./routes/reports.routes.js";
 

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/call-logs", callLogRoutes);
app.use("/api/follow-ups", followUpRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/company-settings", companySettingsRoutes);
app.use("/api/lead-statuses", leadStatusRoutes);
app.use("/api/pipeline-stages", pipelineStageRoutes);
app.use("/api/notification-settings", notificationSettingsRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/follow-ups", followUpRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reports", reportRoutes);









// Add other routes here: /customers, /deals, /tasks, etc.

app.get("/", (req, res) => {
  res.send("CRM Backend is running!");
});

export default app;
