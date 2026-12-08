(function () {
  "use strict";
  var KEY = "cs4347-practice-v1";
  var state = { picks: {}, text: {}, shown: {} };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cards = $(".q");

  function render() {
    var right = 0, checked = 0;
    cards.forEach(function (card) {
      var id = card.id, shown = !!state.shown[id];
      card.querySelector(".answer").hidden = !shown;
      var btn = card.querySelector(".reveal");
      btn.textContent = shown ? "Hide answer" : "Reveal answer";
      btn.setAttribute("aria-expanded", shown);
      var chip = document.querySelector('nav.jump a[href="#' + id + '"]');
      chip.className = "";
      if (card.dataset.type === "mcq") {
        var correct = Number(card.dataset.answer), pick = state.picks[id];
        $(".opt", card).forEach(function (opt, i) {
          var input = opt.querySelector("input"), v = opt.querySelector(".verdict");
          input.checked = pick === i;
          input.disabled = shown;
          opt.classList.toggle("correct", shown && i === correct);
          opt.classList.toggle("incorrect", shown && i === pick && i !== correct);
          v.textContent = !shown ? "" : i === correct ? "✓ Correct" : i === pick ? "✗ Your pick" : "";
        });
        if (pick !== undefined) chip.className = "done";
        if (shown && pick !== undefined) {
          checked++;
          if (pick === correct) { right++; chip.className = "right"; } else chip.className = "wrong";
        }
      } else {
        if ((state.text[id] || "").trim()) chip.className = "done";
      }
    });
    document.getElementById("score").textContent = right + " / " + checked;
  }

  cards.forEach(function (card) {
    var id = card.id;
    card.querySelector(".reveal").addEventListener("click", function () {
      state.shown[id] = !state.shown[id]; save(); render();
    });
    $('input[type="radio"]', card).forEach(function (input) {
      input.addEventListener("change", function () { state.picks[id] = Number(input.value); save(); render(); });
    });
    var ta = card.querySelector("textarea");
    if (ta) {
      ta.value = state.text[id] || "";
      ta.addEventListener("input", function () { state.text[id] = ta.value; save(); render(); });
      ta.addEventListener("keydown", function (e) {
        if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end");
          state.text[id] = ta.value; save();
        } else if (e.key === "Escape") ta.blur();
      });
    }
  });

  function setAll(v) { cards.forEach(function (c) { state.shown[c.id] = v; }); save(); render(); }
  document.getElementById("showAll").addEventListener("click", function () { setAll(true); });
  document.getElementById("hideAll").addEventListener("click", function () { setAll(false); });
  document.getElementById("print").addEventListener("click", function () { window.print(); });

  var reset = document.getElementById("reset"), armed = null;
  reset.addEventListener("click", function () {
    if (!armed) {
      reset.textContent = "Click again to erase";
      armed = setTimeout(function () { armed = null; reset.textContent = "Reset"; }, 3000);
      return;
    }
    clearTimeout(armed); armed = null; reset.textContent = "Reset";
    state = { picks: {}, text: {}, shown: {} }; save();
    $("textarea").forEach(function (t) { t.value = ""; });
    stop(); left = TOTAL; draw(); render();
  });

  // 75-minute timer
  var TOTAL = 75 * 60, left = TOTAL, end = null, tick = null;
  var clock = document.getElementById("clock"), tbtn = document.getElementById("timer");
  function draw() {
    var m = Math.floor(left / 60), s = left % 60;
    clock.textContent = left > 0 ? m + ":" + (s < 10 ? "0" : "") + s : "Time is up";
  }
  function stop() { clearInterval(tick); tick = null; tbtn.textContent = "Start timer"; }
  tbtn.addEventListener("click", function () {
    if (tick) { stop(); return; }
    if (left <= 0) left = TOTAL;
    end = Date.now() + left * 1000;
    tbtn.textContent = "Pause";
    tick = setInterval(function () {
      left = Math.max(0, Math.round((end - Date.now()) / 1000));
      draw();
      if (!left) stop();
    }, 250);
  });

  draw();
  render();
})();
