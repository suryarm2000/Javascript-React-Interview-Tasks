import { useRef } from "react";

function FocusInputR18(){
    const inputRef = useRef(null);

    function handleFocus(){
        inputRef.current.focus();
    }

    return(
        <div>
            <input
                type="text"
                placeholder="Focus here"
                ref={inputRef}
            />
            <button
                onClick={handleFocus}
            >
                Focus
            </button>
        </div>
    )
}

export default FocusInputR18;