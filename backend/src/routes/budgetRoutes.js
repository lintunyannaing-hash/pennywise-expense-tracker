import express from "express";
// Need to implement controllers for functions in Transaction

const router = express.Router();

router.get("/", (req, res) => {
    console.log("Budget Page");
    res.status(200).send("Budget Page!");
});

export default router;