import "./TestCaseField.scss"
import { useState } from "react";

export default function TestCaseField({ name, label, placeholders, values, mandatory = false, handleChange }) {

    const [listData, setListdata] = useState(values);

    function handleAddItem() {
        setListdata((prev) => [
            ...prev,
            { input: "", output: "" }
        ]);

    }

    function handleChangeItem(e, idx) {
        const { name: inputName, value } = e.target;

        setListdata(prev => {
            const updated = [...prev];

            updated[idx] = {
                ...updated[idx],
                [inputName]: value
            };

            return updated;
        });

        handleChange({
            target: {
                name,
                value: listData.map((item, i) =>
                    i === idx
                        ? {
                            ...item,
                            [inputName]: value
                        }
                        : item
                )
            }
        });
    }

    function handleDeleteItem(idx) {
        const updated = listData.filter((_, i) => i !== idx);

        setListdata(updated);

        handleChange({
            target: {
                name,
                value: updated
            }
        });
    }


    return (
        <div className="formField">
            <label>
                {label}
                {mandatory ? <span>*</span> : ""}
            </label>

            <div className="listInput">
                {listData.map((item, idx) => (

                    <div className="listRow" key={idx}>
                        {Object.keys(item).map((inputName, inputIdx) => (
                            <input
                                key={inputIdx}
                                type="text"
                                name={inputName}
                                placeholder={placeholders[inputIdx]}
                                onChange={(e) => handleChangeItem(e, idx)}
                                value={listData[idx][inputName]}
                            />
                        ))}
                        {listData.length > 1 &&
                            <button type="button" onClick={() => handleDeleteItem(idx)}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                            </button>
                        }
                    </div>

                ))}
            </div>

            <button onClick={handleAddItem} type="button">+</button>
        </div>
    )
}