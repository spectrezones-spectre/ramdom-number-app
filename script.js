const randomNumber = document.querySelector("#random-number");
const min = document.querySelector("#min");
const max = document.querySelector("#max");
randomNumber.addEventListener("click", () =>{
    document.querySelector("#result").textContent = Math.random();
    console.log("Je suis le messag de fin")
});