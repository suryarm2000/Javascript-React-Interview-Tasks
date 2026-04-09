import React, { useState } from "react";

const Child = React.memo(({name}) => {
    console.log("Child rendered");
    return <h4>Name: {name}</h4>
})

function ReactMemoR17(){
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Surya");

    function increaseCount(){
        setCount((prev) => prev + 1);
    }
    function decreaseCount(){
        setCount((prev) => prev - 1);
    }

    function handleNameChange(e){
        setName(e.target.value)
    }

    return(
        <div>
            <h4>Count : {count}</h4>
            <button onClick={increaseCount}>Increase</button>
            <button onClick={decreaseCount}>Decrease</button>
            <br />
            <input
                type="text"
                value={name}
                onChange={handleNameChange}
            />
            <Child name={name} />
        </div>
    )
}

export default ReactMemoR17;
// You can use this instead if child is in a separate file
// export default React.memo(child)