# Weeknight Meal Planner

A static browser app made with HTML, CSS, and JavaScript. Meal planning and price calculations run locally from the files in this folder. No app server, API key, or price-data connection is needed to build a plan.

## Open the app

Keep `index.html`, `styles.css`, `app.js`, `meal-catalog.js`, and `regional-price-estimates.js` together. Open `index.html` in a browser and choose a region manually. Browsers commonly restrict location permission for files opened directly from disk, but manual region selection and meal planning work without it.

For browser location and the nearby grocery search link, serve the folder from `localhost` or host it over HTTPS. The location button sends coordinates to the U.S. Census Geocoder to identify the state and Census region. Opening the grocery search sends coordinates to Google Maps only when the user chooses that link.

## Price estimates

`regional-price-estimates.js` contains editable per-pound planning estimates for the starter ingredients. The app applies a broad regional multiplier to the ingredient estimates. These values are illustrative and are not live store prices or a verified BLS data snapshot. Update that file to revise the date, values, or region multipliers. The estimate does not account for package sizes, local promotions, or store inventory.

The original plan was to use BLS average prices. A verified BLS data snapshot still needs to be obtained before the app can describe these values as official BLS averages.

## Product limits

- The four supported regions are broad: locations within one region receive the same estimate. Honolulu and Butte both map to the West region.
- The grocery estimate uses recipe quantities and estimated unit prices. It does not round up to store package sizes or guarantee a checkout total.
- The Google Maps search is a nearby-store shortcut. It does not verify inventory or compare store prices.
- Allergy filtering uses the catalog's ingredient and allergen tags. It cannot verify package labels or cross-contact; users should check product packaging.
- The starter catalog uses four-serving quantities and has not been recipe-tested. It contains no cooking instructions.
