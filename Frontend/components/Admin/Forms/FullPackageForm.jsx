import { useState } from "react";
import FormField from "../FormField/FormField";
import ImagePreview from "../ImagePreview/ImagePreview";
import toast from 'react-hot-toast';
import TestCaseField from "../TestCaseField/TestCaseField";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

export default function FullPackageForm({ formId, setSubmitting, onSuccess }) {

    const [imageError, setImageError] = useState(false);

    const questionLevelOptions = [
        { id: "Beginner", name: "Beginner" },
        { id: "Intermediate", name: "Intermediate" },
        { id: "Advanced", name: "Advanced" },
    ];

    const [formData, setFormData] = useState({
        subjectName: "",
        subjectLogo: "",

        sectionName: "",

        questionLvl: "",
        questionTitle: "",//input fields need value "" instead of null else gives warning
        questionDesc: "", 
        questionConstraint: "",
        inputFormat: "",
        outputFormat: "",

        testCases: [{ input: "", output: "" }], 

        timeLimit: "2000",   //Default value is set in database
        memoryLimit: "262144",  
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

        const requiredFields = [
            "subjectName",
            "subjectLogo",

            "sectionName",
            
            "questionLvl",
            "questionTitle",
            "questionDesc",
            "questionConstraint",
            "inputFormat",
            "outputFormat",
        ];

        const constraintRegex = /(?:<=|>=|<|>)/;
        
        const hasInvalidField = requiredFields.some(field => {
            const value = formData[field];

            return value === null ||
                (typeof value === "string" && value.trim() === "");
        });

        const isValidConstraint =
            typeof formData.questionConstraint === "string" &&
            formData.questionConstraint.trim() !== "" &&
            constraintRegex.test(formData.questionConstraint)
        ;
        
        const hasInvalidTestCase = formData.testCases.some(testCase => {
            
            return (
                testCase.input.trim() === "" ||
                testCase.output.trim() === ""
            )
        });

        if (imageError || hasInvalidField) {
            toast.error("invalid or empty input.")
            return;
        }

        if (!isValidConstraint) {
            toast.error("Invalid constraint.");
            return;
        }

        if (hasInvalidTestCase) {
            toast.error("Empty Test Case.");
            return;
        }


        // console.log(formData); return;


        const toastId = toast.loading("Creating subject package!");
        setSubmitting(true);

        try {
            const res = await fetch(BACKEND_URI + "/admin/subject-packages", {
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

            {/* subject Form fields */}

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

            {/* section Form fields */}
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

            {/* question Form fields */}

            <FormField
                type={"select"}
                name={"questionLvl"}
                label={"Question Level"}
                mandatory={true}
                placeholder={"Select Level"}
                options={questionLevelOptions}
                handleChange={handleChange}
                description={"Select from available levels"}
                droptTitle={"levels"}
            />
            <FormField
                type={"text"}
                name={"questionTitle"}
                label={"Question Title"}
                placeholder={"e.g. Find factorial of a number using Recursion"}
                value={formData.questionTitle}
                description={"Enter a title for the question"}
                mandatory={true}
                handleChange={handleChange}
            />
            <FormField
                type={"textarea"}
                name={"questionDesc"}
                label={"Description"}
                placeholder={"e.g. Write a program to find the factorial of a given number using Recursion. The program should repeatedly call the same function with a smaller value until it reach "}
                value={formData.questionDesc}
                description={"Enter a detailed description for the question"}
                rows={"7"}
                cols={"10"}
                mandatory={true}
                handleChange={handleChange}
            />
            <FormField
                type={"text"}
                name={"questionConstraint"}
                label={"Constraint"}
                placeholder={"e.g. 1 <= n <= 30 , size < 30"}
                value={formData.questionConstraint}
                description={"Enter comma seperated constraints"}
                mandatory={true}
                handleChange={handleChange}
            />
            <FormField
                type={"text"}
                name={"inputFormat"}
                label={"Input Format"}
                placeholder={"e.g. The input contains a single integer n."}
                value={formData.inputFormat}
                description={"Enter a input format for the question"}
                mandatory={true}
                handleChange={handleChange}
            />
            <FormField
                type={"text"}
                name={"outputFormat"}
                label={"Output Format"}
                placeholder={"e.g. Print the factorial of n."}
                value={formData.outputFormat}
                description={"Enter a output format for the question"}
                mandatory={true}
                handleChange={handleChange}
            />
            <TestCaseField
                name={"testCases"}
                label={"Test Case"}
                placeholders={["Input (stdin)", "Expected Output"]}
                values={formData.testCases}
                mandatory={true}
                handleChange={handleChange}
            />
            <FormField
                type={"number"}
                name={"timeLimit"}
                label={"Time Limit (ms)"}
                placeholder={"Default 2000"}
                value={formData.timeLimit}
                description={"Enter a time limit for the question"}
                handleChange={handleChange}
            />
            <FormField
                type={"number"}
                name={"memoryLimit"}
                label={"Memory Limit (kb)"}
                placeholder={"Default 262144"}
                value={formData.memoryLimit}
                description={"Enter a memory limit for the question"}
                handleChange={handleChange}
            />

        </form>
    )

}