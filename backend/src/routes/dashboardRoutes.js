import express from "express";
// Need to implement controllers for functions in dashboard

const router = express.Router();

router.get("/", (req, res) => {
    console.log("Dashboard Page");
    res.status(200).send("Dashboard Page!");
});

export default router;