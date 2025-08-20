import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Star, Search, ChefHat } from 'lucide-react';
import { createMeal, createIngredient, MEAL_SLOTS } from '../types';
import RecipeSearch from './RecipeSearch';

const MealForm = ({ onSave, onCancel, selectedSlot, favorites = [], prefilledRecipe = null }) => {
  const [mealName, setMealName] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState([createIngredient('', '')]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRecipeSearch, setShowRecipeSearch] = useState(false);

  // Reset form when selectedSlot changes or prefilled recipe provided
  useEffect(() => {
    if (prefilledRecipe) {
      setMealName(prefilledRecipe.name || '');
      setDescription(prefilledRecipe.description || '');
      setIngredients(prefilledRecipe.ingredients?.length > 0 ? prefilledRecipe.ingredients : [createIngredient('', '')]);
    } else {
      setMealName('');
      setDescription('');
      setIngredients([createIngredient('', '')]);
    }
    setShowFavorites(false);
    setShowRecipeSearch(false);
  }, [selectedSlot, prefilledRecipe]);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, createIngredient('', '')]);
  };

  const handleRemoveIngredient = (index) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = ingredients.map((ingredient, i) => 
      i === index ? { ...ingredient, [field]: value } : ingredient
    );
    setIngredients(updated);
  };

  const handleSave = () => {
    if (!mealName.trim()) return;

    // Filter out empty ingredients
    const validIngredients = ingredients.filter(
      ingredient => ingredient.name.trim() || ingredient.quantity.trim()
    );

    const meal = createMeal(mealName, description, validIngredients);
    onSave(meal);
  };

  const handleUseFavorite = (favorite) => {
    setMealName(favorite.name);
    setDescription(favorite.description);
    setIngredients(favorite.ingredients.length > 0 ? favorite.ingredients : [createIngredient('', '')]);
    setShowFavorites(false);
  };

  const handleUseRecipe = (recipe) => {
    // If we have a selectedSlot (user clicked + on specific slot), 
    // immediately save the recipe to that slot and close the form
    if (selectedSlot) {
      onSave(recipe);
      return;
    }
    
    // Otherwise, just populate the form fields as before
    setMealName(recipe.name);
    setDescription(recipe.description || '');
    setIngredients(recipe.ingredients.length > 0 ? recipe.ingredients : [createIngredient('', '')]);
    setShowRecipeSearch(false);
  };

  const isValid = mealName.trim() && ingredients.some(ing => ing.name.trim());

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">
            {selectedSlot 
              ? `Add meal for ${selectedSlot.day} ${selectedSlot.slot}`
              : 'Add New Meal'
            }
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-500 p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Recipe and Favorites Options */}
          <div className="mb-6 space-y-3">
            {/* Recipe Search */}
            <button
              onClick={() => setShowRecipeSearch(true)}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <ChefHat size={16} />
              <span>Browse Professional Recipes</span>
            </button>

            {/* Favorites Toggle */}
            {favorites.length > 0 && (
              <div>
                <button
                  onClick={() => setShowFavorites(!showFavorites)}
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Star size={16} />
                  <span>{showFavorites ? 'Hide' : 'Use'} Favorite Meals</span>
                </button>
                
                {showFavorites && (
                  <div className="mt-4 border border-gray-200 rounded-md max-h-40 overflow-y-auto">
                    {favorites.map((favorite) => (
                      <button
                        key={favorite.id}
                        onClick={() => handleUseFavorite(favorite)}
                        className="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-medium">{favorite.name}</div>
                        {favorite.description && (
                          <div className="text-sm text-gray-500 mt-1">
                            {favorite.description}
                          </div>
                        )}
                        <div className="text-xs text-gray-400 mt-1">
                          {favorite.ingredients.length} ingredients
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Meal Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meal Name *
              </label>
              <input
                type="text"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                className="input"
                placeholder="e.g., Grilled Chicken Salad"
                autoFocus
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input min-h-[80px] resize-none"
                placeholder="Optional notes about preparation, cooking time, etc."
              />
            </div>

            {/* Ingredients */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Ingredients
                </label>
                <button
                  onClick={handleAddIngredient}
                  className="text-primary-500 hover:text-primary-600 flex items-center space-x-1 text-sm"
                >
                  <Plus size={16} />
                  <span>Add Ingredient</span>
                </button>
              </div>

              <div className="space-y-3">
                {ingredients.map((ingredient, index) => (
                  <div key={ingredient.id} className="flex items-center space-x-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={ingredient.name}
                        onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                        className="input"
                        placeholder="Ingredient name"
                      />
                    </div>
                    <div className="w-32">
                      <input
                        type="text"
                        value={ingredient.quantity}
                        onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                        className="input"
                        placeholder="Quantity"
                      />
                    </div>
                    {ingredients.length > 1 && (
                      <button
                        onClick={() => handleRemoveIngredient(index)}
                        className="text-red-500 hover:text-red-600 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Add quantities like "2 cups", "1 lb", "3 cloves", etc.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onCancel}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!isValid}
            className={`${isValid 
              ? 'btn-primary' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed py-2 px-4 rounded-md'
            }`}
          >
            Save Meal
          </button>
        </div>
      </div>

      {/* Recipe Search Modal */}
      {showRecipeSearch && (
        <RecipeSearch
          onSelectRecipe={handleUseRecipe}
          onClose={() => setShowRecipeSearch(false)}
          preselectedSlot={selectedSlot}
        />
      )}
    </div>
  );
};

export default MealForm;
