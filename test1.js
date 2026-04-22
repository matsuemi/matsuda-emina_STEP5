document.getElementById("button").addEventListener("click", function () {
    const inputValue = document.getElementById("input").value;

    if (inputValue.trim() === "") {
        alert("入力値が空です。");
    } else {
        document.getElementById("output").textContent = inputValue;
    }
});