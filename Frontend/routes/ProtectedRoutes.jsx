import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

function ProtectedRoute({ children, allowedRoles }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await fetch(BACKEND_URI + "/auth/me", {
                    credentials: "include",
                });

                if (!res.ok) {
                    setUser(null);
                    return;
                }

                const data = await res.json();
                setUser(data);
            } catch (err) {
                console.error(err);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkAuth();
    }, []);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (user === null) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        const homeRoutes = {
            student: "/",
            faculty: "/login", // Change to "/faculty" later
            admin: "/admin",
        };

        return (
            <Navigate
                to={homeRoutes[user.role] || "/login"}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;