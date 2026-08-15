import pool from "../database.js";

async function loginOrRegisterUser(userData) { //used in authRoutes.js

    const email = userData.email;
    let result = await pool.query("select * from users where email = $1", [email]);

    if (result.rowCount == 0) {        
        result = await pool.query("insert into users (email, name, role) values($1, $2, $3) returning id", [email, userData.name, userData.role]);
        
    }else{
        console.log("user exists. show enrolled subjects");
    }
    
    // return result.rows[0].id;
    return {
        id: result.rows[0].id,
        email: result.rows[0].email,
        role: result.rows[0].role
    }
}

async function getUserSubjects() {
    const result = await pool.query("SELECT * FROM subjects ");//! change to user specific subjects

    console.log(result.rows);

    return result.rows;
}

export { loginOrRegisterUser, getUserSubjects };


// id: '102543936228855587935',
// email: '2570212@kiit.ac.in',
// verified_email: true,
// name: 'SOURASHISH DAS',
// given_name: 'SOURASHISH',
// family_name: 'DAS',
// picture: 'https://lh3.googleusercontent.com/a/ACg8ocIoZoHnBOZqrhFt2olJpU0TD1a9NLcw-LudYHLCh2ov_ayPRg=s96-c',
// hd: 'kiit.ac.in',
// role: 'student'