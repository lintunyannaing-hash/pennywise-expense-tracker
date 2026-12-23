import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// import routes
import dashboardRoutes from "./routes/dashboardRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";


dotenv.config();

const app = express();

//Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL,
}));

app.use(express.json());
app.use(morgan("dev"));

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Pennywise API!",
    });
});

// -------- Need to create routes for this case -------
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/transaction", transactionRoutes);
app.use("/api/budget", budgetRoutes);
// -----------------------------------------------------

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Pennywise server is running on port ${PORT}`);
});