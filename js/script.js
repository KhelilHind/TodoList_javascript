const TaskInput = document.getElementById("taskInput");
const TaskList = document.getElementById("tast-list");
const AddTaskButton = document.querySelector(".btn");

function addTask() {
  const TaskValue = TaskInput.value;
  if (!TaskValue) {
    alert("Please enter a task");
  } else {
    const li = document.createElement("li");
    const span = document.createElement("span");
    li.innerHTML = TaskValue;
    TaskList.appendChild(li);
    span.innerHTML = "&times;";
    li.appendChild(span);
  }
  // cleare input value after adding the task
  TaskInput.value = "";
  setTask();
}
AddTaskButton.addEventListener("click", addTask);

// add checked class

TaskList.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    setTask();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    setTask();
  }
});

// when user click at enter from keyboard it will add the task

TaskInput.addEventListener("keydown", function (e) {
  console.log(e.key);
  if (e.key === "Enter" || e.key === "Tab") {
    addTask();
  }
});

// localStorage
function setTask() {
  localStorage.setItem("task", TaskList.innerHTML);
}

function getTask() {
  TaskList.innerHTML = localStorage.getItem("task");
}
getTask();
