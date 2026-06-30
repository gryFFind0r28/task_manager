let tasks = [];
let id = 1;

function addTask() {

    let employee = document.getElementById("employee").value;
    let title = document.getElementById("title").value;
    let status = document.getElementById("status").value;

    if (employee === "" || title === "") {
        alert("Please fill all fields.");
        return;
    }

    tasks.push({
        id: id++,
        employee: employee,
        title: title,
        status: status
    });

    displayTasks();

    document.getElementById("employee").value = "";
    document.getElementById("title").value = "";
    document.getElementById("status").value = "Pending";
}

function displayTasks() {

    let table = document.getElementById("taskTable");
    table.innerHTML = "";

    tasks.forEach((task, index) => {

        table.innerHTML += `
        <tr>
            <td>${task.id}</td>
            <td>${task.employee}</td>
            <td>${task.title}</td>
            <td>${task.status}</td>
            <td>
                <button class="edit" onclick="editTask(${index})">Edit</button>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteTask(index) {

    tasks.splice(index, 1);
    displayTasks();
}

function editTask(index) {

    let task = tasks[index];

    document.getElementById("employee").value = task.employee;
    document.getElementById("title").value = task.title;
    document.getElementById("status").value = task.status;

    tasks.splice(index, 1);

    displayTasks();
}

function logout() {

    window.location.href = "login.html";
}