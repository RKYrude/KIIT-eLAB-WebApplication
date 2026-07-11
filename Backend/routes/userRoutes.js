import express from "express";
import { getUserSubjects } from "../services/UserServices.js";
const router = express.Router();

router.get("/me/subjects", (req, res) => {
    // console.log("in subjects.js route" + getUserSubjects());
})

export default router;