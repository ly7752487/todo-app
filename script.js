const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const activeCnt = document.getElementById('activeCnt');
const completedCnt = document.getElementById('completedCnt');

const STORAGE_KEY = 'todoList';

// 初始化
window.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    renderTodos();
});

// 添加任务事件
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 添加任务
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        alert('请输入任务内容');
        return;
    }

    const todos = getTodos();
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    todos.push(newTodo);
    saveTodos(todos);
    todoInput.value = '';
    todoInput.focus();
    renderTodos();
}

// 删除任务
function deleteTodo(id) {
    if (confirm('确定要删除这个任务吗？')) {
        let todos = getTodos();
        todos = todos.filter(todo => todo.id !== id);
        saveTodos(todos);
        renderTodos();
    }
}

// 切换任务完成状态
function toggleTodo(id) {
    const todos = getTodos();
    const todo = todos.find(t => t.id === id);
    
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos(todos);
        renderTodos();
    }
}

// 获取所有任务
function getTodos() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// 保存任务
function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 加载任务（从localStorage）
function loadTodos() {
    // 如果localStorage中没有数据，可以初始化一些示例数据
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        // 可选：添加欢迎提示
    }
}

// 渲染任务列表
function renderTodos() {
    const todos = getTodos();
    todoList.innerHTML = '';

    // 计算统计数据
    const active = todos.filter(t => !t.completed);
    const completed = todos.filter(t => t.completed);

    activeCnt.textContent = active.length;
    completedCnt.textContent = completed.length;

    // 渲染为空状态
    if (todos.length === 0) {
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');

    // 先渲染未完成的任务，再渲染已完成的
    const sortedTodos = [
        ...active,
        ...completed
    ];

    sortedTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input 
                type="checkbox" 
                class="checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${todo.id})"
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">删除</button>
        `;
        todoList.appendChild(li);
    });
}

// 转义HTML特殊字符，防止XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}