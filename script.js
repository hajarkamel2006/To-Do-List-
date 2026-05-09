let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    if (taskInput.value !== "") {

        let li = document.createElement("li");

        li.innerHTML = `
            ${taskInput.value}
            <button class="delete">Delete</button>
        `;

        taskList.appendChild(li);

        taskInput.value = "";

        let deleteBtn = li.querySelector(".delete");

        deleteBtn.addEventListener("click", function () {
            li.remove();
        });
    }
});