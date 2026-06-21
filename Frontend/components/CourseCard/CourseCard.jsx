import "./CourseCard.scss"
import Tooltip from '@mui/material/Tooltip';
import Fade from '@mui/material/Fade';
import { useState } from "react";


export default function CourseCard({ id, c_Name, logo, lvl1, lvl2, lvl3, setOpenOverlay, setOverlayData }) {

    const [loading, setLoading] = useState(false);

    const TooltipConfigWrapper = ({ content, children }) => (
        <Tooltip
            arrow
            followCursor
            title={content}
            placement="top"
            slots={{ transition: Fade }}
            slotProps={{ transition: { timeout: 300 } }}
        >
            {children}
        </Tooltip>
    );

    async function handleCardClick() {
        
        setLoading(true);
        
        const res = await fetch(`http://localhost:3000/sections/${id}`);
        const data = await res.json();
        await setOverlayData(data);        
        
        setOpenOverlay(true);
        setLoading(false);
        
    }

    return (
        <div className={`card ${loading ? "disabled" : ""}`} onClick={handleCardClick}>
            <div className="nameLogoCont">
                <h3>{c_Name}</h3>
                <img src={logo} alt="logo" />
            </div>

            <section className="progress">
                <TooltipConfigWrapper content={'LVL 1: ' + (lvl1 / 100) * 100 + ' / 100'}>
                    <div className="progress__level">
                        <div className="lvlData-cont">
                            <p>Beginner</p>
                            <p>{lvl1}%</p>
                        </div>
                        <div className="progress">
                            <div className="progress__bar" style={{ width: `${lvl1}%` }}></div>
                        </div>
                    </div>
                </TooltipConfigWrapper>

                <TooltipConfigWrapper content={'LVL 2: ' + (lvl2 / 100) * 100 + ' / 100'}>
                    <div className="progress__level">
                        <div className="lvlData-cont">
                            <p>Intermediate</p>
                            <p>{lvl2}%</p>
                        </div>

                        <div className="progress">
                            <div className="progress__bar" style={{ width: `${lvl2}%` }}></div>
                        </div>
                    </div>
                </TooltipConfigWrapper>

                <TooltipConfigWrapper content={'LVL 3: ' + (lvl3 / 100) * 100 + ' / 100'}>
                    <div className="progress__level">
                        <div className="lvlData-cont">
                            <p>Advanced</p>
                            <p>{lvl3}%</p>
                        </div>

                        <div className="progress">
                            <div className="progress__bar" style={{ width: `${lvl3}%` }}></div>
                        </div>
                    </div>
                </TooltipConfigWrapper>

            </section>

            <button disabled={loading}>
                {loading ?
                    <div className="loader"></div>
                    : "Continue Practicing"
                }

            </button>
        </div>
    )
}