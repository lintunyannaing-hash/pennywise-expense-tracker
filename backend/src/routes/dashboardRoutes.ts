import express from "express";
// Need to implement controllers for functions in dashboard
import { getDashboard } from "../controllers/dashboardController.ts";

const router = express.Router();

router.get("/", getDashboard);

export default router;