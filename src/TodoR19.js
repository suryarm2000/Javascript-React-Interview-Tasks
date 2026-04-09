import { useRef, useState } from "react";

function TodoR19(){
    const [tasks, setTasks] = useState([]);
    const inputRef = useRef(null);
    
    function saveTask(){
        const newTask = inputRef.current.value;
        setTasks((prev) => [...prev, newTask]);
        inputRef.current.value = "";
    }

    function handleDelete(deleteRowIndex){
        setTasks((prev) => (
            prev.filter((_, index) => (
                index !== deleteRowIndex
            ))
        ))
    }
    
    return(
        <div>
            <h3>Todo</h3>
            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}
                        <button onClick={() => handleDelete(index)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
            <input
                type="text"
                placeholder="new task"
                ref={inputRef}
            />
            <button onClick={saveTask}>Save</button>
        </div>
    )
}

export default TodoR19;