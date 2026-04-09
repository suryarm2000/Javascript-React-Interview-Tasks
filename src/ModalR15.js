import { useState } from "react";

function ModalR15(){
    const [isOpen, setIsOpen] = useState(false);
    function openModal(){
        setIsOpen(true);
    }
    function closeModal(){
        setIsOpen(false);
    }

    return(
        <div>
            <button
                onClick={openModal}
            >
                Open
            </button>
            {isOpen && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <p>This is the modal popup component</p>
                        <button onClick={closeModal}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)"
}

const modalStyle = {
    backgroundColor: "white",
    minWidth: "400px",
    textAlign: "center"
}

export default ModalR15;