const randomNumber = document.querySelector("#random-number");
const output = document.querySelector("#output");
const minInput = document.querySelector("#min");
const maxInput = document.querySelector("#max");

randomNumber.addEventListener("click", function() {
    const min = parseInt(minInput.value);
    const max = parseInt(maxInput.value);
    const randomNum = getRandomNumber(min, max);
    output.textContent = `Generated Random Number: ${randomNum}`;
})
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}