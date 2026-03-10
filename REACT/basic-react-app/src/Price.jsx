

export default function Price({oldPrice, newPrice}){
     const oldstyles={
       textDecorationLine:"line-through"
     }
     const newstyles={
          fontWeight:"bold"
     }
     const styles={
        backgroundColor:"#e0c367",
        height:"35px",
        marginTop:"25px",
        borderBottomLeftRadius: "25px",
        borderBottomRightRadius: "25px"
        
     }
    return(
    <div style={styles}>
        <span style={oldstyles}> &#8377;{oldPrice}</span>
        &nbsp;&nbsp;&nbsp;
        <span style={newstyles}> &#8377;{newPrice}</span>
        </div>
        
    )
}