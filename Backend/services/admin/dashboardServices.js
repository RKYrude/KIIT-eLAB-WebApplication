import pool from "../../database.js";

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

export {getAdminDashboard};