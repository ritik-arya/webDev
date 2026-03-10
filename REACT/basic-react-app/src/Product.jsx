import "./Product.css"
import Price from "./Price";

function Product({title ,idx}) {
const oldPrice = [1200, 899, 450, 1599];
const newPrice = [999, 799, 399, 1299];
const description=["800 DPI","Atuitive surface","good design", "wireless"]
   return (
      <div className="Product">
         <h3>{title}</h3>
         <p>{description[idx]}</p>
         <p>Desci1</p>
        <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]}/>

      </div>
   )
}
export default Product;