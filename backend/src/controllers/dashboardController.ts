import mongoose from "mongoose";
import type { Request, Response } from "express";

export const getDashboard = async (req: Request, res: Response) => {
    res.status(200).json({
        message: "Dashboard Content",
    });
}