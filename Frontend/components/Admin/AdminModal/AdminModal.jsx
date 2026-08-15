import "./AdminModal.scss";
import { useState, cloneElement } from "react";

export default function AdminModal({ logoBg, logo, title, description,  onClose, formId, submitBtnText, children }) {

    const [submitting, setSubmitting] = useState(false)

    return (
        <div className="adminModal-overlay"
            onClick={onClose}
        >
            <div className="adminModal-cont"
                onClick={(e)=>e.stopPropagation()}
            >
                <section>
                    <div style={{backgroundColor: logoBg}}>
                        {logo}
                    </div>

                    <div>
                        <h4>{title}</h4>
                        <p>{description}</p>
                    </div>

                </section>

                <section>
                    {cloneElement(children, {setSubmitting})}
                </section>

                <section>
                    <button onClick={onClose}>Close</button>
                    <button form={formId} disabled={submitting} type="submit">{submitBtnText}</button>
                </section>
            </div>
        </div>
    )
}