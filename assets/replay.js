// Simple game replayer: one pre-rendered board image per move.
// Markup: <div class="replay" data-dir="/path/to/images" data-start="27" data-moves='["Start position","1.d4",...]'>
document.querySelectorAll(".replay").forEach(function (root) {
  var moves = JSON.parse(root.dataset.moves);
  var dir = root.dataset.dir;
  var ply = +root.dataset.start || 0;
  var img = root.querySelector("img");
  var label = root.querySelector(".replay-label");
  var buttons = root.querySelectorAll("button");
  function src(p) { return dir + "/" + (p < 10 ? "0" : "") + p + ".svg"; }
  function show(p) {
    ply = Math.max(0, Math.min(moves.length - 1, p));
    img.src = src(ply);
    img.alt = "Board after " + moves[ply];
    label.textContent = moves[ply] + " (" + ply + "/" + (moves.length - 1) + ")";
    buttons[0].disabled = buttons[1].disabled = ply === 0;
    buttons[2].disabled = buttons[3].disabled = ply === moves.length - 1;
    if (ply + 1 < moves.length) new Image().src = src(ply + 1);
  }
  var targets = [function () { return 0; }, function () { return ply - 1; },
                 function () { return ply + 1; }, function () { return moves.length - 1; }];
  buttons.forEach(function (b, i) { b.addEventListener("click", function () { show(targets[i]()); }); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { show(ply + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { show(ply - 1); e.preventDefault(); }
  });
  show(ply);
});
