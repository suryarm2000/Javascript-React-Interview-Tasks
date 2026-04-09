function ListR10(){
    const items = ["Apple", "Orange", "Banana", "Carrot", "Cabbage", "Broccoli", "Cucumber"];

    return(
        <div>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default ListR10;