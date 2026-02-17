console.log("Hello World!");
const randomNumber = document.querySelector("#random-number");
const output = document.querySelector("#output");

randomNumber.addEventListener("click", () => {
    const randomNum = Math.floor(Math.random() * 100) + 1;
    output.textContent = randomNum;
})