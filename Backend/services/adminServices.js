import pool from '../database.js';

async function getAdminDashboard() {

    try {
        const result = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM users where role != 'admin') AS total_users,
                (SELECT COUNT(*) FROM subjects) AS total_subjects,
                (SELECT COUNT(*) FROM sections) AS total_sections,
                (SELECT COUNT(*) FROM questions) AS total_questions,
                (SELECT COUNT(*) FROM test_cases) AS total_test_cases,
    
                (SELECT COUNT(*) FROM subjects
                    WHERE created_at >= date_trunc('month', CURRENT_DATE)
                ) AS subjects_this_month,
    
                (SELECT COUNT(*) FROM sections
                    WHERE created_at >= date_trunc('month', CURRENT_DATE)
                ) AS sections_this_month,
    
                (SELECT COUNT(*) FROM questions
                    WHERE created_at >= date_trunc('month', CURRENT_DATE)
                ) AS questions_this_month,
    
                (SELECT COUNT(*) FROM test_cases
                    WHERE created_at >= date_trunc('month', CURRENT_DATE)
                ) AS test_cases_this_month;
        `);

        return result.rows[0];

    } catch (err) {
        throw err;
    }
}

async function getSubjects() {
    try {
        const result = await pool.query(`SELECT id, name, logo_url from subjects`);

        return result.rows
    } catch (err) {
        throw err;
    }
}

async function createSubjects(data) {

    const { subjectName, subjectLogo, createdBy } = data;

    const newFormData = [
        subjectName.replace(/\b[a-z]/g, match => match.toUpperCase()),//name
        subjectName.trim().toLowerCase().replace(/\s+/g, "-"),//slug
        subjectLogo,
        createdBy,
    ]

    try {
        const result = await pool.query(`
            INSERT INTO subjects (name, slug, logo_url, created_by)
            VALUES($1, $2, $3, $4)   
        `, newFormData);

    } catch (err) {
        throw err;
    }
}


async function getSections(subjectId) {
    try {
        const result = await pool.query(`SELECT id, name from sections WHERE subject_id = $1`, [subjectId]);

        return result.rows
    } catch (err) {
        throw err;
    }
}

async function createSections(data) {

    const newFormData = [
        data.subjectId,
        data.sectionName,
        data.createdBy
    ];

    // console.log(data); return;

    try {
        const result = await pool.query(`
            INSERT INTO sections (subject_id, name, created_by)
            VALUES ($1, $2, $3)
        `, newFormData);
    } catch (err) {
        throw err;
    }
}

async function createQuestions(data) {

    const newFormData = [
        data.sectionId,
        data.questionLvl,
        data.questionTitle.replace(/(^|[.]\s*)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase()),
        data.questionDesc.replace(/(^|[.]\s*)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase()),
        data.questionConstraint,
        data.inputFormat.replace(/(^|[.]\s*)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase()),
        data.outputFormat.replace(/(^|[.]\s*)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase()),
        data.timeLimit,
        data.memoryLimit,
        data.createdBy
    ];
    const testCases = data.testCases;

    const client = await pool.connect();

    try {

        await client.query("BEGIN");

        const result = await client.query(`
            INSERT INTO questions (section_id, level, title, description, constraints_text, input_format, output_format, time_limit_ms, memory_limit_kb, created_by)
            VALUES( $1, $2, $3, $4, $5, $6, $7, COALESCE($8, 2000), COALESCE($9, 262144), $10) returning id 
        `, newFormData);
        
        if (testCases.length > 0) {

            const questionId = result.rows[0].id;
            const values = [];
            const placeholder = [];

            testCases.forEach((testCase, index) => {
                const offset = index * 4;

                placeholder.push(`
                    ( $${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4})    
                `);

                values.push(
                    questionId,
                    testCase.input,
                    testCase.output,
                    data.createdBy
                );
            });

            await client.query(`
                INSERT INTO test_cases (question_id, input, output, created_by)
                VALUES ${placeholder.join(", ")};    
            `, values)
        }

        await client.query("COMMIT");

    } catch (err) {
        await client.query("ROLLBACK");
        throw err;

    } finally {
        client.release();
    }
}

export { getAdminDashboard, getSubjects, createSubjects, getSections, createSections, createQuestions };