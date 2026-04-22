let index = 0;

const button = document.getElementById("button");

const bgColors = ['lightblue', 'lightgreen', 'lightcoral'];

button.addEventListener("click", function () {
    document.body.style.backgroundColor = bgColors[index];

    index = (index + 1) % bgColors.length;
});