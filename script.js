// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array calle
// TODO: Call the render function to update the table with the new tasks.


// Section 2: App State Variables
let tasks = [];

const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

console.log(taskForm)
console.log(taskTable)

// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault(); // this function stops our form from reloading the page

    // TODO: Get form input values
    const taskName = document.getElementById("taskName").value
    const taskDescription = document.getElementById("taskDescription").value
    const taskDeadline = document.getElementById("taskDeadline").value

    // TODO: Validate input fields
    // if(taskName === null || taskDescription === null){
    //     alert("Task name and deadline are required!")
    // }

    if (taskName == "" || taskDeadline == "") {
        alert("Task name and deadline are required!")
        return
    }

    // TODO: Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline, complete: false })

    render();
}

// Function to render tasks in the table
function render() {
    // TODO: Use array methods to create a new table row of data for each item in the arr
    taskTable.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td>${task.complete ? 'Done' : '<button onclick="markTaskComplete(this)">Complete</button>'}</td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
        `).join('');


}

function markTaskComplete(buttonComplete) {
    const row = buttonComplete.closest('tr');
    const rowIndex = Array.from(taskTable.querySelectorAll('tr')).indexOf(row);
    if (rowIndex >= 0 && rowIndex < tasks.length) {
        tasks[rowIndex].complete = true;
        render();
    }
}

function removeTask(buttonRemove) {
    const row = buttonRemove.closest('tr');
    const rowIndex = Array.from(taskTable.querySelectorAll('tr')).indexOf(row);
    if (rowIndex >= 0 && rowIndex < tasks.length) {
        tasks.splice(rowIndex, 1);
        render();
    }
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// Call the init function to set up the initial state of the app
init();
