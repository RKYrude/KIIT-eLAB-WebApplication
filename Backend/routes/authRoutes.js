import express from 'express';
import { loginOrRegisterUser } from '../services/UserServices.js';
import { generateToken, verifyToken } from '../services/jwtServices.js';

const router = express.Router();
const REDIRECT_URI = "http://localhost:3000/auth/google/callback";


router.get("/google", (req, res) => {
    const url = "https://accounts.google.com/o/oauth2/v2/auth?" +
        new URLSearchParams({
            client_id: process.env.GOOGLE_CLIENT_ID,
            redirect_uri: REDIRECT_URI,
            response_type: "code",
            scope: "openid email profile",
            access_type: "offline",
            prompt: "consent",
        });

    res.redirect(url);
});

router.get("/google/callback", async (req, res) => {

    if (!req.query.code) {
        return res.redirect(
            process.env.FRONTEND_URI + "/login?error=no_code"
        );
    }

    try {
        // 🟡 Exchange code → access token
        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                client_id: process.env.GOOGLE_CLIENT_ID,
                client_secret: process.env.GOOGLE_CLIENT_SECRET,
                code: req.query.code,
                grant_type: "authorization_code",
                redirect_uri: REDIRECT_URI,
            }),
        });

        const tokenData = await tokenRes.json();

        // 🔴 DEBUG: check token response
        if (!tokenData.access_token) {
            return res.json(tokenData);
        }

        // 🟢 Get user profile
        const userRes = await fetch(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            {
                headers: {
                    Authorization: `Bearer ${tokenData.access_token}`,
                },
            }
        );

        //user details
        const userData = await userRes.json();
        const email = userData.email;

        // Allow only KIIT accounts
        if (!email.endsWith("@kiit.ac.in")) {
            return res.redirect(
                process.env.FRONTEND_URI + "/login?error=invalid_email"
            );
        }

        // Decide role
        const localPart = email.split("@")[0];
        const role = /^\d+$/.test(localPart) ? "student" : "faculty";

        const userDataDB = await loginOrRegisterUser({ ...userData, role });
        const token = generateToken({ id: userDataDB.id, email: userDataDB.email, role: userDataDB.role })

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000

        });

        if (userDataDB.role === "admin") {
            return res.redirect(process.env.FRONTEND_URI + "/admin");
        } else if (userDataDB.role === "faculty") {
            return res.redirect(process.env.FRONTEND_URI);
        } else if (userDataDB.role === "student") {
            return res.redirect(process.env.FRONTEND_URI);
        }

        return res.redirect(process.env.FRONTEND_URI + "/login");

    } catch (err) {
        console.error("OAuth Error:", err);
        res.status(500).send("Auth failed");
    }
})

// Autheticator for Frontend
router.get("/me", (req, res) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Not authenticated"
        });
    }

    try {
        const decoded = verifyToken(token);
        res.json(decoded);

    } catch {
        res.status(401).json({
            message: "Invalid token"
        });
    }
});

export default router;