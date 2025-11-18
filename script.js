console.log("Hey");

const randomNumber = document.querySelector("#random-number");

randomNumber.addEventListener("click", () =>{
    document.querySelector("#result").textContent = Math.random();
});