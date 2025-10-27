let display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

function calculateSquare() {
    if (display.value !== "") {
        display.value = Math.pow(Number(display.value), 2);
    }
}

function calculateCube() {
    if (display.value !== "") {
        display.value = Math.pow(Number(display.value), 3);
    }
}