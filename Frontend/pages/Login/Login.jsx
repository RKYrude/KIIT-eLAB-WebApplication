import "./Login.scss"

export default function Login() {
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