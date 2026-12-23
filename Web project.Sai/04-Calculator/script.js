function calculate(operator) {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultEl = document.getElementById("result");

    if (isNaN(n1) || isNaN(n2)) {
        resultEl.textContent = "Result: Please enter both numbers.";
        return;
    }

    let ans;
    if (operator === "+") {
        ans = n1 + n2;
    } else if (operator === "-") {
        ans = n1 - n2;
    } else if (operator === "*") {
        ans = n1 * n2;
    } else if (operator === "/") {
        if (n2 === 0) {
            resultEl.textContent = "Result: Cannot divide by zero.";
            return;
        }
        ans = n1 / n2;
    }

    resultEl.textContent = "Result: " + ans;
}