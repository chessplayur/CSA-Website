let degreeMode = true;
let inverseMode = false;

let display, topDisplay;

window.addEventListener("DOMContentLoaded", () => {
    display = document.getElementById("display");
    topDisplay = document.getElementById("topDisplay");
});

function press(cmd) {
    if (!display) return;

    switch (cmd) {
        case "AC":
            display.value = "";
            topDisplay.value = "";
            break;
        case "CLR":
            display.value = "";
            break;
        case "DEL":
            display.value = display.value.slice(0, -1);
            break;
        case "DEG":
            degreeMode = true;
            topDisplay.value = "Mode: DEG";
            break;
        case "RAD":
            degreeMode = false;
            topDisplay.value = "Mode: RAD";
            break;
        case "INV":
            inverseMode = true;
            topDisplay.value = "Inv mode";
            break;
        case "=":
            calculate();
            break;
        case "sin":
        case "cos":
        case "tan":
            display.value += inverseMode ? cmd + "⁻¹(" : cmd + "(";
            inverseMode = false;
            break;
        case "√":
            display.value += "sqrt(";
            break;
        case "π":
            display.value += "π";
            break;
        case "x²":
            display.value += "^2";
            break;
        default:
            display.value += cmd;
    }
}

function calculate() {
    if (!display.value.trim()) return;

    try {
        let expr = display.value
            .replace(/π/g, Math.PI)
            .replace(/sin⁻¹/g, "asin")
            .replace(/cos⁻¹/g, "acos")
            .replace(/tan⁻¹/g, "atan");

        let result = Function(`"use strict"; return (${expr})`)();

        topDisplay.value = display.value + " =";
        display.value = Number.isFinite(result)
            ? (Number.isInteger(result) ? result : result.toFixed(3))
            : "Error";
    } catch {
        display.value = "Error";
    }
}
