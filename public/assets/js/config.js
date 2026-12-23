/* config.js: the only file you need to edit for business settings. All prices are indicative samples. */
'use strict';
const CONFIG = {
  brandName: "Coastline Charge",
  tagline: "Know the plug before you go",
  refPrefix: "EV",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I have a question about EV charging",
  currency: "৳",
  contact: { phone: "01817807594", email: "hello@coastlinecharge.example", address: "Level 4, Road 11, Banani, Dhaka 1213", hours: "Support 9:00–21:00, every day" },
  /* Indicative price per kWh. AC is slower charging, DC is fast charging. */
  tariff: { ac: 18, dc: 28, updated: "December 2026" },
  estimate: { defaultKwh: 25, maxKwh: 120 },
  demoLabel: "Example data, confirm before travel",
  storageKeys: { draft: "ev.draft.v1", history: "ev.history.v1", tip: "ev.tip.v1", theme: "ev.theme.v1" }
};
