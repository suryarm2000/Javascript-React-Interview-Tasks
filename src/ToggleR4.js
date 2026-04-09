import { useState } from "react";

function ToggleR4(){
    const [isVisible, setIsVisible] = useState(false);

    function handleToggle(){
        setIsVisible((prev) => !prev);
    }

    return(
        <div>
            <button onClick={handleToggle}>
                {isVisible? "hide" : "show"}
            </button>
            {isVisible && <p>This is an hidden element</p>}
        </div>
    )
}

export default ToggleR4;