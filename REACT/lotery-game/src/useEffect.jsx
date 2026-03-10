import { useState ,useEffect} from "react"



export default function Counter(){
    
     let[countx ,setCountx]=useState(0)
     let[county ,setCounty]=useState(0)

      let inCountx=()=>(
        setCountx((precount)=> precount+1)

      )
      let inCounty=()=>(
        setCounty((precount)=> precount+1)
    )
    useEffect(function sideEffect(){
        console.log("side Effect done!")
    },[countx])

    return(
        <div>
            <p>count={countx}</p>
            <button onClick={inCountx}>+1</button>
            <p>count={county}</p>
            <button onClick={inCounty}>+1</button>
        </div>
    )
}