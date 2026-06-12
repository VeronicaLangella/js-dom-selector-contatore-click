console.log("file caricato");

const button = document.querySelector("#conta");
console.log(button);
let counter = 0;

button.addEventListener("click", function () {
    button.textContent = "Click:" + counter++;

});