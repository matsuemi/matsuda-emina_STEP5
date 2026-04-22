let index = 0;

const button = document.getElementById("button");

const bgColors = ['lightblue', 'lightgreen', 'lightcoral'];

button.addEventListener("click", function () {
    button.style.backgroundColor = bgColors[index];
    button.style.color = "white";

    index = (index + 1) % bgColors.length;
});