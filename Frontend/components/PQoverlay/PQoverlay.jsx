import './PQoverlay.scss'
import QuestionCard from '../QuestionCard/QuestionCard'

export default function PQoverlay({ setOpenOverlay, overlayData }) {

    function handleCardClick() {
        setOpenOverlay(false);
    }

    return (
        <div className="PQoverlayWrapper" onClick={handleCardClick}>
            <h1>Practice Questions</h1>

            <section className='questionCont'>
                {
                    overlayData.map((section, i) => (
                        <QuestionCard
                            key={i}
                            title={section.name}

                        />
                    ))
                }
            </section>
        </div>
    )
}