import pool from "../../database.js";

async function getSubjects() {
    const result = await pool.query(`SELECT id, name, logo_url from subjects`);

    return result.rows;
}

async function createSubjects(data, client=pool) {

    const { subjectName, subjectLogo, createdBy } = data;

    const newFormData = [
        subjectName.replace(/\b[a-z]/g, match => match.toUpperCase()),//name
        subjectName.trim().toLowerCase().replace(/\s+/g, "-"),//slug
        subjectLogo,
        createdBy,
    ]

    const result = await client.query(`
        INSERT INTO subjects (name, slug, logo_url, created_by)
        VALUES($1, $2, $3, $4)
        RETURNING id, name, slug, logo_url, created_at
  
    `, newFormData);
    
    return result.rows[0];
}



















export { getSubjects, createSubjects };