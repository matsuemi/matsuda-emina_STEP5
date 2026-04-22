const button = document.getElementById("button");
const input = document.getElementById("input");
const tableBody = document.getElementById("tableBody");

let count = 0;

button.addEventListener("click", function () {
    const value = input.value.trim();

    if (value === "") {
        alert("入力値が空です。");
        return;
    }

    const tr = document.createElement("tr");

    const tdText = document.createElement("td");
    tdText.textContent = value;

    const tdButton = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";

    deleteBtn.addEventListener("click", function () {
        tr.remove();
        count--;

        if (count < 3) {
            button.style.display = "inline-block";
        }
    });

    tdButton.appendChild(deleteBtn);

    tr.appendChild(tdText);
    tr.appendChild(tdButton);

    tableBody.appendChild(tr);

    input.value = "";

    count++;

    if (count >= 3) {
        button.style.display = "none";
    }
});