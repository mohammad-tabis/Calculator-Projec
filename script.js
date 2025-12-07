let display = document.getElementById("display");

// function to append value
function appendValue(val) {
    display.value += val;
}

// function to clear all
function clearDisplay() {
    display.value = "";
}

// function to delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// function to calculate
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
