const taskList = document.getElementById("taskList");

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (!task) return;
  const li = document.createElement("li");
  li.textContent = task;
  taskList.appendChild(li);
  saveTasks();
  input.value = "";
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => tasks.push(li.textContent));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
  saved.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  });
}

loadTasks();
