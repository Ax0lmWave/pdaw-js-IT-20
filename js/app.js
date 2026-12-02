let count = 0;
const countElement = document.getElementById("count");
const minusbutton = document.getElementById("minus-button")
const plusbutton = document.getElementById("plus-button")

plusbutton.addEventListener("click", function () {
    if (count < 6) {
        count++;
        countElement.textContent = count;
    }
});

minusbutton.addEventListener("click", function () {
    if (count > 0) {
        count--;
        countElement.textContent = count;
    }
});
