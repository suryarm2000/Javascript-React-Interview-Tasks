import { useState } from "react";

function CounterR1(){
    const [count, setCount] = useState(0);

    return(
        <div>
            <p>{`Current count: ${count}`}</p>
            <button onClick={() => setCount((prev) => prev + 1)}>
                Increment
            </button>
            <button onClick={() => setCount((prev) => prev - 1)}>
                Decrement
            </button>
        </div>
    )
}

export default CounterR1;