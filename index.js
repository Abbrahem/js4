// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get references to DOM elements
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const tasksList = document.getElementById('tasksList');
    const taskCount = document.getElementById('taskCount');
    const sortBtn = document.getElementById('sortBtn');
    const resetBtn = document.getElementById('resetBtn');
    const clearAllBtn = document.getElementById('clearAllBtn');
    
    // Arrays to store tasks - using array methods as requested
    let tasks = []; // Current tasks array
    let originalTasks = []; // Original order for reset functionality
    let taskIdCounter = 1; // Counter for unique task IDs
    
    // Function to update task count display
    function updateTaskCount() {
        taskCount.textContent = tasks.length;
    }
    
    // Function to render tasks list
    function renderTasks() {
        // Clear the current list
        tasksList.innerHTML = '';
        
        if (tasks.length === 0) {
            // Show empty state
            const emptyState = document.createElement('li');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <div class="empty-icon">📋</div>
                <p>لا توجد مهام حتى الآن</p>
                <small>أضف مهمتك الأولى أعلاه</small>
            `;
            tasksList.appendChild(emptyState);
        } else {
            // Render each task
            tasks.forEach((task, index) => {
                const taskItem = document.createElement('li');
                taskItem.className = 'task-item';
                taskItem.innerHTML = `
                    <div class="task-content">
                        <div class="task-text">${task.text}</div>
                        <div class="task-number">مهمة رقم ${index + 1}</div>
                    </div>
                    <button class="delete-btn" data-task-id="${task.id}">حذف</button>
                `;
                tasksList.appendChild(taskItem);
            });
        }
        
        updateTaskCount();
    }
    
    // Function to add new task using push method
    function addTask() {
        const taskText = taskInput.value.trim();
        
        if (taskText === '') {
            alert('يرجى إدخال نص المهمة!');
            taskInput.focus();
            return;
        }
        
        if (taskText.length > 100) {
            alert('نص المهمة طويل جداً! الحد الأقصى 100 حرف.');
            return;
        }
        
        // Create new task object
        const newTask = {
            id: taskIdCounter++,
            text: taskText,
            createdAt: new Date()
        };
        
        // Use push method to add task to array
        tasks.push(newTask);
        originalTasks.push({...newTask}); // Keep copy for reset
        
        // Clear input and render
        taskInput.value = '';
        renderTasks();
        
        // Focus back on input for easy adding
        taskInput.focus();
    }
    
    // Function to delete task using splice method
    function deleteTask(taskId) {
        // Find task index
        const taskIndex = tasks.findIndex(task => task.id === parseInt(taskId));
        
        if (taskIndex !== -1) {
            // Add removing animation
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`).closest('.task-item');
            taskElement.classList.add('removing');
            
            // Remove from arrays using splice method
            setTimeout(() => {
                tasks.splice(taskIndex, 1);
                
                // Also remove from original tasks
                const originalIndex = originalTasks.findIndex(task => task.id === parseInt(taskId));
                if (originalIndex !== -1) {
                    originalTasks.splice(originalIndex, 1);
                }
                
                renderTasks();
            }, 300);
        }
    }
    
    // Function to sort tasks alphabetically using sort method
    function sortTasksAlphabetically() {
        if (tasks.length === 0) {
            alert('لا توجد مهام للترتيب!');
            return;
        }
        
        // Use sort method to sort alphabetically
        tasks.sort((a, b) => {
            return a.text.localeCompare(b.text, 'ar');
        });
        
        renderTasks();
    }
    
    // Function to reset to original order
    function resetToOriginalOrder() {
        if (originalTasks.length === 0) {
            alert('لا توجد مهام لإعادة ترتيبها!');
            return;
        }
        
        // Reset tasks to original order
        tasks = [...originalTasks];
        renderTasks();
    }
    
    // Function to clear all tasks
    function clearAllTasks() {
        if (tasks.length === 0) {
            alert('لا توجد مهام لمسحها!');
            return;
        }
        
        if (confirm('هل أنت متأكد من حذف جميع المهام؟')) {
            // Clear both arrays
            tasks = [];
            originalTasks = [];
            renderTasks();
        }
    }
    
    // Event listener for add task button
    addTaskBtn.addEventListener('click', addTask);
    
    // Event listener for Enter key in input field
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    
    // Event listener for delete buttons (using event delegation)
    tasksList.addEventListener('click', function(event) {
        if (event.target.classList.contains('delete-btn')) {
            const taskId = event.target.getAttribute('data-task-id');
            deleteTask(taskId);
        }
    });
    
    // Event listeners for control buttons
    sortBtn.addEventListener('click', sortTasksAlphabetically);
    resetBtn.addEventListener('click', resetToOriginalOrder);
    clearAllBtn.addEventListener('click', clearAllTasks);
    
    // Initial render
    renderTasks();
    
    // Focus on input field when page loads
    taskInput.focus();
});