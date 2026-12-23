/* plan.js: monthly plan comparison and the inquiry form. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI, K = CONFIG.storageKeys, form = $('#ask-form'), kwh = $('#month-kwh');
  const list = $('#plan-list');
  list.innerHTML = PLANS.map((p) => '<article class="plan" data-plan="' + p.id + '"><h2 style="font-size:1.5rem">' + esc(p.name) + '</h2><p class="muted">' + money(p.price) + ' per ' + p.billingPeriod + ', ' + (p.includedKwh ? p.includedKwh + ' kWh included' : 'no energy included') + '. Then ' + money(p.overageRate) + ' per kWh.</p><p class="big-num"><output data-cost></output></p><p class="muted" data-how></p><p data-best hidden><span class="demo">' + icon('check') + 'Lowest cost at this usage</span></p><button type="button" class="btn btn-ghost" data-pick="' + p.id + '">Choose ' + esc(p.name) + '</button></article>').join('');
  function compare() {
    const raw = kwh.value.trim(), n = Number(raw), bad = raw !== '' && (!Number.isFinite(n) || n < 0);
    $('#month-error').hidden = !bad; kwh.toggleAttribute('aria-invalid', bad); if (bad) kwh.setAttribute('aria-invalid', 'true');
    const use = bad || raw === '' ? 0 : Math.min(n, 5000), costs = PLANS.map((p) => Energy.monthly(p, use)), min = Math.min(...costs.map((c) => c.total));
    PLANS.forEach((p, i) => { const el = $('[data-plan="' + p.id + '"]'), c = costs[i], best = use > 0 && c.total === min; $('[data-cost]', el).textContent = money(c.total); $('[data-how]', el).textContent = money(p.price) + ' + ' + c.extra.toLocaleString('en-IN') + ' extra kWh × ' + money(p.overageRate); el.classList.toggle('best', best); $('[data-best]', el).hidden = !best; });
  }
  const start = Number(UI.param('kwh')); kwh.value = start > 0 ? Math.min(5000, start * 4) : 100; kwh.addEventListener('input', compare); compare();
  $('#plan').insertAdjacentHTML('beforeend', PLANS.map((p) => '<option value="' + p.id + '">' + esc(p.name) + '</option>').join(''));
  $('#station').insertAdjacentHTML('beforeend', STATIONS.map((s) => '<option value="' + s.id + '">' + esc(s.name) + ', ' + esc(s.district) + '</option>').join(''));
  $('#connector').insertAdjacentHTML('beforeend', Object.keys(CONNECTORS).map((c) => '<option>' + c + '</option>').join(''));
  $('#visit').min = UI.iso(new Date());
  UI.fill(form, UI.store.get(K.draft, {}));
  if ($('#visit').value && $('#visit').value < $('#visit').min) $('#visit').value = '';
  if (PLANS.some((p) => p.id === UI.param('plan'))) $('#plan').value = UI.param('plan');
  if (STATIONS.some((s) => s.id === UI.param('station'))) $('#station').value = UI.param('station');
  if (start > 0) $('#session').value = start;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-pick]'); if (!b) return; $('#plan').value = b.dataset.pick; $('#ask').scrollIntoView({ behavior: UI.reduced() ? 'auto' : 'smooth' }); $('#name').focus({ preventScroll: true }); });
  form.addEventListener('input', () => { const v = UI.values(form); if (v.keep) { delete v.consent; UI.store.set(K.draft, v); } else UI.store.del(K.draft); });
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const v = UI.values(form), err = [], k = Number(v.session);
    if (v.name.length < 2) err.push(['name', 'Enter your name']);
    if (!UI.phoneOk(v.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
    if (v.session && (!Number.isFinite(k) || k < 0 || k > CONFIG.estimate.maxKwh)) err.push(['session', 'Energy must be between 0 and ' + CONFIG.estimate.maxKwh + ' kWh']);
    if (v.visit && v.visit < UI.iso(new Date())) err.push(['visit', 'Choose today or a later date']);
    if (!v.plan && !v.station && !v.question) err.push(['question', 'Choose a plan or station, or write a question']);
    if (!v.consent) err.push(['consent', 'Allow us to contact you about this inquiry']);
    if (!UI.report($('#errors'), err)) return;
    const s = STATIONS.find((x) => x.id === v.station), p = PLANS.find((x) => x.id === v.plan), id = UI.ref(), F = UI.fields;
    const cur = v.connector ? CONNECTORS[v.connector].current : 'dc';
    const text = UI.fit(() => UI.lines('⚡ CHARGING NETWORK INQUIRY — Ref: ' + id, F(['👤 Name', v.name], ['📞', UI.cleanPhone(v.phone)]), F(['📍 Station', s ? s.name + ' [' + s.id + ']' : ''], ['🔌 Connector', v.connector]), F(['🚘 Vehicle', v.vehicle], ['🗓️ Preferred visit', v.visit ? UI.niceDate(v.visit) + (v.window ? ', ' + v.window : '') : v.window]), k > 0 ? '🔋 Estimated session: ' + k + ' kWh · Approx. cost: ' + money(Energy.session(k, cur)) : null, F(['📋 Plan', p ? p.name : ''], ['Question', v.question])));
    const link = UI.send(text, { ref: id, plan: v.plan, station: v.station });
    UI.success($('#ask-view'), { title: 'Your inquiry is ready to send', text: 'Press send in WhatsApp. No plan is active and no charger is reserved until we reply.', ref: id, link: link, actions: '<a class="btn btn-ghost" href="/">Back to home</a>' });
  });
})();
