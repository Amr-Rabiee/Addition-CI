// The front end of the calculator: the keys, the keyboard, the memory, the theme
// and the history. Every expression is calculated by the Python API in web.py.
// The other modes have their own files.
const root = document.documentElement;
const calculator = document.querySelector(".calculator");
const input = calculator.querySelector("input");
const answerBox = calculator.querySelector(".answer");
const historyList = document.querySelector(".history ul");
const themeButton = document.querySelector(".theme");
const clearHistoryButton = document.querySelector(".clear");
const angleButtons = document.querySelectorAll(".angle");
const memoryLabel = calculator.querySelector(".memory");

// True just after a result: the next number starts again, the next operator continues.
let finished = false;

// What the user wrote stays after a refresh, until this browser tab is closed.
function remember(name, value) {
  try { sessionStorage.setItem(name, JSON.stringify(value)); } catch { /* storage is blocked */ }
}
function recall(name) {
  try { return JSON.parse(sessionStorage.getItem(name)); } catch { return null; }
}

// The last result with all its digits. Expressions use it as Ans.
let lastAnswer = recall("answer") ?? 0;

function setLastAnswer(value) {
  lastAnswer = value;
  remember("answer", value);
}

// The latest calculations, newest first.
const MAX_HISTORY = 20;
let history = recall("history") ?? [];

// On a phone, use our keys instead of the phone's keyboard.
if (matchMedia("(pointer: coarse)").matches) input.inputMode = "none";

function showTheme() {
  themeButton.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* storage is blocked */ }
  showTheme();
  document.dispatchEvent(new Event("themechange"));
});
showTheme();

function pretty(expression) {
  // Show the expression with mathematical symbols, and 10 ^ -6 as a small raised number.
  const symbols = { "*": "\u00d7", "/": "\u00f7", "-": "\u2212", sqrt: "\u221a", cbrt: "\u221b", pi: "\u03c0" };
  const raised = (digits) => digits.replace(/./g, (c) => "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079"[c] ?? "\u207b");
  return expression
    .replace(/10 \^ (-?\d+)/g, (_, power) => `10${raised(power)}`)
    .replace(/sqrt|cbrt|pi|[-*/]/gi, (text) => symbols[text.toLowerCase()]);
}

// Angles: degrees or radians. Only sin, cos, tan and their inverses use the unit.
let angle = recall("angle") ?? "deg";

function setAngle(unit) {
  angle = unit;
  remember("angle", unit);
  document.dispatchEvent(new CustomEvent("anglechange", { detail: unit }));
  for (const button of angleButtons) button.setAttribute("aria-pressed", String(button.dataset.unit === unit));
}
for (const button of angleButtons) button.addEventListener("click", () => setAngle(button.dataset.unit));
setAngle(angle);

// 2nd: shows the other function of each key, such as the inverse of sin.
const shiftButton = calculator.querySelector(".shift");

function setShift(on) {
  calculator.classList.toggle("second", on);
  shiftButton.setAttribute("aria-pressed", String(on));
}

// Memory: MC clears it, MR types it, M+ and M- add or subtract the result.
let memory = null;

function setMemory(value) {
  memory = value;
  memoryLabel.hidden = value === null;
  memoryLabel.textContent = value === null ? "" : `M ${pretty(numberText(value))}`;
}

async function changeMemory(sign) {
  if (!finished) await calculate(input.value.trim());
  if (!finished) return;
  setMemory(Number(((memory ?? 0) + sign * lastAnswer).toPrecision(14)));
}

function numberText(number) {
  // Write a number so the calculator can read it: 1e-7 becomes (1 * 10 ^ -7).
  const [digits, power] = String(number).split("e");
  return power ? `(${digits} * 10 ^ ${Number(power)})` : digits;
}

function showAnswer(expression, { result, fraction }) {
  const line = document.createElement("p");
  const number = document.createElement("strong");
  const write = (text) => {
    // Long results get a smaller size so they fit on the screen.
    number.textContent = pretty(text);
    number.style.fontSize = Math.max(1, Math.min(2.75, 34 / number.textContent.length)) + "rem";
  };
  write(result);
  line.append(`${pretty(expression)} = `, number);
  answerBox.replaceChildren(line);
  if (fraction) {
    // A button that changes 0.33333333333333 to 1/3 and back.
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fraction";
    button.textContent = "Show as fraction";
    button.addEventListener("click", () => {
      const isFraction = button.classList.toggle("on");
      if (isFraction) {
        const [top, bottom] = fraction.split("/");
        const parts = [top, bottom].map((text) => Object.assign(document.createElement("span"), { textContent: text }));
        number.replaceChildren(...parts);
      } else {
        write(result);
      }
      number.classList.toggle("stacked", isFraction);
      button.textContent = isFraction ? "Show as decimal" : "Show as fraction";
    });
    answerBox.prepend(button);
  }
  finished = true;
}

function showError(text) {
  const line = document.createElement("p");
  line.className = "error";
  line.textContent = text;
  answerBox.replaceChildren(line);
  finished = false;
}

function showHistory() {
  // textContent (not innerHTML) keeps typed text from running as HTML.
  const items = history.map(({ expression, result, unit }, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.index = index;
    button.textContent = `${pretty(expression)} = ${pretty(result)}`;
    if (/(sin|cos|tan)(?!h)/i.test(expression)) {
      const tag = document.createElement("small");
      tag.textContent = unit;
      button.append(tag);
    }
    item.append(button);
    return item;
  });
  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No calculations yet.";
    items.push(empty);
  }
  historyList.replaceChildren(...items);
}

function saveHistory(latest) {
  history = latest.slice(0, MAX_HISTORY);
  remember("history", history);
  showHistory();
}

function startNext(text) {
  // Decide what stays in the box when something is typed after a result.
  if (finished) {
    input.value = /^\s*[-+*/%^!]/.test(text) ? "Ans" : "";
  }
  forgetAnswer();
}

function forgetAnswer() {
  // The old result no longer matches the expression being typed.
  answerBox.replaceChildren();
  finished = false;
}

function insert(text) {
  startNext(text);
  const start = input.selectionStart;
  const end = input.selectionEnd;
  if (input.value.length - (end - start) + text.length > input.maxLength) return;
  input.setRangeText(text, start, end, "end");
  input.scrollLeft = input.scrollWidth;
}

function insertNumber(text) {
  // A whole number after another value is multiplied by it, so 2 and then 10 ^ 3 is not 210 ^ 3.
  if (finished) clearScreen();
  const before = input.value.slice(0, input.selectionStart);
  insert(/[\w.)!]\s*$/.test(before) ? ` * ${text}` : text);
}

function clearScreen() {
  input.value = "";
  forgetAnswer();
}

function deleteLast() {
  forgetAnswer();
  const end = input.selectionEnd;
  let start = input.selectionStart;
  if (start === end) {
    // Remove a whole " + ", "sin(" or "pi" at once, otherwise one character.
    const piece = input.value.slice(0, start).match(/( [-+*/%^] |[a-z]+\(|pi|Ans|.)$/);
    if (!piece) return;
    start -= piece[0].length;
  }
  input.setRangeText("", start, end, "end");
}

async function calculate(expression) {
  // Send the expression to the Python API and show its answer.
  const unit = angle;
  const previous = lastAnswer;
  if (!expression || calculator.classList.contains("busy")) return;
  calculator.classList.add("busy");
  try {
    const response = await fetch("/api/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expression, angle: unit, answer: previous }),
    });
    const answer = await response.json();
    if (answer.error) {
      showError(answer.error);
    } else {
      setLastAnswer(answer.value);
      showAnswer(expression, answer);
      const same = history[0]?.expression === expression && history[0].result === answer.result;
      if (!same) saveHistory([{ expression, result: answer.result, unit, previous }, ...history]);
    }
  } catch {
    showError("Cannot reach the server. Check your connection and try again.");
  } finally {
    calculator.classList.remove("busy");
  }
}

calculator.addEventListener("submit", (event) => {
  event.preventDefault();
  calculate(input.value.trim());
});

clearHistoryButton.addEventListener("click", () => saveHistory([]));

calculator.addEventListener("click", (event) => {
  const key = event.target.closest("button");
  if (!key) return;
  const actions = {
    clear: clearScreen,
    delete: deleteLast,
    shift: () => setShift(!calculator.classList.contains("second")),
    "memory-clear": () => setMemory(null),
    "memory-recall": () => { if (memory !== null) insertNumber(numberText(memory)); },
    "memory-add": () => changeMemory(1),
    "memory-subtract": () => changeMemory(-1),
  };
  if (key.dataset.insert === "10 ^ ") insertNumber(key.dataset.insert);
  else if (key.dataset.insert) insert(key.dataset.insert);
  else actions[key.dataset.action]?.();
  if (key.classList.contains("two")) setShift(false); // 2nd works for one key
});

historyList.addEventListener("click", (event) => {
  const entry = event.target.closest("button");
  if (!entry) return;
  const { expression, unit, previous } = history[entry.dataset.index];
  clearScreen();
  input.value = expression;
  setLastAnswer(previous); // so Ans in this expression has the same value as before
  setAngle(unit);
  input.focus();
});

// Keyboard: type anywhere in the Calculate mode, Enter calculates, Escape clears.
const keyNames = { Enter: ".equals", "=": ".equals", Escape: "[data-action=clear]", Backspace: "[data-action=delete]" };
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || calculator.closest(".mode").hidden) return;
  const typing = event.target === input;
  if (!typing && event.target !== document.body && !/^[\d.()+*/%^!=-]$/.test(event.key)) return;

  const key = [...calculator.querySelectorAll(".keys button")].find((button) =>
    keyNames[event.key] ? button.matches(keyNames[event.key]) : button.dataset.insert?.trim() === event.key);
  if (key) {
    key.classList.add("pressed");
    setTimeout(() => key.classList.remove("pressed"), 110);
  }

  if (event.key === "Escape") clearScreen();
  else if (event.key === "=" || (event.key === "Enter" && !typing)) { event.preventDefault(); calculator.requestSubmit(); }
  else if (event.key.length === 1) input.focus();
});
input.addEventListener("beforeinput", (event) => {
  if (!finished || !event.data) return;
  event.preventDefault();
  insert(event.data);
});
input.addEventListener("input", forgetAnswer);

showHistory();
