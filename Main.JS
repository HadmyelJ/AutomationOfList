// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode');
    });
}

// Handle Meal Name Addition
function handleMealInput(event, listId) {
    if (event.key === 'Enter' && event.target.value.trim() !== '') {
        const name = event.target.value.trim();
        addNamePill(listId, name);
        event.target.value = '';
    }
}

function addNamePill(listId, name) {
    const list = document.getElementById(listId);
    if (!list) return;
    
    const pill = document.createElement('div');
    pill.className = 'name-pill';
    pill.innerHTML = `
        <span>${name}</span>
        <button class="remove-btn" onclick="this.parentElement.remove()">-</button>
    `;
    list.appendChild(pill);
}

// Initialize some rows
function initGridRows() {
    const rowsContainer = document.getElementById('data-rows');
    if (!rowsContainer) return;
    
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.className = 'grid-row';
        row.innerHTML = `
            <div class="t-box">T <input type="checkbox"></div>
            <input type="text" placeholder="name">
            <input type="text" placeholder="name">
        `;
        rowsContainer.appendChild(row);
    }
}

// Initialize on load
window.onload = () => {
    initGridRows();
    // Add some initial names to 1st meal as seen in sketch
    addNamePill('meal-1-list', 'Name');
    addNamePill('meal-1-list', 'Name');
    addNamePill('meal-1-list', 'Name');
};