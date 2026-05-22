const display = document.getElementById('display');

function appendToDisplay(input) {
    if (display.value === "" && ['+', '*', '/'].includes(input)) return;
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
}

function calculate() {
    try {
        
        if (display.value !== "") {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500); 
    }
}