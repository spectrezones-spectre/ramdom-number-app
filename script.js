const randomNumber = document.querySelector("#random-number");

randomNumber.addEventListener("click", () =>{
    document.querySelector("#result").textContent = Math.random();
    console.log("Je suis le messag de fin")
});