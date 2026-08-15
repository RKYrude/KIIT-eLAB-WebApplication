import express from "express";
const router = express.Router();
import { getUserSubjects } from "../services/UserServices.js";

router.get("/me/subjects", (req, res) => {
    console.log("subjects sent from server");
    
});

export default router;