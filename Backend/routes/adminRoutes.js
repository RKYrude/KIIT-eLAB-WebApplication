import express from "express"
const router = express.Router();
import { getAdminDashboard, createSubjects, getSubjects, createSections, getSections, createQuestions } from "../services/adminServices.js";

router.get("/stats", async (req, res) => {
    try {

        const result = await getAdminDashboard();

        res.status(200).json({
            success: true,
            message: "Dashboard Fetched",
            result
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard stats"
        });
    }

});


router.get("/subjects", async (req, res) => {
    try {
        const result = await getSubjects();

        res.status(200).json({
            success: true,
            message: "Subjects fetched",
            subjects: result
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch subjects"
        })
    }
});

router.get("/subjects/:subjectId/sections", async (req, res) => {
    const { subjectId } = req.params;

    try {
        const result = await getSections(subjectId);   

        res.status(200).json({
            success: true,
            message: "Sections fetched",
            sections: result
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch sections"
        });
    }
});

router.post("/subjects", async (req, res) => {

    const data = req.body;
    const createdBy = req.user.id;

    try {
        await createSubjects({ ...data, createdBy });

        res.status(201).json({
            success: true,
            message: "Subject created"
        });

    } catch (err) {
        console.error(err.message);

        res.status(500).json({
            success: false,
            message: "Failed to create subject"
        });
    }
});


router.post("/sections", async (req, res) => {
    const data = req.body;
    const createdBy = req.user.id;

    try {
        await createSections({ ...data, createdBy }); 
        
        res.status(201).json({
            success: true,
            message: "Section created"
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Failed to create section"
        });
    }

});


router.post("/questions", async (req, res) => {
    const data = req.body;
    const createdBy = req.user.id;

    try {
        await createQuestions({ ...data, createdBy });
        console.log({ ...data, createdBy });
        
        res.status(201).json({
            success: true,
            message: "Question created"
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Failed to create question"
        });
    }

});



export default router;