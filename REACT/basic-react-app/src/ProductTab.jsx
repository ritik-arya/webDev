import Product from "./Product";

function ProductTab() {
    let styles={
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"center",
        alignItems:"center"
    }
    return (
           <div style={styles}>
            <Product  title="Wireless Headphones"  idx={0}/>
            <Product  title= "Smart Fitness Watch"  idx={1}/>
            <Product title="Bluetooth Speaker"  idx={2}/>
            <Product title="Gaming Mouse" idx={3} />
            </div>
            
      

    )
}
export default ProductTab;