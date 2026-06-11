const taskInput = document.querySelector("#newtask input");
const taskSection = document.querySelector(".tasks");

taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        createTask();
    }
});

document.querySelector("#push").onclick = function () {
    createTask();
};

function createTask() {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    taskSection.innerHTML += `
        <div class="task">
            <label>
                <input onclick="updateTask(this)" type="checkbox" id="check-task">
                <p>${taskInput.value}</p>
            </label>

            <div class="delete">
                <i class="uil uil-trash"></i>
            </div>
        </div>
    `;

    const currentTasks = document.querySelectorAll(".delete");

    currentTasks.forEach(task => {
        task.onclick = function () {
            this.parentElement.remove();
        };
    });

    taskInput.value = "";
}

function updateTask(task) {

    let taskItem = task.parentElement.querySelector("p");

    if (task.checked) {
        taskItem.classList.add("checked");
    } else {
        taskItem.classList.remove("checked");
    }
}