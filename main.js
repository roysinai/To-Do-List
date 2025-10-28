"use strict";

let todoList = [];

const taskTextBox = document.getElementById("taskTextBox");
const timeTextBox = document.getElementById("timeTextBox");
const containerDiv = document.getElementById("containerDiv");

function addTodo() {
    pushTodo();
    displayTodoList();
    clearForm();
    saveData();
}

function pushTodo() {

    const task = taskTextBox.value;
    const unformattedTime = timeTextBox.value;
    const time = unformattedTime.replace("T", "<br>");

    const todo = { task, time };

    if(isValid()) todoList.push(todo);
}

function displayTodoList() {

    let html = "";

    for (let i = 0; i < todoList.length; i++) {
        const card = `
        <div class="card">
            <span onclick="deleteMe(${i})">❌</span>
            <div class="cardText">${todoList[i].task}</div>
            <div class="dateDisplay">${todoList[i].time}</div>
        </div>
        `;
        html += card;
    }

    containerDiv.innerHTML = html;

}

function deleteMe(index) {
    todoList.splice(index, 1);
    saveData();
    displayTodoList();
}

function clearForm() {
    taskTextBox.value = "";
    timeTextBox.value = "";
    taskTextBox.focus();
}

function saveData() {
    const json = JSON.stringify(todoList);
    localStorage.setItem("todoList", json);
}

function loadData() {
    const json = localStorage.getItem("todoList");
    if (json) {
        todoList = JSON.parse(json);
    }
    displayTodoList();
}

function isValid() {
    const task = taskTextBox.value;
    const time = timeTextBox.value;

    if(!task && !time){
        alert("Please fill in all the necessary fields.");
        return false;
    }
    else if(!task){
        alert("Please insert a task.");
        return false;
    }
    else if(!time){
        alert("Please insert a date.");
        return false;
    }
    else if(!checkDate(time)){
        alert("Cannot insert a past date.")
        return false;
    }

    return true;

}

function checkDate(time) {
    const userDate = new Date(time)
    const now = new Date();
    return userDate > now;
}