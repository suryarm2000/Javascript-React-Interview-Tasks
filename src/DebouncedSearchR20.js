import { useEffect, useState } from "react";

function DebouncedSearchR20(){
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const timer = setTimeout(async () => {
            if(search !== ""){
                const response = await fetch(`https://dummyjson.com/users/search?q=${search}`);
                const data = await response.json();
                console.log("data:", data);
                setUsers(data.users);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    return(
        <div>
            <h2>Debounced Search</h2>
            <input
                type="text"
                placeholder="search"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {users.map((user, index) => (
                <p key={index}>{user.firstName}</p>
            ))}
        </div>
    )
}

export default DebouncedSearchR20;