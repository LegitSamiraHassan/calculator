const display = document.querySelector("#display");
const keys = document.querySelector("#keys");
const message = document.querySelector("#message");

keys.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  message.textContent = "";

  if (button.dataset.action === "clear") {
    display.value = "0";
  } else if (button.dataset.action === "delete") {
    display.value = display.value.length > 1 ? display.value.slice(0, -1) : "0";
  } else if (button.dataset.action === "equals") {
    calculate();
  } else {
    display.value = display.value === "0" ? button.dataset.value : display.value + button.dataset.value;
  }
});

function calculate() {
  const expression = display.value;
  // Accept only digits, arithmetic operators, decimal points and parentheses.
  if (!/^[0-9+*/().\s-]+$/.test(expression)) {
    message.textContent = "Please enter a valid calculation.";
    return;
  }
  try {
    const result = Function(`"use strict"; return (${expression})`)();
    if (!Number.isFinite(result)) throw new Error("Invalid result");
    display.value = String(Number(result.toFixed(10)));
  } catch {
    message.textContent = "That calculation is not valid.";
  }
}

document.addEventListener("keydown", event => {
  if (/^[0-9.+*/()-]$/.test(event.key)) {
    display.value = display.value === "0" ? event.key : display.value + event.key;
  } else if (event.key === "Enter" || event.key === "=") {
    calculate();
  } else if (event.key === "Backspace") {
    display.value = display.value.length > 1 ? display.value.slice(0, -1) : "0";
  } else if (event.key === "Escape") {
    display.value = "0";
    message.textContent = "";
  }
});
