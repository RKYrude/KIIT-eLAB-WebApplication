import "./ImagePreview.scss";
import { useEffect } from "react";

export default function ImagePreview({ url, imageError, setImageError }) {


    useEffect(() => {
        setImageError(false);
    }, [url]);

    return (
        <>


            <div className="imagePreview">

                {!url ? (

                    // Placeholder SVG
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image-icon lucide-image"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>

                ) : imageError ? (

                    // Image Not Found SVG
                    <img src="./images/errLoadingImg.png" alt="" />

                ) : (

                    <img src={url} onError={() => setImageError(true)} alt="Subject Logo" />
                )}

                <aside>
                    {imageError ?
                        <>
                            <h5 style={{color: "red"}}>Unable to load image</h5>
                            <p style={{color: "red"}}>Please enter a valid image URL</p>
                        </>
                        :
                        <>
                            <h5>Logo Preview</h5>
                            <p>Enter a URL above to see preview here</p>
                        </>
                    }
                </aside>
            </div>
        </>
    )
}