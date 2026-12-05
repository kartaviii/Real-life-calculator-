const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let currentNumber = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function updateDisplay() {
    display.textContent = currentNumber;
}

function calculate() {
    if (operator === null || firstNumber === null) return;

    const secondNumber = Number(currentNumber);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                currentNumber = "Cannot divide by zero";
                updateDisplay();
                firstNumber = null;
                operator = null;
                waitingForSecondNumber = true;
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    currentNumber = String(
        Number(result.toPrecision(10))
    );

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;

    updateDisplay();
}

buttons.addEventListener("click", function(event) {
    const button = event.target;

    if (button.tagName !== "BUTTON") return;

    const number = button.dataset.number;
    const action = button.dataset.action;
    const nextOperator = button.dataset.operator;

    if (number !== undefined) {
        if (currentNumber === "Cannot divide by zero") {
            currentNumber = number === "00" ? "0" : number;
        } else if (waitingForSecondNumber) {
            currentNumber = number;
            waitingForSecondNumber = false;
        } else {
            currentNumber =
                currentNumber === "0"
                    ? (number === "00" ? "0" : number)
                    : currentNumber + number;
        }
    }

    else if (action === "clear") {
        currentNumber = "0";
        firstNumber = null;
        operator = null;
        waitingForSecondNumber = false;
    }

    else if (action === "delete") {
        if (waitingForSecondNumber) {
            currentNumber = "0";
            waitingForSecondNumber = false;
        } else {
            currentNumber = currentNumber.slice(0, -1) || "0";
        }
    }

    else if (action === "decimal") {
        if (waitingForSecondNumber) {
            currentNumber = "0.";
            waitingForSecondNumber = false;
        } else if (!currentNumber.includes(".")) {
            currentNumber += ".";
        }
    }

    else if (action === "percent") {
        currentNumber = String(Number(currentNumber) / 100);
        waitingForSecondNumber = true;
    }

    else if (nextOperator !== undefined) {
        if (operator !== null && !waitingForSecondNumber) {
            calculate();
        }

        firstNumber = Number(currentNumber);
        operator = nextOperator;
        waitingForSecondNumber = true;
    }

    else if (action === "calculate") {
        calculate();
    }

    updateDisplay();
});
const gstPrice = document.getElementById("gst-price");
const gstRate = document.getElementById("gst-rate");
const gstMode = document.getElementById("gst-mode");
const gstButton = document.getElementById("calculate-gst");

const basePriceDisplay = document.getElementById("base-price");
const gstAmountDisplay = document.getElementById("gst-amount");
const totalPriceDisplay = document.getElementById("total-price");
const gstMessage = document.getElementById("gst-message");

function formatRupees(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);
}

gstButton.addEventListener("click", function() {

    const price = Number(gstPrice.value);
    const rate = Number(gstRate.value);

    if (gstPrice.value.trim() === "" || !Number.isFinite(price) || price <= 0) {
        gstMessage.textContent = "Please enter a valid price greater than zero.";
        return;
    }

    let basePrice;
    let gstAmount;
    let totalPrice;

    if (gstMode.value === "exclusive") {

        // Price does not include GST
        basePrice = price;
        gstAmount = price * rate / 100;
        totalPrice = basePrice + gstAmount;

    } else {

        // Price already includes GST
        totalPrice = price;
        basePrice = price / (1 + rate / 100);
        gstAmount = totalPrice - basePrice;

    }

    basePriceDisplay.textContent = formatRupees(basePrice);
    gstAmountDisplay.textContent = formatRupees(gstAmount);
    totalPriceDisplay.textContent = formatRupees(totalPrice);

    gstMessage.textContent =
        "GST calculated successfully at " + rate + "%.";

});