// Matrix mode: two matrices up to 4 x 4, and the operations on them.
(() => {
  const section = document.querySelector("#matrix");
  const box = section.querySelector(".result");
  const grids = {};
  let latest = null; // the last matrix result, for "Use as A"

  function resize(name, values) {
    // Draw the boxes of matrix A or B again, with the chosen size.
    const holder = section.querySelector(`[data-matrix="${name}"]`);
    const [rows, columns] = [...holder.querySelectorAll("select")].map((select) => Number(select.value));
    const grid = makeGrid(rows, columns, `Matrix ${name}`, values ?? readGrid(grids[name]));
    if (grids[name]) grids[name].replaceWith(grid);
    else holder.append(grid);
    grids[name] = grid;
  }

  function useAsA() {
    const [rows, columns] = section.querySelectorAll('[data-matrix="A"] select');
    rows.value = latest.length;
    columns.value = latest[0].length;
    resize("A", latest);
    save();
  }

  const save = () => remember("matrix", { A: readGrid(grids.A), B: readGrid(grids.B) });

  function show(title, answer) {
    if (answer.number !== undefined) return [bigNumber(title, answer.number), ...makeSteps(answer.steps)];
    latest = answer.matrix;
    const again = element("button", "Use as A", "small");
    again.type = "button";
    again.addEventListener("click", useAsA);
    return [element("p", `${title} =`, "big"), makeMatrix(latest), again, ...makeSteps(answer.steps)];
  }

  for (const select of section.querySelectorAll("select")) {
    select.addEventListener("change", () => resize(select.closest("[data-matrix]").dataset.matrix));
  }

  handleOperations(section, (operation, title) => {
    const request = { operation, a: readGrid(grids.A), b: readGrid(grids.B) };
    showResult(box, async () => show(title, await callApi("/api/matrix", request)));
  });

  const start = recall("matrix") ?? { A: [["1", "2"], ["3", "4"]], B: [["5", "6"], ["7", "8"]] };
  for (const [name, rows] of Object.entries(start)) {
    const [height, width] = section.querySelectorAll(`[data-matrix="${name}"] select`);
    height.value = rows.length;
    width.value = rows[0].length;
    resize(name, rows);
  }
  section.addEventListener("input", save);
  section.addEventListener("change", save);
})();
