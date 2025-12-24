let input = document.querySelector(".text_list");
let add_btn = document.querySelector(".add_btn");
let delete_btn = document.querySelector(".delete_btn");
let tasksDiv = document.querySelector(".tasks");
let arrayOftasks = [];
let delete_all = document.querySelector(".del_all")
if(localStorage.getItem("tasks")){
    arrayOftasks = JSON.parse(localStorage.getItem("tasks"))
}
getTasksFromLocalStorage();
add_btn.onclick = function(){
    if(input.value!= ""){
        addTaskToArray(input.value);
        input.value = "";
    }
}
tasksDiv.addEventListener("click" ,(e)=>{
    if(e.target.classList.contains("delete_btn")){
        deleteTask(e.target.parentElement.getAttribute("data_id"));
        e.target.parentElement.remove();
    }
    if(e.target.classList.contains("task")){
        toggleStatusWith(e.target.getAttribute("data_id"));
        e.target.classList.toggle("done");

    }
    if(e.target.classList.contains("del_all")){
        tasksDiv.innerHTML = "";
        window.localStorage.removeItem("tasks")
    }
})
function addTaskToArray(taskText){
    const task = {
        id: Date.now() , 
        completed : false ,
        title : taskText , 
    }
    arrayOftasks.push(task);
    addTaskToPage(arrayOftasks);
    addTaskToLocalStorage(arrayOftasks);
}
function addTaskToPage(arrayOftasks){
    tasksDiv.innerHTML ="";
    arrayOftasks.forEach(task => {
        let div = document.createElement("div");
        div.className = "task";
        if(task.completed){
            div.className = "task done"
        }
        div.setAttribute("data_id" ,task.id );
        div.appendChild(document.createTextNode(task.title));
        let span = document.createElement("span");
        span.className = "delete_btn";
        span.appendChild(document.createTextNode("Delete"));
        div.appendChild(span);
        tasksDiv.appendChild(div);
    });
    let delete_all = document.createElement("span");
    delete_all.className = "del_all" ; 
    delete_all.appendChild(document.createTextNode("Delete All"));
    tasksDiv.appendChild(delete_all);
    
}
function addTaskToLocalStorage(arrayOftasks){
    window.localStorage.setItem("tasks" , JSON.stringify(arrayOftasks));
}
function getTasksFromLocalStorage(){
    let data = window.localStorage.getItem("tasks");
    if(data){
        let tasks = JSON.parse(data);
        addTaskToPage(tasks);
    }
}
function deleteTask(taskId){
    arrayOftasks = arrayOftasks.filter((task)=> task.id!= taskId);
    addTaskToLocalStorage(arrayOftasks);
}
function toggleStatusWith(taskId){
    for(let i = 0 ; i< arrayOftasks.length ; i++){
        if(arrayOftasks[i].id == taskId){
            arrayOftasks[i].completed == false ? (arrayOftasks[i].completed = true) : (arrayOftasks[i].completed = false);
        }
    }
    addTaskToLocalStorage(arrayOftasks);
}