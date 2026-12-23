import "./StatCard.scss";
import { cloneElement } from "react";
import "../../Common/Skeleton/Skeleton"
import Skeleton from "../../Common/Skeleton/Skeleton";

export default function StatCard({ heading, value, thisMonth, bgColor, shColor, loading, children }) {

    const styledIcon = cloneElement(children, {
        style: {
            background: bgColor,
            boxShadow: `0 0 0 1px ${shColor}`,
            ...children.props.style // preserve any existing styles
        }
    });

    return (

        <div className="StatCard">
            <div className="div1">
                {styledIcon}
            </div>
            <div className="div2">{heading}</div>
            <div className="div3">
                {loading ? (
                    <Skeleton width="90px" height="27px" />

                ) : (
                    value
                )}
            </div>
            <div className="div4">
                {loading ? (
                    <Skeleton width="110px" height="16px" />
                ) : (
                    thisMonth>0 && `+${thisMonth} this month`
                )}
            </div>
        </div>
    )
}   