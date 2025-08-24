document.addEventListener("DOMContentLoaded", () => {
    const todo_input = document.getElementById("Todo-input");
    const todo_button = document.getElementById("Add-Task-button");
    const todo_ul = document.getElementById("todo-list");

    let Task = JSON.parse(localStorage.getItem("tasks")) || [];

    // Render existing tasks
    Task.forEach(task => renderTask(task));

    // Add new task
    todo_button.addEventListener("click", () => {
        const Tasktext = todo_input.value.trim();
        if (Tasktext === "") return;

        const NewTask = {
            id: Date.now(),
            text: Tasktext,
            Completed: false
        };

        Task.push(NewTask);
        SaveTasks();
        renderTask(NewTask);

        todo_input.value = "";
    });

    function SaveTasks() {
        localStorage.setItem("tasks", JSON.stringify(Task));
    }

    function renderTask(task) {
        const li = document.createElement("li");
        li.textContent = task.text;
        li.setAttribute('data-id',task.id)
        li.innerHTML=`<span>${task.text} </span>   `

        // --- Create delete button ---
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.addEventListener("click", () => {
            // Remove from array
            Task = Task.filter(t => t.id !== task.id);
            SaveTasks();

            // Remove from DOM
            li.remove();
        });

        li.appendChild(deleteBtn);
        todo_ul.appendChild(li);
    }
});
