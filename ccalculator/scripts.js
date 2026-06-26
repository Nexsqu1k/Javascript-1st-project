const display = document.querySelector("#display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clear = document.querySelector("#clear");
const equal = document.querySelector("#equal");

for (let i = 0; i < numbers.length; i++) {
  numbers[i].onclick = function () {
    if (display.value.length < 12) {
      display.value += numbers[i].textContent;
    }
  };
}
let firstNumber = "";
let operator = "";
for (let i = 0; i < operators.length; i++) {
  operators[i].onclick = function () {
    firstNumber = display.value;
    operator = operators[i].textContent;
    display.value = "";
  };
}

clear.onclick = function () {
  display.value = "";
  firstNumber = "";
  operator = "";
};

equal.onclick = function () {
  let lastNumber = display.value;
  let result = 0;
  let num1 = Number(firstNumber)
  let num2 = Number(lastNumber)
  if (num2 === 0 && operator === '/') {
    result = 'mady'
  }

  else if (operator === "-") {
    result = num1 - num2;
  }
  else if (operator === "*") {
    result = num1 * num2;
  }
  else if (operator === "/") {
    result = num1 / num2;
  }
  else if (operator === "+") {
    result = num1 + num2;
  }
  display.value = result;
};
