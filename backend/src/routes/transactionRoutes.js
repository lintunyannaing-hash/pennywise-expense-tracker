import express from "express";
// Need to implement controllers for functions in Transaction

const router = express.Router();

router.get("/", (req, res) => {
    console.log("Transaction Page");
    res.status(200).send("Transaction Page!");
});

export default router;