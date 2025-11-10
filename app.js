// Lock-In Focus & Task Manager Application

class LockInApp {
    constructor() {
        this.tasks = this.loadFromStorage('tasks') || [];
        this.focusSessions = this.loadFromStorage('focusSessions') || 0;
        this.currentFilter = 'all';
        this.timer = null;
        this.timerSeconds = 25 * 60; // Default 25 minutes
        this.timerRunning = false;
        this.reminderInterval = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTasks();
        this.updateTimerDisplay();
        this.updateFocusStats();
        this.startReminderChecker();
        this.requestNotificationPermission();
    }

    // Storage Management
    saveToStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    loadFromStorage(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Add Task
        document.getElementById('addTask').addEventListener('click', () => this.addTask());
        document.getElementById('taskTitle').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Timer Controls
        document.getElementById('startTimer').addEventListener('click', () => this.startTimer());
        document.getElementById('pauseTimer').addEventListener('click', () => this.pauseTimer());
        document.getElementById('resetTimer').addEventListener('click', () => this.resetTimer());

        // Timer Presets
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const minutes = parseInt(e.target.dataset.minutes);
                this.setTimerMinutes(minutes);
            });
        });

        // Task Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });
    }

    // Notification Permission
    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    // Task Management
    addTask() {
        const titleInput = document.getElementById('taskTitle');
        const categorySelect = document.getElementById('taskCategory');
        const scheduleInput = document.getElementById('taskSchedule');

        const title = titleInput.value.trim();
        if (!title) {
            alert('Please enter a task title');
            return;
        }

        const task = {
            id: Date.now(),
            title: title,
            category: categorySelect.value,
            scheduled: scheduleInput.value || null,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveToStorage('tasks', this.tasks);
        this.renderTasks();

        // Clear inputs
        titleInput.value = '';
        scheduleInput.value = '';

        // Show notification if scheduled
        if (task.scheduled) {
            this.showNotification('Task Scheduled', `"${task.title}" has been scheduled`);
        }
    }

    toggleTaskComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveToStorage('tasks', this.tasks);
            this.renderTasks();
        }
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.saveToStorage('tasks', this.tasks);
        this.renderTasks();
    }

    filterTasks() {
        let filtered = this.tasks;

        switch (this.currentFilter) {
            case 'self':
                filtered = this.tasks.filter(t => t.category === 'self');
                break;
            case 'work':
                filtered = this.tasks.filter(t => t.category === 'work');
                break;
            case 'scheduled':
                filtered = this.tasks.filter(t => t.scheduled);
                break;
            default:
                filtered = this.tasks;
        }

        return filtered;
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        const filtered = this.filterTasks();

        if (filtered.length === 0) {
            taskList.innerHTML = `
                <div class="empty-state">
                    <p>No tasks found. Add a task to get started!</p>
                </div>
            `;
            return;
        }

        taskList.innerHTML = filtered.map(task => this.createTaskHTML(task)).join('');

        // Add event listeners to task elements
        filtered.forEach(task => {
            const checkbox = document.querySelector(`[data-task-id="${task.id}"] .task-checkbox`);
            const deleteBtn = document.querySelector(`[data-task-id="${task.id}"] .delete-btn`);

            if (checkbox) {
                checkbox.addEventListener('change', () => this.toggleTaskComplete(task.id));
            }
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => this.deleteTask(task.id));
            }
        });

        this.updateReminders();
    }

    createTaskHTML(task) {
        const scheduledInfo = task.scheduled ? this.getScheduleInfo(task.scheduled) : null;
        const scheduledHTML = scheduledInfo ? `
            <div class="task-schedule ${scheduledInfo.class}">
                📅 ${scheduledInfo.text}
            </div>
        ` : '';

        return `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div class="task-left">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} />
                    <div class="task-content">
                        <div class="task-title">${this.escapeHTML(task.title)}</div>
                        <div class="task-meta">
                            <span class="task-category ${task.category}">${task.category === 'self' ? 'Self-Assigned' : 'Work'}</span>
                            ${scheduledHTML}
                        </div>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn delete-btn">Delete</button>
                </div>
            </div>
        `;
    }

    getScheduleInfo(scheduled) {
        const now = new Date();
        const scheduleDate = new Date(scheduled);
        const diffMs = scheduleDate - now;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMs < 0) {
            return { text: 'Overdue', class: 'overdue' };
        } else if (diffMins < 60) {
            return { text: `In ${diffMins} min`, class: 'upcoming' };
        } else if (diffHours < 24) {
            return { text: `In ${diffHours} hour${diffHours > 1 ? 's' : ''}`, class: 'upcoming' };
        } else if (diffDays < 7) {
            return { text: `In ${diffDays} day${diffDays > 1 ? 's' : ''}`, class: '' };
        } else {
            return { text: scheduleDate.toLocaleDateString(), class: '' };
        }
    }

    escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Reminder System
    updateReminders() {
        const remindersList = document.getElementById('remindersList');
        const upcomingTasks = this.tasks
            .filter(t => t.scheduled && !t.completed)
            .map(t => ({
                ...t,
                scheduledDate: new Date(t.scheduled)
            }))
            .filter(t => t.scheduledDate > new Date())
            .sort((a, b) => a.scheduledDate - b.scheduledDate)
            .slice(0, 5);

        if (upcomingTasks.length === 0) {
            remindersList.innerHTML = `
                <div class="empty-state">
                    <p>No upcoming reminders</p>
                </div>
            `;
            return;
        }

        remindersList.innerHTML = upcomingTasks.map(task => `
            <div class="reminder-item">
                <div class="reminder-content">
                    <h3>${this.escapeHTML(task.title)}</h3>
                    <div class="reminder-time">
                        ${task.scheduledDate.toLocaleString()}
                    </div>
                </div>
                <div class="task-category ${task.category}">
                    ${task.category === 'self' ? 'Self-Assigned' : 'Work'}
                </div>
            </div>
        `).join('');
    }

    startReminderChecker() {
        // Check for reminders every minute
        this.reminderInterval = setInterval(() => {
            this.checkReminders();
        }, 60000); // Check every minute

        // Also check immediately
        this.checkReminders();
    }

    checkReminders() {
        const now = new Date();
        const upcomingTasks = this.tasks.filter(task => {
            if (!task.scheduled || task.completed || task.notified) return false;

            const scheduledDate = new Date(task.scheduled);
            const diffMs = scheduledDate - now;
            const diffMins = Math.floor(diffMs / 60000);

            // Notify 5 minutes before or if overdue
            return diffMins <= 5 && diffMins >= -5;
        });

        upcomingTasks.forEach(task => {
            this.showNotification('Task Reminder', `"${task.title}" is due soon!`);
            task.notified = true;
        });

        if (upcomingTasks.length > 0) {
            this.saveToStorage('tasks', this.tasks);
        }
    }

    showNotification(title, body) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: body,
                icon: '🎯',
                badge: '🎯'
            });
        }
    }

    // Focus Timer
    setTimerMinutes(minutes) {
        if (this.timerRunning) {
            alert('Please stop the current timer first');
            return;
        }
        this.timerSeconds = minutes * 60;
        this.updateTimerDisplay();
    }

    startTimer() {
        if (this.timerRunning) return;

        this.timerRunning = true;
        document.getElementById('startTimer').disabled = true;
        document.getElementById('pauseTimer').disabled = false;
        document.body.classList.add('focus-mode');
        document.querySelector('.timer-display').classList.add('timer-active');

        this.timer = setInterval(() => {
            this.timerSeconds--;
            this.updateTimerDisplay();

            if (this.timerSeconds <= 0) {
                this.timerComplete();
            }
        }, 1000);
    }

    pauseTimer() {
        this.timerRunning = false;
        clearInterval(this.timer);
        document.getElementById('startTimer').disabled = false;
        document.getElementById('pauseTimer').disabled = true;
        document.body.classList.remove('focus-mode');
        document.querySelector('.timer-display').classList.remove('timer-active');
    }

    resetTimer() {
        this.pauseTimer();
        this.timerSeconds = 25 * 60;
        this.updateTimerDisplay();
    }

    timerComplete() {
        this.pauseTimer();
        this.focusSessions++;
        this.saveToStorage('focusSessions', this.focusSessions);
        this.updateFocusStats();
        this.showNotification('Focus Session Complete!', 'Great job! Take a break.');

        // Play a sound or alert
        alert('🎉 Focus session complete! Great work!');

        this.resetTimer();
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timerSeconds / 60);
        const seconds = this.timerSeconds % 60;
        document.getElementById('timerDisplay').textContent =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    updateFocusStats() {
        document.getElementById('sessionCount').textContent = this.focusSessions;
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new LockInApp();
});
