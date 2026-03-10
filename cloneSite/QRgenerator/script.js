let btn = document.querySelector(".btn");
let qrdata = document.querySelector(".qrcode");
let imgbox = document.querySelector("#imgbox");
let Qrtext = document.querySelector("#text");

btn.addEventListener("click", async () => {
    let result = await generateCode();
    imgbox.setAttribute("src", result);
})



async function generateCode() {
    try {
        let responce = await axios.get(" https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + Qrtext.value);
        console.log(responce.config.url);
        console.log(Qrtext.value)
        return responce.config.url;
    }
    catch (e) {
        return "Low Network Connnection"
    }

}