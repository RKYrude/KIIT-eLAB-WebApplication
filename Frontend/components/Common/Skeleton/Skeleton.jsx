import "./Skeleton.scss"

export default function( {width, height, borderRadius="6px"} ){
    return (
        <div
            className="skeleton"
            style={{
                width,
                height,
                borderRadius,
            }}
        />
    );
}