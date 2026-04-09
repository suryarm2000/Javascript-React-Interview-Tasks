import { useState } from "react";

function PaginationR11(){

    const items = [
        "Apple", 
        "Orange", 
        "Banana", 
        "Carrot", 
        "Cabbage", 
        "Broccoli", 
        "Cucumber",
        "Tomato",
        "Potato",
        "Mangoes",
        "Grapes",
        "Radish",
        "Onion",
        "Peas",
        "Pumpkin"
    ];
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    const currentItems = items.slice(startIndex, endIndex);

    function goNextPage(){
        if(currentPage < totalPages){
            setCurrentPage((prev) => prev + 1);
        }
    }

    function goPreviousPage(){
        if(currentPage > 1){
            setCurrentPage((prev) => prev - 1);
        }
    }

    return(
        <div>
            <button onClick={goPreviousPage}>Prev</button>
            {`${currentPage} of ${totalPages}`}
            <button onClick={goNextPage}>Next</button>
            <ol>
                {currentItems.map((item, index) => (
                    <li key={index}> {item} </li>
                ))}
            </ol>
        </div>
    )
}

export default PaginationR11;