// -------- CONTACT FORM (Task 3) ----------
const form = document.getElementById("contactForm");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if(name === "" || email === "" || message === ""){
      alert("All fields are required!");
      return;
    }

    let data = {name, email, message};
    localStorage.setItem("contactData", JSON.stringify(data));
    alert("Form Submitted & Saved!");
    window.location.href = "submissions.html";
  });
}

// -------- TASK MANAGER (Task 4) ----------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){
  let list = document.getElementById("taskList");
  if(!list) return;

  list.innerHTML = "";
  tasks.forEach((task, index)=>{
    list.innerHTML += `
      <li>
        <span onclick="toggleComplete(${index})" 
              style="cursor:pointer; text-decoration:${task.completed?'line-through':'none'}">
          ${task.text}
        </span>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </li>
    `;
  });
}

function addTask(){
  let input = document.getElementById("taskInput");
  if(input.value === "") return alert("Enter a task!");

  tasks.push({text: input.value, completed:false});
  input.value = "";
  saveTasks();
  renderTasks();
}

function deleteTask(index){
  tasks.splice(index,1);
  saveTasks();
  renderTasks();
}

function editTask(index){
  let newTask = prompt("Edit Task:", tasks[index].text);
  if(newTask !== null){
    tasks[index].text = newTask;
    saveTasks();
    renderTasks();
  }
}

function toggleComplete(index){
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function searchTask(){
  let search = document.getElementById("searchTask").value.toLowerCase();
  let items = document.querySelectorAll("#taskList li");

  items.forEach(item=>{
    item.style.display = item.innerText.toLowerCase().includes(search) ? "" : "none";
  });
}

renderTasks();