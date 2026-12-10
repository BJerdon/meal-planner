// Starter dinner data for the browser-only meal planner.
// BLS item codes identify average-price categories; they are not live store prices.
window.MEAL_CATALOG = {
  schemaVersion: 1,
  baseServings: 4,
  allergenTags: [
    { id: "milk", label: "Milk" },
    { id: "eggs", label: "Eggs" },
    { id: "fish", label: "Fish" },
    { id: "crustacean_shellfish", label: "Crustacean shellfish" },
    { id: "tree_nuts", label: "Tree nuts" },
    { id: "peanuts", label: "Peanuts" },
    { id: "wheat", label: "Wheat" },
    { id: "soybeans", label: "Soybeans" },
    { id: "sesame", label: "Sesame" }
  ],
  meals: [
    {
      id: "lemon-chicken-rice-broccoli",
      name: "Lemon Chicken with Rice and Broccoli",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable"],
      ingredients: [
        { id: "chicken-breast", name: "Boneless skinless chicken breast", quantity: 1.5, unit: "lb", blsItemCode: "FF1101", allergens: [] },
        { id: "long-grain-rice", name: "White long-grain rice", quantity: 0.5, unit: "lb", blsItemCode: "701312", allergens: [] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1.25, unit: "lb", blsItemCode: "712412", allergens: [] },
        { id: "lemons", name: "Fresh lemons", quantity: 0.25, unit: "lb", blsItemCode: "711412", allergens: [] }
      ]
    },
    {
      id: "beef-spaghetti-tomato-romaine",
      name: "Lean Beef Spaghetti with Tomato and Romaine",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable"],
      ingredients: [
        { id: "lean-ground-beef", name: "Lean ground beef", quantity: 1.25, unit: "lb", blsItemCode: "703113", allergens: [] },
        { id: "spaghetti", name: "Spaghetti", quantity: 1, unit: "lb", blsItemCode: "701322", allergens: ["wheat"] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 1, unit: "lb", blsItemCode: "712311", allergens: [] },
        { id: "romaine-lettuce", name: "Romaine lettuce", quantity: 0.5, unit: "lb", blsItemCode: "FL2101", allergens: [] }
      ]
    },
    {
      id: "chicken-pepper-bean-rice-bowls",
      name: "Chicken, Pepper, and Bean Rice Bowls",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable"],
      ingredients: [
        { id: "chicken-breast", name: "Boneless skinless chicken breast", quantity: 1.25, unit: "lb", blsItemCode: "FF1101", allergens: [] },
        { id: "long-grain-rice", name: "White long-grain rice", quantity: 0.5, unit: "lb", blsItemCode: "701312", allergens: [] },
        { id: "sweet-peppers", name: "Fresh sweet bell peppers", quantity: 0.75, unit: "lb", blsItemCode: "712406", allergens: [] },
        { id: "dried-beans", name: "Dried black beans", quantity: 0.4, unit: "lb", blsItemCode: "714233", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.75, unit: "lb", blsItemCode: "712311", allergens: [] },
        { id: "romaine-lettuce", name: "Romaine lettuce", quantity: 0.5, unit: "lb", blsItemCode: "FL2101", allergens: [] }
      ]
    },
    {
      id: "pork-chop-potato-broccoli-plate",
      name: "Pork Chops with Potatoes and Broccoli",
      servings: 4,
      foodGroups: ["protein", "starchy-vegetable", "vegetable"],
      ingredients: [
        { id: "pork-chops", name: "Pork chops", quantity: 1.5, unit: "lb", blsItemCode: "FD3101", allergens: [] },
        { id: "white-potatoes", name: "White potatoes", quantity: 1.5, unit: "lb", blsItemCode: "712112", allergens: [] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1, unit: "lb", blsItemCode: "712412", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.5, unit: "lb", blsItemCode: "712311", allergens: [] }
      ]
    },
    {
      id: "whole-wheat-chicken-sandwiches",
      name: "Whole-Wheat Chicken Sandwiches with Tomato and Cheddar",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable", "dairy"],
      ingredients: [
        { id: "chicken-breast", name: "Boneless skinless chicken breast", quantity: 1.25, unit: "lb", blsItemCode: "FF1101", allergens: [] },
        { id: "whole-wheat-bread", name: "Whole-wheat bread", quantity: 1, unit: "lb", blsItemCode: "702212", allergens: ["wheat"] },
        { id: "romaine-lettuce", name: "Romaine lettuce", quantity: 0.5, unit: "lb", blsItemCode: "FL2101", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.5, unit: "lb", blsItemCode: "712311", allergens: [] },
        { id: "cheddar-cheese", name: "Cheddar cheese", quantity: 0.25, unit: "lb", blsItemCode: "710212", allergens: ["milk"] }
      ]
    },
    {
      id: "beef-stuffed-peppers-rice-broccoli",
      name: "Beef-Stuffed Peppers with Rice and Broccoli",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable"],
      ingredients: [
        { id: "lean-ground-beef", name: "Lean ground beef", quantity: 1.25, unit: "lb", blsItemCode: "703113", allergens: [] },
        { id: "sweet-peppers", name: "Fresh sweet bell peppers", quantity: 1, unit: "lb", blsItemCode: "712406", allergens: [] },
        { id: "long-grain-rice", name: "White long-grain rice", quantity: 0.4, unit: "lb", blsItemCode: "701312", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.75, unit: "lb", blsItemCode: "712311", allergens: [] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1, unit: "lb", blsItemCode: "712412", allergens: [] }
      ]
    },
    {
      id: "chicken-legs-potato-broccoli",
      name: "Chicken Legs with Potatoes and Broccoli",
      servings: 4,
      foodGroups: ["protein", "starchy-vegetable", "vegetable"],
      ingredients: [
        { id: "chicken-legs", name: "Chicken legs", quantity: 2, unit: "lb", blsItemCode: "706212", allergens: [] },
        { id: "white-potatoes", name: "White potatoes", quantity: 1.5, unit: "lb", blsItemCode: "712112", allergens: [] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1.25, unit: "lb", blsItemCode: "712412", allergens: [] },
        { id: "lemons", name: "Fresh lemons", quantity: 0.25, unit: "lb", blsItemCode: "711412", allergens: [] }
      ]
    },
    {
      id: "chicken-whole-wheat-pasta-broccoli-cheddar",
      name: "Chicken and Whole-Wheat Pasta with Broccoli and Cheddar",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable", "dairy"],
      ingredients: [
        { id: "chicken-breast", name: "Boneless skinless chicken breast", quantity: 1.25, unit: "lb", blsItemCode: "FF1101", allergens: [] },
        { id: "spaghetti", name: "Spaghetti", quantity: 0.9, unit: "lb", blsItemCode: "701322", allergens: ["wheat"] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1.25, unit: "lb", blsItemCode: "712412", allergens: [] },
        { id: "cheddar-cheese", name: "Cheddar cheese", quantity: 0.25, unit: "lb", blsItemCode: "710212", allergens: ["milk"] }
      ]
    },
    {
      id: "beef-potato-tomato-broccoli-skillet",
      name: "Beef, Potato, Tomato, and Broccoli Skillet",
      servings: 4,
      foodGroups: ["protein", "starchy-vegetable", "vegetable"],
      ingredients: [
        { id: "lean-ground-beef", name: "Lean ground beef", quantity: 1.25, unit: "lb", blsItemCode: "703113", allergens: [] },
        { id: "white-potatoes", name: "White potatoes", quantity: 1.25, unit: "lb", blsItemCode: "712112", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.75, unit: "lb", blsItemCode: "712311", allergens: [] },
        { id: "broccoli", name: "Fresh broccoli", quantity: 1, unit: "lb", blsItemCode: "712412", allergens: [] }
      ]
    },
    {
      id: "pork-bean-rice-pepper-bowls",
      name: "Pork, Bean, and Pepper Rice Bowls",
      servings: 4,
      foodGroups: ["protein", "grain", "vegetable"],
      ingredients: [
        { id: "pork-chops", name: "Pork chops", quantity: 1.25, unit: "lb", blsItemCode: "FD3101", allergens: [] },
        { id: "dried-beans", name: "Dried black beans", quantity: 0.35, unit: "lb", blsItemCode: "714233", allergens: [] },
        { id: "long-grain-rice", name: "White long-grain rice", quantity: 0.4, unit: "lb", blsItemCode: "701312", allergens: [] },
        { id: "sweet-peppers", name: "Fresh sweet bell peppers", quantity: 0.75, unit: "lb", blsItemCode: "712406", allergens: [] },
        { id: "tomatoes", name: "Fresh field-grown tomatoes", quantity: 0.5, unit: "lb", blsItemCode: "712311", allergens: [] }
      ]
    }
  ]
};

window.PLANNER_CONFIG = {
  mealType: "dinner",
  mealPlural: "dinners"
};
