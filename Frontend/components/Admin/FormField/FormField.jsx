import "./FormField.scss"
import { useEffect, useState } from "react";
import { useRef } from "react";

export default function FormField({ label, description, name, type, placeholder, value, mandatory = false, rows, cols, listData, handleChange, options, loading, loadingTxt = "Loading", disabled = false, droptTitle }) {

    if (type === "textarea") {

        return (

            <div className="formField">

                <label>
                    {label}
                    {mandatory ? <span>*</span> : ""}
                </label>

                <textarea
                    id={name}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={handleChange}
                    rows={rows}
                    cols={cols}
                />
                <p>{description}</p>
            </div>
        );
    }

    if (type === "list") {
        return (
            <div className="formField">
                <label>
                    {label}
                    {mandatory ? <span>*</span> : ""}
                </label>

                {listData.length}

            </div>
        )
    }

    if (type === "select") {

        const [selected, setSelected] = useState(null);
        const selectRef = useRef(null);

        function handleSelect(option) {
            setSelected({
                name: option.name,
                logo_url: option.logo_url
            });

            selectRef.current.focus();

            handleChange({
                target: {
                    name: name,
                    value: option.id,
                }
            });
        }

        useEffect(() => {
            setSelected(null);

            handleChange({
                target: {
                    name: name,
                    value: null,
                }
            });
        }, [options]);

        return (
            <div className="formField">

                <label >
                    {label}
                    {mandatory ? <span>*</span> : ""}
                </label>

                {loading && !disabled ?
                    <div className="loading-cont">
                        <div className="loader"></div>
                        <p>{loadingTxt}...</p>
                    </div>

                    :

                    <div className="sel-opt-wrapper">

                        <div className="sel-wrapper">
                            <button disabled={disabled} type="button">
                                {selected != null ?
                                    <div className="selected-cont">
                                        {selected.logo_url && <img src={selected.logo_url} />}
                                        <p >{selected.name}</p>
                                    </div>
                                    :

                                    options.length > 0 ?
                                        <p>{placeholder}</p>
                                        :
                                        <p style={{ color: "red" }}>No options availble</p>

                                }
                            </button>

                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6" /></svg>
                        </div>

                        {options.length > 0 &&
                            <div className="dropDown">
                                <p>{droptTitle}</p>

                                {options.map(option => (
                                    <button type="button" key={option.id} className="drop-opt" onClick={() => handleSelect(option)}>
                                        {option.logo_url && <img src={option.logo_url} />}
                                        <p>{option.name}</p>
                                    </button>
                                ))}
                            </div>}
                    </div>
                }

                <p>{description}</p>
                <input style={{ height: '0px', border: 'none' }} ref={selectRef} />  {/* used to remove focus after selecting an option */}

            </div>
        );
    }

    return (
        <div className="formField">

            <label htmlFor={name}>
                {label}
                {mandatory ? <span>*</span> : ""}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
            // required={mandatory}
            />
            <p>{description}</p>

        </div>
    );

}