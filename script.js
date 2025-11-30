window.onload = () => {
    updateDashboard();
    loadExpenses();
    loadChart();
};

function addIncome() {
    let amount = Number(document.getElementById("incomeInput").value);
    saveIncome(amount);
    updateDashboard();
}

function addExpense() {
    let title = document.getElementById("expenseTitle").value;
    let amount = Number(document.getElementById("expenseInput").value);

    let obj = {
        id: Date.now(),
        title,
        amount
    };

    saveExpense(obj);
    loadExpenses();
    updateDashboard();
    loadChart();
}

function updateDashboard() {
    let income = Number(localStorage.getItem("income")) || 0;
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    let totalExp = expenses.reduce((sum, x) => sum + x.amount, 0);
    let balance = income - totalExp;

    document.getElementById("incomeAmount").textContent = income;
    document.getElementById("expenseAmount").textContent = totalExp;
    document.getElementById("balanceAmount").textContent = balance;
}

function loadExpenses() {
    let list = JSON.parse(localStorage.getItem("expenses")) || [];
    let html = "";
    list.forEach(e => {
        html += `<li>${e.title} - Rs.${e.amount}</li>`;
    });
    document.getElementById("expenseList").innerHTML = html;
}

function loadChart() {
    let list = JSON.parse(localStorage.getItem("expenses")) || [];

    new Chart(document.getElementById("expenseChart"), {
        type: "pie",
        data: {
            labels: list.map(x => x.title),
            datasets: [{
                data: list.map(x => x.amount)
            }]
        }
    });
}
