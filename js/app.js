const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    progressBar.style.width = percent + "%";
    progressText.textContent = `${percent}% Complete`;
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = 'task-item';

        const left = document.createElement('div');
        left.className = 'task-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const title = document.createElement('span');
        title.className = 'task-title' + (task.completed ? ' completed' : '');
        title.textContent = task.title;
        title.contentEditable = false;

        left.appendChild(checkbox);
        left.appendChild(title);

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const editBtn = document.createElement('button');
        editBtn.innerHTML = '✏';
        editBtn.title = 'Edit';
        editBtn.addEventListener('click', () => {
            if (!title.isContentEditable) {
                title.contentEditable = true;
                title.focus();
                editBtn.innerHTML = '💾';
                editBtn.title = 'Save';
            } else {
                title.contentEditable = false;
                tasks[idx].title = title.textContent.trim();
                saveTasks();
                renderTasks();
            }
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '🗑';
        deleteBtn.title = 'Delete';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(idx, 1);
            saveTasks();
            renderTasks();
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(left);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
    updateProgress();
}

addTaskBtn.addEventListener('click', () => {
    const val = taskInput.value.trim();
    if (val) {
        tasks.push({ title: val, completed: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTaskBtn.click();
    }
});

renderTasks();