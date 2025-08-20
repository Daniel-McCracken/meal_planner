// Free Recipe APIs Integration
import { createIngredient, detectIngredientCategory } from '../types';

// TheMealDB - Completely free API
const MEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Spoonacular - Free tier (150 requests/day)
const SPOONACULAR_BASE_URL = 'https://api.spoonacular.com/recipes';
const SPOONACULAR_API_KEY = 'demo'; // Using demo key for now - users can add their own

// Recipe search results cache to avoid redundant API calls
const searchCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Parse MealDB ingredient format to our ingredient format
 * MealDB provides ingredients as separate fields: strIngredient1, strMeasure1, etc.
 */
const parseMealDBIngredients = (meal) => {
  const ingredients = [];
  
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim()) {
      ingredients.push(createIngredient(
        ingredient.trim(),
        measure ? measure.trim() : '',
        detectIngredientCategory(ingredient.trim())
      ));
    }
  }
  
  return ingredients;
};

/**
 * Parse Spoonacular ingredient format to our ingredient format
 */
const parseSpoonacularIngredients = (extendedIngredients) => {
  return extendedIngredients.map(ingredient => 
    createIngredient(
      ingredient.name,
      `${ingredient.amount} ${ingredient.unit}`.trim(),
      detectIngredientCategory(ingredient.name)
    )
  );
};

/**
 * Convert MealDB recipe to our meal format
 */
const convertMealDBToMeal = (mealDbRecipe) => {
  return {
    id: `recipe-mealdb-${mealDbRecipe.idMeal}`,
    name: mealDbRecipe.strMeal,
    description: `${mealDbRecipe.strCategory} • ${mealDbRecipe.strArea} Cuisine${mealDbRecipe.strTags ? ' • ' + mealDbRecipe.strTags : ''}`,
    ingredients: parseMealDBIngredients(mealDbRecipe),
    instructions: mealDbRecipe.strInstructions,
    image: mealDbRecipe.strMealThumb,
    source: 'TheMealDB',
    category: mealDbRecipe.strCategory,
    cuisine: mealDbRecipe.strArea,
    tags: mealDbRecipe.strTags ? mealDbRecipe.strTags.split(',').map(tag => tag.trim()) : [],
    videoUrl: mealDbRecipe.strYoutube,
    sourceUrl: mealDbRecipe.strSource,
    createdAt: new Date().toISOString(),
    isFavorite: false
  };
};

/**
 * Convert Spoonacular recipe to our meal format
 */
const convertSpoonacularToMeal = (spoonacularRecipe) => {
  return {
    id: `recipe-spoonacular-${spoonacularRecipe.id}`,
    name: spoonacularRecipe.title,
    description: `Ready in ${spoonacularRecipe.readyInMinutes || 30} minutes • Serves ${spoonacularRecipe.servings || 4}${spoonacularRecipe.cuisines?.length ? ' • ' + spoonacularRecipe.cuisines.join(', ') : ''}`,
    ingredients: parseSpoonacularIngredients(spoonacularRecipe.extendedIngredients || []),
    instructions: spoonacularRecipe.instructions || spoonacularRecipe.summary?.replace(/<[^>]*>/g, '') || '',
    image: spoonacularRecipe.image,
    source: 'Spoonacular',
    cuisines: spoonacularRecipe.cuisines || [],
    tags: spoonacularRecipe.dishTypes || [],
    readyInMinutes: spoonacularRecipe.readyInMinutes,
    servings: spoonacularRecipe.servings,
    sourceUrl: spoonacularRecipe.sourceUrl,
    createdAt: new Date().toISOString(),
    isFavorite: false
  };
};

/**
 * Search recipes from TheMealDB
 */
const searchMealDB = async (query) => {
  try {
    const searchPromises = [
      // Search by name
      fetch(`${MEALDB_BASE_URL}/search.php?s=${encodeURIComponent(query)}`),
      // Search by first letter if query is short
      query.length === 1 ? fetch(`${MEALDB_BASE_URL}/search.php?f=${query}`) : null
    ].filter(Boolean);

    const responses = await Promise.allSettled(searchPromises);
    const results = [];

    for (const response of responses) {
      if (response.status === 'fulfilled' && response.value.ok) {
        const data = await response.value.json();
        if (data.meals) {
          results.push(...data.meals.map(convertMealDBToMeal));
        }
      }
    }

    return results;
  } catch (error) {
    console.warn('MealDB search failed:', error);
    return [];
  }
};

/**
 * Get recipes by category from TheMealDB
 */
const getMealDBByCategory = async (category) => {
  try {
    const response = await fetch(`${MEALDB_BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
    const data = await response.json();
    
    if (!data.meals) return [];

    // Get detailed info for first 12 recipes (API limitation)
    const detailedRecipes = await Promise.allSettled(
      data.meals.slice(0, 12).map(meal => 
        fetch(`${MEALDB_BASE_URL}/lookup.php?i=${meal.idMeal}`)
          .then(res => res.json())
          .then(data => data.meals?.[0])
      )
    );

    return detailedRecipes
      .filter(result => result.status === 'fulfilled' && result.value)
      .map(result => convertMealDBToMeal(result.value));
  } catch (error) {
    console.warn('MealDB category search failed:', error);
    return [];
  }
};

/**
 * Search recipes from Spoonacular (if API key is available)
 */
const searchSpoonacular = async (query, options = {}) => {
  // Skip if no API key (demo key has very limited usage)
  if (SPOONACULAR_API_KEY === 'demo') {
    return [];
  }

  try {
    const params = new URLSearchParams({
      apiKey: SPOONACULAR_API_KEY,
      query: query,
      number: options.number || 12,
      addRecipeInformation: true,
      fillIngredients: true,
      ...options
    });

    const response = await fetch(`${SPOONACULAR_BASE_URL}/complexSearch?${params}`);
    const data = await response.json();

    if (data.results) {
      return data.results.map(convertSpoonacularToMeal);
    }

    return [];
  } catch (error) {
    console.warn('Spoonacular search failed:', error);
    return [];
  }
};

/**
 * Get available meal categories from TheMealDB
 */
export const getMealCategories = async () => {
  try {
    const response = await fetch(`${MEALDB_BASE_URL}/categories.php`);
    const data = await response.json();
    return data.categories || [];
  } catch (error) {
    console.error('Failed to fetch meal categories:', error);
    return [];
  }
};

/**
 * Get available cuisines from TheMealDB
 */
export const getMealAreas = async () => {
  try {
    const response = await fetch(`${MEALDB_BASE_URL}/list.php?a=list`);
    const data = await response.json();
    return data.meals?.map(area => area.strArea) || [];
  } catch (error) {
    console.error('Failed to fetch meal areas:', error);
    return [];
  }
};

/**
 * Main recipe search function - searches multiple APIs and combines results
 */
export const searchRecipes = async (query, options = {}) => {
  if (!query || query.trim().length < 2) {
    return [];
  }

  const cacheKey = `search-${query}-${JSON.stringify(options)}`;
  const cached = searchCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.results;
  }

  try {
    // Search both APIs concurrently
    const [mealDbResults, spoonacularResults] = await Promise.allSettled([
      searchMealDB(query),
      searchSpoonacular(query, options)
    ]);

    const allResults = [
      ...(mealDbResults.status === 'fulfilled' ? mealDbResults.value : []),
      ...(spoonacularResults.status === 'fulfilled' ? spoonacularResults.value : [])
    ];

    // Remove duplicates based on name similarity
    const uniqueResults = [];
    const seenNames = new Set();

    for (const recipe of allResults) {
      const normalizedName = recipe.name.toLowerCase().trim();
      if (!seenNames.has(normalizedName)) {
        seenNames.add(normalizedName);
        uniqueResults.push(recipe);
      }
    }

    // Sort by relevance (exact matches first, then by name length)
    const sortedResults = uniqueResults.sort((a, b) => {
      const aExact = a.name.toLowerCase().includes(query.toLowerCase());
      const bExact = b.name.toLowerCase().includes(query.toLowerCase());
      
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;
      
      return a.name.length - b.name.length;
    });

    // Cache results
    searchCache.set(cacheKey, {
      results: sortedResults,
      timestamp: Date.now()
    });

    return sortedResults;
  } catch (error) {
    console.error('Recipe search failed:', error);
    return [];
  }
};

/**
 * Get recipes by category
 */
export const getRecipesByCategory = async (category) => {
  const cacheKey = `category-${category}`;
  const cached = searchCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.results;
  }

  const results = await getMealDBByCategory(category);
  
  searchCache.set(cacheKey, {
    results,
    timestamp: Date.now()
  });
  
  return results;
};

/**
 * Get random recipes for inspiration
 */
export const getRandomRecipes = async (count = 12) => {
  try {
    const randomPromises = Array(Math.min(count, 12)).fill().map(() => 
      fetch(`${MEALDB_BASE_URL}/random.php`)
        .then(res => res.json())
        .then(data => data.meals?.[0])
        .catch(() => null)
    );

    const results = await Promise.allSettled(randomPromises);
    
    return results
      .filter(result => result.status === 'fulfilled' && result.value)
      .map(result => convertMealDBToMeal(result.value));
  } catch (error) {
    console.error('Failed to fetch random recipes:', error);
    return [];
  }
};

/**
 * Get recipe details by ID (for lazy loading)
 */
export const getRecipeById = async (source, id) => {
  try {
    if (source === 'TheMealDB') {
      const response = await fetch(`${MEALDB_BASE_URL}/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals?.[0] ? convertMealDBToMeal(data.meals[0]) : null;
    }
    
    if (source === 'Spoonacular' && SPOONACULAR_API_KEY !== 'demo') {
      const response = await fetch(`${SPOONACULAR_BASE_URL}/${id}/information?apiKey=${SPOONACULAR_API_KEY}&includeNutrition=false`);
      const data = await response.json();
      return convertSpoonacularToMeal(data);
    }
  } catch (error) {
    console.error('Failed to fetch recipe details:', error);
  }
  
  return null;
};

// Popular recipe categories for quick access
export const POPULAR_CATEGORIES = [
  'Chicken',
  'Beef', 
  'Pork',
  'Seafood',
  'Vegetarian',
  'Pasta',
  'Dessert',
  'Side',
  'Breakfast'
];

// Popular cuisines
export const POPULAR_CUISINES = [
  'American',
  'Italian', 
  'Mexican',
  'Chinese',
  'Indian',
  'French',
  'Thai',
  'Japanese',
  'Mediterranean'
];
