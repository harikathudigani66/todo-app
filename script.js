let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function save(){ localStorage.setItem("tasks", JSON.stringify(tasks)); show(); }

function addTask(){
  let input = document.getElementById("taskInput");
  if(input.value.trim() === "") return;
  tasks.push({text: input.value, done: false});
  input.value = "";
  save();
}

function deleteTask(i){ tasks.splice(i,1); save(); }
function toggleTask(i){ tasks[i].done = !tasks[i].done; save(); }

function filterTask(f){ filter = f; show(); }

function show(){
  let list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((t,i)=>{
    if(filter==="active" && t.done) return;
    if(filter==="done" && !t.done) return;
    list.innerHTML += `<li class="${t.done?'done':''}">
      <span onclick="toggleTask(${i})">${t.done?'✅ ':''}${t.text}</span>
      <button onclick="deleteTask(${i})">Delete</button>
    </li>`;
  });
  document.getElementById("count").innerText = "Total Tasks: " + tasks.length;
}
show();