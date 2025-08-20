import { useState, useEffect } from 'react';
import { 
  createEmptyWeeklyPlan, 
  generateGroceryList,
  createMeal,
  createIngredient,
  combineQuantities,
  convertToShoppingPackage,
  DAYS_OF_WEEK,
  MEAL_SLOTS
} from '../types';

const STORAGE_KEY = 'meal-planner-data';
const FAVORITES_KEY = 'meal-planner-favorites';

/**
 * Custom hook for managing meal planner state
 * Handles localStorage persistence and provides methods for meal management
 */
export const useMealPlanner = () => {
  // Initialize state from localStorage or create empty plan
  const [weeklyPlan, setWeeklyPlan] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : createEmptyWeeklyPlan();
    } catch (error) {
      console.error('Error loading meal plan from localStorage:', error);
      return createEmptyWeeklyPlan();
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
      return [];
    }
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(weeklyPlan));
    } catch (error) {
      console.error('Error saving meal plan to localStorage:', error);
    }
  }, [weeklyPlan]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }, [favorites]);

  /**
   * Add or update a meal for a specific day and meal slot
   * @param {string} day - Day of the week
   * @param {string} mealSlot - Meal slot (breakfast, lunch, etc.)
   * @param {Object} meal - Meal object
   */
  const setMeal = (day, mealSlot, meal) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealSlot]: meal
      }
    }));
  };

  /**
   * Remove a meal from a specific day and meal slot
   * @param {string} day - Day of the week
   * @param {string} mealSlot - Meal slot
   */
  const removeMeal = (day, mealSlot) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealSlot]: null
      }
    }));
  };

  /**
   * Move a meal from one slot to another (for drag-and-drop)
   * @param {string} fromDay - Source day
   * @param {string} fromSlot - Source meal slot
   * @param {string} toDay - Target day
   * @param {string} toSlot - Target meal slot
   */
  const moveMeal = (fromDay, fromSlot, toDay, toSlot) => {
    const meal = weeklyPlan[fromDay][fromSlot];
    if (!meal) return;

    setWeeklyPlan(prev => {
      const newPlan = { ...prev };
      
      // Remove from source
      newPlan[fromDay] = {
        ...newPlan[fromDay],
        [fromSlot]: null
      };
      
      // Add to target (replace if something is there)
      newPlan[toDay] = {
        ...newPlan[toDay],
        [toSlot]: meal
      };
      
      return newPlan;
    });
  };

  /**
   * Clear all meals for a specific day
   * @param {string} day - Day of the week
   */
  const clearDay = (day) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        ...Object.values(MEAL_SLOTS).reduce((acc, slot) => {
          acc[slot] = null;
          return acc;
        }, {})
      }
    }));
  };

  /**
   * Clear entire weekly plan
   */
  const clearWeek = () => {
    setWeeklyPlan(createEmptyWeeklyPlan());
  };

  /**
   * Add a meal to favorites
   * @param {Object} meal - Meal object
   */
  const addToFavorites = (meal) => {
    const favoritesMeal = {
      ...meal,
      id: `favorite-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      isFavorite: true,
      addedToFavorites: new Date().toISOString()
    };
    
    setFavorites(prev => [...prev, favoritesMeal]);
  };

  /**
   * Remove a meal from favorites
   * @param {string} mealId - ID of the meal to remove
   */
  const removeFromFavorites = (mealId) => {
    setFavorites(prev => prev.filter(meal => meal.id !== mealId));
  };

  /**
   * Check if a meal is in favorites
   * @param {Object} meal - Meal object
   * @returns {boolean} Whether meal is favorited
   */
  const isFavorite = (meal) => {
    return favorites.some(fav => 
      fav.name.toLowerCase() === meal.name.toLowerCase() &&
      fav.description.toLowerCase() === meal.description.toLowerCase()
    );
  };

  /**
   * Get all meals for a specific day
   * @param {string} day - Day of the week
   * @returns {Object} Day's meals object
   */
  const getDayMeals = (day) => {
    return weeklyPlan[day] || {};
  };

  /**
   * Get all meals of a specific type across the week
   * @param {string} mealSlot - Meal slot to filter by
   * @returns {Array} Array of {day, meal} objects
   */
  const getMealsByType = (mealSlot) => {
    return DAYS_OF_WEEK.map(day => ({
      day,
      meal: weeklyPlan[day][mealSlot]
    })).filter(item => item.meal !== null);
  };

  /**
   * Get ingredient usage across the week
   * @returns {Array} Array of {ingredient, usage} objects
   */
  const getIngredientUsage = () => {
    const ingredientMap = new Map();
    
    Object.entries(weeklyPlan).forEach(([day, dayMeals]) => {
      Object.entries(dayMeals).forEach(([slot, meal]) => {
        if (meal && meal.ingredients) {
          meal.ingredients.forEach(ingredient => {
            const key = ingredient.name.toLowerCase();
            
            if (ingredientMap.has(key)) {
              const existing = ingredientMap.get(key);
              existing.usage.push({ day, slot, meal: meal.name });
              existing.quantities.push(ingredient.quantity);
            } else {
              ingredientMap.set(key, {
                name: ingredient.name,
                category: ingredient.category,
                usage: [{ day, slot, meal: meal.name }],
                quantities: [ingredient.quantity]
              });
            }
          });
        }
      });
    });
    
    // Convert to final format with combined quantities and shopping packages
    return Array.from(ingredientMap.values()).map(item => {
      const combinedQuantity = combineQuantities(item.quantities);
      const shoppingPackage = convertToShoppingPackage(item.name, combinedQuantity);
      
      return {
        ...item,
        totalQuantity: combinedQuantity,
        shoppingPackage: shoppingPackage,
        individualQuantities: item.quantities // Keep individual quantities for reference if needed
      };
    }).sort((a, b) => b.usage.length - a.usage.length);
  };

  /**
   * Generate grocery list from current weekly plan
   * @returns {Object} Grocery list grouped by category
   */
  const groceryList = generateGroceryList(weeklyPlan);

  /**
   * Get total number of planned meals
   * @returns {number} Number of meals planned
   */
  const getTotalMeals = () => {
    let count = 0;
    Object.values(weeklyPlan).forEach(day => {
      Object.values(day).forEach(meal => {
        if (meal) count++;
      });
    });
    return count;
  };

  return {
    // State
    weeklyPlan,
    favorites,
    groceryList,
    
    // Meal management
    setMeal,
    removeMeal,
    moveMeal,
    clearDay,
    clearWeek,
    
    // Favorites management
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    
    // Data retrieval
    getDayMeals,
    getMealsByType,
    getIngredientUsage,
    getTotalMeals,
    
    // Utilities
    createMeal,
    createIngredient
  };
};
