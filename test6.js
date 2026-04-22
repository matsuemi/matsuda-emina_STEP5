const button = document.getElementById("button");
const input = document.getElementById("input");
const tableBody = document.getElementById("tableBody");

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
    });

    tdButton.appendChild(deleteBtn);

    tr.appendChild(tdText);
    tr.appendChild(tdButton);

    if (tableBody.children.length >= 3) {
        tableBody.removeChild(tableBody.firstElementChild);
    }

    tableBody.appendChild(tr);

    input.value = "";
});