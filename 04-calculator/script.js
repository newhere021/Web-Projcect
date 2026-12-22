const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#result");
const expression = document.querySelector("#expression");

function resetDisplay() {
  expression.textContent = "Enter two numbers";
  result.textContent = "0";
}

function calculate(operation) {
  if (!first.reportValidity() || !second.reportValidity()) return;

  const a = first.valueAsNumber;
  const b = second.valueAsNumber;
  expression.textContent = `${a} ${operation} ${b} =`;
  let answer;

  switch (operation) {
    case "+":
      answer = a + b;
      break;
    case "−":
      answer = a - b;
      break;
    case "×":
      answer = a * b;
      break;
    case "÷":
      if (b === 0) {
        expression.textContent = "Cannot divide by zero";
        result.textContent = "Error";
        second.focus();
        return;
      }
      answer = a / b;
      break;
  }
  // Remove small floating-point artifacts, e.g. 0.1 + 0.2.
  result.textContent = Number.isFinite(answer) ? Number(answer.toPrecision(15)) : "Overflow";
}

for (const button of document.querySelectorAll("[data-operation]")) {
  button.addEventListener("click", () => calculate(button.dataset.operation));
}
first.addEventListener("input", resetDisplay);
second.addEventListener("input", resetDisplay);
document.querySelector("#clear").addEventListener("click", function () {
  first.value = "";
  second.value = "";
  resetDisplay();
  first.focus();
});
