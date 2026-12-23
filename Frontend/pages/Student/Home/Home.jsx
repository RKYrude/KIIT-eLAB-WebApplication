import "./Home.scss"
import Navbar from "../../../components/Common/Navbar/Navbar.jsx"
import Greet from "../../../components/Common/Greet/Greet.jsx"
import CourseCard from "../../../components/Student/CourseCard/CourseCard"
import PQoverlay from "../../../components/Student/PQoverlay/PQoverlay"
import { useState } from "react"
import { useEffect } from "react"
import { NavLink } from "react-router-dom"

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;
import loadCourses from "../../../services/subjectServices.js"


export default function Home() {

    const [openOverlay, setOpenOverlay] = useState(false);
    const [overlayData, setOverlayData] = useState({});
    const [courses, setCourses] = useState([]);



    useEffect(() => {
        setCourses(loadCourses());
    }, []);



    return (
        <>
            <Navbar title="KIIT eLAB">
                <a href="/">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon lucide lucide-house-icon lucide-house">
                        <path style={{ color: "red" }} d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                        <path style={{ color: "red" }} d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                    Home
                </a>

                <a href="/leaderboard">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon lucide lucide-text-align-end-icon lucide-text-align-end">
                        <path d="M21 5H3" /><path d="M21 12H9" /><path d="M21 19H7" />
                    </svg>
                    Leaderboard
                </a>
            </Navbar>


            {openOverlay &&
                <PQoverlay
                    setOpenOverlay={setOpenOverlay}
                    overlayData={overlayData}
                />
            }

            <div className="bodyCont">
                <Greet
                    user={"KIITian"}
                    tagline={"Ready to crack some problems today?"}
                />

                <section className="courseCatalog">
                    <h1>Your Subjects</h1>

                    <div className="courses">

                        {courses.length ?
                            courses.map((course, i) => (
                                <CourseCard
                                    key={i}
                                    id={course.id}
                                    c_Name={course.name}
                                    logo={course.logo_url}
                                    lvl1={course.beginner_completed}
                                    lvl2={course.intermediate_completed}
                                    lvl3={course.advanced_completed}
                                    setOpenOverlay={setOpenOverlay}
                                    setOverlayData={setOverlayData}
                                />
                            ))
                            :
                            <h1>Not enrolled in any courses</h1>
                        }
                    </div>

                </section>

                <a href="http://localhost:5173/login">
                    <button>Login page</button>
                </a>
            </div>
        </>
    )
}