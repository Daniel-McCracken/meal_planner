// Grocery store sections for organizing shopping list
export const GROCERY_CATEGORIES = {
  PRODUCE: 'Produce',
  DAIRY: 'Dairy & Eggs',
  MEAT: 'Meat & Seafood',
  PANTRY: 'Pantry',
  FROZEN: 'Frozen',
  BAKERY: 'Bakery',
  BEVERAGES: 'Beverages',
  SNACKS: 'Snacks',
  OTHER: 'Other'
};

// Meal slots for each day
export const MEAL_SLOTS = {
  BREAKFAST: 'Breakfast',
  LUNCH: 'Lunch', 
  DINNER: 'Dinner',
  SNACKS: 'Snacks'
};

// Days of the week
export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday', 
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

// View modes for the application
export const VIEW_MODES = {
  DAY: 'day',
  MEAL: 'meal', 
  INGREDIENT: 'ingredient'
};

// Default ingredient category mapping - can be expanded
export const INGREDIENT_CATEGORY_MAP = {
  // Produce
  'tomato': GROCERY_CATEGORIES.PRODUCE,
  'lettuce': GROCERY_CATEGORIES.PRODUCE,
  'onion': GROCERY_CATEGORIES.PRODUCE,
  'garlic': GROCERY_CATEGORIES.PRODUCE,
  'carrot': GROCERY_CATEGORIES.PRODUCE,
  'potato': GROCERY_CATEGORIES.PRODUCE,
  'apple': GROCERY_CATEGORIES.PRODUCE,
  'banana': GROCERY_CATEGORIES.PRODUCE,
  'lemon': GROCERY_CATEGORIES.PRODUCE,
  'cucumber': GROCERY_CATEGORIES.PRODUCE,
  'bell pepper': GROCERY_CATEGORIES.PRODUCE,
  
  // Dairy
  'milk': GROCERY_CATEGORIES.DAIRY,
  'cheese': GROCERY_CATEGORIES.DAIRY,
  'butter': GROCERY_CATEGORIES.DAIRY,
  'yogurt': GROCERY_CATEGORIES.DAIRY,
  'eggs': GROCERY_CATEGORIES.DAIRY,
  'cream': GROCERY_CATEGORIES.DAIRY,
  
  // Meat
  'chicken': GROCERY_CATEGORIES.MEAT,
  'beef': GROCERY_CATEGORIES.MEAT,
  'pork': GROCERY_CATEGORIES.MEAT,
  'fish': GROCERY_CATEGORIES.MEAT,
  'salmon': GROCERY_CATEGORIES.MEAT,
  'turkey': GROCERY_CATEGORIES.MEAT,
  
  // Pantry
  'rice': GROCERY_CATEGORIES.PANTRY,
  'pasta': GROCERY_CATEGORIES.PANTRY,
  'bread': GROCERY_CATEGORIES.PANTRY,
  'flour': GROCERY_CATEGORIES.PANTRY,
  'sugar': GROCERY_CATEGORIES.PANTRY,
  'salt': GROCERY_CATEGORIES.PANTRY,
  'pepper': GROCERY_CATEGORIES.PANTRY,
  'olive oil': GROCERY_CATEGORIES.PANTRY,
  'vinegar': GROCERY_CATEGORIES.PANTRY,
  'soy sauce': GROCERY_CATEGORIES.PANTRY,
  'honey': GROCERY_CATEGORIES.PANTRY,
};

// Common package sizes and units for grocery shopping
export const INGREDIENT_PACKAGES = {
  // Produce - sold by piece or weight
  'tomato': { unit: 'piece', size: 1, name: 'tomatoes' },
  'tomatoes': { unit: 'piece', size: 1, name: 'tomatoes' },
  'lettuce': { unit: 'head', size: 1, name: 'head lettuce' },
  'onion': { unit: 'piece', size: 1, name: 'onions' },
  'onions': { unit: 'piece', size: 1, name: 'onions' },
  'garlic': { unit: 'bulb', size: 1, name: 'garlic bulb' },
  'garlic clove': { unit: 'bulb', size: 1, name: 'garlic bulb' },
  'garlic cloves': { unit: 'bulb', size: 1, name: 'garlic bulb' },
  'carrot': { unit: 'bunch', size: 1, name: 'bunch carrots' },
  'carrots': { unit: 'bunch', size: 1, name: 'bunch carrots' },
  'potato': { unit: 'bag', size: 5, name: '5 lb bag potatoes' },
  'potatoes': { unit: 'bag', size: 5, name: '5 lb bag potatoes' },
  'apple': { unit: 'piece', size: 1, name: 'apples' },
  'apples': { unit: 'piece', size: 1, name: 'apples' },
  'banana': { unit: 'bunch', size: 1, name: 'bunch bananas' },
  'bananas': { unit: 'bunch', size: 1, name: 'bunch bananas' },
  'lemon': { unit: 'piece', size: 1, name: 'lemons' },
  'lemons': { unit: 'piece', size: 1, name: 'lemons' },
  'cucumber': { unit: 'piece', size: 1, name: 'cucumbers' },
  'cucumbers': { unit: 'piece', size: 1, name: 'cucumbers' },
  'bell pepper': { unit: 'piece', size: 1, name: 'bell peppers' },
  'bell peppers': { unit: 'piece', size: 1, name: 'bell peppers' },
  
  // Dairy - common package sizes
  'milk': { unit: 'gallon', size: 1, name: 'gallon milk' },
  'cheese': { unit: 'block', size: 1, name: 'block cheese' },
  'butter': { unit: 'stick pack', size: 1, name: 'pack butter' },
  'yogurt': { unit: 'container', size: 1, name: 'yogurt container' },
  'eggs': { unit: 'dozen', size: 12, name: 'dozen eggs' },
  'cream': { unit: 'carton', size: 1, name: 'carton cream' },
  
  // Meat - typically sold by pound
  'chicken': { unit: 'lb', size: 1, name: 'lb chicken' },
  'beef': { unit: 'lb', size: 1, name: 'lb beef' },
  'pork': { unit: 'lb', size: 1, name: 'lb pork' },
  'fish': { unit: 'lb', size: 1, name: 'lb fish' },
  'salmon': { unit: 'lb', size: 1, name: 'lb salmon' },
  'turkey': { unit: 'lb', size: 1, name: 'lb turkey' },
  'bacon': { unit: 'package', size: 1, name: 'package bacon' },
  
  // Pantry - common package sizes
  'rice': { unit: 'bag', size: 1, name: 'bag rice' },
  'pasta': { unit: 'box', size: 1, name: 'box pasta' },
  'bread': { unit: 'loaf', size: 1, name: 'loaf bread' },
  'flour': { unit: 'bag', size: 5, name: '5 lb bag flour' },
  'sugar': { unit: 'bag', size: 4, name: '4 lb bag sugar' },
  'salt': { unit: 'container', size: 1, name: 'container salt' },
  'pepper': { unit: 'container', size: 1, name: 'container pepper' },
  'olive oil': { unit: 'bottle', size: 1, name: 'bottle olive oil' },
  'vinegar': { unit: 'bottle', size: 1, name: 'bottle vinegar' },
  'soy sauce': { unit: 'bottle', size: 1, name: 'bottle soy sauce' },
  'honey': { unit: 'jar', size: 1, name: 'jar honey' },
  'maple syrup': { unit: 'bottle', size: 1, name: 'bottle maple syrup' },
  'vanilla': { unit: 'bottle', size: 1, name: 'bottle vanilla' },
  'vanilla extract': { unit: 'bottle', size: 1, name: 'bottle vanilla extract' },
  'baking powder': { unit: 'container', size: 1, name: 'container baking powder' },
  'baking soda': { unit: 'box', size: 1, name: 'box baking soda' },
  
  // Spices - small containers
  'oregano': { unit: 'container', size: 1, name: 'container oregano' },
  'basil': { unit: 'container', size: 1, name: 'container basil' },
  'thyme': { unit: 'container', size: 1, name: 'container thyme' },
  'rosemary': { unit: 'container', size: 1, name: 'container rosemary' },
  'cumin': { unit: 'container', size: 1, name: 'container cumin' },
  'paprika': { unit: 'container', size: 1, name: 'container paprika' },
  'cinnamon': { unit: 'container', size: 1, name: 'container cinnamon' },
  'nutmeg': { unit: 'container', size: 1, name: 'container nutmeg' },
  'allspice': { unit: 'container', size: 1, name: 'container allspice' },
  'parsley': { unit: 'bunch', size: 1, name: 'bunch fresh parsley' },
  'cilantro': { unit: 'bunch', size: 1, name: 'bunch fresh cilantro' },
  'dill': { unit: 'bunch', size: 1, name: 'bunch fresh dill' },
  
  // Additional common ingredients
  'broccoli': { unit: 'piece', size: 1, name: 'head broccoli' },
  'cauliflower': { unit: 'piece', size: 1, name: 'head cauliflower' },
  'spinach': { unit: 'bag', size: 1, name: 'bag spinach' },
  'mushrooms': { unit: 'package', size: 1, name: 'package mushrooms' },
  'green beans': { unit: 'bag', size: 1, name: 'bag green beans' },
  'avocado': { unit: 'piece', size: 1, name: 'avocados' },
  'avocados': { unit: 'piece', size: 1, name: 'avocados' },
  'lime': { unit: 'piece', size: 1, name: 'limes' },
  'limes': { unit: 'piece', size: 1, name: 'limes' },
  'orange': { unit: 'piece', size: 1, name: 'oranges' },
  'oranges': { unit: 'piece', size: 1, name: 'oranges' },
  'strawberries': { unit: 'container', size: 1, name: 'container strawberries' },
  'blueberries': { unit: 'container', size: 1, name: 'container blueberries' },
  'raspberries': { unit: 'container', size: 1, name: 'container raspberries' },
  'ground beef': { unit: 'lb', size: 1, name: 'lb ground beef' },
  'chicken breast': { unit: 'lb', size: 1, name: 'lb chicken breast' },
  'shrimp': { unit: 'lb', size: 1, name: 'lb shrimp' },
  'canned tomatoes': { unit: 'can', size: 1, name: 'can tomatoes' },
  'tomato sauce': { unit: 'can', size: 1, name: 'can tomato sauce' },
  'chicken broth': { unit: 'carton', size: 1, name: 'carton chicken broth' },
  'vegetable broth': { unit: 'carton', size: 1, name: 'carton vegetable broth' },
  'coconut milk': { unit: 'can', size: 1, name: 'can coconut milk' },
  'heavy cream': { unit: 'carton', size: 1, name: 'carton heavy cream' },
  'sour cream': { unit: 'container', size: 1, name: 'container sour cream' },
  'cream cheese': { unit: 'package', size: 1, name: 'package cream cheese' },
};

/**
 * Convert recipe quantities to shopping package quantities
 * @param {string} ingredientName - Name of the ingredient
 * @param {string} combinedQuantity - Combined recipe quantity (e.g., "3 cups")
 * @returns {string} Shopping package quantity (e.g., "1 bag flour")
 */
export const convertToShoppingPackage = (ingredientName, combinedQuantity) => {
  const name = ingredientName.toLowerCase().trim();
  
  // Check for exact match in package database
  let packageInfo = INGREDIENT_PACKAGES[name];
  
  // If no exact match, try partial matching
  if (!packageInfo) {
    for (const [key, info] of Object.entries(INGREDIENT_PACKAGES)) {
      if (name.includes(key) || key.includes(name)) {
        packageInfo = info;
        break;
      }
    }
  }
  
  // If still no match, return original quantity with generic package
  if (!packageInfo) {
    return `${combinedQuantity} ${ingredientName}`;
  }
  
  // Parse the combined quantity to understand how much is needed
  const quantityInfo = parseQuantity(convertFractions(combinedQuantity));
  
  // For most spices, condiments, and pantry staples - if you need any, you buy 1 package
  const singlePackageItems = [
    'container', 'bottle', 'jar', 'box', 'bag', 'bunch', 'bulb', 'head', 'loaf', 'stick pack', 'package'
  ];
  
  if (singlePackageItems.includes(packageInfo.unit)) {
    return `1 ${packageInfo.name}`;
  }
  
  // For items sold by piece/count (like eggs, apples, tomatoes)
  if (packageInfo.unit === 'piece') {
    // Try to extract number from quantity
    const neededAmount = quantityInfo.amount || 1;
    const packagesNeeded = Math.max(1, Math.ceil(neededAmount));
    
    if (packagesNeeded === 1) {
      return `1 ${packageInfo.name.replace(/s$/, '')}`;  // Remove plural for single items
    } else {
      return `${packagesNeeded} ${packageInfo.name}`;
    }
  }
  
  // For items sold by weight (meat, etc.) or volume that maps to standard packages
  if (packageInfo.unit === 'dozen') {
    // For eggs - convert any egg quantity to dozens
    const neededAmount = quantityInfo.amount || 1;
    const dozens = Math.max(1, Math.ceil(neededAmount / 12));
    return dozens === 1 ? '1 dozen eggs' : `${dozens} dozen eggs`;
  }
  
  if (packageInfo.unit === 'gallon') {
    // For milk - most recipes need less than a gallon, so always 1 gallon
    return '1 gallon milk';
  }
  
  if (packageInfo.unit === 'lb') {
    // For meat - calculate pounds needed, minimum 1 lb
    const neededAmount = quantityInfo.amount || 1;
    const poundsNeeded = Math.max(1, Math.ceil(neededAmount));
    return `${poundsNeeded} ${packageInfo.name}`;
  }
  
  if (packageInfo.unit === 'can') {
    // For canned goods - typically need 1 can unless recipe specifies multiple
    const neededAmount = quantityInfo.amount || 1;
    const cansNeeded = Math.max(1, Math.ceil(neededAmount));
    return cansNeeded === 1 ? `1 ${packageInfo.name}` : `${cansNeeded} ${packageInfo.name.replace('can ', 'cans ')}`;
  }
  
  if (packageInfo.unit === 'carton') {
    // For cartons (broth, cream) - usually need 1 carton
    return `1 ${packageInfo.name}`;
  }
  
  // Default case - return 1 package
  return `1 ${packageInfo.name}`;
};

/**
 * Create a new ingredient
 * @param {string} name - Ingredient name
 * @param {string} quantity - Quantity needed (e.g., "2 cups", "1 lb")
 * @param {string} category - Grocery category (optional, will be auto-detected)
 * @returns {Object} Ingredient object
 */
export const createIngredient = (name, quantity = '', category = null) => ({
  id: `ingredient-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  name: name.toLowerCase().trim(),
  quantity: quantity.trim(),
  category: category || detectIngredientCategory(name)
});

/**
 * Create a new meal
 * @param {string} name - Meal name
 * @param {string} description - Meal description
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Object} Meal object
 */
export const createMeal = (name, description = '', ingredients = []) => ({
  id: `meal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  name: name.trim(),
  description: description.trim(),
  ingredients: ingredients,
  createdAt: new Date().toISOString(),
  isFavorite: false
});

/**
 * Create an empty weekly meal plan
 * @returns {Object} Weekly meal plan structure
 */
export const createEmptyWeeklyPlan = () => {
  const plan = {};
  DAYS_OF_WEEK.forEach(day => {
    plan[day] = {};
    Object.values(MEAL_SLOTS).forEach(slot => {
      plan[day][slot] = null;
    });
  });
  return plan;
};

/**
 * Detect ingredient category based on name
 * @param {string} ingredientName - Name of the ingredient
 * @returns {string} Category name
 */
export const detectIngredientCategory = (ingredientName) => {
  const name = ingredientName.toLowerCase().trim();
  
  // Check exact matches first
  if (INGREDIENT_CATEGORY_MAP[name]) {
    return INGREDIENT_CATEGORY_MAP[name];
  }
  
  // Check partial matches
  for (const [key, category] of Object.entries(INGREDIENT_CATEGORY_MAP)) {
    if (name.includes(key) || key.includes(name)) {
      return category;
    }
  }
  
  return GROCERY_CATEGORIES.OTHER;
};

/**
 * Parse quantity string to extract number and unit
 * @param {string} quantityStr - Quantity string like "2 cups", "1.5 lbs", "3"
 * @returns {Object} { amount: number, unit: string, original: string }
 */
const parseQuantity = (quantityStr) => {
  if (!quantityStr || !quantityStr.trim()) {
    return { amount: 1, unit: '', original: quantityStr };
  }

  const str = quantityStr.trim();
  
  // Try to match number followed by optional unit
  const match = str.match(/^(\d*\.?\d+)\s*(.*)$/);
  
  if (match) {
    const amount = parseFloat(match[1]);
    const unit = match[2].trim().toLowerCase();
    return { amount, unit, original: str };
  }
  
  // If no number found, treat as 1 unit
  return { amount: 1, unit: str.toLowerCase(), original: str };
};

/**
 * Convert fractions in strings to decimals
 * @param {string} str - String that might contain fractions like "1/2", "2 1/4"
 * @returns {string} String with fractions converted to decimals
 */
const convertFractions = (str) => {
  return str
    // Handle mixed numbers like "2 1/4" -> "2.25"
    .replace(/(\d+)\s+(\d+)\/(\d+)/g, (match, whole, num, den) => {
      const wholeNum = parseInt(whole);
      const fraction = parseInt(num) / parseInt(den);
      return (wholeNum + fraction).toString();
    })
    // Handle simple fractions like "1/2" -> "0.5"
    .replace(/(\d+)\/(\d+)/g, (match, num, den) => {
      return (parseInt(num) / parseInt(den)).toString();
    });
};

/**
 * Combine quantities with the same unit
 * @param {Array} quantities - Array of quantity strings
 * @returns {string} Combined quantity string
 */
export const combineQuantities = (quantities) => {
  if (!quantities || quantities.length === 0) return '1';
  
  // Filter out empty quantities
  const validQuantities = quantities.filter(q => q && q.trim());
  if (validQuantities.length === 0) return '1';
  
  // Parse all quantities
  const parsed = validQuantities.map(q => parseQuantity(convertFractions(q)));
  
  // Group by unit (case-insensitive)
  const unitGroups = new Map();
  
  parsed.forEach(({ amount, unit, original }) => {
    const normalizedUnit = unit.toLowerCase().trim();
    
    if (unitGroups.has(normalizedUnit)) {
      unitGroups.get(normalizedUnit).amount += amount;
    } else {
      unitGroups.set(normalizedUnit, { amount, unit, original });
    }
  });
  
  // Convert back to strings
  const combinedQuantities = Array.from(unitGroups.values()).map(({ amount, unit }) => {
    // Format the amount nicely
    let formattedAmount;
    if (amount % 1 === 0) {
      formattedAmount = amount.toString();
    } else {
      formattedAmount = amount.toFixed(2).replace(/\.?0+$/, '');
    }
    
    return unit ? `${formattedAmount} ${unit}` : formattedAmount;
  });
  
  // If we only have one combined quantity, return it
  if (combinedQuantities.length === 1) {
    return combinedQuantities[0];
  }
  
  // If we have multiple different units, join them
  return combinedQuantities.join(', ');
};

/**
 * Generate grocery list from weekly meal plan
 * @param {Object} weeklyPlan - Weekly meal plan object
 * @returns {Object} Grouped grocery list by category
 */
export const generateGroceryList = (weeklyPlan) => {
  const ingredientMap = new Map();
  
  // Collect all ingredients from all meals
  Object.values(weeklyPlan).forEach(day => {
    Object.values(day).forEach(meal => {
      if (meal && meal.ingredients) {
        meal.ingredients.forEach(ingredient => {
          const key = ingredient.name.toLowerCase();
          
          if (ingredientMap.has(key)) {
            const existing = ingredientMap.get(key);
            // Add quantity to existing ingredient
            existing.quantities.push(ingredient.quantity);
          } else {
            ingredientMap.set(key, {
              name: ingredient.name,
              quantities: [ingredient.quantity],
              category: ingredient.category
            });
          }
        });
      }
    });
  });
  
  // Group by category
  const groupedList = {};
  Object.values(GROCERY_CATEGORIES).forEach(category => {
    groupedList[category] = [];
  });
  
  ingredientMap.forEach(item => {
    const category = item.category || GROCERY_CATEGORIES.OTHER;
    const combinedQuantity = combineQuantities(item.quantities);
    const shoppingPackage = convertToShoppingPackage(item.name, combinedQuantity);
    
    groupedList[category].push({
      name: item.name,
      quantity: shoppingPackage,
      originalQuantity: combinedQuantity // Keep original for reference
    });
  });
  
  // Sort items within each category
  Object.keys(groupedList).forEach(category => {
    groupedList[category].sort((a, b) => a.name.localeCompare(b.name));
  });
  
  return groupedList;
};
