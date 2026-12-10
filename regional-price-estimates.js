// Bundled planning estimates in dollars per pound for the starter catalog.
// These are illustrative regional estimates, not live store quotes or a verified BLS snapshot.
// Update this file when a better local price dataset is available.
window.REGIONAL_PRICE_ESTIMATES = {
  prepared: "2026-11-16",
  basis: "Illustrative bundled regional estimates",
  regions: {
    "0100": { name: "Northeast", multiplier: 1.08 },
    "0200": { name: "Midwest", multiplier: 0.96 },
    "0300": { name: "South", multiplier: 0.93 },
    "0400": { name: "West", multiplier: 1.06 }
  },
  items: {
    FF1101: { name: "Boneless skinless chicken breast", unitPrice: 4.20 },
    "701312": { name: "White long-grain rice", unitPrice: 1.10 },
    "712412": { name: "Fresh broccoli", unitPrice: 2.20 },
    "711412": { name: "Fresh lemons", unitPrice: 1.60 },
    "703113": { name: "Lean ground beef", unitPrice: 6.75 },
    "701322": { name: "Spaghetti", unitPrice: 1.40 },
    "712311": { name: "Fresh field-grown tomatoes", unitPrice: 2.20 },
    FL2101: { name: "Romaine lettuce", unitPrice: 2.30 },
    FD3101: { name: "Pork chops", unitPrice: 4.60 },
    "712112": { name: "White potatoes", unitPrice: 0.90 },
    "712406": { name: "Fresh sweet bell peppers", unitPrice: 2.50 },
    "714233": { name: "Dried black beans", unitPrice: 1.80 },
    "702212": { name: "Whole-wheat bread", unitPrice: 2.50 },
    "710212": { name: "Cheddar cheese", unitPrice: 4.80 },
    "706212": { name: "Chicken legs", unitPrice: 2.00 }
  }
};
