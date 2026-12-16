import pool from '../../database.js';


async function createQuestions(data, client = null) {

    const isOwnClient = client === null;

    if (isOwnClient) {
        client = await pool.connect();
    }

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

    try {

        if (isOwnClient) {
            await client.query("BEGIN");
        }

        const result = await client.query(`
            INSERT INTO questions (
                section_id, level, title, description,
                constraints_text, input_format, output_format,
                time_limit_ms, memory_limit_kb, created_by
            )
            VALUES (
                $1, $2, $3, $4, $5, $6, $7,
                COALESCE($8, 2000), COALESCE($9, 262144), $10
            )
            RETURNING id
        `, newFormData);

        const questionId = result.rows[0].id;

        if (testCases.length > 0) {

            const values = [];
            const placeholder = [];

            testCases.forEach((testCase, index) => {
                const offset = index * 4;

                placeholder.push(
                    `($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4})`
                );

                values.push(
                    questionId,
                    testCase.input,
                    testCase.output,
                    data.createdBy
                );
            });

            await client.query(`
                INSERT INTO test_cases (question_id, input, output, created_by)
                VALUES ${placeholder.join(", ")}
            `, values);
        }

        if (isOwnClient) {
            await client.query("COMMIT");
        }

        return { id: questionId };

    } catch (err) {

        if (isOwnClient) {
            await client.query("ROLLBACK");
        }

        throw err;

    } finally {

        if (isOwnClient) {
            client.release();
        }

    }
}

export { createQuestions };