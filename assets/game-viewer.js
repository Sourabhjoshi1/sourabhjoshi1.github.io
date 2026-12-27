// Small chess game viewer: reads plies from a JSON script tag inside each .game-viewer
// and lets readers step through the game with buttons, the move list, or arrow keys.
(function () {
  const FILES = "abcdefgh";
  function parse(fen) {
    const sq = {};
    fen.split("/").forEach((row, r) => {
      let f = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) { f += +ch; continue; }
        sq[FILES[f] + (8 - r)] = (ch === ch.toUpperCase() ? "w" : "b") + ch.toUpperCase();
        f++;
      }
    });
    return sq;
  }
  document.querySelectorAll(".game-viewer").forEach((root) => {
    const plies = JSON.parse(root.querySelector("script[type='application/json']").textContent);
    const flip = root.dataset.orientation === "black";
    let ply = Math.min(+root.dataset.start || 0, plies.length - 1);

    const board = document.createElement("div");
    board.className = "gv-board";
    board.setAttribute("role", "img");
    const cells = {};
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const file = FILES[flip ? 7 - c : c], rank = flip ? r + 1 : 8 - r;
        const d = document.createElement("div");
        d.className = "gv-sq " + ((c + r) % 2 ? "dark" : "light");
        if (c === 0) d.dataset.rank = rank;
        if (r === 7) d.dataset.file = file;
        board.appendChild(d);
        cells[file + rank] = d;
      }
    }
    const controls = document.createElement("div");
    controls.className = "gv-controls";
    const btns = [["⏮", "First move", () => 0], ["◀", "Previous move", () => ply - 1],
                  ["▶", "Next move", () => ply + 1], ["⏭", "Last move", () => plies.length - 1]];
    btns.forEach(([t, label, fn]) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = t; b.setAttribute("aria-label", label);
      b.addEventListener("click", () => go(fn()));
      controls.appendChild(b);
    });
    const status = document.createElement("span");
    status.className = "gv-status";
    status.setAttribute("aria-live", "polite");
    controls.appendChild(status);

    const list = document.createElement("ol");
    list.className = "gv-moves";
    const moveEls = [];
    for (let i = 1; i < plies.length; i += 2) {
      const li = document.createElement("li");
      [i, i + 1].forEach((p) => {
        if (p >= plies.length) return;
        const b = document.createElement("button");
        b.type = "button"; b.textContent = plies[p].san;
        b.addEventListener("click", () => go(p));
        moveEls[p] = b; li.appendChild(b);
      });
      list.appendChild(li);
    }
    const left = document.createElement("div");
    left.className = "gv-main";
    left.append(board, controls);
    root.prepend(left, list);
    root.tabIndex = 0;
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { go(ply + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { go(ply - 1); e.preventDefault(); }
    });

    function label(p) {
      if (p === 0) return "Start position";
      const n = Math.ceil(p / 2);
      return n + (p % 2 ? "." : "...") + plies[p].san;
    }
    function go(p) {
      ply = Math.max(0, Math.min(plies.length - 1, p));
      const pos = parse(plies[ply].fen);
      for (const k in cells) {
        const c = cells[k];
        c.classList.toggle("last", k === plies[ply].from || k === plies[ply].to);
        c.innerHTML = pos[k] ? '<img src="/images/pieces/' + pos[k] + '.svg" alt="">' : "";
      }
      board.setAttribute("aria-label", "Board after " + label(ply));
      status.textContent = label(ply);
      moveEls.forEach((el, i) => el && el.classList.toggle("current", i === ply));
      const cur = moveEls[ply];
      if (cur) list.scrollTop = cur.offsetTop - list.offsetTop - list.clientHeight / 2;
    }
    go(ply);
  });
})();
