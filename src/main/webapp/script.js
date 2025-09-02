// Category data
const categories = [
    { icon: " ", name: "Food & Drinks" },
    { icon: " ", name: "Groceries" },
    { icon: "️ ", name: "Shopping" },
    { icon: " ", name: "Transport" },
    { icon: " ", name: "Entertainment" },
    { icon: " ", name: "Utilities" },
    { icon: "️ ", name: "Health & Fitness" },
    { icon: " ", name: "Home" },
    { icon: " ", name: "Savings" }
];

// Example expense records
let expenses = [
    { date: '2025-01-11', desc: "Rent payment", category: "Home", amount: 1100.00 },
    { date: '2025-01-11', desc: "Internet and phone plan", category: "Utilities", amount: 50.00 },
    { date: '2025-01-11', desc: "Electricity and water", category: "Utilities", amount: 120.00 },
    { date: '2025-01-05', desc: "Weekly groceries", category: "Groceries", amount: 60.00 },
    { date: '2025-01-05', desc: "Dining out", category: "Food & Drinks", amount: 86.00 },
    { date: '2025-01-01', desc: "Gym membership", category: "Health & Fitness", amount: 100.00 }
];

// Helper to group expenses by date
function groupByDate(expensesArr) {
    return expensesArr.reduce((acc, e) => {
        acc[e.date] = acc[e.date] || [];
        acc[e.date].push(e);
        return acc;
    }, {});
}

// Focus indicator on cards (accessibility)
function setCategoryFocus() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.setAttribute('tabindex', '0');
    });
}

// Render category cards with totals
function renderCategories() {
    const el = document.getElementById('categories');
    el.innerHTML = '';
    categories.forEach(cat => {
        const catSum = expenses
            .filter(e => e.category === cat.name)
            .reduce((sum, e) => sum + e.amount, 0)
            .toFixed(2);
        el.innerHTML += `
                    <div class="category-card" aria-label="Category: ${cat.name}, Total: $${catSum}">
                        <div class="category-title">${cat.icon} ${cat.name}</div>
                        <div class="category-amount">$${catSum}</div>
                    </div>
                `;
    });
    setCategoryFocus();
}

// Render expenses grouped by selected time frame
function renderExpenses(view = "Daily") {
    const el = document.getElementById('expenses-list');
    el.innerHTML = '';
    let grouped;
    if (view === "Daily") {
        grouped = groupByDate(expenses.sort((a, b) => b.date.localeCompare(a.date)));
    } else {
        el.innerHTML = `<div style="color:#8edbf0;font-size:1.05rem;">${view} view is under construction.</div>`;
        return;
    }
    for (let date in grouped) {
        const sum = grouped[date].reduce((a, e) => a + e.amount, 0).toFixed(2);
        el.innerHTML += `
                    <div class="date-section">
                        <div class="date-header">${new Date(date).toLocaleDateString(undefined, {weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'})} &nbsp; | &nbsp; $${sum}</div>
                        ${grouped[date].map(e => `
                            <div class="expense-entry" tabindex="0" aria-label="${e.desc}, ${e.category}, $${e.amount.toFixed(2)}">
                                <div>${e.desc}</div>
                                <div class="expense-meta">
                                    <span class="expense-category">${e.category}</span>
                                    <span class="expense-amount">$${e.amount.toFixed(2)}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
    }
}

// Category <select> population
function renderCategorySelect() {
    const select = document.getElementById('category');
    select.innerHTML = '<option value="" disabled selected>Select category</option>';
    categories.forEach(c => {
        select.innerHTML += `<option value="${c.name}">${c.name}</option>`;
    });
}

// Add expense with feedback message
function showMessage(text, duration = 2000) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', duration);
}

document.getElementById('expense-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const date = document.getElementById('date').value;
    const desc = document.getElementById('desc').value.trim();
    const category = document.getElementById('category').value;
    const amount = parseFloat(document.getElementById('amount').value);
    if (!date || !desc || !category || !(amount > 0)) {
        showMessage("Please fill all required fields correctly.", 2400);
        return;
    }
    expenses.push({ date, desc, category, amount });
    renderCategories();
    renderExpenses(document.querySelector('.tabs .active').textContent);
    this.reset();
    showMessage("Expense added successfully!", 1800);
});

// Tab navigation for views (expand for other options)
document.querySelectorAll('.tabs button').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderExpenses(this.textContent);
    });
});

// Initial rendering
renderCategories();
renderCategorySelect();
renderExpenses();

// Accessibility: focus on first input in form on load
window.onload = function() { document.getElementById('date').focus(); }

// Render expenses grouped by selected time frame
function renderExpenses(view = "Daily") {
    const el = document.getElementById('expenses-list');
    el.innerHTML = '';
    let grouped;
    if (view === "Daily") {
        grouped = groupByDate(expenses.sort((a, b) => b.date.localeCompare(a.date)));
    } else {
        el.innerHTML = `<div style="color:#8edbf0;font-size:1.05rem;">${view} view is under construction.</div>`;
        return;
    }
    for (let date in grouped) {
        const sum = grouped[date].reduce((a, e) => a + e.amount, 0).toFixed(2);
        el.innerHTML += `
            <div class="date-section">
                <div class="date-header">${new Date(date).toLocaleDateString(undefined, {weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'})} &nbsp; | &nbsp; $${sum}</div>
                ${grouped[date].map((e, index) => `
                    <div class="expense-entry" tabindex="0" aria-label="${e.desc}, ${e.category}, $${e.amount.toFixed(2)}">
                        <div>${e.desc}</div>
                        <div class="expense-meta">
                            <span class="expense-category">${e.category}</span>
                            <span class="expense-amount">$${e.amount.toFixed(2)}</span>
                            <button class="delete-btn" aria-label="Delete ${e.desc}" onclick="deleteExpense(${index}, '${date}')">🗑️</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Delete expense function
function deleteExpense(index, date) {
    const grouped = groupByDate(expenses);
    const expenseToDelete = grouped[date][index];

    // Remove the expense from the array
    expenses = expenses.filter(e => e !== expenseToDelete);

    // Re-render categories and expenses
    renderCategories();
    renderExpenses(document.querySelector('.tabs .active').textContent);
    showMessage("Expense deleted successfully!", 1800);
}