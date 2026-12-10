# Weeknight Meal Planner

A static browser app made with HTML, CSS, and JavaScript. It has separate dinner and breakfast planners. Meal planning and price calculations run locally from the files in this folder. No app server, API key, or price-data connection is needed to build a plan.

## Open the app

Keep the app files together. Open `index.html` for the dinner planner or `breakfast.html` for the breakfast planner, then choose a region manually. Browsers commonly restrict location permission for files opened directly from disk, but manual region selection and meal planning work without it.

For browser location and the nearby grocery search link, serve the folder from `localhost` or host it over HTTPS. The location button sends coordinates to the U.S. Census Geocoder to identify the state and Census region. Opening the grocery search sends coordinates to Google Maps only when the user chooses that link.

## Price estimates

`regional-price-estimates.js` contains editable planning estimates for the dinner and breakfast ingredients, priced in each ingredient's listed unit. The app applies a broad regional multiplier. These values are illustrative and are not live store prices or a verified BLS data snapshot. Update that file to revise the date, values, or region multipliers. The estimate does not account for package sizes, local promotions, or store inventory.

The original plan was to use BLS average prices. A verified BLS data snapshot still needs to be obtained before the app can describe these values as official BLS averages.

## How the two planners share code

- `index.html` loads the dinner catalog; `breakfast.html` loads the shared catalog metadata and then switches the meal data to breakfasts.
- Both pages use `app.js` for allergy and dislike filtering, balance-rule checks, serving scaling, budget enforcement, and shopping-list results.
- `meal-catalog.js` and `breakfast-catalog.js` provide page-specific meal data and wording. The breakfast page config requires protein, a whole-grain or high-fiber carbohydrate, and fruit or vegetables.
- `regional-price-estimates.js` provides the local unit estimates used by both pages.

## Product limits

- The four supported regions are broad: locations within one region receive the same estimate. Honolulu and Butte both map to the West region.
- The grocery estimate uses recipe quantities and estimated unit prices. It does not round up to store package sizes or guarantee a checkout total.
- The Google Maps search is a nearby-store shortcut. It does not verify inventory or compare store prices.
- Allergy filtering uses the catalog's ingredient and allergen tags. It cannot verify package labels or cross-contact; users should check product packaging.
- Breakfast options are screened for a protein, a whole-grain or high-fiber carbohydrate, and fruit or vegetables. This is a simple planning rule, not a nutrition assessment.
- The dinner and breakfast catalogs use four-serving quantities and have not been recipe-tested. They contain no cooking instructions.
