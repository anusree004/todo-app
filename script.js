const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  filteredTasks.forEach((task, index) => {
    const realIndex = tasks.indexOf(task);

    const li = document.createElement("li");

    li.innerHTML = `
      <span
        onclick="toggleTask(${realIndex})"
        class="${task.completed ? "completed" : ""}">
        ${task.text}
      </span>

      <div>
        <button onclick="editTask(${realIndex})">Edit</button>
        <button onclick="deleteTask(${realIndex})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const task = taskInput.value.trim();

  if (task === "") return;

  tasks.push({
    text: task,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const updatedTask = prompt("Edit your task:", tasks[index].text);

  if (updatedTask !== null && updatedTask.trim() !== "") {
    tasks[index].text = updatedTask.trim();
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function filterTasks(filter) {
  currentFilter = filter;
  renderTasks();
}

addBtn.addEventListener("click", addTask);

renderTasks();