import express from "express";
import WorkloadReportController from "../controllers/WorkloadReportController";
import StudentListingController from "../controllers/StudentListingController";
import UpdateClassNameController from "../controllers/UpdateClassNameController";

const app = express();
app.use(express.json());

app.use("/api", WorkloadReportController);
app.use("/api", StudentListingController);
app.use("/api", UpdateClassNameController);

export default app;
