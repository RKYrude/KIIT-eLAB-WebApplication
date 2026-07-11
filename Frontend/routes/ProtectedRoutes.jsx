import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

function ProtectedRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);
    // const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(BACKEND_URI + "/auth/me", {
            credentials: "include"
        })
            .then(async (res) => {
                if (!res.ok) {
                    setAuthenticated(false);
                    return;
                }

                // const data = await res.json();
                // console.log(data);

                // setUser(data);
                setAuthenticated(true);
                
            
            })
            .catch(() => {
                setAuthenticated(false);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [])

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;