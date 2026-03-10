import { useState } from "react";

export default function Counter(){
    const[count,setCount]=useState(0);
     const  inCount=()=>{
         setCount(count+1)
     }


     return (
        <>
        <h1>count={count}</h1>
        <button onClick={inCount}>Incount</button>
        </>
     )
}