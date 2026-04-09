import { useState } from "react";

function ValidationR7(){
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    })
    const [error, setError] = useState("")

    function handleChange(e){
        const name = e.target.name;
        const value = e.target.value;
        setFormData((prev) => ({
            ...prev,
            [name] : value
        }))
    }

    function handleSubmit(e){
        e.preventDefault();
        if(formData.name.trim() === "" || formData.email.trim() === ""){
            setError("Please Fill all the fields");
            return;
        }
        setError("");
        alert("Form submitted");
    }

    return(
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="name"
                value={formData.name}
                onChange={handleChange}
            />
            <input
                type="text"
                name="email"
                placeholder="email"
                value={formData.email}
                onChange={handleChange}
            />
            <button type="submit">Submit</button>
            {error && <p>{error}</p>}
        </form>
    )
}

export default ValidationR7;