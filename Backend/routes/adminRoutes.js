import express from "express"
const router = express.Router();


import { getAdminDashboard } from "../services/admin/dashboardServices.js";
import { getSubjects, createSubjects } from "../services/admin/subjectServices.js";
import { getSections, createSections } from "../services/admin/sectionServices.js";
import { createQuestions } from "../services/admin/questionServices.js";
import { createFullSubPackage } from "../services/admin/subjectPackageServices.js";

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

        console.error(err);

        switch (err.code) {

            case "23505":
                if (err.constraint === "subjects_slug_key") {
                    return res.status(409).json({
                        success: false,
                        message: "This subject already exists."
                    });
                }

                return res.status(409).json({
                    success: false,
                    message: "A subject with these details already exists."
                });

            case "23502":
                return res.status(400).json({
                    success: false,
                    message: "Subject name is required."
                });

            case "23503":
                return res.status(400).json({
                    success: false,
                    message: "Invalid user reference."
                });

            default:
                return res.status(500).json({
                    success: false,
                    message: "Failed to create subject."
                });
        }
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

        switch (err.code) {

            case "23505":
                return res.status(409).json({
                    success: false,
                    message: "A section with these details already exists."
                });

            case "23503":
                return res.status(400).json({
                    success: false,
                    message: "Invalid subject ID or user reference."
                });

            case "23502":
                return res.status(400).json({
                    success: false,
                    message: "Required section fields are missing."
                });

            case "23514":
                return res.status(400).json({
                    success: false,
                    message: "Invalid field value."
                });

            case "22P02":
                return res.status(400).json({
                    success: false,
                    message: "Invalid data format."
                });

            default:
                return res.status(500).json({
                    success: false,
                    message: "Failed to create question."
                });
        }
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

        switch (err.code) {

            case "23505":
                return res.status(409).json({
                    success: false,
                    message: "A question with these details already exists."
                });

            case "23503":
                return res.status(400).json({
                    success: false,
                    message: "Invalid section ID or user reference."
                });

            case "23502":
                return res.status(400).json({
                    success: false,
                    message: "Required question fields are missing."
                });

            case "23514":
                return res.status(400).json({
                    success: false,
                    message: "Invalid question level or field value."
                });

            case "22P02":
                return res.status(400).json({
                    success: false,
                    message: "Invalid data format."
                });

            default:
                return res.status(500).json({
                    success: false,
                    message: "Failed to create question."
                });
        }
    }

});

router.post("/subject-packages", async (req, res) => {
    const data = req.body;
    const createdBy = req.user.id;;

    console.log(data, createdBy);

    try {
        await createFullSubPackage({ ...data, createdBy });
        console.log({ ...data, createdBy });

        res.status(201).json({
            success: true,
            message: "Subject package created"
        });

    } catch (err) {

        console.error(err);

        switch (err.code) {

            case "23505":
                return res.status(409).json({
                    success: false,
                    message: "A subject, section, or question with these details already exists."
                });

            case "23503":
                return res.status(400).json({
                    success: false,
                    message: "Invalid subject or section reference."
                });

            case "23502":
                return res.status(400).json({
                    success: false,
                    message: "Some required fields are missing."
                });

            case "23514":
                return res.status(400).json({
                    success: false,
                    message: "Invalid data provided."
                });

            default:
                return res.status(500).json({
                    success: false,
                    message: "Failed to create subject package."
                });
        }
    }

})


export default router;