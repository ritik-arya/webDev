let btn = document.querySelector("button");

let url = "https://world.openfoodfacts.org/api/v0/product/737628064502.json"

async function getFood() {
    try {
        let res = await axios.get(url);

        console.log(res.data.product.ingredients)
        return res.data.product.ingredients;
    }
    catch (e) {
        return "ERROR";
    }


}
btn.addEventListener("click", async () => {
    let food = await getFood();
    let list = document.querySelector("#list")
    let i=1;
    

    for (let name of food) {
        let li = document.createElement("li");
        li.innerText = name.text;
        li.append("   ",i)
        list.appendChild(li);
        i++;

    }

})
