# Phase 2 — Meal and Shopping Data

## MVP meal definition

For this app, a balanced dinner is a practical meal-planning heuristic: it includes a protein food, at least one vegetable, and a grain or starchy vegetable. Prefer whole-grain options when they fit the catalog and price data. The app is not calculating nutrients or giving medical nutrition advice. This follows the USDA MyPlate meal-planning guidance to include a variety of food groups and make half of grains whole grains. [USDA MyPlate meal-planning guidance](https://www.myplate.gov/sites/default/files/2024-06/TipSheet-24-Meal-Planning.pdf)

## Catalog and ingredient rules

- The starter catalog is in `meal-catalog.js` and uses four servings as its base quantity.
- Each meal has a stable ID, display name, food-group tags, and a list of normalized ingredient IDs.
- Ingredient quantities use the same units as their mapped BLS average-price series wherever possible.
- Each ingredient stores its BLS item code and any directly present major-allergen tags.
- A meal's allergen set is the union of the allergen tags on its ingredients. The planner must remove a meal if that set overlaps a user's selected allergies.
- Dislikes use the same normalized ingredient IDs, so excluding a disliked ingredient also excludes meals that contain it.
- Do not add a meal to a budgeted plan if a required ingredient has neither a supported regional price nor a national fallback price.
- Do not silently substitute a different food item to obtain a price. A BLS item code must describe the ingredient being priced closely enough to be a reasonable match.

The initial allergy controls should include the nine major U.S. food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, and sesame. The data model supports additional custom allergy tags. These tags describe recipe ingredients only; they cannot confirm packaged-product labeling or prevent cross-contact. Users need a clear reminder to check product labels. [FDA food-allergy guidance](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies)

## Serving and grocery-list rules

1. Scale each ingredient quantity by `requestedServings / baseServings`.
2. Combine duplicate ingredient IDs across all seven dinners and sum their quantities.
3. Use the combined ingredient list as the shopping list; Phase 2 does not track pantry inventory.
4. Estimate ingredient cost as `scaled quantity × BLS average price per matching unit` for the selected region and month. Use the U.S. average only when the regional price is unavailable.
5. Sum ingredient estimates for the weekly estimate. Do not round up to retail package sizes; BLS unit averages do not provide a store's package price.
6. Treat the user's budget as a hard limit for the app's estimate. Clearly label the result as an estimate because it cannot guarantee the amount paid at checkout.

## Data source limits to preserve

BLS publishes averages for selected, specifically defined foods. Some ingredients and regions may have no current value. The catalog therefore uses explicit BLS item codes for priceable ingredients and should remain limited to foods with a suitable match. Keep the BLS publication month and the selected geography with each fetched or bundled price. [BLS average-price definitions and coverage](https://www.bls.gov/cpi/factsheets/average-prices.htm)

## Starter catalog coverage

`meal-catalog.js` contains ten dinner options. The meals are omnivorous; vegan or vegetarian preference filtering is outside the MVP. Most prices are mapped to BLS average-price items. Ingredient names and quantities are planning data, not cooking instructions.
