// frontend/app.js
//
// La URL base asume que el backend está corriendo en http://localhost:8080
// y que el prefijo del controlador es /api/todos, como lo requiere el enunciado.
const API_URL = 'http://localhost:8081/api/todos';

// ----------------------
// Módulo de Interacción con la API
// ----------------------

async function fetchTasks() { // HU-01
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return [];
    }
}

async function createTaskAPI(title) { // HU-02
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: title })
        });

        const data = await response.json();

        if (response.status === 400) {
            displayError(data.error); // Error: Title is required / Title too short
            return null;
        }

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        displayError(null);
        return data; // Retorna la tarea creada
    } catch (error) {
        console.error("Error creating task:", error);
        displayError("An unexpected error occurred while creating the task.");
        return null;
    }
}

async function toggleTaskAPI(id) { // HU-03
    const url = `${API_URL}/${id}/toggle`;
    try {
        const response = await fetch(url, { method: 'PUT' });

        if (response.status === 404) {
            const data = await response.json();
            alert(`Error (404): ${data.error}`);
            return null;
        }

        if (!response.ok) {
             throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json(); // Retorna la tarea actualizada
    } catch (error) {
        console.error("Error toggling task:", error);
        alert("An unexpected error occurred while toggling the task.");
        return null;
    }
}

async function deleteTaskAPI(id) { // HU-04
    const url = `${API_URL}/${id}`;
    try {
        const response = await fetch(url, { method: 'DELETE' });

        if (response.status === 404) {
            const data = await response.json();
            alert(`Error (404): ${data.error}`);
            return false;
        }

        if (!response.ok) {
             throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return true;
    } catch (error) {
        console.error("Error deleting task:", error);
        alert("An unexpected error occurred while deleting the task.");
        return false;
    }
}


// ----------------------
// Lógica y DOM
// ----------------------

const taskList = document.getElementById('task-list');
const newTaskTitleInput = document.getElementById('new-task-title');
const errorMessageElement = document.getElementById('error-message');


function displayError(message) {
    if (message) {
        errorMessageElement.textContent = `Error: ${message}`;
        errorMessageElement.classList.remove('hidden');
    } else {
        errorMessageElement.textContent = '';
        errorMessageElement.classList.add('hidden');
    }
}

/**
 * Dibuja una sola tarea, usando SOLO clases Tailwind.
 * @param {Object} task La tarea a renderizar.
 */
function renderTask(task) {
    const li = document.createElement('li');
    // Clases Tailwind minimalistas
    const bgColor = task.done ? 'bg-green-200' : 'bg-gray-200';
    const textDecoration = task.done ? 'line-through text-gray-600' : 'text-gray-900';

    li.className = `flex items-center justify-between p-2 ${bgColor}`; // Contenedor de tarea
    li.innerHTML = `
        <span class="text-base font-medium ${textDecoration} flex-grow">${task.id}. ${task.title}</span>
        <div class="space-x-1">
            <button
                data-id="${task.id}"
                data-action="toggle"
                class="bg-yellow-500 text-white text-xs p-1 hover:bg-yellow-600"
            >
                Toggle
            </button>
            <button
                data-id="${task.id}"
                data-action="delete"
                class="bg-red-500 text-white text-xs p-1 hover:bg-red-600"
            >
                Delete
            </button>
        </div>
    `;

    return li;
}

async function loadTasks() { // HU-01
    taskList.innerHTML = '<li id="loading-message" class="text-gray-500 italic">Loading tasks...</li>';
    const tasks = await fetchTasks();

    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="text-gray-500 italic p-2">No tasks found.</li>';
        return;
    }

    tasks.forEach(task => {
        taskList.appendChild(renderTask(task));
    });
}

// Global function linked to the "Add" button in HTML
window.addTask = async function() { // HU-02
    const title = newTaskTitleInput.value.trim();

    // Validación mínima del lado del cliente (para evitar una llamada innecesaria a la API)
    if (title.length < 3) {
        displayError("Title must be at least 3 characters long.");
        return;
    }

    const newTask = await createTaskAPI(title);

    if (newTask) {
        await loadTasks();
        newTaskTitleInput.value = ''; // Clear input
    }
}

// Event delegation for Toggle and Delete buttons
taskList.addEventListener('click', async (event) => { // HU-03, HU-04
    const target = event.target;
    const id = target.getAttribute('data-id');
    const action = target.getAttribute('data-action');

    if (id && action) {
        const taskId = parseInt(id);

        if (action === 'toggle') {
            await toggleTaskAPI(taskId);
            await loadTasks(); // Reload to reflect status change
        } else if (action === 'delete') {
            const success = await deleteTaskAPI(taskId);
            if (success) {
                await loadTasks(); // Reload to remove task from list
            }
        }
    }
});


// Start application on page load
document.addEventListener('DOMContentLoaded', loadTasks);