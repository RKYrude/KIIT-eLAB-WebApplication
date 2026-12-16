import pool from "../../database.js";

async function getSections(subjectId) {
    try {
        const result = await pool.query(`SELECT id, name from sections WHERE subject_id = $1`, [subjectId]);

        return result.rows
    } catch (err) {
        throw err;
    }
}

async function createSections(data, client=pool) {

    const newFormData = [
        data.subjectId,
        data.sectionName,
        data.createdBy
    ];

    try {
        const result = await client.query(`
            INSERT INTO sections (subject_id, name, created_by)
            VALUES ($1, $2, $3)
            RETURNING id, subject_id, name, created_at
        `, newFormData);

        return result.rows[0];

    } catch (err) {
        throw err;
    }
}

export { getSections, createSections };