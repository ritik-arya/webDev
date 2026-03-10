
import { useState } from "react";

export default function LudoBtn() {
    let [moves, setMoves] = useState({ blue: 0, yellow: 0, green: 0, red: 0 });

   let updateBlue=()=>{
        //   moves.blue+=1;
          console.log(`blue moves: ${moves.blue}`)
          setMoves({...moves,blue: moves.blue+=1})
    }
   let updateYellow=()=>{
        //   moves.blue+=1;
          
          setMoves({...moves,yellow: moves.yellow+=1})
    }
   let updateGreen=()=>{
        //   moves.blue+=1;
          
          setMoves({...moves,green: moves.green+=1})
    }
   let updateRed=()=>{
        //   moves.blue+=1;
         
          setMoves({...moves,red: moves.red+=1})
    }

    return (
        <div>
            <p>Game Begins</p>
            <div className="bodrd">
                <p>blue={moves.blue}</p>
                <button  style={{ backgroundColor: "blue" }} onClick={updateBlue}>+1</button>
            </div>
            <div className="bodrd">
                <p>Yello={moves.yellow}</p>
                <button style={{ backgroundColor: "yellow", color: "black" }} onClick={updateYellow}>+1</button>
            </div>
            <div className="bodrd">
                <p>Green={moves.green}</p>
                <button style={{ backgroundColor: "green" }} onClick={updateGreen}>+1</button>
            </div>
            <div className="bodrd">
                <p>Red={moves.red}</p>
                <button style={{ backgroundColor: "red" }}onClick={updateRed}>+1</button>
            </div>
        </div>
    );
}