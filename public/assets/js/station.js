/* station.js: one example station, read from ?id= */
'use strict';
(function () {
  const { $, esc, money, icon } = UI, view = $('#station'), s = STATIONS.find((x) => x.id === UI.param('id'));
  if (!s) {
    document.title = 'Station not found';
    view.innerHTML = '<div class="container" style="padding-block:72px 120px"><div class="empty">' + icon('unplug') + '<h1 style="font-size:2.1rem">We could not find that station</h1><p>The link may be old, or the station was removed from the example list.</p><a class="btn btn-primary" href="/#network">See all stations</a></div></div>'; return;
  }
  document.title = s.name + ' charging station (example)';
  const near = STATIONS.filter((x) => x !== s).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y)).slice(0, 2);
  view.innerHTML = '<div class="container"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/#network">Stations</a><span>/</span><span>' + esc(s.name) + '</span></nav><div class="st-hero"><div><p class="demo">' + icon('flask-conical') + esc(CONFIG.demoLabel) + '</p><h1 style="margin:20px 0 14px">' + esc(s.name) + '</h1><p class="lead">' + esc(s.address) + ', ' + esc(s.district) + '</p><p style="margin-top:18px"><strong>' + esc(s.sampleStatus) + '.</strong> <span class="muted">' + esc(s.statusNote) + '. This page does not know whether a bay is free right now.</span></p><div class="btn-row" style="margin-top:28px"><a class="btn btn-primary" href="/plan?station=' + s.id + '#ask">Ask about this station</a></div></div>' + UI.img(s.image, 'Electric car charging, illustrative photo', 900, 720) + '</div>' +
    '<div class="st-body"><div><section><h2>Connectors</h2><div class="ports">' + s.connectors.map((c) => '<div class="port">' + Energy.pin(c.type) + '<div><h3>' + esc(c.type) + '</h3><p>' + CONNECTORS[c.type].note + '</p></div><p class="big-num" style="color:var(--text)">' + c.maxKw + '<span style="font-size:1rem;letter-spacing:0"> kW</span></p></div>').join('') + '</div></section>' +
    '<section><h2>Getting in</h2><p>' + esc(s.access) + '</p><div class="amen" style="margin-top:18px">' + s.amenities.map((a) => '<span class="tag">' + esc(a) + '</span>').join('') + '</div></section>' +
    '<section><h2>Will it fit my car?</h2><p>Match the socket on your car to a connector above. Rated power is the most the charger can give. Your car, its battery level and the temperature decide what you get. Check your car manual, because no charger fits every vehicle.</p></section>' +
    '<section style="padding-bottom:0"><h2>Next closest on the schematic</h2><div class="st-list">' + near.map((n) => '<article class="st"><h3><a href="/station?id=' + n.id + '">' + esc(n.name) + '</a></h3><p>' + esc(n.address) + '</p><div class="kw"><b class="big-num">' + Energy.maxKw(n) + '</b><span>kW max</span></div></article>').join('') + '</div></section></div>' +
    '<aside class="side"><h2>Estimate a session here</h2><div class="field"><label for="s-type">Connector</label><select class="input" id="s-type">' + s.connectors.map((c, i) => '<option value="' + i + '">' + esc(c.type) + ', ' + c.maxKw + ' kW</option>').join('') + '</select></div><div class="field"><label for="s-kwh">Energy to add (kWh)</label><input class="input" id="s-kwh" type="number" inputmode="decimal" min="0" max="' + CONFIG.estimate.maxKwh + '" value="' + CONFIG.estimate.defaultKwh + '"></div><div aria-live="polite"><p class="big-num" style="font-size:3rem;color:var(--link)" id="s-cost"></p><p class="muted" id="s-note" style="margin-top:8px"></p></div><p class="hint">Indicative rates, ' + esc(CONFIG.tariff.updated) + '. The operator confirms the price.</p></aside></div></div>' +
    '<div class="action-bar"><span class="hint">Example data</span><a class="btn btn-primary btn-sm" href="/plan?station=' + s.id + '#ask">Ask about this station</a></div>';
  function calc() {
    const c = s.connectors[+$('#s-type').value], k = UI.clamp($('#s-kwh').value || 0, 0, CONFIG.estimate.maxKwh), cur = CONNECTORS[c.type].current, m = Energy.minutes(k, c.maxKw);
    $('#s-cost').textContent = money(Energy.session(k, cur));
    $('#s-note').textContent = k ? k + ' kWh × ' + money(Energy.rate(cur)) + '. At least ' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min') + ' at full rated power. Real sessions take longer.' : 'Enter the energy you want to add.';
  }
  $('#s-type').addEventListener('change', calc); $('#s-kwh').addEventListener('input', calc); calc();
})();
