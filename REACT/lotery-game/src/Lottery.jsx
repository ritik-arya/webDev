import { useState } from "react"
import { genrateRandomNum,sum } from "./genHelper"

import Ticket from "./Ticket"
import "./Lottery.css"
import Button from "./LotteryBtn"

export default function Lottery({n=3 ,wincondition}) {
  let [ticket, setTicket]=useState(genrateRandomNum(n))
  let isWinning=wincondition(ticket)

  let buyTicket=()=>{
    setTicket(genrateRandomNum(n))
  }
     
    return (
        <div className="Lottery">
            <h2>Lottery Game!</h2>
            <Ticket ticket={ticket}/>
            <Button action={buyTicket}/>
            <h4>{isWinning&&"Congratulation! You'win"}</h4>
        </div>

    )
}