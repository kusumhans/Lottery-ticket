import { useState } from "react";
import './LotteryTicket.css';
import { genTicket, sum } from "./helper";




function LotteryTicket(){
    let [ticket, setTicket] = useState(genTicket(3));
    let isWinning = sum(ticket) === 15;

    let buyTicket= ()=>{
        setTicket(genTicket(3));
    }
    return(
        <div>
            <h1>Lottery Game !</h1>
            <div className="ticket">
                <span>{ticket[0]}</span> &nbsp;&nbsp;
                <span>{ticket[1]}</span> &nbsp;&nbsp;
            </div>
            <br />
                <button onClick={buyTicket} style={{backgroundColor: 'blue'}}>Buy new ticket</button>
                <h3 className="winningbtn">{isWinning && "congratulation you are winning"}</h3>
        </div>
    )
}
export default LotteryTicket;