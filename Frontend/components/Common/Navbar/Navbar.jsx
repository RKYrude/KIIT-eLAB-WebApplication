import "./Navbar.scss"
import { useContext } from "react";
import { ThemeContext } from "../../../src/context/ThemeContext";

export default function Navbar({title, children}) {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header>
            <div className="leftCont">
                <img src="images/KIITlogo.png" alt="KIIT Logo" />

                <h3>{ title }</h3>

                <section className="allLinks">
                    {children}
                </section>
            </div>

            <div className="rightCont">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" className="nav-icon bi bi-bell" viewBox="0 0 16 16">
                    <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6" />
                </svg>

                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon lucide lucide-circle-user-round-icon lucide-circle-user-round">
                    <path d="M18 20a6 6 0 0 0-12 0" />
                    <circle cx="12" cy="10" r="4" />
                    <circle cx="12" cy="12" r="10" />
                </svg>

                <button onClick={toggleTheme}>
                    Toggle Theme
                </button>
            </div>
        </header>
    )
}

