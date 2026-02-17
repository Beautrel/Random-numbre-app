console.log("Hello World!");
const randomNumber = document.querySelector("#random-number");
const output = document.querySelector("#output");

randomNumber.addEventListener("click", function() {
    const randomNum = getRandomNumber(1, 100);
    output.textContent = `Generated Random Number: ${randomNum}`;
})
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}