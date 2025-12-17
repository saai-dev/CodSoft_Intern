const display = document.getElementById("display");
const operators = ["+", "-", "*", "/"];

function appendNumber(num) {
    if (display.value === "0") {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    const lastChar = display.value.slice(-1);

    if (operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + op;
    } else {
        display.value += op;
    }
}

function appendDot() {
    const parts = display.value.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];

    if (!lastPart.includes(".")) {
        display.value += ".";
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    display.value =
        display.value.length > 1 ? display.value.slice(0, -1) : "0";
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* Keyboard support */
document.addEventListener("keydown", function (e) {
    if (e.key >= "0" && e.key <= "9") appendNumber(e.key);
    if (operators.includes(e.key)) appendOperator(e.key);
    if (e.key === ".") appendDot();
    if (e.key === "Enter") calculateResult();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearDisplay();
});
