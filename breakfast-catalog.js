// Balanced breakfast options for the shared meal-planning flow.
// Every option is tagged with protein, a whole-grain/high-fiber carbohydrate,
// and fruit or vegetables so the planner can enforce the agreed balance rule.
window.MEAL_CATALOG.meals = [
  {
    id: "greek-yogurt-berry-oat-bowl",
    name: "Greek Yogurt, Berry, and Oat Bowl",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "fruit"],
    ingredients: [
      { id: "plain-greek-yogurt", name: "Plain Greek yogurt", quantity: 1.5, unit: "lb", priceKey: "BR-GREEK-YOGURT", allergens: ["milk"] },
      { id: "rolled-oats", name: "Rolled oats", quantity: 0.35, unit: "lb", priceKey: "BR-OATS", allergens: [] },
      { id: "blueberries", name: "Blueberries", quantity: 0.75, unit: "lb", priceKey: "BR-BLUEBERRIES", allergens: [] },
      { id: "walnuts", name: "Walnuts", quantity: 0.2, unit: "lb", priceKey: "BR-WALNUTS", allergens: ["tree_nuts"] }
    ]
  },
  {
    id: "spinach-egg-whole-grain-toast",
    name: "Scrambled Eggs with Spinach, Toast, and Orange",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "vegetable", "fruit"],
    ingredients: [
      { id: "eggs", name: "Eggs", quantity: 8, unit: "each", priceKey: "BR-EGGS", allergens: ["eggs"] },
      { id: "whole-grain-bread", name: "Whole-grain bread", quantity: 8, unit: "slices", priceKey: "BR-WHOLE-GRAIN-BREAD", allergens: ["wheat"] },
      { id: "spinach", name: "Fresh spinach", quantity: 0.5, unit: "lb", priceKey: "BR-SPINACH", allergens: [] },
      { id: "oranges", name: "Oranges", quantity: 4, unit: "each", priceKey: "BR-ORANGES", allergens: [] }
    ]
  },
  {
    id: "peanut-butter-banana-oatmeal",
    name: "Peanut Butter Banana Oatmeal",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "fruit"],
    ingredients: [
      { id: "rolled-oats", name: "Rolled oats", quantity: 0.75, unit: "lb", priceKey: "BR-OATS", allergens: [] },
      { id: "peanut-butter", name: "Peanut butter", quantity: 0.2, unit: "lb", priceKey: "BR-PEANUT-BUTTER", allergens: ["peanuts"] },
      { id: "bananas", name: "Bananas", quantity: 4, unit: "each", priceKey: "BR-BANANAS", allergens: [] },
      { id: "milk", name: "Milk", quantity: 4, unit: "cups", priceKey: "BR-MILK", allergens: ["milk"] }
    ]
  },
  {
    id: "cottage-cheese-peach-toast",
    name: "Cottage Cheese, Peaches, and Whole-Grain Toast",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "fruit"],
    ingredients: [
      { id: "cottage-cheese", name: "Cottage cheese", quantity: 1.5, unit: "lb", priceKey: "BR-COTTAGE-CHEESE", allergens: ["milk"] },
      { id: "peaches", name: "Peaches", quantity: 4, unit: "each", priceKey: "BR-PEACHES", allergens: [] },
      { id: "whole-grain-bread", name: "Whole-grain bread", quantity: 8, unit: "slices", priceKey: "BR-WHOLE-GRAIN-BREAD", allergens: ["wheat"] }
    ]
  },
  {
    id: "egg-black-bean-breakfast-tacos",
    name: "Egg and Black Bean Breakfast Tacos",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "vegetable"],
    ingredients: [
      { id: "eggs", name: "Eggs", quantity: 8, unit: "each", priceKey: "BR-EGGS", allergens: ["eggs"] },
      { id: "whole-grain-tortillas", name: "Whole-grain tortillas", quantity: 8, unit: "each", priceKey: "BR-WHOLE-GRAIN-TORTILLAS", allergens: ["wheat"] },
      { id: "black-beans", name: "Black beans", quantity: 1.5, unit: "cups", priceKey: "BR-BLACK-BEANS", allergens: [] },
      { id: "salsa", name: "Salsa", quantity: 1, unit: "cup", priceKey: "BR-SALSA", allergens: [] },
      { id: "avocados", name: "Avocados", quantity: 2, unit: "each", priceKey: "BR-AVOCADOS", allergens: [] }
    ]
  },
  {
    id: "blueberry-pumpkin-quinoa-porridge",
    name: "Blueberry Pumpkin-Seed Quinoa Porridge",
    servings: 4,
    foodGroups: ["protein", "high-fiber-carb", "fruit"],
    ingredients: [
      { id: "quinoa", name: "Quinoa", quantity: 0.75, unit: "lb", priceKey: "BR-QUINOA", allergens: [] },
      { id: "milk", name: "Milk", quantity: 4, unit: "cups", priceKey: "BR-MILK", allergens: ["milk"] },
      { id: "blueberries", name: "Blueberries", quantity: 0.75, unit: "lb", priceKey: "BR-BLUEBERRIES", allergens: [] },
      { id: "pumpkin-seeds", name: "Pumpkin seeds", quantity: 0.15, unit: "lb", priceKey: "BR-PUMPKIN-SEEDS", allergens: [] }
    ]
  },
  {
    id: "tofu-spinach-breakfast-wrap",
    name: "Tofu, Spinach, and Pepper Breakfast Wraps",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "vegetable"],
    ingredients: [
      { id: "firm-tofu", name: "Firm tofu", quantity: 1.25, unit: "lb", priceKey: "BR-TOFU", allergens: ["soybeans"] },
      { id: "spinach", name: "Fresh spinach", quantity: 0.5, unit: "lb", priceKey: "BR-SPINACH", allergens: [] },
      { id: "sweet-peppers", name: "Sweet bell peppers", quantity: 0.5, unit: "lb", priceKey: "BR-SWEET-PEPPERS", allergens: [] },
      { id: "whole-grain-tortillas", name: "Whole-grain tortillas", quantity: 4, unit: "each", priceKey: "BR-WHOLE-GRAIN-TORTILLAS", allergens: ["wheat"] }
    ]
  },
  {
    id: "apple-cinnamon-overnight-oats",
    name: "Apple Overnight Oats",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "fruit"],
    ingredients: [
      { id: "rolled-oats", name: "Rolled oats", quantity: 0.75, unit: "lb", priceKey: "BR-OATS", allergens: [] },
      { id: "plain-greek-yogurt", name: "Plain Greek yogurt", quantity: 1, unit: "lb", priceKey: "BR-GREEK-YOGURT", allergens: ["milk"] },
      { id: "milk", name: "Milk", quantity: 2, unit: "cups", priceKey: "BR-MILK", allergens: ["milk"] },
      { id: "apples", name: "Apples", quantity: 2, unit: "each", priceKey: "BR-APPLES", allergens: [] },
      { id: "chia-seeds", name: "Chia seeds", quantity: 0.12, unit: "lb", priceKey: "BR-CHIA-SEEDS", allergens: [] }
    ]
  },
  {
    id: "egg-bean-spinach-breakfast-burrito",
    name: "Egg, Bean, and Spinach Breakfast Burritos",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "vegetable"],
    ingredients: [
      { id: "eggs", name: "Eggs", quantity: 8, unit: "each", priceKey: "BR-EGGS", allergens: ["eggs"] },
      { id: "black-beans", name: "Black beans", quantity: 1, unit: "cup", priceKey: "BR-BLACK-BEANS", allergens: [] },
      { id: "spinach", name: "Fresh spinach", quantity: 0.5, unit: "lb", priceKey: "BR-SPINACH", allergens: [] },
      { id: "whole-grain-tortillas", name: "Whole-grain tortillas", quantity: 8, unit: "each", priceKey: "BR-WHOLE-GRAIN-TORTILLAS", allergens: ["wheat"] },
      { id: "salsa", name: "Salsa", quantity: 0.75, unit: "cup", priceKey: "BR-SALSA", allergens: [] }
    ]
  },
  {
    id: "strawberry-yogurt-chia-oats",
    name: "Strawberry Yogurt Oats with Chia",
    servings: 4,
    foodGroups: ["protein", "whole-grain", "fruit"],
    ingredients: [
      { id: "plain-greek-yogurt", name: "Plain Greek yogurt", quantity: 1.25, unit: "lb", priceKey: "BR-GREEK-YOGURT", allergens: ["milk"] },
      { id: "rolled-oats", name: "Rolled oats", quantity: 0.5, unit: "lb", priceKey: "BR-OATS", allergens: [] },
      { id: "strawberries", name: "Strawberries", quantity: 0.75, unit: "lb", priceKey: "BR-STRAWBERRIES", allergens: [] },
      { id: "chia-seeds", name: "Chia seeds", quantity: 0.1, unit: "lb", priceKey: "BR-CHIA-SEEDS", allergens: [] }
    ]
  },
  {
    id: "lentil-quinoa-sweet-potato-bowl",
    name: "Lentil, Quinoa, and Sweet Potato Breakfast Bowl",
    servings: 4,
    foodGroups: ["protein", "high-fiber-carb", "vegetable", "fruit"],
    ingredients: [
      { id: "lentils", name: "Lentils", quantity: 1.25, unit: "cups", priceKey: "BR-LENTILS", allergens: [] },
      { id: "quinoa", name: "Quinoa", quantity: 0.5, unit: "lb", priceKey: "BR-QUINOA", allergens: [] },
      { id: "sweet-potatoes", name: "Sweet potatoes", quantity: 1, unit: "lb", priceKey: "BR-SWEET-POTATOES", allergens: [] },
      { id: "spinach", name: "Fresh spinach", quantity: 0.5, unit: "lb", priceKey: "BR-SPINACH", allergens: [] },
      { id: "apples", name: "Apples", quantity: 2, unit: "each", priceKey: "BR-APPLES", allergens: [] }
    ]
  },
  {
    id: "chickpea-sweet-potato-hash",
    name: "Chickpea and Sweet Potato Hash with Orange",
    servings: 4,
    foodGroups: ["protein", "high-fiber-carb", "vegetable", "fruit"],
    ingredients: [
      { id: "chickpeas", name: "Chickpeas", quantity: 2, unit: "cups", priceKey: "BR-CHICKPEAS", allergens: [] },
      { id: "sweet-potatoes", name: "Sweet potatoes", quantity: 1.25, unit: "lb", priceKey: "BR-SWEET-POTATOES", allergens: [] },
      { id: "sweet-peppers", name: "Sweet bell peppers", quantity: 0.5, unit: "lb", priceKey: "BR-SWEET-PEPPERS", allergens: [] },
      { id: "pumpkin-seeds", name: "Pumpkin seeds", quantity: 0.12, unit: "lb", priceKey: "BR-PUMPKIN-SEEDS", allergens: [] },
      { id: "oranges", name: "Oranges", quantity: 4, unit: "each", priceKey: "BR-ORANGES", allergens: [] }
    ]
  },
  {
    id: "black-bean-corn-tortilla-tacos",
    name: "Black Bean and Avocado Corn-Tortilla Tacos",
    servings: 4,
    foodGroups: ["protein", "high-fiber-carb", "vegetable", "fruit"],
    ingredients: [
      { id: "black-beans", name: "Black beans", quantity: 1.5, unit: "cups", priceKey: "BR-BLACK-BEANS", allergens: [] },
      { id: "corn-tortillas", name: "Corn tortillas", quantity: 8, unit: "each", priceKey: "BR-CORN-TORTILLAS", allergens: [] },
      { id: "salsa", name: "Salsa", quantity: 1, unit: "cup", priceKey: "BR-SALSA", allergens: [] },
      { id: "avocados", name: "Avocados", quantity: 2, unit: "each", priceKey: "BR-AVOCADOS", allergens: [] },
      { id: "oranges", name: "Oranges", quantity: 4, unit: "each", priceKey: "BR-ORANGES", allergens: [] }
    ]
  }
];

window.PLANNER_CONFIG = {
  mealType: "breakfast",
  mealPlural: "breakfasts",
  requiredFoodGroups: ["protein"],
  anyFoodGroupSets: [["whole-grain", "high-fiber-carb"], ["fruit", "vegetable"]]
};

