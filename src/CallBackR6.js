import { useState } from "react";

function Child({name, handleChange}){
    return(
        <div>
            <input 
                type="text"
                name="name"
                value={name}
                onChange={(e) => handleChange(e.target.value)}
            />
        </div>
    )
}

function CallBackR6(){
    const [name, setName] = useState("abcd");
    function handleNameChange(newName){
        setName(newName);
    }
    return(
        <div>
            <h3>This is the parent component</h3>
            <Child name={name} handleChange = {handleNameChange} />
            <p>{`Name: ${name}`}</p>
        </div>
    )
}

export default CallBackR6;