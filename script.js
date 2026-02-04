let display = document.querySelector(".num h1");
let buttons = document.querySelectorAll(".border");
let acBtn = document.querySelector(".all-clear");

let expression = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.innerText;

    // = button
    if (value === "=") {
      try {
        expression = eval(expression);
        display.innerText = expression;
      } catch {
        display.innerText = "Error";
        expression = "";
      }
      return;
    }

    // Other buttons
    expression += value;
    display.innerText = expression;
  });
});

// ✅ AC button logic
acBtn.addEventListener("click", () => {
  expression = "";
  display.innerText = "0";
});

let backspaceBtn = document.querySelector(".backspace");

backspaceBtn.addEventListener("click", () => {
  expression = expression.slice(0, -1);
  display.innerText = expression || "0";
});
