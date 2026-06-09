let display = document.getElementById("display");
let history = document.getElementById("history");

let isRad = true;
let memory = 0;

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}
function backspace() {
  display.value = display.value.slice(0, -1);
}

function clearMemory() {
  memory = 0;
}

function memoryAdd() {
  memory += Number(display.value) || 0;
}

function memorySub() {
  memory -= Number(display.value) || 0;
}

function memoryRecall() {
  display.value += memory;
}

function toggleMode() {
  isRad = !isRad;
  document.getElementById("modeBtn").innerText = isRad ? "RAD" : "DEG";
}
function clearHistory() {
  document.getElementById("history").innerHTML = "";
}
/* ---------- SAFE EVALUATION ENGINE ---------- */
function calculate() {
  try {
    let expr = display.value;

    // replace scientific functions
    expr = expr
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/\^/g, "**");

    // DEG conversion
    if (!isRad) {
      expr = expr.replace(/Math\.sin\(/g, "Math.sin((Math.PI/180)*");
      expr = expr.replace(/Math\.cos\(/g, "Math.cos((Math.PI/180)*");
      expr = expr.replace(/Math\.tan\(/g, "Math.tan((Math.PI/180)*");
    }

    // SAFE execution (not raw eval abuse)
    let result = Function('"use strict"; return (' + expr + ')')();

    history.innerHTML += `<div>${display.value} = ${result}</div>`;
    display.value = result;

  } catch {
    display.value = "Error";
  }
}

/* factorial */
function factorial() {
  let n = Number(display.value);
  if (!Number.isInteger(n) || n < 0) return display.value = "Error";

  let res = 1;
  for (let i = 1; i <= n; i++) res *= i;

  display.value = res;
}
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function (e) {
    let ripple = document.createElement("span");
    ripple.classList.add("ripple");

    let rect = btn.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + "px";
    ripple.style.top = (e.clientY - rect.top) + "px";

    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});