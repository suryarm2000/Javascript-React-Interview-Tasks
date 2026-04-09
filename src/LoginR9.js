import { useState } from "react";

function LoginR9(){
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    function handleClick(){
        setIsLoggedIn((prev) => !prev);
    }

    return(
        <div>
            <h3>{isLoggedIn? "Welcome back" : "Login to continue"}</h3>
            <button
                onClick={handleClick}
            >
                {isLoggedIn? "Logout" : "Login"}
            </button>
        </div>
    )
}

export default LoginR9;