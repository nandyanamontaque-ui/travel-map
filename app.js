{
  const S = window.SITE, BEEN = window.BEEN, NEXT = window.NEXT;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CONT = { "840": "North America", "796": "North America", "340": "North America", "032": "South America", "604": "South America", "076": "South America", "170": "South America" };
  const continent = cc => CONT[cc] || "Asia";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  document.getElementById("title").textContent = S.title;
  document.getElementById("intro").textContent = S.intro;
  document.title = S.title;

  // every pin, in order: home, places been (by month), then coming up
  const been = BEEN.map((p, i) => ({ ...p, kind: "been", i })).sort((a, b) => a.month.localeCompare(b.month) || a.i - b.i);
  const beenNames = new Set(been.map(p => p.name));
  const upcoming = [];
  NEXT.forEach(t => t.pins.forEach(p => { if (!beenNames.has(p.name)) upcoming.push({ ...p, kind: "next", when: t.when, note: t.note, trip: t.trip }); }));
  const home = { ...S.home, kind: "home", when: "Where every trip starts", note: "" };
  const all = [home, ...been, ...upcoming];
  all.forEach((p, i) => p.id = i);

  // stats
  const countriesBeen = new Set(been.map(p => p.country));
  const newCountries = new Set(upcoming.map(p => p.country).filter(c => !countriesBeen.has(c)));
  const conts = new Set(been.map(p => continent(p.cc)));
  document.getElementById("stats").innerHTML = [
    [countriesBeen.size, "countries"], [beenNames.size, "places"], [conts.size, "continents"], [newCountries.size, "new in 2027", "next"]
  ].map(([n, l, c]) => `<div class="stat ${c || ""}"><b>${n}</b><span>${l}</span></div>`).join("");

  // map
  const svg = d3.select("#map"), node = svg.node();
  const g = svg.append("g"), gLand = g.append("g"), gRoute = g.append("g"), gPins = g.append("g");
  const proj = d3.geoNaturalEarth1();
  const path = d3.geoPath(proj);
  let k = 1, active = null, countries = null;
  const beenCC = new Set(been.map(p => p.cc)), nextCC = new Set(upcoming.map(p => p.cc).filter(c => !beenCC.has(c)));

  const zoom = d3.zoom().scaleExtent([1, 40]).on("zoom", e => {
    k = e.transform.k;
    g.attr("transform", e.transform);
    sizePins();
  });
  svg.call(zoom).on("dblclick.zoom", null);

  function sizePins() {
    gPins.selectAll(".pin").attr("transform", d => { const [x, y] = proj([d.lon, d.lat]); return `translate(${x},${y}) scale(${1 / k})`; });
    gPins.selectAll("text").attr("opacity", d => (k >= 5 || d.id === active) ? 1 : 0);
    gRoute.selectAll(".route").attr("stroke-width", 2 / k).filter(function () { return !this.__transition; }).attr("stroke-dasharray", `${4 / k} ${5 / k}`);
    gRoute.selectAll(".plane").attr("r", 6 / k).attr("stroke-width", 1.5 / k);
  }

  function draw() {
    const w = node.clientWidth, h = node.clientHeight;
    if (!countries || !w) return;
    const land = { type: "FeatureCollection", features: countries.features.filter(f => f.id !== "010") };
    proj.fitExtent([[10, 10], [w - 10, h - 10]], land);
    gLand.selectAll("path").data(land.features).join("path")
      .attr("class", f => "country" + (beenCC.has(f.id) ? " been" : nextCC.has(f.id) ? " next" : ""))
      .attr("d", path);
    const pins = gPins.selectAll(".pin").data(all, d => d.id).join(enter => {
      const a = enter.append("g").attr("class", d => "pin " + d.kind).attr("tabindex", 0).attr("role", "button")
        .attr("aria-label", d => `${d.name}, ${d.country}`);
      a.append("circle").attr("class", "halo").attr("r", 13);
      a.append("circle").attr("class", "dot").attr("r", d => d.kind === "home" ? 6 : 7);
      a.append("text").attr("x", 11).attr("y", 4).text(d => d.name);
      a.on("click", (e, d) => { e.stopPropagation(); show(d); })
        .on("keydown", (e, d) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(d); } });
      return a;
    });
    pins.classed("active", d => d.id === active);
    gRoute.selectAll("*").remove();
    sizePins();
  }
  const ro = new ResizeObserver(draw); ro.observe(node);

  fetch("data/countries-50m.json").then(r => r.json()).then(topo => {
    countries = topojson.feature(topo, topo.objects.countries);
    draw();
  }).catch(() => { document.querySelector(".mapbox").insertAdjacentHTML("beforeend", '<p style="padding:20px">The map could not load. Open this page from a web server, like GitHub Pages.</p>'); });

  // card
  const card = document.getElementById("card");
  function show(d, fly = false) {
    active = d.id;
    gPins.selectAll(".pin").classed("active", p => p.id === active).filter(p => p.id === active).raise();
    sizePins();
    const tag = d.kind === "next" ? `<span class="tag next">Coming up</span>` : d.kind === "home" ? `<span class="tag">Home</span>` : `<span class="tag">Been here</span>`;
    card.innerHTML = `<button class="x" type="button" aria-label="Close">×</button>${tag}
      <h3>${esc(d.name)}</h3><div class="where">${esc(d.country)}</div>
      <p class="when">${esc(d.trip ? d.trip + ", " + d.when : d.when)}</p>${d.note ? `<p class="note">${esc(d.note)}</p>` : ""}
      <div class="nav"><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button></div>`;
    card.hidden = false;
    if (fly) flyTo(d);
  }
  card.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("x")) { card.hidden = true; active = null; gPins.selectAll(".pin").classed("active", false); sizePins(); return; }
    const n = all[(active + Number(b.dataset.step) + all.length) % all.length];
    show(n, true);
  });

  function flyTo(d, scale = 5) {
    const [x, y] = proj([d.lon, d.lat]), w = node.clientWidth, h = node.clientHeight;
    const t = d3.zoomIdentity.translate(w / 2, h / 2).scale(scale).translate(-x, -y);
    svg.transition().duration(reduce() ? 0 : 900).call(zoom.transform, t);
  }
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("zin").onclick = () => svg.transition().duration(300).call(zoom.scaleBy, 2);
  document.getElementById("zout").onclick = () => svg.transition().duration(300).call(zoom.scaleBy, .5);
  document.getElementById("reset").onclick = () => svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity);

  // replay: fly the year as a dotted flight path
  const playBtn = document.getElementById("play");
  let playing = false, timer = null;
  playBtn.onclick = () => playing ? stop() : play();
  function stop() { playing = false; clearTimeout(timer); playBtn.textContent = "Replay my 2026"; }
  function play() {
    playing = true; playBtn.textContent = "Stop";
    gRoute.selectAll("*").remove();
    svg.transition().duration(reduce() ? 0 : 600).call(zoom.transform, d3.zoomIdentity);
    const stops = [home, ...been, home];
    if (reduce()) {
      for (let i = 1; i < stops.length; i++) leg(stops[i - 1], stops[i]).attr("stroke-dashoffset", 0);
      show(been[been.length - 1]); stop(); return;
    }
    const plane = gRoute.append("circle").attr("class", "plane").attr("r", 6 / k);
    let i = 1;
    const next = () => {
      if (!playing) { plane.remove(); return; }
      if (i >= stops.length) { plane.remove(); stop(); return; }
      const a = stops[i - 1], b = stops[i];
      const p = leg(a, b), el = p.node(), len = el.getTotalLength() || 1;
      const ms = Math.min(1400, 350 + len * 2.2);
      p.attr("stroke-dasharray", `${len} ${len}`).attr("stroke-dashoffset", len)
        .transition().duration(ms).ease(d3.easeCubicInOut).attr("stroke-dashoffset", 0)
        .tween("plane", () => t => { const pt = el.getPointAtLength(len * t); plane.attr("cx", pt.x).attr("cy", pt.y); })
        .on("end", () => {
          p.attr("stroke-dasharray", `${4 / k} ${5 / k}`);
          show(b); i++; timer = setTimeout(next, 450);
        });
    };
    timer = setTimeout(next, 650);
  }
  function leg(a, b) {
    return gRoute.insert("path", ".plane").attr("class", "route").attr("stroke-width", 2 / k)
      .attr("d", path({ type: "LineString", coordinates: [[a.lon, a.lat], [b.lon, b.lat]] }));
  }

  // next up cards
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const countdown = s => {
    const [y, m, d] = s.split("-").map(Number);
    if (d) { const n = Math.round((new Date(y, m - 1, d) - today) / 864e5); return n > 1 ? [n, "days to go"] : n === 1 ? [1, "day to go"] : n === 0 ? ["Today", ""] : ["Done", ""]; }
    const n = (y - today.getFullYear()) * 12 + (m - 1 - today.getMonth());
    return n > 0 ? [n, n === 1 ? "month to go" : "months to go"] : n === 0 ? ["This month", ""] : ["Done", ""];
  };
  document.getElementById("trips").innerHTML = NEXT.map((t, i) => {
    const [n, l] = countdown(t.date);
    return `<button class="trip" type="button" data-trip="${i}"><span class="count">${esc(n)}<small>${esc(l)}</small></span>
      <h3>${esc(t.trip)}</h3><p>${esc(t.when)}</p><p>${esc(t.note)}</p><span class="stops">${t.pins.map(p => esc(p.name)).join(" · ")}</span></button>`;
  }).join("");
  document.getElementById("trips").addEventListener("click", e => {
    const b = e.target.closest(".trip"); if (!b) return;
    const t = NEXT[b.dataset.trip], first = all.find(p => p.name === t.pins[0].name);
    document.querySelector(".hero").scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
    if (first) show(first, true);
  });

  // country by country
  const byCountry = d3.groups(been, p => p.country);
  document.getElementById("countries").innerHTML = byCountry.map(([c, ps]) => `<div class="ctry"><h3>${esc(c)}<span>${ps.length} ${ps.length === 1 ? "place" : "places"}</span></h3>
    <ul>${ps.map(p => `<li><button type="button" data-id="${p.id}">${esc(p.name)}</button></li>`).join("")}</ul></div>`).join("");
  document.getElementById("countries").addEventListener("click", e => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    document.querySelector(".hero").scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
    show(all[+b.dataset.id], true);
  });

  // the year in places
  const perMonth = d3.rollup(been.filter(p => p.month.startsWith("2026")), v => v.map(p => p.name), p => +p.month.slice(5) - 1);
  const max = d3.max([...perMonth.values()], v => v.length) || 1;
  document.getElementById("months").innerHTML = MONTHS.map((m, i) => {
    const v = perMonth.get(i) || [];
    return `<div class="mrow"><span>${m.slice(0, 3)}</span>${v.length ? `<div class="bar" style="width:${Math.max(18, v.length / max * 100)}%" title="${esc(v.join(", "))}">${v.length} · ${esc(v.join(", "))}</div>` : `<span style="color:var(--muted)">·</span>`}</div>`;
  }).join("");

  addEventListener("claude:export", e => e.detail?.setRows?.("#countries", all.map(p => ({ Place: p.name, Country: p.country, When: p.when, Status: p.kind }))));
}
