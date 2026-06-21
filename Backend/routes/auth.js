import express from 'express';

const router = express.Router();
const REDIRECT_URI = "http://localhost:3000/auth/google/callback";


router.get("/google", (req, res) => {
    // console.log("CLIENT_ID", CLIENT_ID);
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
        return res.send("❌ No code received from Google");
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

        const userData = await userRes.json();

        // 🧪 TEMP: Show user data
        res.json(userData);

    } catch (err) {
        console.error("OAuth Error:", err);
        res.status(500).send("Auth failed");
    }
})

export default router;




// http://localhost:3000/auth/google/callback