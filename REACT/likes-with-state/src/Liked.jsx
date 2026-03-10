import { useState } from "react";
export default function Liked() {

    let [isLiked, setIsLiked] = useState(false)

    let toggalLike = () => {
        setIsLiked(!isLiked)
    }
      let styles={
        color:"red"
      }
    return (
        <div>
            <p onClick={toggalLike}>{isLiked?<i className="fa-solid fa-heart" style={styles} ></i>:<i className="fa-regular fa-heart"></i>}
            </p>
            </div>

    )
}