import { useState, useEffect } from "react";
import FormField from "../FormField/FormField";
import TestCaseField from "../TestCaseField/TestCaseField";
import toast from "react-hot-toast";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

export default function SectionForm({ formId, setSubmitting /*this is from admin modal clone */, onSuccess }) {

    const [subOptions, setSubOptions] = useState([]);
    const [secOptions, setSecOptions] = useState([]);
    const questionLevelOptions = [
        { id: "Beginner", name: "Beginner" },
        { id: "Intermediate", name: "Intermediate" },
        { id: "Advanced", name: "Advanced" },
    ];
    const [loadingSub, setLoadingSub] = useState(true);
    const [loadingSec, setLoadingSec] = useState(true);
    const [formData, setFormData] = useState({
        subjectId: null,
        sectionId: null,
        questionLvl: null,

        questionTitle: "",//input fields need value "" instead of null else gives warning
        questionDesc: "", //input fields need value "" instead of null else gives warning
        questionConstraint: "",
        inputFormat: "",
        outputFormat: "",

        testCases: [{ input: "", output: "" }], //array of cases object

        timeLimit: "2000",   //Default value is set in database
        memoryLimit: "262144",  // Default value is set in database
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

        console.log(formData);

        const payload = {
            ...formData,
            timeLimit: formData.timeLimit === "" ? null : formData.timeLimit,
            memoryLimit: formData.memoryLimit === "" ? null : formData.memoryLimit,
        }

        const constraintRegex = /(?:<=|>=|<|>)/;

        const isValidConstraint =
            typeof formData.questionConstraint === "string" &&
            formData.questionConstraint.trim() !== "" &&
            constraintRegex.test(formData.questionConstraint)
        ;

        const hasInvalidTestCase = formData.testCases.some(testCase => {
            return (
                testCase.input.trim() === '' ||
                testCase.output.trim() === ''
            )
        })

        const requiredFields = [
            "subjectId",
            "sectionId",
            "questionLvl",
            "questionTitle",
            "questionDesc",
            "questionConstraint",
            "inputFormat",
            "outputFormat"
        ];

        const hasInvalidField = requiredFields.some(field => {
            const value = formData[field];

            return value === null ||
                (typeof value === "string" && value.trim() === "");
        });

        if (hasInvalidField) {
            toast.error("Invalid or empty input.");
            return;
        }

        if (!isValidConstraint) {
            toast.error("Invalid constraint.");
            return;
        }

        if (hasInvalidTestCase){
            toast.error("Empty Test Case.");
            return;
        }

        console.log(payload);

        const toastId = toast.loading("Creating new section!");
        setSubmitting(true);

        try {

            const res = await fetch(BACKEND_URI + "/admin/questions", {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                credentials: "include",
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            toast.success(data.message, { id: toastId });
            // onSuccess();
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

    async function getSectionOptions(subId) {
        setLoadingSec(true);

        try {
            const res = await fetch(BACKEND_URI + `/admin/subjects/${subId}/sections`, {
                credentials: "include"
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            setSecOptions(data.sections);

        } catch (err) {
            toast.error(err.message)
        }
    }

    useEffect(() => {
        getSubjectOptions();

        setTimeout(() => { //!
            setLoadingSub(false);
        }, 1000);

    }, []);

    useEffect(() => {
        if (formData.subjectId === null) return;

        getSectionOptions(formData.subjectId);

        setTimeout(() => { //!
            setLoadingSec(false);
        }, 1000);

    }, [formData.subjectId]);

    return (
        <form id={formId} onSubmit={handleSubmit}>
            <FormField
                type={"select"}
                name={"subjectId"}
                label={"Subject Name"}
                mandatory={true}
                placeholder={"Select a subject"}
                options={subOptions}
                handleChange={handleChange}
                description={"Select from available subjects"}
                loading={loadingSub}
                loadingTxt={"Loading Available Subjects"}
                droptTitle={"Available Subjects"}
            />
            <FormField
                type={"select"}
                name={"sectionId"}
                label={"Section Name"}
                mandatory={true}
                placeholder={"Select a section"}
                options={secOptions}
                handleChange={handleChange}
                description={"Select from available sections"}
                loading={loadingSec}
                disabled={secOptions.length == 0}
                loadingTxt={"Loading Available Section"}
                droptTitle={"Available Sections"}
            />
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