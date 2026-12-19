/* Reminix in the browser: a JavaScript port of the Python offline mode. */
(function () {
  "use strict";
  var DAY = 86400000;
  var KEY = "reminix-v1";

  var LEX = {
    joy: "happy glad great awesome love loved excited won win passed amazing good nice proud fantastic yay celebrate accepted blij gelukkig geweldig leuk gewonnen trots fijn",
    sadness: "sad lonely miss missed cry cried lost upset down depressed unhappy heartbroken rejected verdrietig eenzaam mis huilen verloren jammer",
    anger: "angry furious annoyed hate irritated mad unfair boos kwaad haat irritant",
    fear: "afraid scared worried nervous anxious panic deadline exam bang zenuwachtig bezorgd eng",
    surprise: "surprised unexpected suddenly shocked wow unbelievable verrast plotseling onverwacht"
  };
  Object.keys(LEX).forEach(function (k) { LEX[k] = new Set(LEX[k].split(" ")); });
  var INTENS = new Set("very really so extremely super erg heel echt zo".split(" "));
  var STOP = new Set(("the a an and or but i you me my is was are to of in on it that this for with at be so do did " +
    "today now next week really just very had have about what how im i'm " +
    "de het een en ik je jij van op dat niet").split(" "));
  var DUTCH = new Set(("ik je jij het een niet wat hoe goed dank dankjewel dankjwel hallo hoi ja nee leuk met maar ook " +
    "heel echt vandaag morgen gisteren lekker doei").split(" "));
  var TEASE = {
    joy: [["Kijk jou eens, so proud!", "look at you"], ["Lekker bezig!", "nicely done"], ["Niet slecht, helemaal niet slecht.", "not bad, not bad at all"]],
    sadness: [["Hé, kop op.", "hey, chin up"], ["Komt goed, echt.", "it'll be fine, really"], ["Ach joh, morgen is een nieuwe dag.", "tomorrow is a new day"]],
    anger: [["Rustig aan, tijger.", "easy, tiger"], ["Diep ademhalen, oké?", "deep breath, okay?"], ["Boos staat je niet, hoor.", "angry doesn't suit you"]],
    fear: [["Je kunt dit. Echt.", "you can do this, really"], ["Niet zo zenuwachtig, held.", "don't be so nervous, hero"], ["Stap voor stap.", "step by step"]],
    surprise: [["Nee toch!", "no way!"], ["Serieus?!", "seriously?!"], ["Dat had ik niet zien aankomen.", "didn't see that coming"]],
    neutral: [["Nou, nou.", "well, well"], ["Zo zo.", "well now"], ["Gezellig.", "cosy"]]
  };
  var ACK = { joy: "That's lovely to hear.", sadness: "I'm sorry, that sounds hard.", anger: "That does sound frustrating.",
    fear: "That sounds stressful.", surprise: "Oh, I didn't expect that!", neutral: "Got it." };

  var state = { offsetDays: 0, memories: [], log: [] };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.memories) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function now() { return Date.now() + state.offsetDays * DAY; }

  function tokens(t) { return (t.toLowerCase().match(/[a-zà-ÿ']+/g) || []); }
  function keywords(t) { return new Set(tokens(t).filter(function (w) { return !STOP.has(w) && w.length > 2; })); }
  function tag(t) {
    var w = tokens(t), best = "neutral", hits = 0;
    Object.keys(LEX).forEach(function (k) {
      var n = w.filter(function (x) { return LEX[k].has(x); }).length;
      if (n > hits) { hits = n; best = k; }
    });
    if (!hits) return { label: "neutral", intensity: 0 };
    var boost = w.filter(function (x) { return INTENS.has(x); }).length + (t.match(/!/g) || []).length;
    return { label: best, intensity: Math.round(Math.min(1, 0.35 + 0.2 * (hits - 1) + 0.1 * boost) * 100) / 100 };
  }
  function halfLife(m) { return 3 * (1 + 3 * m.intensity) * (1 + 0.6 * m.recalls); }
  function strength(m) {
    var age = Math.max(0, now() - (m.lastRecalled || m.created)) / DAY;
    return Math.pow(0.5, age / halfLife(m));
  }
  function active() { return state.memories.filter(function (m) { return strength(m) >= 0.05; }); }
  function age(ms) {
    var d = ms / DAY;
    if (d < 1 / 24) return "just now";
    if (d < 1) { var h = Math.round(d * 24); return h + " hour" + (h === 1 ? "" : "s") + " ago"; }
    if (d < 2) return "yesterday";
    if (d < 14) return Math.floor(d) + " days ago";
    if (d < 60) return Math.round(d / 7) + " weeks ago";
    return Math.round(d / 30) + " months ago";
  }
  function quote(t) { return t.replace(/[.!? ]+$/, ""); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function cued(msg) {
    var cue = keywords(msg);
    if (!cue.size) return [];
    return active().map(function (m) {
      var words = new Set(m.tags), inter = 0;
      cue.forEach(function (w) { if (words.has(w)) inter++; });
      var rel = words.size ? inter / Math.min(cue.size, words.size) : 0;
      return { m: m, score: rel * strength(m), rel: rel };
    }).filter(function (s) { return s.rel >= 0.2; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  }
  function spontaneous() {
    var c = active().filter(function (m) { return m.emotion !== "neutral" && (now() - m.created) / DAY >= 1; });
    if (!c.length) return null;
    var w = c.map(function (m) { return strength(m) * m.intensity; });
    var best = Math.max.apply(null, w);
    if (best <= 0 || Math.random() > 0.25 * best) return null;
    var total = w.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * total;
    for (var i = 0; i < c.length; i++) { r -= w[i]; if (r <= 0) return c[i]; }
    return c[c.length - 1];
  }
  function recalled(m) { m.recalls += 1; m.lastRecalled = now(); }

  function chat(msg) {
    var emo = tag(msg), hits = cued(msg), sp = hits.length ? null : spontaneous();
    hits.forEach(function (h) { recalled(h.m); });
    if (sp) recalled(sp);
    state.memories.push({ text: msg.trim(), created: now(), emotion: emo.label, intensity: emo.intensity,
      tags: Array.from(keywords(msg)), recalls: 0, lastRecalled: null });
    var parts = [ACK[emo.label]];
    if (hits.length) parts.push("That reminds me, " + age(now() - hits[0].m.created) + ' you said "' + quote(hits[0].m.text) + '".');
    else if (sp) parts.push("By the way, I was just thinking about what you told me " + age(now() - sp.created) + ': "' + quote(sp.text) + '". How is that going?');
    var w = tokens(msg), dutch = w.length ? w.filter(function (x) { return DUTCH.has(x); }).length / w.length : 0;
    if (dutch > 0.2 || (emo.label !== "neutral" && Math.random() < 0.3)) {
      var t = pick(TEASE[emo.label]); parts.push(t[0] + " (" + t[1] + ")");
    }
    return parts.join(" ");
  }

  var log = document.getElementById("log"), mems = document.getElementById("mems"), stats = document.getElementById("stats");
  function bubble(cls, text) { var p = document.createElement("p"); p.className = cls; p.textContent = text; log.appendChild(p); log.scrollTop = log.scrollHeight; }
  function renderLog() {
    log.innerHTML = "";
    if (!state.log.length) bubble("empty", "Say hello, tell Reminix about your day, then skip ahead a few days and mention it again.");
    state.log.forEach(function (e) { bubble(e[0], e[1]); });
  }
  function renderMems() {
    document.getElementById("today").textContent = "Day " + state.offsetDays;
    mems.innerHTML = "";
    var all = state.memories.slice().reverse(), faded = 0;
    all.forEach(function (m) {
      var s = strength(m), li = document.createElement("li");
      if (s < 0.05) { li.className = "faded"; faded++; }
      li.innerHTML = '<div class="t"></div><div class="bar"><i></i></div><div class="meta"><span></span><span></span></div>';
      li.querySelector(".t").textContent = m.text;
      li.querySelector("i").style.width = Math.round(s * 100) + "%";
      var spans = li.querySelectorAll(".meta span");
      spans[0].textContent = m.emotion + (m.emotion !== "neutral" ? " " + m.intensity.toFixed(2) : "") + (m.recalls ? ", recalled " + m.recalls + "x" : "");
      spans[1].textContent = s < 0.05 ? "faded" : Math.round(s * 100) + "% strength";
      mems.appendChild(li);
    });
    stats.textContent = all.length ? (all.length - faded) + " active, " + faded + " faded" : "Nothing yet.";
  }

  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("msg"), msg = input.value.trim();
    if (!msg) return;
    if (!state.log.length) log.innerHTML = "";
    state.log.push(["you", msg]); bubble("you", msg);
    var r = chat(msg);
    state.log.push(["bot", r]); bubble("bot", r);
    input.value = ""; save(); renderMems();
  });
  document.querySelectorAll("[data-skip]").forEach(function (b) {
    b.addEventListener("click", function () {
      var n = +b.getAttribute("data-skip");
      state.offsetDays += n;
      var line = "Skipped ahead " + (n === 1 ? "1 day" : n + " days") + ". It's now day " + state.offsetDays + ".";
      if (!state.log.length) log.innerHTML = "";
      state.log.push(["sys", line]); bubble("sys", line); save(); renderMems();
    });
  });
  document.getElementById("reset").addEventListener("click", function () {
    state = { offsetDays: 0, memories: [], log: [] }; save(); renderLog(); renderMems();
  });
  renderLog(); renderMems();
})();
