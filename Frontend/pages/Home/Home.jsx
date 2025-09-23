import "./Home.scss"
import Navbar from "../../components/Navbar/Navbar"
import Greet from "../../components/Greet/Greet"
import CourseCard from "../../components/CourseCard/CourseCard."

export default function Home() {

    const courses = [
        "C Programming", "JavaScript", "Python", "React",
        "Node.js", "Java", "C++", "HTML & CSS",
        "SQL", "Data Structures using C"
    ];

    const getRandomLevel = () => Math.floor(Math.random() * 101); // 0–100


    return (
        <>
            <Navbar />
            <div className="bodyCont">

                <Greet />
                <section className="courseCatalog">
                    <h1>Your courses</h1>

                    <div className="courses">

                        {courses.map((course, i) => (
                            <CourseCard
                                key={i}
                                c_Name={course}
                                logo={"images/cLogo.png"}
                                lvl1={getRandomLevel()}
                                lvl2={getRandomLevel()}
                                lvl3={getRandomLevel()}
                            />
                        ))}
                    </div>

                </section>
            </div>
        </>
    )
}