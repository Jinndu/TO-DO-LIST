var input = document.querySelector("input")
var taskList = document.querySelector("ul")
var button = document.querySelector("button");
var clearButton = document.getElementsByClassName("clear")
 

button.addEventListener("click",function(e){
    addTask();
    console.log("hello")
})
document.addEventListener("keydown",function(e){
    if(e.key == "Enter"){
        addTask();
    }
})

function addTask(){
    if(input.value.trim() == ""){
       return;
    }
    var listItem = document.createElement("li");
    listItem.classList.add("task-item")
    var check = document.createElement("span")
    check.classList.add("status-box")
    var remove = document.createElement("span")
    remove.classList.add("delete")

    listItem.innerHTML = input.value;

    listItem.appendChild(check)
    listItem.appendChild(remove)
    taskList.appendChild(listItem)

    input.value = " "
    saveData();
}
taskList.addEventListener("click",function(e){
    if(e.target.tagName == "LI"){
        e.target.classList.toggle("check-list") 
        e.target.children[0].classList.toggle("uncheck")
        saveData();
    }else if(e.target.classList[0] == "status-box"){
        e.target.parentElement.classList.toggle("check-list")
        e.target.classList.toggle("uncheck")
        saveData();
    }
    if(e.target.classList[0] == "delete"){
        e.target.parentElement.remove();
        saveData();
    }
})

function saveData(){
    localStorage.setItem("data",taskList.innerHTML)
}
function loadData(){
    taskList.innerHTML = localStorage.getItem("data") || "";
}
function clearData(){
    localStorage.clear();
    taskList.innerHTML = ""
}
loadData();