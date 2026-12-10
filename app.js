(() => {
  "use strict";

  const CENSUS_GEOCODER = "https://geocoding.geo.census.gov/geocoder/geographies/coordinates";
  const REGION_NAMES = { "0100": "Northeast", "0200": "Midwest", "0300": "South", "0400": "West" };
  const ALLERGEN_ALIASES = {
    milk: ["milk", "dairy", "cheese", "whey", "casein"],
    eggs: ["egg", "eggs"],
    fish: ["fish"],
    crustacean_shellfish: ["shellfish", "shrimp", "crab", "lobster", "crayfish"],
    tree_nuts: ["tree nut", "tree nuts", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut"],
    peanuts: ["peanut", "peanuts"],
    wheat: ["wheat"],
    soybeans: ["soy", "soybean", "soybeans"],
    sesame: ["sesame", "tahini"]
  };
  const form = document.querySelector("#planner-form");
  const results = document.querySelector("#results");
  const regionSelect = document.querySelector("#region");
  const locationStatus = document.querySelector("#location-status");
  const locationButton = document.querySelector("#location-button");
  const locationButtonLabel = document.querySelector("#location-button-label");
  const submitButton = form.querySelector("[type='submit']");
  const catalog = window.MEAL_CATALOG;
  const plannerConfig = window.PLANNER_CONFIG || { mealType: "dinner", mealPlural: "dinners" };
  const mealType = plannerConfig.mealType || "dinner";
  const mealPlural = plannerConfig.mealPlural || `${mealType}s`;
  let coordinates = null;

  const INGREDIENTS = indexIngredients();
  const priceData = window.REGIONAL_PRICE_ESTIMATES;
  let hasPlan = false;

  function configurePlannerPage() {
    const titleCase = mealType[0].toUpperCase() + mealType.slice(1);
    document.title = `Weeknight — ${titleCase} planner`;
    document.querySelector(".topbar-note").textContent = `A little less ${mealType} guesswork`;
    document.querySelector("#page-title").textContent = `${titleCase}, figured out.`;
    document.querySelector(".intro-copy").textContent = `Tell us what works for your table. We’ll shape a week of balanced ${mealPlural} and a shopping list around your budget.`;
    document.querySelector("#servings-label").textContent = `Servings per ${mealType}`;
    document.querySelector("#budget-label").textContent = `Weekly ${mealType} budget`;
    document.querySelector("#budget").placeholder = mealType === "breakfast" ? "e.g. 60" : "e.g. 100";
    document.querySelector(".note-card > p:not(.eyebrow)").textContent = `Balanced ${mealPlural} built around the ingredients, people, and budget you tell us about.`;
    document.querySelector(".form-footnote").textContent = `Seven ${mealPlural} · one combined list · regional price estimates`;
    setSubmitLabel(`Build my ${mealType} week`);
    document.querySelectorAll("[data-planner-link]").forEach((link) => {
      if (link.dataset.plannerLink === mealType) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function isBalancedMeal(meal) {
    const groups = new Set(meal.foodGroups || []);
    const required = plannerConfig.requiredFoodGroups || [];
    const alternatives = plannerConfig.anyFoodGroupSets || [];
    return required.every((group) => groups.has(group)) &&
      alternatives.every((options) => options.some((group) => groups.has(group)));
  }

  // Dinner data still uses its original BLS field name; new catalogs use the neutral priceKey name.
  function getPriceKey(ingredient) {
    return ingredient.priceKey || ingredient.blsItemCode;
  }

  function indexIngredients() {
    const result = new Map();
    for (const meal of catalog.meals) {
      for (const ingredient of meal.ingredients) {
        if (!result.has(ingredient.id)) result.set(ingredient.id, ingredient);
      }
    }
    return result;
  }

  function renderAllergenOptions() {
    const host = document.querySelector("#allergy-options");
    host.innerHTML = catalog.allergenTags.map((allergen) => `
      <label class="choice-chip">
        <input type="checkbox" name="allergy" value="${escapeAttr(allergen.id)}">
        <span>${escapeHtml(allergen.label)}</span>
      </label>`).join("");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function escapeAttr(value) { return escapeHtml(value); }

  function normalize(value) {
    return String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }

  function splitTerms(value) {
    return String(value || "").split(",").map(normalize).filter(Boolean);
  }

  function setStatus(message, state = "") {
    locationStatus.textContent = message;
    locationStatus.dataset.state = state;
  }

  function regionFromState(stateAbbr) {
    const state = String(stateAbbr || "").toUpperCase();
    const northeast = new Set(["CT", "ME", "MA", "NH", "RI", "VT", "NJ", "NY", "PA"]);
    const midwest = new Set(["IL", "IN", "MI", "OH", "WI", "IA", "KS", "MN", "MO", "NE", "ND", "SD"]);
    const south = new Set(["DE", "FL", "GA", "MD", "NC", "SC", "VA", "DC", "WV", "AL", "KY", "MS", "TN", "AR", "LA", "OK", "TX"]);
    const west = new Set(["AZ", "CO", "ID", "MT", "NV", "NM", "UT", "WY", "AK", "CA", "HI", "OR", "WA"]);
    if (northeast.has(state)) return "0100";
    if (midwest.has(state)) return "0200";
    if (south.has(state)) return "0300";
    if (west.has(state)) return "0400";
    return "";
  }

  async function lookupState(lat, lon) {
    const url = new URL(CENSUS_GEOCODER);
    url.searchParams.set("x", String(lon));
    url.searchParams.set("y", String(lat));
    url.searchParams.set("benchmark", "Public_AR_Current");
    url.searchParams.set("vintage", "Current_Current");
    url.searchParams.set("format", "json");
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("The Census geocoder could not resolve this location.");
    const payload = await response.json();
    const states = payload?.result?.geographies?.States || [];
    return states[0]?.STUSAB || "";
  }

  function requestPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("This browser does not support location sharing."));
      navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 });
    });
  }

  locationButton.addEventListener("click", async () => {
    locationButton.disabled = true;
    locationButtonLabel.textContent = "Finding your region…";
    setStatus("Your browser will ask whether to share your location.");
    coordinates = null;
    try {
      const position = await requestPosition();
      coordinates = { lat: position.coords.latitude, lon: position.coords.longitude };
      const state = await lookupState(coordinates.lat, coordinates.lon);
      const mappedRegion = regionFromState(state);
      if (!mappedRegion) throw new Error("This location is outside the supported U.S. regions. Choose a region below.");
      regionSelect.value = mappedRegion;
      locationButtonLabel.textContent = "Location set";
      setStatus(`${state} · ${REGION_NAMES[mappedRegion]} region`, "success");
    } catch (error) {
      const message = error.code === 1
        ? "Location permission was declined. Choose a region below to continue."
        : (error.message || "Could not determine your region. Choose one below to continue.");
      locationButtonLabel.textContent = "Use my location";
      setStatus(message, "error");
    } finally {
      locationButton.disabled = false;
    }
  });

  regionSelect.addEventListener("change", () => {
    if (regionSelect.value) {
      locationButtonLabel.textContent = "Use my location";
      setStatus(`${REGION_NAMES[regionSelect.value]} region selected manually.`, "success");
    }
  });

  function getSelectedAllergens() {
    return [...form.querySelectorAll("input[name='allergy']:checked")].map((input) => input.value);
  }

  function getExcludedIngredientIds() {
    const terms = splitTerms(document.querySelector("#dislikes").value);
    return new Set([...INGREDIENTS.values()]
      .filter((ingredient) => terms.some((term) => normalize(ingredient.name).includes(term) || normalize(ingredient.id).includes(term)))
      .map((ingredient) => ingredient.id));
  }

  function getCustomAllergies() {
    return splitTerms(document.querySelector("#custom-allergies").value);
  }

  function mealMatchesPreferences(meal, selectedAllergens, excludedIds, customAllergies) {
    if (!isBalancedMeal(meal)) return false;
    for (const ingredient of meal.ingredients) {
      if (ingredient.allergens.some((tag) => selectedAllergens.includes(tag))) return false;
      if (excludedIds.has(ingredient.id)) return false;
      const name = normalize(ingredient.name);
      const id = normalize(ingredient.id);
      if (customAllergies.some((term) => name.includes(term) || id.includes(term))) return false;
    }
    return true;
  }

  function loadPrices(region) {
    const regionData = priceData?.regions?.[region];
    if (!regionData || !priceData.items) throw new Error("The bundled price estimates could not be read.");
    const prices = {};
    const periodByItem = {};
    const priceSourceByItem = {};
    for (const [code, item] of Object.entries(priceData.items)) {
      prices[code] = item.unitPrice * regionData.multiplier;
      periodByItem[code] = priceData.prepared;
      priceSourceByItem[code] = "estimate";
    }
    return { prices, periodByItem, priceSourceByItem, sourceName: priceData.basis };
  }

  function buildShoppingList(meals, servings) {
    const items = new Map();
    for (const meal of meals) {
      const scale = servings / meal.servings;
      for (const ingredient of meal.ingredients) {
        const current = items.get(ingredient.id) || { ...ingredient, quantity: 0, mealIds: new Set() };
        current.quantity += ingredient.quantity * scale;
        current.mealIds.add(meal.id);
        items.set(ingredient.id, current);
      }
    }
    return [...items.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  function estimatePlan(meals, servings, prices) {
    const shopping = buildShoppingList(meals, servings);
    const missing = shopping.filter((item) => !Number.isFinite(prices[getPriceKey(item)]));
    if (missing.length) return { shopping, missing, total: Infinity };
    const total = shopping.reduce((sum, item) => sum + item.quantity * prices[getPriceKey(item)], 0);
    return { shopping, missing: [], total };
  }

  function combinations(items, choose, start = 0, prefix = [], output = []) {
    if (prefix.length === choose) { output.push(prefix); return output; }
    for (let i = start; i <= items.length - (choose - prefix.length); i++) {
      combinations(items, choose, i + 1, [...prefix, items[i]], output);
    }
    return output;
  }

  function choosePlan(candidates, servings, prices, budget) {
    if (candidates.length < 7) return { error: `Only ${candidates.length} ${mealPlural} match those preferences. Try removing a restriction so we can fill all seven days.` };
    const options = combinations(candidates, 7).map((meals) => ({ meals, estimate: estimatePlan(meals, servings, prices) }));
    const pricedOptions = options.filter((option) => option.estimate.missing.length === 0);
    if (!pricedOptions.length) {
      const missingNames = [...new Set(options.flatMap((option) => option.estimate.missing.map((item) => item.name)))];
      const examples = missingNames.slice(0, 4).join(", ");
      const extra = missingNames.length > 4 ? `, plus ${missingNames.length - 4} more` : "";
      return { error: `No bundled price estimate is available for ${examples}${extra}. Those ${mealPlural} were left out rather than assigned an invented price.` };
    }
    const viable = pricedOptions.filter((option) => option.estimate.total <= budget).sort((a, b) => a.estimate.total - b.estimate.total);
    if (!viable.length) {
      const least = pricedOptions.sort((a, b) => a.estimate.total - b.estimate.total)[0];
      return { error: `The lowest estimated seven-${mealType} plan is ${formatCurrency(least.estimate.total)}, above your ${formatCurrency(budget)} limit. Increase the budget or change preferences.` };
    }
    return viable[0];
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
  }

  function formatQuantity(quantity, unit) {
    const rounded = Math.round(quantity * 100) / 100;
    return `${rounded} ${unit}`;
  }

  function estimateMeal(meal, servings, prices) {
    const scale = servings / meal.servings;
    return meal.ingredients.reduce((sum, ingredient) => sum + ingredient.quantity * scale * prices[getPriceKey(ingredient)], 0);
  }

  function priceSourceLabel(item, region, priceRecord) {
    return `${REGION_NAMES[region]} estimate`;
  }

  function setSubmitLabel(text) {
    submitButton.querySelector("span:first-child").textContent = text;
  }

  form.addEventListener("input", () => {
    if (hasPlan) setSubmitLabel(`Update my ${mealType} week`);
  });

  function renderError(message) {
    results.hidden = false;
    results.innerHTML = `<div class="warning-box error" role="alert">${escapeHtml(message)}</div><div class="results-actions"><button class="text-button" type="button" data-action="back">← Edit your details</button><span class="results-meta">No ${escapeHtml(mealType)} plan was generated.</span></div>`;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderLoading(message) {
    results.hidden = false;
    results.innerHTML = `<div class="loading-message"><span class="spinner" aria-hidden="true"></span><span>${escapeHtml(message)}</span></div>`;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function buildMapsUrl() {
    if (!coordinates) return "";
    return `https://www.google.com/maps/search/grocery+stores/@${coordinates.lat},${coordinates.lon},14z`;
  }

  function pricePeriodLabel(priceRecord) {
    const periods = [...new Set(Object.values(priceRecord.periodByItem || {}))].sort();
    if (!periods.length) return "bundled estimate";
    if (periods.length === 1) return periods[0];
    return `${periods[0]}–${periods.at(-1)} by item`;
  }

  function renderPlan(option, region, servings, budget, priceRecord) {
    const meals = option.meals;
    const shopping = option.estimate.shopping;
    const storeUrl = buildMapsUrl();
    const remaining = Math.max(0, budget - option.estimate.total);
    const warning = `<div class="warning-box">${escapeHtml(priceRecord.sourceName)} · prepared ${escapeHtml(pricePeriodLabel(priceRecord))}. These planning estimates are not live store prices and may differ from the amount you pay. Package sizes and store inventory are not checked.</div>`;
    const mealsMarkup = meals.map((meal, index) => `
      <article class="meal-row">
        <span class="meal-day">${["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][index]}</span>
        <div class="meal-copy"><h3>${escapeHtml(meal.name)}</h3><p>${meal.ingredients.map((item) => escapeHtml(item.name)).join(" · ")}</p></div>
        <strong class="meal-estimate">${formatCurrency(estimateMeal(meal, servings, priceRecord.prices))}</strong>
      </article>`).join("");
    const shoppingMarkup = shopping.map((item) => `
      <li>
        <div class="shopping-item-copy"><span class="shopping-item-name">${escapeHtml(item.name)}</span><span class="qty">${escapeHtml(formatQuantity(item.quantity, item.unit))} · ${escapeHtml(priceSourceLabel(item, region, priceRecord))}</span></div>
        <strong class="shopping-item-cost">${formatCurrency(item.quantity * priceRecord.prices[getPriceKey(item)])}</strong>
      </li>`).join("");

    results.hidden = false;
    hasPlan = true;
    setSubmitLabel(`Build my ${mealType} week`);
    results.innerHTML = `
      <div class="results-header">
        <div><p class="eyebrow">YOUR ${escapeHtml(mealType.toUpperCase())} WEEK</p><h2>Seven ${escapeHtml(mealPlural)}, ready to go.</h2><p class="results-subtitle">Planned for ${servings} people · ${escapeHtml(REGION_NAMES[region])} price estimate</p></div>
        <div class="total-box"><span>Estimated ingredients</span><strong>${formatCurrency(option.estimate.total)}</strong><small>${formatCurrency(remaining)} under your weekly budget</small></div>
      </div>
      ${warning}
      <div class="results-grid">
        <div class="meal-list">${mealsMarkup}</div>
        <aside class="shopping-card">
          <div class="shopping-heading"><h3>One combined list</h3><span>${shopping.length} ingredients</span></div>
          <ul class="shopping-list">${shoppingMarkup}</ul>
          ${storeUrl ? `<a class="store-link" href="${escapeAttr(storeUrl)}" target="_blank" rel="noopener noreferrer">Find stores near me ↗</a>` : ""}
          <p class="store-note">Store search is provided by Google Maps. The list is not matched to store inventory or product prices.</p>
        </aside>
      </div>
      <div class="results-actions"><button class="text-button" type="button" data-action="adjust">← Change servings or preferences</button><span class="results-meta">Bundled regional estimates · ${escapeHtml(pricePeriodLabel(priceRecord))} · ${shopping.length} list items</span></div>`;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  results.addEventListener("click", (event) => {
    if (event.target.closest("[data-action='adjust'], [data-action='back']")) {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      document.querySelector("#servings").focus({ preventScroll: true });
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const region = regionSelect.value;
    const servings = Number(document.querySelector("#servings").value);
    const budget = Number(document.querySelector("#budget").value);
    if (!region) return renderError("Choose a region or use your location before building your plan.");
    if (!Number.isInteger(servings) || servings < 1 || servings > 12) return renderError(`Choose between 1 and 12 servings per ${mealType}.`);
    if (!Number.isFinite(budget) || budget <= 0) return renderError(`Enter a weekly ${mealType} budget greater than zero.`);

    const selectedAllergens = getSelectedAllergens();
    const excludedIds = getExcludedIngredientIds();
    const customAllergies = getCustomAllergies();
    catalog.allergenTags.forEach((allergen) => {
      const aliases = ALLERGEN_ALIASES[allergen.id] || [allergen.id, allergen.label];
      if (customAllergies.some((term) => aliases.some((alias) => normalize(alias).includes(term) || term.includes(normalize(alias))))) {
        if (!selectedAllergens.includes(allergen.id)) selectedAllergens.push(allergen.id);
      }
    });
    const candidates = catalog.meals.filter((meal) => mealMatchesPreferences(meal, selectedAllergens, excludedIds, customAllergies));
    if (candidates.length < 7) {
      return renderError(`Only ${candidates.length} ${mealPlural} match those preferences. Try removing a restriction so we can fill all seven days.`);
    }

    submitButton.disabled = true;
    submitButton.querySelector("span:first-child").textContent = "Building your week…";
    renderLoading(`Using saved regional estimates to build your ${mealType} week…`);
    try {
      const priceRecord = loadPrices(region);
      const option = choosePlan(candidates, servings, priceRecord.prices, budget);
      if (option.error) return renderError(option.error);
      renderPlan(option, region, servings, budget, priceRecord);
    } catch (error) {
      renderError(`We couldn't read the saved price estimates. ${error.message || "Check that all app files are in the same folder."}`);
    } finally {
      submitButton.disabled = false;
      setSubmitLabel(hasPlan ? `Update my ${mealType} week` : `Build my ${mealType} week`);
    }
  });

  configurePlannerPage();
  renderAllergenOptions();
})();
