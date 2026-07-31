// Get Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load Tasks When Page Opens
window.onload = function () {
    loadTasks();
};

// Add Task Function
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText, false);

    saveTasks();

    taskInput.value = "";
    taskInput.focus();
}

// Create Task
function createTask(taskText, completed) {

    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    if (completed) {
        taskSpan.classList.add("completed");
    }

    const buttonDiv = document.createElement("div");
    buttonDiv.classList.add("buttons");

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✔";
    completeBtn.classList.add("complete-btn");

    completeBtn.addEventListener("click", function () {

        taskSpan.classList.toggle("completed");

        saveTasks();

    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {

        li.remove();

        saveTasks();

    });

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(taskSpan);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);
}

// Save Tasks to Local Storage
function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (task) {

        tasks.push({

            text: task.querySelector("span").textContent,

            completed: task.querySelector("span").classList.contains("completed")

        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks from Local Storage
function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {

        createTask(task.text, task.completed);

    });
}

// Button Click
addTaskBtn.addEventListener("click", addTask);

// Enter Key
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});

// ===========================
// DARK MODE
// ===========================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeToggle.innerHTML = "☀";
}

// Toggle Theme
themeToggle.addEventListener("click",function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeToggle.innerHTML="☀";
    }
    else{
        localStorage.setItem("theme","light");
        themeToggle.innerHTML="🌙";
    }

});

