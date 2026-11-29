const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let current = "0";
let previous = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
    display.value = current;
}

function clearAll() {
    current = "0";
    previous = null;
    operator = null;
    resetNext = false;
}

function inputNumber(num) {
    if (current === "Error") clearAll();
    if (resetNext) {
        current = num;
        resetNext = false;
    } else {
        current = current === "0" ? num : current + num;
    }
}

function inputDecimal() {
    if (current === "Error") clearAll();
    if (resetNext) {
        current = "0.";
        resetNext = false;
        return;
    }
    if (!current.includes(".")) current += ".";
}

function calculate() {
    const a = previous;
    const b = parseFloat(current);
    let result;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/":
            if (b === 0) {
                current = "Error";
                return;
            }
            result = a / b;
            break;
    }
    current = String(parseFloat(result.toFixed(10)));
}

function inputOperator(op) {
    if (current === "Error") return;

    if (operator && !resetNext) {
        calculate();
        if (current === "Error") {
            operator = null;
            previous = null;
            return;
        }
    }
    previous = parseFloat(current);
    operator = op;
    resetNext = true;
}

function equals() {
    if (operator === null || current === "Error") return;
    calculate();
    operator = null;
    previous = null;
    resetNext = true;
}

function percent() {
    if (current === "Error") return;
    current = String(parseFloat((parseFloat(current) / 100).toFixed(10)));
}

function backspace() {
    if (resetNext || current === "Error") return;
    current = current.length > 1 ? current.slice(0, -1) : "0";
    if (current === "-") current = "0";
    console.log("backspace called", { current, resetNext });
}

function clearEntry() {
    current = "0";
    resetNext = false;
}

// Click events
buttons.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.dataset.number !== undefined) {
        inputNumber(btn.dataset.number);
    } else if (btn.dataset.operator) {
        inputOperator(btn.dataset.operator);
    } else {
        switch (btn.dataset.action) {
            case "decimal": inputDecimal(); break;
            case "equals": equals(); break;
            case "percent": percent(); break;
            case "backspace": backspace(); break;
            case "clear-entry": clearEntry(); break;
            case "clear": clearAll(); break;
        }
    }
    updateDisplay();
});

// Keyboard support
document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") inputNumber(e.key);
    else if (e.key === ".") inputDecimal();
    else if (["+", "-", "*", "/"].includes(e.key)) {
        e.preventDefault();
        inputOperator(e.key);
    }
    else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
    else if (e.key === "Backspace") backspace();
    else if (e.key === "Escape") clearAll();
    else if (e.key === "%") percent();
    else return;
    updateDisplay();
});

updateDisplay();
