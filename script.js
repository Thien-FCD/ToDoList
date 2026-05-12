let tasks =JSON.parse(localStorage.getItem('tasks')) || [];
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

    function renderTasks() {
        taskList.innerHTML = '';    
        tasks.forEach((task, index) => {
            const li = document.createElement('li');

            const span = document.createElement('span');
            span.className ='task-item'
            span.textContent = task.text;
            if(task.completed) span.classList.add('completed');

            span.onclick = () => ToggleTask(index);

            const deleteButton = document.createElement('button');
            deleteButton.className = 'delete-btn    ';
            deleteButton.textContent = 'Delete';
            deleteButton.onclick = () => DeleteTask(index);
            li.appendChild(span);
            li.appendChild(deleteButton);
            taskList.appendChild(li);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function AddTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;
        const newTask = { text: taskText, completed: false };
        tasks.push(newTask);
        taskInput.value = '';
        renderTasks();
    }

    function DeleteTask(index) {
        tasks.splice(index, 1);
        renderTasks();
    }

    function ToggleTask(index) {
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    }

    addTaskButton.onclick = AddTask;
    taskInput.onkeypress = (e) => {
        if (e.key === 'Enter') AddTask();
    };

    renderTasks();