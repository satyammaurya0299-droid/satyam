// Function to update balance and savings calculations

let balance = 0;
let savings = 0;

function addIncome(amount) {
    balance += amount; // Increase balance by income amount
    savings = balance; // Ensure savings equals balance
}

function addExpense(amount) {
    balance -= amount; // Decrease balance by expense amount
    savings = balance; // Ensure savings equals balance
}

function getBalance() {
    return balance;
}

function getSavings() {
    return savings;
}