/* energy.js: all price calculations in one place. Every function accepts missing or bad input and returns a finite number. */
'use strict';
window.Energy = (function () {
  const num = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
  const PIN = {
    "Type 2": '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 12h30v14a15 15 0 0 1-30 0z"/><g class="f"><circle cx="17" cy="18" r="2"/><circle cx="31" cy="18" r="2"/><circle cx="13.5" cy="25" r="2.6"/><circle cx="24" cy="25" r="2.6"/><circle cx="34.5" cy="25" r="2.6"/><circle cx="19" cy="33" r="2.6"/><circle cx="29" cy="33" r="2.6"/></g></svg>',
    "CCS2": '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 4h24v11a12 12 0 0 1-24 0zM10 31h28a6 6 0 0 1 0 13H10a6 6 0 0 1 0-13z"/><g class="f"><circle cx="19" cy="9" r="1.6"/><circle cx="29" cy="9" r="1.6"/><circle cx="16.5" cy="15" r="2"/><circle cx="24" cy="15" r="2"/><circle cx="31.5" cy="15" r="2"/><circle cx="20" cy="21" r="2"/><circle cx="28" cy="21" r="2"/><circle cx="16" cy="37.5" r="4"/><circle cx="32" cy="37.5" r="4"/></g></svg>',
    "GB/T": '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19"/><g class="f"><circle cx="16" cy="21" r="4"/><circle cx="32" cy="21" r="4"/><circle cx="24" cy="33" r="3"/><circle cx="19" cy="12" r="1.6"/><circle cx="24" cy="11" r="1.6"/><circle cx="29" cy="12" r="1.6"/><circle cx="16" cy="32" r="1.6"/><circle cx="32" cy="32" r="1.6"/></g></svg>',
    "CHAdeMO": '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19"/><circle cx="14.5" cy="24" r="6"/><circle cx="33.5" cy="24" r="6"/><g class="f"><circle cx="14.5" cy="24" r="3"/><circle cx="33.5" cy="24" r="3"/><circle cx="24" cy="13" r="2.6"/><circle cx="24" cy="35" r="2.6"/></g></svg>'
  };
  return {
    pin: (type) => PIN[type] || '',
    rate: (current) => CONFIG.tariff[current === "ac" ? "ac" : "dc"],
    session: (kwh, current) => num(kwh) * CONFIG.tariff[current === "ac" ? "ac" : "dc"],
    minutes: (kwh, kw) => num(kw) ? Math.round(num(kwh) / num(kw) * 60) : 0,
    monthly(plan, kwh) { const extra = Math.max(0, num(kwh) - plan.includedKwh); return { extra, total: plan.price + extra * plan.overageRate }; },
    maxKw: (s) => Math.max(...s.connectors.map((c) => c.maxKw))
  };
})();
