let title = document.getElementById("title");
let Message = document.getElementById("Message");
let input = document.getElementById("taskinput");
let button = document.getElementById("addButton"); 
let task_list = document.getElementById("task list");
let total_tasks = document.getElementById("task count");
let count = 0;
let delete_button = document.getElementById("deleteButton"); 

button.addEventListener("click", function(){
    let taskValue = input.value; 
    
    if(taskValue === ""){
        Message.textContent = "Please enter your task";
        return;
    }
    
    Message.textContent = "Task has been added";
    count++;
    total_tasks.textContent = count;
    
    
    let li = document.createElement("li");
    li.textContent = taskValue;
    
   
    let taskDeleteBtn = delete_button.cloneNode(true);
    li.appendChild(taskDeleteBtn);
    task_list.appendChild(li);
    
    
    input.value = "";
    
   
    taskDeleteBtn.addEventListener("click", function(){
        li.remove();
        count--;
        total_tasks.textContent = count;
        Message.textContent = "Task deleted";
    });
});