import './config/env.js';
import express from 'express'
import pool from "./database.js"
import cors from "cors"
import authRoutes from "./routes/auth.js";

const app = express();
const port = 3000;

app.use(cors());


app.use("/auth", authRoutes);


app.get('/subjects', async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM subjects");
        res.json(result.rows);
        console.log(result.rows );
        
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
  console.log(`Server running at port ${port}`);

});


