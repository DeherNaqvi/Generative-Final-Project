function saveIncome(amount) {
    let income = JSON.parse(localStorage.getItem("income")) || 0;
    income += amount;
    localStorage.setItem("income", income);
}

function saveExpense(obj) {
    let list = JSON.parse(localStorage.getItem("expenses")) || [];
    list.push(obj);
    localStorage.setItem("expenses", JSON.stringify(list));
}
