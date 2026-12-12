// Vector mode: two vectors with 2 or 3 components, and the operations on them.
(() => {
  const section = document.querySelector("#vector");
  const box = section.querySelector(".result");
  const size = section.querySelector("select");
  const grids = {};

  function resize(values = {}) {
    for (const name of ["A", "B"]) {
      const old = values[name] ?? readGrid(grids[name]);
      const grid = makeGrid(1, Number(size.value), `Vector ${name}`, old);
      if (grids[name]) grids[name].replaceWith(grid);
      else section.querySelector(`[data-vector="${name}"]`).append(grid);
      grids[name] = grid;
    }
  }
  size.addEventListener("change", () => resize());

  function show(title, answer) {
    if (answer.degrees) return [bigNumber(title, `${answer.degrees}\u00b0`), element("p", `${pretty(answer.radians)} radians`)];
    if (answer.vector) return [bigNumber(title, `(${answer.vector.join(", ")})`)];
    return [bigNumber(title, answer.number)];
  }

  handleOperations(section, (operation, title) => {
    const request = { operation, a: readGrid(grids.A), b: readGrid(grids.B) };
    showResult(box, async () => show(title, await callApi("/api/vector", request)));
  });

  const start = recall("vector") ?? { A: [["1", "2", "3"]], B: [["4", "5", "6"]] };
  size.value = start.A[0].length;
  resize(start);
  const save = () => remember("vector", { A: readGrid(grids.A), B: readGrid(grids.B) });
  section.addEventListener("input", save);
  section.addEventListener("change", save);
})();
