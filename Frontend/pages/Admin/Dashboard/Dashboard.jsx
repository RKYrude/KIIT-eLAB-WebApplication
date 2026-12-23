import "./Dashboard.scss";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatCard from "../../../components/Admin/StatCard/StatCard"
import Greet from "../../../components/Common/Greet/Greet"
import Navbar from "../../../components/Common/Navbar/Navbar"
import QuickAction from "../../../components/Admin/QuickAction/ActionCard";
import AdminModal from "../../../components/Admin/AdminModal/AdminModal";
import SubjectForm from "../../../components/Admin/Forms/SubjectForm";
import SectionForm from "../../../components/Admin/Forms/SectionForm";
import QuestionForm from "../../../components/Admin/Forms/QuestionForm";
import FullPackageForm from "../../../components/Admin/Forms/FullPackageForm";
import { NavLink } from "react-router-dom";
import Sidebar from "../../../components/Common/Sidebar/Sidebar";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

export default function Dashboard() {
    const [modalType, setModalType] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({});

    async function loadStats() {
        try {
            const res = await fetch(BACKEND_URI + "/admin/stats", {
                credentials: "include"
            });

            const data = await res.json()

            if (!res.ok) throw new Error(data.message);

            setStats(data.result);

        } catch (err) {
            toast.error(err.message);
        }
    }

    useEffect(() => {

        loadStats()
        setLoading(false);

    }, []);



    return (
        <>
            <Navbar title="KIIT eLAB Admin">

                <NavLink
                    to={"/admin"}
                    className={({ isActive }) => (isActive ? "active-link" : "normal-link")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon lucide lucide-house-icon lucide-house"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                    Home
                </NavLink >

                <NavLink to={"/leaderboard"}>
                    <svg xmlns="http://www.w3.org/2000/svg" style={{ transform: "rotate(90deg)" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon lucide lucide-text-align-end-icon lucide-text-align-end"><path d="M21 5H3" /><path d="M21 12H9" /><path d="M21 19H7" /></svg>
                    Leaderboard
                </NavLink >

                <NavLink to={"/manage-content"}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-cog preview-icon"><path d="M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.98a2 2 0 0 1 1.69.9l.66 1.2A2 2 0 0 0 12 6h8a2 2 0 0 1 2 2v3.3" /><path d="m14.305 19.53.923-.382" /><path d="m15.228 16.852-.923-.383" /><path d="m16.852 15.228-.383-.923" /><path d="m16.852 20.772-.383.924" /><path d="m19.148 15.228.383-.923" /><path d="m19.53 21.696-.382-.924" /><path d="m20.772 16.852.924-.383" /><path d="m20.772 19.148.924.383" /><circle cx="18" cy="18" r="3" /></svg>
                    Manage content
                </NavLink >



            </Navbar>

            <Sidebar />

            <div className="bodyCont">
                <Greet
                    user={"Admin"}
                    tagline={"Manage your platform content and keep eLAB growing."}
                />

                <section className="stat-section">
                    <StatCard
                        heading={"Subjects"}
                        value={stats.total_subjects}
                        thisMonth={stats.subjects_this_month}
                        bgColor={"rgba(44, 180, 101, 0.136)"}
                        shColor={"rgba(44, 180, 101, 0.25)"}
                        loading={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2cb465" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open-icon lucide-book-open"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>
                    </StatCard>

                    <StatCard
                        heading={"Sections"}
                        value={stats.total_sections}
                        thisMonth={stats.sections_this_month}
                        bgColor={"rgba(48, 104, 197, 0.136)"}
                        shColor={"rgba(48, 104, 197, 0.25)"}
                        loading={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3068c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-icon lucide-folder"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>
                    </StatCard>

                    <StatCard
                        heading={"Questions"}
                        value={stats.total_questions}
                        thisMonth={stats.questions_this_month}
                        bgColor={"rgba(235, 152, 3, 0.136)"}
                        shColor={"rgba(235, 152, 3, 0.25)"}
                        loading={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#eb9803" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg>
                    </StatCard>

                    <StatCard
                        heading={"Test Cases"}
                        value={stats.total_test_cases}
                        thisMonth={stats.test_cases_this_month}
                        bgColor={"rgba(138, 70, 211, 0.136)"}
                        shColor={"rgba(138, 70, 211, 0.25)"}
                        loading={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a4fd3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical-icon lucide-flask-conical"><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M8.453 12h7" /><path d="M8.5 2h7" /></svg>
                    </StatCard>

                    <StatCard
                        heading={"Students"}
                        value={stats.total_users}
                        bgColor={"rgba(241, 98, 149, 0.136)"}
                        shColor={"rgba(241, 98, 149, 0.25)"}
                        loading={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f16295" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /></svg>
                    </StatCard>

                </section>

                <section className="quickActions-cont">
                    <div >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffc40a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap preview-icon"><path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" /></svg>
                        <h4>Quick Actions</h4>
                    </div>

                    <div className="butt-cont">

                        <div className="grad-left">l</div>

                        <QuickAction
                            title="Add Subject"
                            subtitle="Create new subject"
                            bgColor={"rgba(44, 180, 101, 0.136)"}
                            shColor={"rgba(44, 180, 101, 0.25)"}
                            openModal={() => setModalType("subject")}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2cb465" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-plus-icon lucide-square-plus"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M8 12h8" /><path d="M12 8v8" /></svg>

                        </QuickAction>

                        <QuickAction
                            title="Add Section"
                            subtitle="Create new section"
                            bgColor={"rgba(48, 104, 197, 0.136)"}
                            shColor={"rgba(48, 104, 197, 0.25)"}
                            openModal={() => setModalType("section")}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3068c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-plus-icon lucide-folder-plus"><path d="M12 10v6" /><path d="M9 13h6" /><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>
                        </QuickAction>

                        <QuickAction
                            title="Add Question"
                            subtitle="Create new question"
                            bgColor={"rgba(235, 152, 3, 0.136)"}
                            shColor={"rgba(235, 152, 3, 0.25)"}
                            openModal={() => setModalType("question")}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#eb9803" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"><path d="M 12 22 A 10 10 0 1 1 22 12" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /><path d="M17.5 20h5" /><path d="M20 17.5v5" /></svg>
                        </QuickAction>

                        {/* <QuickAction
                            title="Add Test Case"
                            subtitle="Create new test case"
                            bgColor={"rgba(138, 70, 211, 0.136)"}
                            shColor={"rgba(138, 70, 211, 0.25)"}
                            openModal={() => setModalType("testCase")}
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a4fd3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical-icon lucide-flask-conical"><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M8.453 12h7" /><path d="M8.5 2h7" /><path d="M12 14.5v5" /><path d="M9.5 17h5" /></svg>
                        </QuickAction> */}

                        <QuickAction
                            title="Create Package"
                            subtitle="Create subject, sections, questions"
                            // bgColor={"rgba(44, 180, 101, 0.136)"}
                            // shColor={"rgba(44, 180, 101, 0.25)"}
                            bgColor={"rgba(232, 119, 240, 0.136)"}
                            shColor={"rgba(232, 119, 240, 0.25)"}
                            openModal={() => setModalType("fullPackage")}
                        >
                            {/* <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2cb465" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-workflow preview-icon"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg> */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e877f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package-plus preview-icon"><path d="M12 22V12" /><path d="M16 17h6" /><path d="M19 14v6" /><path d="M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" /><path d="M3.29 7 12 12l8.71-5" /><path d="m7.5 4.27 8.997 5.148" /></svg>
                        </QuickAction>

                        <QuickAction
                            title="Import Questions"
                            subtitle="Bulk import questions"
                            bgColor={"rgba(241, 98, 149, 0.136)"}
                            shColor={"rgba(241, 98, 149, 0.25)"}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f16295" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-upload-icon lucide-cloud-upload"><path d="M12 13v8" /><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="m8 17 4-4 4 4" /></svg>
                        </QuickAction>

                        <div className="grad-right">r</div>
                    </div>
                </section>

                <section className="activity-overview-cont">
                    <aside className="activity-cont">
                        <div className="activity-top">
                            <h4>Recent Activity</h4>
                            <button>View all</button>
                        </div>

                        <div>

                        </div>
                    </aside>

                    <aside className="overview-cont">

                    </aside>
                </section>


                {modalType === "subject" ?
                    <AdminModal
                        logoBg="rgba(44, 180, 101, 0.136)"
                        logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2cb465" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open-icon lucide-book-open"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>}
                        title={"Add New Subject"}
                        description={"Enter the details below to create a new subject"}
                        submitBtnText={"Save"}
                        onClose={() => setModalType(null)}
                        formId={"subjectForm"}
                    >
                        <SubjectForm
                            formId={"subjectForm"}
                            onSuccess={() => {
                                setModalType(null);
                                loadStats();
                            }}
                        />
                    </AdminModal> : null
                }

                {modalType === "section" ?
                    <AdminModal
                        logoBg="rgba(48, 104, 197, 0.136)"
                        logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3068c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-icon lucide-folder"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>}
                        title={"Add New Section"}
                        description={"Enter the details below to create a new section"}
                        submitBtnText={"Save"}
                        onClose={() => setModalType(null)}
                        formId={"sectionForm"}
                    >
                        <SectionForm
                            formId={"sectionForm"}
                            onSuccess={() => {
                                setModalType(null);
                                loadStats();
                            }}
                        />
                    </AdminModal> : null
                }

                {modalType === "question" ?
                    <AdminModal
                        logoBg="rgba(235, 152, 3, 0.136)"
                        logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#eb9803" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg>}
                        title={"Add New Question"}
                        description={"Enter the details below to create a new question"}
                        submitBtnText={"Save"}
                        onClose={() => setModalType(null)}
                        formId={"questionForm"}
                    >
                        <QuestionForm
                            formId={"questionForm"}
                            onSuccess={() => {
                                setModalType(null);
                                loadStats();
                            }}
                        />
                    </AdminModal> : null
                }

                {/* {modalType == "testCase" ?
                    <AdminModal
                        logoBg="rgba(138, 70, 211, 0.136)"
                        logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a4fd3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical-icon lucide-flask-conical"><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M8.453 12h7" /><path d="M8.5 2h7" /></svg>}
                        title={"Add New Test Cases"}
                        description={"Enter the details below to create a new test cases"}
                        submitBtnText={"Save"}
                        onClose={() => setModalType(null)}
                        formId={"testCaseForm"}
                    >
                        <TestCaseForm
                            formId={"testCaseForm"}
                            onSuccess={() => {
                                setModalType(null);
                                loadStats();
                            }}
                        />
                    </AdminModal> : null
                }*/}

                {modalType === "fullPackage" ?
                    <AdminModal
                        // logoBg="rgba(44, 180, 101, 0.136)"
                        logoBg="rgba(232, 119, 240, 0.136)"
                        // logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2cb465" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-workflow preview-icon"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg>}
                        logo={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e877f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package preview-icon"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" /><path d="m7.5 4.27 9 5.15" /></svg>}
                        title={"Add Full Subject Package"}
                        description={"Enter the details below to create new subject, sections, questions"}
                        submitBtnText={"Save"}
                        onClose={() => setModalType(null)}
                        formId={"fullPackageForm"}
                    >
                        <FullPackageForm
                            formId={"fullPackageForm"}
                            onSuccess={() => {
                                setModalType(null);
                                loadStats();
                            }}
                        />
                    </AdminModal> : null
                }

            </div>
        </>
    )
}