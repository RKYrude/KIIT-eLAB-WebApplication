import pool from "../../database.js";
import { createSubjects } from "./subjectServices.js";
import { createSections } from "./sectionServices.js";
import { createQuestions } from "./questionServices.js";

async function createFullSubPackage(data) {
    const createdBy = data.createdBy;

    const subjectFormData = {
        subjectName: data.subjectName,
        subjectLogo: data.subjectLogo,
    }

    const sectionFormData = {
        sectionName: data.sectionName,
    }

    const questionFormData = {
        questionLvl: data.questionLvl,
        questionTitle: data.questionTitle,
        questionDesc: data.questionDesc,
        questionConstraint: data.questionConstraint,
        inputFormat: data.inputFormat,
        outputFormat: data.outputFormat,
        timeLimit: data.timeLimit,
        memoryLimit: data.memoryLimit,
    }

    const testCases = data.testCases;

    const client = await pool.connect();
    try {

        await client.query("BEGIN");

        const subResult = await createSubjects({ ...subjectFormData, createdBy }, client);
        console.log("subResult: "+ subResult);
        
        const secResult = await createSections({ ...sectionFormData, createdBy, subjectId: subResult.id }, client);

        const quesResult = await createQuestions({ ...questionFormData, createdBy, sectionId: secResult.id, testCases }, client);


        await client.query("COMMIT");

    } catch (err) {
        await client.query("ROLLBACK");
        throw err;

    } finally {
        client.release();
    }

}

export { createFullSubPackage }