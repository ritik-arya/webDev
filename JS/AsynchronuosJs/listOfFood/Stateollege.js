let url = "http://universities.hipolabs.com/search?name="
let btn = document.querySelector("button");



btn.addEventListener("click", async () => {
    let country = document.querySelector("#Country-name").value;
    let colarrays = await getCountry(country);
    // let state = document.querySelector("State-name").value;
    show(colarrays);
})

function show(colarrays, state) {
    let list = document.querySelector("#list");
    list.innerText = "";


    for (let college of colarrays) {
         let li = document.createElement("li");
            li.innerText = college.name;
            list.appendChild(li);
        // if (state == college.state-province) {
        //     let li = document.createElement("li");
        //     li.innerText = college.name;
        //     list.appendChild(li);
        // }

    }

}




async function getCountry(country) {

    try {
        let res = await axios.get(url + country);
        console.log(res.data);
        return res.data;


    }
    catch (e) {
        console.log("ERROR", e);
    }

}