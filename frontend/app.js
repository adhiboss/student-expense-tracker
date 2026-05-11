const API_URL = 'http://localhost:5000/api';

// DOM Elements
const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const addExpenseView = document.getElementById('add-expense-view');
const appContainer = document.getElementById('app-container');

const btnToggleView = document.getElementById('btn-toggle-view');
const btnFab = document.getElementById('fab-add');
const btnBack = document.getElementById('btn-back');
const btnCancel = document.getElementById('btn-cancel');

const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const formAddExpense = document.getElementById('add-expense-form');
const expenseListEl = document.getElementById('expense-list');
const totalBalanceEl = document.getElementById('total-balance');
const totalExpenseEl = document.getElementById('total-expense');
const totalIncomeEl = document.getElementById('total-income');

// Landing Page Elements
const landingPage = document.getElementById('landing-page');
const navLoginBtn = document.getElementById('nav-login');
const navGetStartedBtn = document.getElementById('nav-get-started');
const heroGetStartedBtn = document.getElementById('hero-get-started');

// State
let expenses = [];
let currentUser = null;

// Icons mapping for categories
const categoryIcons = {
    'Food': '<i class="fas fa-utensils"></i>',
    'Shopping': '<i class="fas fa-shopping-cart"></i>',
    'Education': '<i class="fas fa-graduation-cap"></i>',
    'Bill & Utility': '<i class="fas fa-file-invoice-dollar"></i>',
    'Travel': '<i class="fas fa-car"></i>',
    'Other': '<i class="fas fa-box"></i>'
};

// --- Desktop / Mobile Toggle ---
btnToggleView.addEventListener('click', () => {
    appContainer.classList.toggle('desktop-mode');
    const isDesktop = appContainer.classList.contains('desktop-mode');
    btnToggleView.innerHTML = isDesktop ? '<i class="fas fa-mobile-alt"></i>' : '<i class="fas fa-desktop"></i>';
});

// --- Landing Page Logic ---
const showApp = (e) => {
    if (e) e.preventDefault();
    landingPage.classList.remove('active');
    appContainer.style.display = 'flex'; // Or whatever its default display is (it becomes flex via .app-container)
    setTimeout(() => {
        appContainer.classList.add('login-active');
        loginView.classList.add('active');
    }, 50);
};

navLoginBtn.addEventListener('click', showApp);
navGetStartedBtn.addEventListener('click', showApp);
heroGetStartedBtn.addEventListener('click', showApp);

// --- Login Logic ---
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    loginError.innerText = 'Logging in...';

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (res.ok) {
            const data = await res.json();
            currentUser = data.user;
            showDashboard();
        } else {
            const errData = await res.json();
            loginError.innerText = errData.message || 'Login failed.';
        }
    } catch (err) {
        console.warn('Backend not reachable. Simulating login for frontend preview.');
        // MOCK LOGIN if Node.js backend is not running
        currentUser = { username };
        showDashboard();
    }
});

// --- Navigation ---
const showDashboard = () => {
    loginView.classList.remove('active');
    appContainer.classList.remove('login-active');
    addExpenseView.classList.remove('active');
    dashboardView.classList.add('active');
    fetchExpenses();
};

btnFab.addEventListener('click', () => {
    dashboardView.classList.remove('active');
    addExpenseView.classList.add('active');
    document.getElementById('date').valueAsDate = new Date(); // Default to today
});

const goToDashboard = () => {
    addExpenseView.classList.remove('active');
    dashboardView.classList.add('active');
    formAddExpense.reset();
};

btnBack.addEventListener('click', goToDashboard);
btnCancel.addEventListener('click', goToDashboard);

// --- Expense API & Rendering ---
const fetchExpenses = async () => {
    try {
        const response = await fetch(`${API_URL}/expenses`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        expenses = data;
        renderDashboard();
    } catch (error) {
        console.error('Error fetching expenses:', error);
        // Mock data if backend is not running for preview purposes
        if (expenses.length === 0) {
            expenses = [
                { _id: '1', title: 'Groceries', amount: -450, category: 'Food', date: new Date().toISOString() },
                { _id: '2', title: 'Freelance Work', amount: 5000, category: 'Other', date: new Date().toISOString() }
            ];
            renderDashboard();
        }
    }
};

formAddExpense.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const isIncome = document.getElementById('type-income').checked;
    let rawAmount = parseFloat(document.getElementById('amount').value);
    const finalAmount = isIncome ? rawAmount : -Math.abs(rawAmount);

    const newTransaction = {
        title: document.getElementById('title').value,
        amount: finalAmount,
        category: document.getElementById('category').value,
        date: document.getElementById('date').value,
        description: isIncome ? 'Income' : 'Expense'
    };

    try {
        const response = await fetch(`${API_URL}/expenses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTransaction)
        });

        if (response.ok) {
            const savedTransaction = await response.json();
            expenses.unshift(savedTransaction);
            expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
            renderDashboard();
            goToDashboard();
        } else {
            alert('Failed to add transaction');
        }
    } catch (error) {
        console.warn('Backend not reachable. Simulating add transaction.');
        newTransaction._id = Math.random().toString(36).substr(2, 9);
        expenses.unshift(newTransaction);
        renderDashboard();
        goToDashboard();
    }
});

const deleteExpense = async (id) => {
    if (!confirm('Are you sure you want to delete this transaction?')) return;

    try {
        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            expenses = expenses.filter(e => e._id !== id);
            renderDashboard();
        } else {
            alert('Failed to delete');
        }
    } catch (error) {
        console.warn('Backend not reachable. Simulating delete.');
        expenses = expenses.filter(e => e._id !== id);
        renderDashboard();
    }
};

const renderDashboard = () => {
    expenseListEl.innerHTML = '';
    
    let totalIncome = 0;
    let totalExpense = 0;

    if (expenses.length === 0) {
        expenseListEl.innerHTML = '<div class="loading-state">No transactions yet. Add one!</div>';
    } else {
        expenses.forEach(expense => {
            if (expense.amount > 0) {
                totalIncome += expense.amount;
            } else {
                totalExpense += Math.abs(expense.amount);
            }

            const item = document.createElement('div');
            item.className = 'expense-item';
            
            const isIncome = expense.amount > 0;
            const amountClass = isIncome ? 'amount-income' : 'amount-expense';
            const displayAmount = isIncome ? `+₹${expense.amount.toFixed(2)}` : `-₹${Math.abs(expense.amount).toFixed(2)}`;
            const icon = categoryIcons[expense.category] || categoryIcons['Other'];
            
            const dateObj = new Date(expense.date);
            const dateStr = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

            item.innerHTML = `
                <div class="expense-icon">${icon}</div>
                <div class="expense-details">
                    <div class="expense-title">${expense.title}</div>
                    <div class="expense-category">${expense.category}</div>
                </div>
                <div class="expense-right">
                    <div class="expense-amount ${amountClass}">${displayAmount}</div>
                    <div class="expense-date">${dateStr}</div>
                    <button class="delete-btn" onclick="deleteExpense('${expense._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            expenseListEl.appendChild(item);
        });
    }

    const balance = totalIncome - totalExpense;
    totalBalanceEl.innerText = `₹${balance.toFixed(2)}`;
    totalIncomeEl.innerText = `₹${totalIncome.toFixed(2)}`;
    totalExpenseEl.innerText = `₹${totalExpense.toFixed(2)}`;
};
