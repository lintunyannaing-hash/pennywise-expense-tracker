import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// import routes
import dashboardRoutes from "./routes/dashboardRoutes.ts";
import transactionRoutes from "./routes/transactionRoutes.ts";
import budgetRoutes from "./routes/budgetsRoutes.ts"
import {connectDB} from "./config/db.ts";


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

// Start Server only after connecting to MongoDB
const startServer = async () => {
    const PORT = process.env.PORT || 5000;
    await connectDB().then(() => {
        app.listen(PORT, () => {
            console.log(`Pennywise server is running on port ${PORT}`);
        });
    });
};

startServer();
