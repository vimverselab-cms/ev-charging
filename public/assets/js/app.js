/* app.js: session estimator, station filters and the schematic on the landing page. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI;
  /* ---------- estimator ---------- */
  const range = $('#kwh-range'), box = $('#kwh'); let current = 'dc';
  function estimate(raw) {
    const max = CONFIG.estimate.maxKwh, k = UI.clamp(raw === '' ? 0 : raw, 0, max), rate = Energy.rate(current);
    range.value = k; $('#est-total').textContent = money(Energy.session(k, current));
    $('#est-calc').textContent = k ? k + ' kWh × ' + money(rate) + ' per kWh (' + (current === 'dc' ? 'DC fast' : 'AC') + ')' : 'Enter the energy you want to add.';
    $('#est-link').href = '/plan?kwh=' + k; return k;
  }
  range.max = box.max = CONFIG.estimate.maxKwh; box.value = CONFIG.estimate.defaultKwh; estimate(box.value);
  $('#tariff-date').textContent = CONFIG.tariff.updated;
  range.addEventListener('input', () => { box.value = range.value; estimate(range.value); });
  box.addEventListener('input', () => estimate(box.value)); box.addEventListener('blur', () => { box.value = estimate(box.value); });

  /* ---------- finder ---------- */
  const f = { q: '', district: '', type: '', kw: '' }, el = { q: $('#f-q'), district: $('#f-district'), type: $('#f-type'), kw: $('#f-kw') };
  const districts = [...new Set(STATIONS.map((s) => s.district))].sort(), types = Object.keys(CONNECTORS);
  const opts = (list) => list.map((x) => '<option>' + esc(x) + '</option>').join('');
  el.district.insertAdjacentHTML('beforeend', opts(districts)); el.type.insertAdjacentHTML('beforeend', opts(types)); $('#h-type').insertAdjacentHTML('beforeend', opts(types)); $('#h-area').insertAdjacentHTML('beforeend', opts(districts));
  Object.keys(f).forEach((k) => { const v = UI.param(k); if (k === 'q' || Array.from(el[k].options).some((o) => o.value === v)) { f[k] = v; el[k].value = v; } });
  const band = { slow: [0, 22], fast: [23, 60], rapid: [61, 999] };
  const fits = (s) => {
    const q = f.q.toLowerCase(), hay = (s.name + ' ' + s.district + ' ' + s.address).toLowerCase();
    return (!q || hay.includes(q)) && (!f.district || s.district === f.district) && s.connectors.some((c) => (!f.type || c.type === f.type) && (!f.kw || (c.maxKw >= band[f.kw][0] && c.maxKw <= band[f.kw][1])));
  };
  const pins = (s) => s.connectors.map((c) => '<span class="pin">' + Energy.pin(c.type) + esc(c.type) + ' <span class="muted">' + c.maxKw + ' kW</span></span>').join('');
  function render(sync) {
    const list = STATIONS.filter(fits);
    $('#st-count').textContent = list.length === 1 ? '1 example station' : list.length + ' example stations';
    $('#st-list').innerHTML = list.length ? list.map((s) => '<article class="st" data-station="' + s.id + '"><h3><a href="/station?id=' + s.id + '">' + esc(s.name) + '</a></h3><p>' + esc(s.address) + '</p><div class="kw"><b class="big-num">' + Energy.maxKw(s) + '</b><span>kW max</span></div><div class="meta">' + pins(s) + '</div><p style="grid-column:1/-1">' + esc(s.sampleStatus) + '. ' + esc(s.statusNote) + '.</p></article>').join('')
      : '<div class="empty">' + icon('map-pin-off') + '<h3>No example station matches</h3><p>Try a different connector or a wider power range.</p><button type="button" class="btn btn-primary" data-reset>Clear filters</button></div>';
    $$('.node').forEach((n) => n.classList.toggle('off', !list.some((s) => s.id === n.dataset.station)));
    if (sync) { const p = new URLSearchParams(); Object.entries(f).forEach(([k, v]) => v && p.set(k, v)); history.replaceState(null, '', location.pathname + (p.size ? '?' + p : '') + location.hash); }
    UI.icons();
  }
  $('#map-nodes').innerHTML = STATIONS.map((s) => '<a class="node" href="/station?id=' + s.id + '" data-station="' + s.id + '" aria-label="' + esc(s.name) + ', ' + Energy.maxKw(s) + ' kilowatts"><circle cx="' + s.x + '" cy="' + s.y + '" r="9"/><circle cx="' + s.x + '" cy="' + s.y + '" r="22" style="fill:transparent;stroke:none"/></a>').join('');
  Object.entries(el).forEach(([k, x]) => x.addEventListener(k === 'q' ? 'input' : 'change', () => { f[k] = x.value.trim(); render(true); }));
  $('#hero-find').addEventListener('submit', (e) => { e.preventDefault(); f.q = ''; f.kw = ''; f.district = $('#h-area').value; f.type = $('#h-type').value; Object.entries(el).forEach(([k, x]) => { x.value = f[k]; }); render(true); $('#network').scrollIntoView({ behavior: UI.reduced() ? 'auto' : 'smooth' }); });
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-current]'), r = e.target.closest('[data-reset]');
    if (c) { current = c.dataset.current; $$('[data-current]').forEach((b) => b.setAttribute('aria-pressed', String(b === c))); estimate(box.value); }
    if (r) { Object.keys(f).forEach((k) => { f[k] = ''; el[k].value = ''; }); render(true); el.q.focus(); }
  });
  ['pointerover', 'focusin'].forEach((t) => $('#network').addEventListener(t, (e) => { const s = e.target.closest('[data-station]'); $$('[data-station]').forEach((n) => n.classList.toggle('hot', !!s && n.dataset.station === s.dataset.station)); }));
  render(false);
  $('#plans-list').innerHTML = PLANS.map((p) => '<article class="plan' + (p.id === 'commuter' ? ' mid' : '') + '"><h3>' + esc(p.name) + '</h3><p class="muted">' + esc(p.blurb) + '</p><p><span class="big-num">' + money(p.price) + '</span> <span class="muted">per ' + p.billingPeriod + '</span></p><ul>' + p.features.map((x) => '<li>' + icon('check') + '<span>' + esc(x) + '</span></li>').join('') + '</ul><p class="muted">Extra energy: ' + money(p.overageRate) + ' per kWh</p><a class="btn ' + (p.id === 'commuter' ? 'lime' : 'btn-ghost') + '" href="/plan?plan=' + p.id + '">Ask about ' + esc(p.name) + '</a></article>').join('');
  UI.icons();
})();
