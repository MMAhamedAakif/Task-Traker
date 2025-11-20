
        let tasks = [];
        let taskIdCounter = 0;

        function addTask() {
            const taskInput = document.getElementById('taskInput');
            const categorySelect = document.getElementById('categorySelect');
            const taskText = taskInput.value.trim();

            if (taskText === '') {
                alert('Please enter a task!');
                return;
            }

            const task = {
                id: taskIdCounter++,
                text: taskText,
                category: categorySelect.value,
                completed: false
            };

            tasks.push(task);
            taskInput.value = '';
            renderTasks();
        }

        function toggleComplete(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                renderTasks();
            }
        }

        function removeTask(taskId) {
            tasks = tasks.filter(t => t.id !== taskId);
            renderTasks();
        }

        function clearAllTasks() {
            if (tasks.length === 0) {
                return;
            }
            if (confirm('Are you sure you want to clear all tasks?')) {
                tasks = [];
                renderTasks();
            }
        }

        function filterTasks() {
            renderTasks();
        }

        function renderTasks() {
            const taskList = document.getElementById('taskList');
            const filterValue = document.getElementById('filterSelect').value;
            
            let filteredTasks = tasks;
            if (filterValue !== 'all') {
                filteredTasks = tasks.filter(task => task.category === filterValue);
            }

            if (filteredTasks.length === 0) {
                taskList.innerHTML = '<div class="empty-state">No tasks to display. Add one above!</div>';
                return;
            }

            taskList.innerHTML = filteredTasks.map(task => `
                <li class="task-item ${task.category}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.completed ? 'checked' : ''} 
                        onchange="toggleComplete(${task.id})"
                    >
                    <div class="task-content">
                        <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                        <span class="task-category ${task.category}">${task.category}</span>
                    </div>
                    <button class="btn btn-remove" onclick="removeTask(${task.id})">Remove</button>
                </li>
            `).join('');
        }

        // Allow adding task with Enter key
        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Initial render
        renderTasks();
    