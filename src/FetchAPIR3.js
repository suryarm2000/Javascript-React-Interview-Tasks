import { useState, useEffect } from "react";

function FetchAPIR3(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")

    useEffect(() => {
        async function fetchUsers(){
            try{
                setLoading(true);
                setError("");
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if(!response.ok){
                    throw new Error("Fetch users failed");
                }
                const data = await response.json();
                setUsers(data);
            } catch(err){
                setError(err.message);
            } finally{
                setLoading(false);
            }
        }
        fetchUsers();
    }, [])

    if(loading){
        return <p> Loading... </p>
    }

    if(error){
        return <p>{error}</p>
    }

    return(
        <div>
            {users.map((user) => (
                <p key={user.id}>{`Name: ${user.name}, Id: ${user.id}`}</p>
            ))}
        </div>
    )
}

export default FetchAPIR3;