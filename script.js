let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById('new-task');
  const deadlineInput = document.getElementById('task-deadline');
  const text = input.value.trim();
  const deadline = deadlineInput.value;

  if (!text) {
    alert('Введіть текст завдання');
    return;
  }

  const task = {
    id: Date.now(),
    text,
    completed: false,
    deadline: deadline || null,
  };

  tasks.push(task);
  saveTasks();
  input.value = '';
  deadlineInput.value = '';
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const taskText = document.createElement('span');
    taskText.textContent = task.text;
    taskText.onclick = () => toggleTask(task.id);

    const deadlineText = document.createElement('span');
    deadlineText.className = 'deadline';
    if (task.deadline) {
      deadlineText.textContent = `До: ${task.deadline}`;
      checkDeadlineReminder(task);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Видалити';
    deleteBtn.onclick = () => deleteTask(task.id);

    li.appendChild(taskText);
    if (task.deadline) li.appendChild(deadlineText);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });

  document.querySelectorAll('.filters button').forEach(btn => {
    btn.classList.remove('active');
    if (btn.textContent.toLowerCase().includes(currentFilter)) {
      btn.classList.add('active');
    }
  });
}

function checkDeadlineReminder(task) {
  const today = new Date().toISOString().split('T')[0];
  if (task.deadline === today && !task.completed) {
    alert(`Нагадування: Сьогодні дедлайн для завдання "${task.text}"`);
  }
}

// Ініціалізація
renderTasks();
