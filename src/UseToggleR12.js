import { useState } from "react";

function useToggle(inititalValue = false){
    const [isVisible, setIsVisible] = useState(inititalValue);
    function handleToggle(){
        setIsVisible((prev) => !prev);
    }
    return [isVisible, handleToggle];
}

function UseToggleR12(){
    const [isVisible, handleToggle] = useToggle(false);

    return(
        <div>
            <button
                onClick={handleToggle}
            >
                {!isVisible? "Show" : "Hide"}
            </button>
            {isVisible && <p>This element is visible now</p>}
        </div>
    )
}

export default UseToggleR12;