
// Function to add a new task
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.textContent = task;
    span.className = "task-text";

    // Mark task as completed
    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed", checkbox.checked);
    });

    // Create Move Up button
    let upButton = document.createElement("button");
    upButton.textContent = "↑";
    upButton.className = "move-btn";
    upButton.onclick = function() {
        let previous = li.previousElementSibling;

        if (previous) {
            li.parentNode.insertBefore(li, previous);
        }
    };

    // Create Move Down button
    let downButton = document.createElement("button");
    downButton.textContent = "↓";
    downButton.className = "move-btn";
    downButton.onclick = function() {
        let next = li.nextElementSibling;

        if (next) {
            li.parentNode.insertBefore(next, li);
        }
    };

    // Create Delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = function() {
        li.remove();
    };

    // Add all elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(upButton);
    li.appendChild(downButton);
    li.appendChild(deleteButton);

    // Display task in the list
    document.getElementById("taskList").appendChild(li);

    // Clear input field
    input.value = "";
}
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});

function addTask(text) {
  const item = document.createElement('li');
  item.innerHTML = `
    <input type="checkbox" aria-label="Mark task complete">
    <span class="task-text"></span>
    <button type="button" class="up">Up</button>
    <button type="button" class="down">Down</button>
    <button type="button" class="delete">Delete</button>
  `;
  item.querySelector('.task-text').textContent = text;
  list.appendChild(item);
  bindTask(item);
}

function bindTask(item) {
  item.querySelector('input[type="checkbox"]').addEventListener('change', (event) => {
    item.classList.toggle('done', event.target.checked);
  });
  item.querySelector('.delete').addEventListener('click', () => item.remove());
  item.querySelector('.up').addEventListener('click', () => {
    if (item.previousElementSibling) list.insertBefore(item, item.previousElementSibling);
  });
  item.querySelector('.down').addEventListener('click', () => {
    if (item.nextElementSibling) list.insertBefore(item.nextElementSibling, item);
  });
}
