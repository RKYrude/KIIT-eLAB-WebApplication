import "./ActionCard.scss"

export default function QuickAction({ title, subtitle, bgColor, shColor, openModal, children }) {
    return (

        <div className="QuickActions"
            style={{
                background: bgColor,
                boxShadow: `0 0 0 1px ${shColor}`,
            }}
            onClick={openModal}
        >
            <div className="icon">
                {children}
            </div>

            <div className="content">
                <h5>{title}</h5>
                <p>{subtitle}</p>
            </div>
        </div>

    )
}