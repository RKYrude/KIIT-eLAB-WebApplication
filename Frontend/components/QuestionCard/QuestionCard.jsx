import "./QuestionCard.scss"
import { useNavigate } from 'react-router-dom';


export default function QuestionCard({title}) {
    
    const navigate = useNavigate();

    const handleClick = (num) => {   
        // console.log(num);
         
        navigate(`/compiler/`);
    }

    return (
        <div className="questionCard-cont">
            <h3>{title}</h3>

            <section className="Q-level">

                <p>30 questions</p>

                <p>Beginner</p>
                <section>
                    {Array.from({ length: 10 }).map((_, i) => (
                        <button key={i} onClick={() => handleClick(1 + (i + 1) / 100)}>
                            {i + 1}
                        </button>
                    ))}
                </section>

                <p>Intermediate</p>
                <section>
                    {Array.from({ length: 10 }).map((_, i) => (
                        <button key={i} onClick={() => handleClick(2 + (i + 1) / 100)}>
                            {i + 1}
                        </button>
                    ))}
                </section>

                <p>Advanced</p>
                <section>
                    {Array.from({ length: 10 }).map((_, i) => (
                        <button key={i} onClick={() => handleClick(3 + (i + 1) / 100)}>
                            {i + 1}
                        </button>
                    ))}
                </section>


            </section>
        </div>
    )
}