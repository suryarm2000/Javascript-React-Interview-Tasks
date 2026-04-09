function Child({name, role}){
    return(
        <div>
            <h3>Child component</h3>
            <p>{`Name: ${name}, Role: ${role}`}</p>
        </div>
    )
}

function ParentR5(){
    const name = "Surya";
    const role = "Frontend Developer Intern";
    return(
        <div>
            <h3>Parent component</h3>
            <Child name={name} role={role} />
        </div>
    )
}

export default ParentR5;