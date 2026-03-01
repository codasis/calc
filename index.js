const screen = document.getElementById("screen");
const expression = document.getElementById("expression");
const buttons = document.getElementById("buttons");

let currentInput = "";
let fullExpression = "";

buttons.addEventListener("click", function (e) {
  if (!e.target.classList.contains("btn")) return;

  const value = e.target.getAttribute("data-val");

  // Clear
  if (value === "C") {
    currentInput = "";
    fullExpression = "";
    screen.textContent = "0";
    expression.textContent = "";
    return;
  }

  // Equals
  if (value === "=") {
    try {
      let exp = fullExpression + currentInput;

      // Replace symbols with JS operators
      exp = exp.replace(/×/g, "*")
               .replace(/÷/g, "/")
               .replace(/−/g, "-");

      const result = eval(exp);

      expression.textContent = exp + " =";
      screen.textContent = result;

      currentInput = result.toString();
      fullExpression = "";
    } catch {
      screen.textContent = "Error";
      currentInput = "";
      fullExpression = "";
    }
    return;
  }

  // Operators
  if (["+", "−", "×", "÷", "%"].includes(value)) {
    if (currentInput === "") return;

    fullExpression += currentInput + value;
    expression.textContent = fullExpression;
    currentInput = "";
    screen.textContent = "0";
    return;
  }

  // Numbers, dot, brackets
  currentInput += value;
  screen.textContent = currentInput;
});