url = "https://dog.ceo/api/breeds/image/random";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let result = await getImage();
    let image = document.querySelector("#result")
    image.setAttribute("src", result);
});


async function getImage() {
    try {
        let res = await axios.get(url);
        return res.data.message;

    }
    catch (e) {
        return "/"

    }

}