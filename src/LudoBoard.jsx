import { useState } from "react";

//object and state : here we use object as usestate 
function LudoBoard (){
    let [moves, setMoves] = useState({blue: 0, yellow: 0, red: 0, green: 0});

    let updateBlue = ()=>{
        setMoves((preMoves)=>{
            // console.log(preMoves);
            return{...preMoves, blue: preMoves.blue + 1}
        });   
    };
    let updateYellow = ()=>{
        setMoves((preMoves)=>{
            // console.log(preMoves);
            return{...preMoves, yellow: preMoves.yellow + 1}
        });   
    };
    let updateRed = ()=>{
        setMoves((preMoves)=>{
            // console.log(preMoves);
            return{...preMoves, red: preMoves.red + 1}
        });   
    };
    let updateGreen = ()=>{
        setMoves((preMoves)=>{
            // console.log(preMoves);
            return{...preMoves, green: preMoves.green + 1}
        });   
    };
    
    return (
        <div>
            <h1>Game Begins</h1>
            <div>
                <p>Blue Board = {moves.blue}</p>
                <button style={{backgroundColor: 'blue'}} onClick={updateBlue}>+1</button>
                <p>Blue Board ={moves.yellow} </p>
                <button style={{backgroundColor: 'yellow'}} onClick={updateYellow}>+1</button>
                <p>Blue Board = {moves.red}</p>
                <button style={{backgroundColor: 'red'}} onClick={updateRed}>+1</button>
                <p>Blue Board = {moves.green}</p>
                <button style={{backgroundColor: 'green'}} onClick={updateGreen}>+1</button>
            </div>
        </div>
    )
}
export default LudoBoard;