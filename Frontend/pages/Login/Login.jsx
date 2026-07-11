import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import "./Login.scss"

export default function Login() {
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const error = searchParams.get('error')

        if (error === "no_code") {
            toast.error("Google login failed.");
        }

        if (error === "invalid_email") {
            toast.error("Please login using your KIIT email.");
        }

    }, []);


    return (
        <div className="loginPage">

            <section className="login-cont">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGLGN4qveqpHl07nxazXVhkflQBawUqIk4gg&s" alt="" />
                <h2>KIIT eLab</h2>
                <a href="http://localhost:3000/auth/google">
                    <button>Continue with KIIT Mail ID</button>
                </a>
            </section>
        </div>
    )
}