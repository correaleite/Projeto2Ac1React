export default function Farol(){
    return(
        <div>
            <div style={{width:"80px",
                        height:"80px",
                        borderRadius: "50%",
                        border: "2px solid black",
                        backgroundColor:corVemelha === "active " ? "red" : "black"
            }}
            ></div>

            <div style={{width:"80px",
                        height:"80px",
                        borderRadius: "50%",
                        border: "2px solid black",
                        backgroundColor:corAmarela === "active " ? "yellow" : "black"
            }}
            ></div>

            <div style={{width:"80px",
                        height:"80px",
                        borderRadius: "50%",
                        border: "2px solid black",
                        backgroundColor:corVerde === "active " ? "green" : "black"
            }}
            ></div>

            <div></div>

            <div></div>
        </div>
    )
}