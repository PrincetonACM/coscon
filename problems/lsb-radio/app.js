(function () {
  "use strict";

  var data = window.SETLIST;
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var $ = function (id) { return document.getElementById(id); };

  // ---- Header + show block ----
  $("station-name").textContent = data.station.name;
  $("station-tagline").textContent = data.station.tagline;
  $("station-blurb").textContent = data.station.blurb;
  $("show-name").textContent = data.show.name;
  $("show-when").textContent = data.show.when;
  $("show-category").textContent = data.show.category;
  $("show-dj").textContent = data.show.dj;
  $("show-episode").textContent = data.show.episode;
  $("show-note").textContent = data.show.note;

  // ---- Spin table ----
  var tbody = document.querySelector("#spins tbody");
  data.spins.forEach(function (s) {
    var tr = document.createElement("tr");
    tr.className = "spin";

    var tdTime = document.createElement("td");
    tdTime.className = "spin-time";
    var a = document.createElement("a");
    a.href = "audio/" + pad(s.slot) + ".flac";
    a.setAttribute("download", "");
    a.title = "Download this spin (FLAC)";
    a.textContent = s.time;
    tdTime.appendChild(a);

    var tdArt = document.createElement("td");
    tdArt.className = "spin-art";
    var img = document.createElement("img");
    img.src = s.cover || "covers/" + pad(s.slot) + ".svg";
    img.alt = s.artist + " - " + s.song;
    img.width = 50;
    img.height = 50;
    img.loading = "lazy";
    tdArt.appendChild(img);

    var tdText = document.createElement("td");
    tdText.className = "spin-text";
    tdText.innerHTML =
      '<span class="artist"></span> <span class="song"></span>' +
      '<div class="release-line">from <span class="release"></span> ' +
      '(<span class="label"></span>, <span class="year"></span>)</div>';
    tdText.querySelector(".artist").textContent = s.artist;
    tdText.querySelector(".song").textContent = "‘" + s.song + "’";
    tdText.querySelector(".release").textContent = s.release;
    tdText.querySelector(".label").textContent = s.label;
    tdText.querySelector(".year").textContent = s.year;

    tr.appendChild(tdTime);
    tr.appendChild(tdArt);
    tr.appendChild(tdText);
    tbody.appendChild(tr);
  });

  // ---- Chat sidebar ----
  var log = $("chat-log");
  data.chat.forEach(function (m) {
    var li = document.createElement("li");
    li.className = "chat-msg" + (m.host ? " is-host" : "");
    li.innerHTML =
      '<span class="avatar" aria-hidden="true"></span>' +
      '<div class="msg-body"><div class="msg-meta"><span class="who"></span>' +
      '<span class="at"></span></div><div class="msg-text"></div></div>';
    li.querySelector(".avatar").textContent = m.from.charAt(0).toLowerCase();
    li.querySelector(".who").textContent = m.from + (m.host ? " (host)" : "");
    li.querySelector(".at").textContent = m.time;
    li.querySelector(".msg-text").textContent = m.text;
    log.appendChild(li);
  });

  var warmed = false;
  var cache = [];
  function warmUp() {
    if (warmed) return;
    warmed = true;
    ["media/side_a_01.wav", "media/side_a_02.wav"].forEach(function (url) {
      fetch(url)
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (buf) { if (buf) cache.push(buf); })
        .catch(function () {});
    });
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) {
      window.removeEventListener(ev, warmUp, true);
    });
  }
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, warmUp, { capture: true, passive: true });
  });
})();
