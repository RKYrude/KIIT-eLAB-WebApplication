import { useState } from "react";
import FormField from "../FormField/FormField";
import ImagePreview from "../ImagePreview/ImagePreview";
import toast from 'react-hot-toast';

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;


export default function SubjectForm({ formId, setSubmitting /*this is from admin modal clone */, onSuccess }) {

    const [imageError, setImageError] = useState(false);

    const [formData, setFormData] = useState({
        subjectName: '',
        subjectLogo: '',
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const hasInvalidField = Object.values(formData).some(
            value => value === null || (typeof value === "string" && value.trim() === "")
        );

        if (imageError || hasInvalidField){
            toast.error("invalid or empty input.")
            return;
        } null
null


        const toastId = toast.loading("Creating new subject!");
        setSubmitting(true);

        try {
            const res = await fetch(BACKEND_URI + "/admin/subjects", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "include",

                body: JSON.stringify(formData)
            });

            const data = await res.json();

            console.log(data);


            if (!res.ok) {
                throw new Error(data.message);
            }

            toast.success(data.message, { id: toastId });
            onSuccess();

        } catch (err) {
            toast.error(err.message, { id: toastId });
            console.error(err);
        }
        finally {
            setSubmitting(false);
        }
    }

    return (
        <form id={formId} onSubmit={handleSubmit}>
            <FormField
                name={"subjectName"}
                label={"Subject Name"}
                mandatory={true}
                placeholder={"e.g. Python"}
                value={formData.subjectName}
                handleChange={handleChange}
                description={"Enter a unique name for the subject"}
            />
            <FormField
                name={"subjectLogo"}
                label={"Logo URL"}
                placeholder={"https://example.com/logo.png"}
                value={formData.subjectLogo}
                description={"Enter a direct URL to the subject logo"}
                mandatory={true}
                type={"url"}
                handleChange={handleChange}
            />
            <ImagePreview
                url={formData.subjectLogo}
                imageError={imageError}
                setImageError={setImageError}
            />
        </form>
    )
}