class TodoApp {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.searchTerm = '';
        
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.searchInput = document.getElementById('searchInput');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.todosList = document.getElementById('todosList');
        this.todoStats = document.getElementById('todoStats');
        this.noResultsMessage = document.getElementById('noResultsMessage');
        
        this.searchTimer = null;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderTodos();
        this.updateStats();
    }

    bindEvents() {
        // Add todo
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });

        // Search with debouncing
        this.searchInput.addEventListener('input', (e) => {
            this.debouncedSearch(e.target.value);
        });

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.getAttribute('data-filter'));
            });
        });

        // Event delegation for todo interactions
        this.todosList.addEventListener('click', (e) => {
            if (e.target.classList.contains('todo-checkbox')) {
                const todoId = parseInt(e.target.closest('.todo-item').getAttribute('data-id'));
                this.toggleTodo(todoId);
            } else if (e.target.classList.contains('delete-btn')) {
                const todoId = parseInt(e.target.closest('.todo-item').getAttribute('data-id'));
                this.deleteTodo(todoId);
            }
        });
    }

    debouncedSearch(searchTerm) {
        // Clear existing timer
        if (this.searchTimer) {
            clearTimeout(this.searchTimer);
        }
        
        // Set new timer for 400ms delay
        this.searchTimer = setTimeout(() => {
            this.searchTerm = searchTerm.toLowerCase().trim();
            this.renderTodos();
        }, 400);
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        
        if (!text) {
            this.todoInput.focus();
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo); // Add to beginning
        this.todoInput.value = '';
        this.saveTodos();
        this.renderTodos();
        this.updateStats();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.renderTodos();
            this.updateStats();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.renderTodos();
        this.updateStats();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            }
        });
        
        this.renderTodos();
    }

    getFilteredTodos() {
        let filtered = this.todos;

        // Apply search filter
        if (this.searchTerm) {
            filtered = filtered.filter(todo => 
                todo.text.toLowerCase().includes(this.searchTerm)
            );
        }

        // Apply status filter
        switch (this.currentFilter) {
            case 'active':
                filtered = filtered.filter(todo => !todo.completed);
                break;
            case 'completed':
                filtered = filtered.filter(todo => todo.completed);
                break;
            // 'all' shows all todos
        }

        return filtered;
    }

    renderTodos() {
        const filteredTodos = this.getFilteredTodos();
        
        if (this.todos.length === 0) {
            this.todosList.innerHTML = '<li class="empty-state">No todos yet. Add one above!</li>';
            this.noResultsMessage.classList.add('hidden');
            return;
        }

        if (filteredTodos.length === 0) {
            this.todosList.innerHTML = '';
            this.noResultsMessage.classList.remove('hidden');
            return;
        }

        this.noResultsMessage.classList.add('hidden');
        
        this.todosList.innerHTML = filteredTodos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}"></div>
                <div class="todo-text">${this.escapeHtml(todo.text)}</div>
                <div class="todo-timestamp">${this.formatTimestamp(todo.createdAt)}</div>
                <button class="delete-btn" title="Delete todo">×</button>
            </li>
        `).join('');
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        this.todoStats.textContent = `📝 Todo List (${total} total, ${completed} completed)`;
    }

    saveTodos() {
        try {
            localStorage.setItem('todos', JSON.stringify(this.todos));
        } catch (error) {
            console.error('Error saving todos to localStorage:', error);
        }
    }

    loadTodos() {
        try {
            const stored = localStorage.getItem('todos');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading todos from localStorage:', error);
            return [];
        }
    }

    formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = (now - date) / (1000 * 60 * 60);
        
        if (diffInHours < 24) {
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
        } else if (diffInHours < 24 * 7) {
            return date.toLocaleDateString('en-US', {
                weekday: 'short',
                hour: '2-digit',
                minute: '2-digit'
            });
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the todo app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
