
// Get HTML elements
let taskInput = document.getElementById("task");
let descriptionInput = document.getElementById("description");
let dueDateInput = document.getElementById("dueDate");
let priorityInput = document.getElementById("priority");

let addButton = document.getElementById("submit");
let displayButton = document.getElementById("display");
let clearButton = document.getElementById("clear");

let taskContainer = document.getElementById("card");
let searchInput = document.getElementById("searchInput");
let searchText = "";
let filterButtons = document.querySelectorAll(".filter-btn");
let currentFilter = "All";

// Filter button events
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });

});

// Search event
searchInput.addEventListener("input", function () {

    searchText = searchInput.value.toLowerCase().trim();

    renderTasks();

});


   

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Track editing task
let editingId = null;

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update Dashboard Statistics
function updateDashboardStats() {

    let total = tasks.length;

    let pending = tasks.filter(task =>
        task.status === "Pending"
    ).length;

    let completed = tasks.filter(task =>
        task.status === "Completed"
    ).length;

    // Get today's date in YYYY-MM-DD format
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, "0");
    let day = String(today.getDate()).padStart(2, "0");

    let todayDate = `${year}-${month}-${day}`;

    let overdue = tasks.filter(task =>
        task.status === "Pending" &&
        task.dueDate !== "" &&
        task.dueDate < todayDate
    ).length;

    // Display statistics
    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("overdueTasks").textContent = overdue;
}


// Add or update task
addButton.addEventListener("click", function () {

    let title = taskInput.value.trim();
    let description = descriptionInput.value.trim();
    let dueDate = dueDateInput.value;
    // Validate description
    if (description.length > 200) {
        alert("Description cannot exceed 200 characters!");
         descriptionInput.focus();
        return;
    }
    let priority = priorityInput.value;
    // Validate priority
    if (!["Low", "Medium", "High"].includes(priority)) {
        alert("Please select a valid priority!");
        priorityInput.focus();
        return;
    }

    // Validate title
    // Validate task title
    if (title === "") {
        alert("Please enter a task title!");
        taskInput.focus();
         return;
        }

    if (title.length < 3) {
        alert("Task title must contain at least 3 characters!");
        taskInput.focus();
        return;
        }
        // Validate due date
        if (dueDate !== "") {

        let selectedDate = new Date(dueDate + "T00:00:00");
        let today = new Date();

        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
        alert("Due date cannot be in the past!");
        dueDateInput.focus();
        return;
        }
    }

    if (editingId !== null) {

        let task = tasks.find(t => t.id === editingId);

        task.title = title;
        task.description = description;
        task.dueDate = dueDate;
        task.priority = priority;

        editingId = null;
        addButton.textContent = "Add Task";

        alert("Task updated successfully!");

    } else {

        let newTask = {
            id: Date.now(),
            title: title,
            description: description,
            dueDate: dueDate,
            priority: priority,
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);

        alert("Task added successfully!");
    }

    saveTasks();
    renderTasks();
    clearForm();
});

// Clear form
function clearForm() {
    taskInput.value = "";
    descriptionInput.value = "";
    dueDateInput.value = "";
    priorityInput.value = "Medium";

    editingId = null;
    addButton.textContent = "Add Task";
}

// Display tasks
displayButton.addEventListener("click", renderTasks);

// Render task list
function renderTasks() {

    updateDashboardStats();

    taskContainer.innerHTML = "";

    if (tasks.length === 0) {
        taskContainer.innerHTML =
            '<p class="empty-message">No tasks available. Add your first task!</p>';
        return;
    }

   let filteredTasks = tasks;

// Filter by status
if (currentFilter !== "All") {
    filteredTasks = filteredTasks.filter(task =>
        task.status === currentFilter
    );
}

// Search by task title
if (searchText !== "") {
    filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchText)
    );
}

if (filteredTasks.length === 0) {
    taskContainer.innerHTML =
        '<p class="empty-message">No tasks found in this category.</p>';
    return;
}

filteredTasks.forEach(task => {

        let div = document.createElement("div");
        div.className = "task-item";

        // Task title
        let title = document.createElement("h3");
        title.textContent = task.title;

        // Description
        let description = document.createElement("p");
        description.className = "task-description";
        description.textContent = task.description || "No description";

        // Due date
        let date = document.createElement("p");
        date.className = "task-date";

        if (task.dueDate) {
            date.textContent = "Due: " + task.dueDate;
        } else {
            date.textContent = "No due date";
        }

        // Priority
        let priority = document.createElement("span");
        priority.className = "priority " + task.priority.toLowerCase();
        priority.textContent = task.priority;

        // Status
        let status = document.createElement("button");
        status.className = "status-button";
        status.textContent = task.status;

        // Overdue check
        let today = new Date();
        today.setHours(0, 0, 0, 0);

        let overdue = task.dueDate &&
            new Date(task.dueDate + "T00:00:00") < today &&
            task.status === "Pending";

        if (overdue) {
            let overdueLabel = document.createElement("span");
            overdueLabel.className = "overdue-label";
            overdueLabel.textContent = "OVERDUE";
            div.appendChild(overdueLabel);
        }

        // Change status
        status.addEventListener("click", function () {

            task.status =
                task.status === "Pending" ? "Completed" : "Pending";

            saveTasks();
            renderTasks();
        });

        // Edit button
        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function () {

            taskInput.value = task.title;
            descriptionInput.value = task.description;
            dueDateInput.value = task.dueDate;
            priorityInput.value = task.priority;

            editingId = task.id;
            addButton.textContent = "Update Task";

            taskInput.focus();
        });

        // Delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function () {

            if (confirm("Are you sure you want to delete this task?")) {

                tasks = tasks.filter(t => t.id !== task.id);

                saveTasks();
                renderTasks();
            }
        });

        // Add elements to task card
        div.appendChild(title);
        div.appendChild(description);
        div.appendChild(date);
        div.appendChild(priority);
        div.appendChild(status);
        div.appendChild(editButton);
        div.appendChild(deleteButton);

        taskContainer.appendChild(div);
    });
}

// Clear all tasks
clearButton.addEventListener("click", function () {

    if (tasks.length === 0) {
        alert("No tasks to clear!");
        return;
    }

    if (confirm("Delete all tasks?")) {
        tasks = [];

        saveTasks();
        renderTasks();
        clearForm();
    }
});

// Initial display
renderTasks();
