# Phase 2 — Meal and Shopping Data

## Meal definitions

For dinners, a balanced meal is a practical catalog heuristic: it includes a protein food, at least one vegetable, and a grain or starchy vegetable. Prefer whole-grain options when they fit the catalog and price data. For breakfasts, each option must include a protein food, a whole-grain or high-fiber carbohydrate, and fruit or vegetables. Breakfast food-group tags are checked by the planner before a meal can be selected. These are simple planning rules; the app does not calculate nutrients or give medical nutrition advice. The dinner heuristic follows USDA MyPlate meal-planning guidance to include a variety of food groups and make half of grains whole grains. [USDA MyPlate meal-planning guidance](https://www.myplate.gov/sites/default/files/2024-06/TipSheet-24-Meal-Planning.pdf)

## Catalog and ingredient rules

- Dinner data is in `meal-catalog.js`; breakfast data is in `breakfast-catalog.js`. Both use four servings as their base quantity.
- Each meal has a stable ID, display name, food-group tags, and a list of normalized ingredient IDs.
- Ingredient quantities use the units specified on the ingredient. Existing dinner entries retain their `blsItemCode`; newer entries use `priceKey` to look up a bundled unit estimate.
- Each ingredient stores its price key and any directly present major-allergen tags.
- A meal's allergen set is the union of the allergen tags on its ingredients. The planner must remove a meal if that set overlaps a user's selected allergies.
- Dislikes use the same normalized ingredient IDs, so excluding a disliked ingredient also excludes meals that contain it.
- Do not add a meal to a budgeted plan if a required ingredient has no bundled unit estimate.
- Do not silently substitute a different food item to obtain a price. The selected estimate must reasonably match the ingredient.

The initial allergy controls should include the nine major U.S. food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, and sesame. The data model supports additional custom allergy tags. These tags describe recipe ingredients only; they cannot confirm packaged-product labeling or prevent cross-contact. Users need a clear reminder to check product labels. [FDA food-allergy guidance](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies)

## Serving and grocery-list rules

1. Scale each ingredient quantity by `requestedServings / baseServings`.
2. Combine duplicate ingredient IDs across all seven planned meals and sum their quantities.
3. Use the combined ingredient list as the shopping list; the planner does not track pantry inventory.
4. Estimate ingredient cost as `scaled quantity × bundled estimate per matching unit` for the selected region. The current values are illustrative and not verified BLS averages or store prices.
5. Sum ingredient estimates for the weekly estimate. Do not round up to retail package sizes; the unit estimates do not provide a store's package price.
6. Treat the user's budget as a hard limit for the app's estimate. Clearly label the result as an estimate because it cannot guarantee the amount paid at checkout.

## Data source limits to preserve

The current bundled prices are illustrative. If they are replaced with official BLS data, preserve the source item definition, publication month, and selected geography; some ingredients and regions may have no current value. [BLS average-price definitions and coverage](https://www.bls.gov/cpi/factsheets/average-prices.htm)

## Starter catalog coverage

`meal-catalog.js` contains ten dinner options; `breakfast-catalog.js` contains thirteen breakfast options. The catalog is not filtered by vegan or vegetarian preference. Ingredient names and quantities are planning data, not cooking instructions.
