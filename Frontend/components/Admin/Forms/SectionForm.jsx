import { useState, useEffect } from "react";
import FormField from "../FormField/FormField";
import toast from "react-hot-toast";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

export default function SectionForm({ formId, setSubmitting /*this is from admin modal clone */, onSuccess }) {

    const [subOptions, setSubOptions] = useState([]);
    const [loadingSub, setLoadingSub] = useState(true);
    const [formData, setFormData] = useState({
        subjectId: '',
        sectionName: '',
    });

    function handleChange(e) {
        const { name, value } = e.target;

        console.log(name);
        console.log(value);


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

        if (hasInvalidField) {
            toast.error("invalid or empty input.")
            return;
        }

        const toastId = toast.loading("Creating new section!");
        setSubmitting(true);

        // console.log(formData); return;

        try {

            const res = await fetch(BACKEND_URI + "/admin/sections", {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                credentials: "include",
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            toast.success(data.message, { id: toastId });
            onSuccess();
        } catch (err) {
            toast.error(err.message, { id: toastId });
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    }

    async function getSubjectOptions() {
        try {
            const res = await fetch(BACKEND_URI + "/admin/subjects", {
                credentials: "include"
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            setSubOptions(data.subjects);

        } catch (err) {
            toast.error(err.message)
        }
    }

    useEffect(() => {
        getSubjectOptions();

        setTimeout(() => { //!
            setLoadingSub(false);
        }, 2000);

    }, []);

    return (
        <form id={formId} onSubmit={handleSubmit}>
            <FormField
                type={"select"}
                name={"subjectId"}
                label={"Subject Name"}
                mandatory={true}
                placeholder={"Select a subject"}
                loading={loadingSub}
                loadingTxt={"Loading Subjects"}
                options={subOptions}
                formDataKey={"subjectId"}
                handleChange={handleChange}
                description={"Select from available subjects"}
                droptTitle={"Available Subjects"}
            />
            <FormField
                name={"sectionName"}
                label={"Section Name"}
                placeholder={"e.g. Arrays & Loops"}
                value={formData.sectionName}
                description={"Enter a name for the section"}
                mandatory={true}
                type={"text"}
                handleChange={handleChange}
            />
        </form>
    )
}