import { useEffect, useState } from "react";

function useFetch(url){
    const [fetchedData, setFetchedData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchData(){
            try{
                setLoading(true);
                setError("");

                const response = await fetch(url);
                if(!response.ok){
                    throw new Error("Fetching data failed")
                }
                const data = await response.json();
                setFetchedData(data);
            } catch(err){
                setError(err.message);
            } finally{
                setLoading(false);
            }
        }
        fetchData();
    }, [url])

    return [fetchedData, loading, error];
}

function UseFetchR13(){
    const [users, loading, error] = useFetch("https://jsonplaceholder.typicode.com/users");

    if(loading){
        return <p>Loading... </p>
    }

    if(error){
        return <p>{`Error: ${error}`}</p>
    }

    return(
        <ul>
            {users.map((user) => (
                <li key={user.id}> {user.name} </li>
            ))}
        </ul>
    )
}

export default UseFetchR13;