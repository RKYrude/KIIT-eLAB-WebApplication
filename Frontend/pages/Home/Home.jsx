import "./Home.scss"
import Navbar from "../../components/Navbar/Navbar"
import Greet from "../../components/Greet/Greet"
import CourseCard from "../../components/CourseCard/CourseCard"
import PQoverlay from "../../components/PQoverlay/PQoverlay"
import { useState } from "react"
import { useEffect } from "react"

export default function Home() {

    const [openOverlay, setOpenOverlay] = useState(false);
    const [overlayData, setOverlayData] = useState({});
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        async function loadCourses() {
            const res = await fetch("http://localhost:3000/subjects");
            const data = await res.json();
            setCourses(data);         
        }

        loadCourses();
    }, []);



    return (
        <>
            <Navbar />

            {openOverlay &&
                <PQoverlay
                    setOpenOverlay={setOpenOverlay}
                    overlayData={overlayData}
                />
            }

            <div className="bodyCont">
                <Greet />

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