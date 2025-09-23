import "./Navbar.scss"

export default function Navbar() {
    return (
        <header>
            <div className="leftCont">
                <img src="data:image/png;base64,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" alt="KIIT Logo" />

                <h3>KIIT eLAB</h3>

                <section className="aLilnks">
                    <a href="/">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house-icon lucide-house">
                            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                            <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        </svg>
                        Home
                    </a>
                    <a href="/leaderboard">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-text-align-end-icon lucide-text-align-end">
                            <path d="M21 5H3" /><path d="M21 12H9" /><path d="M21 19H7" />
                        </svg>
                        Leaderboard
                    </a>
                </section>
            </div>

            <div className="rightCont">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="blackk" className="bi bi-bell" viewBox="0 0 16 16">
                    <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6" />
                </svg>

                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-user-round-icon lucide-circle-user-round">
                    <path d="M18 20a6 6 0 0 0-12 0" />
                    <circle cx="12" cy="10" r="4" />
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </div>
        </header>
    )
}

