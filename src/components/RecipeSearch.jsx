import React, { useState, useEffect, useCallback } from 'react';
import { Search, ChefHat, Clock, Users, Globe, Tag, X, Plus, Loader, Shuffle, Filter } from 'lucide-react';
import { 
  searchRecipes, 
  getRecipesByCategory, 
  getRandomRecipes,
  getMealCategories,
  POPULAR_CATEGORIES,
  POPULAR_CUISINES 
} from '../services/recipeService';
import { DAYS_OF_WEEK, MEAL_SLOTS } from '../types';

// Quick add recipe to meal slot modal
const QuickAddRecipeModal = ({ recipe, onClose, onAddToWeek }) => {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  const handleAdd = () => {
    if (selectedDay && selectedSlot) {
      onAddToWeek(recipe, selectedDay, selectedSlot);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Add "{recipe.name}" to Week</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day
              </label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Select a day...</option>
                {DAYS_OF_WEEK.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meal Slot
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Select a meal slot...</option>
                {Object.values(MEAL_SLOTS).map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!selectedDay || !selectedSlot}
              className={`${
                selectedDay && selectedSlot
                  ? 'btn-primary'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed py-2 px-4 rounded-md'
              }`}
            >
              Add to Week
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Individual recipe card component
const RecipeCard = ({ recipe, onSelect, onPreview, isSelected }) => {
  return (
    <div className={`recipe-card border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 ${
      isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : 'bg-white hover:shadow-md'
    }`}>
      {/* Recipe Image */}
      {recipe.image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute top-2 right-2">
            <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
              {recipe.source}
            </span>
          </div>
        </div>
      )}
      
      {/* Recipe Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
          {recipe.name}
        </h3>
        
        {recipe.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {recipe.description}
          </p>
        )}
        
        {/* Recipe Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center space-x-3">
            {recipe.readyInMinutes && (
              <div className="flex items-center space-x-1">
                <Clock size={12} />
                <span>{recipe.readyInMinutes}m</span>
              </div>
            )}
            {recipe.servings && (
              <div className="flex items-center space-x-1">
                <Users size={12} />
                <span>{recipe.servings}</span>
              </div>
            )}
          </div>
          <div className="text-primary-500">
            {recipe.ingredients?.length || 0} ingredients
          </div>
        </div>
        
        {/* Tags */}
        {(recipe.tags?.length > 0 || recipe.cuisines?.length > 0) && (
          <div className="flex flex-wrap gap-1 mb-3">
            {recipe.cuisines?.slice(0, 2).map(cuisine => (
              <span key={cuisine} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                {cuisine}
              </span>
            ))}
            {recipe.tags?.slice(0, 2).map(tag => (
              <span key={tag} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onPreview(recipe)}
            className="flex-1 btn-secondary text-sm py-2"
          >
            View Recipe
          </button>
          <button
            onClick={() => onSelect(recipe)}
            className="flex-1 btn-primary text-sm py-2"
          >
            <Plus size={14} className="mr-1" />
            Add to Plan
          </button>
        </div>
      </div>
    </div>
  );
};

// Recipe preview modal
const RecipePreview = ({ recipe, onClose, onSelect }) => {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold">{recipe.name}</h2>
            <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
              <span className="flex items-center space-x-1">
                <ChefHat size={14} />
                <span>{recipe.source}</span>
              </span>
              {recipe.readyInMinutes && (
                <span className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{recipe.readyInMinutes} minutes</span>
                </span>
              )}
              {recipe.servings && (
                <span className="flex items-center space-x-1">
                  <Users size={14} />
                  <span>Serves {recipe.servings}</span>
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            {/* Left side - Image and basic info */}
            <div>
              {recipe.image && (
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              )}
              
              {recipe.description && (
                <p className="text-gray-600 mb-4">{recipe.description}</p>
              )}
              
              {/* Tags and cuisines */}
              {(recipe.tags?.length > 0 || recipe.cuisines?.length > 0) && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {recipe.cuisines?.map(cuisine => (
                      <span key={cuisine} className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
                        <Globe size={12} className="inline mr-1" />
                        {cuisine}
                      </span>
                    ))}
                    {recipe.tags?.map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                        <Tag size={12} className="inline mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Right side - Ingredients and instructions */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
              <div className="space-y-2 mb-6">
                {recipe.ingredients?.map((ingredient, index) => (
                  <div key={index} className="flex justify-between items-center py-1 px-2 rounded hover:bg-gray-50">
                    <span className="text-gray-900">{ingredient.name}</span>
                    <span className="text-gray-500 text-sm">{ingredient.quantity}</span>
                  </div>
                ))}
              </div>
              
              {recipe.instructions && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                  <div className="prose prose-sm max-w-none">
                    {recipe.instructions.split('\n').map((line, index) => (
                      line.trim() && (
                        <p key={index} className="text-gray-700 mb-2">
                          {line.trim()}
                        </p>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          {recipe.sourceUrl && (
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View Original
            </a>
          )}
          <button onClick={onClose} className="btn-secondary">
            Close
          </button>
          <button
            onClick={() => {
              onSelect(recipe);
              onClose();
            }}
            className="btn-primary"
          >
            Add to Meal Plan
          </button>
        </div>
      </div>
    </div>
  );
};

// Main recipe search component
const RecipeSearch = ({ onSelectRecipe, onClose, preselectedSlot = null }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [activeTab, setActiveTab] = useState('search'); // search, browse, random
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      try {
        const [categoriesData, randomRecipes] = await Promise.all([
          getMealCategories(),
          getRandomRecipes(8)
        ]);
        
        setCategories(categoriesData);
        if (activeTab === 'random') {
          setRecipes(randomRecipes);
        }
      } catch (error) {
        console.error('Failed to load initial data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Search recipes with debouncing
  const handleSearch = useCallback(async (query) => {
    if (!query || query.trim().length < 2) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    try {
      const results = await searchRecipes(query);
      setRecipes(results);
    } catch (error) {
      console.error('Search failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search effect
  useEffect(() => {
    if (activeTab !== 'search') return;
    
    const timer = setTimeout(() => {
      handleSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery, handleSearch, activeTab]);

  // Handle category selection
  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    setLoading(true);
    
    try {
      const results = await getRecipesByCategory(category);
      setRecipes(results);
    } catch (error) {
      console.error('Category search failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle random recipes
  const handleRandomRecipes = async () => {
    setLoading(true);
    try {
      const results = await getRandomRecipes(12);
      setRecipes(results);
    } catch (error) {
      console.error('Random recipes failed:', error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Tab change handler
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
    setSelectedCategory('');
    setRecipes([]);
    
    if (tab === 'random') {
      handleRandomRecipes();
    }
  };

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    
    // If we have a preselected slot from MealForm, use it directly
    if (preselectedSlot && preselectedSlot.day && preselectedSlot.slot) {
      handleAddToWeek(recipe, preselectedSlot.day, preselectedSlot.slot);
      return;
    }
    
    // Otherwise, show the day/slot selection modal
    setShowQuickAdd(true);
  };

  const handleAddToWeek = (recipe, day, slot) => {
    // If we have a preselected slot, just call onSelectRecipe with the recipe only
    // because the parent already knows where to put it
    if (preselectedSlot && preselectedSlot.day && preselectedSlot.slot) {
      onSelectRecipe(recipe);
    } else {
      // Otherwise, pass the day and slot information
      onSelectRecipe(recipe, day, slot);
    }
    setShowQuickAdd(false);
    onClose();
  };

  const handlePreviewRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setShowPreview(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold flex items-center space-x-2">
              <ChefHat size={24} />
              <span>Recipe Library</span>
            </h2>
            {preselectedSlot && (
              <p className="text-sm text-gray-600 mt-1">
                Adding to <span className="font-medium text-primary-600">{preselectedSlot.day} {preselectedSlot.slot}</span>
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex-shrink-0 border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'search', name: 'Search', icon: Search },
              { id: 'browse', name: 'Browse Categories', icon: Filter },
              { id: 'random', name: 'Random Ideas', icon: Shuffle }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Search/Filter Controls */}
        <div className="flex-shrink-0 p-6 border-b border-gray-200">
          {activeTab === 'search' && (
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for recipes by name, ingredient, or cuisine..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          )}

          {activeTab === 'browse' && (
            <div>
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Popular Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => handleCategorySelect(category)}
                      className={`px-3 py-2 text-sm rounded-full transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'random' && (
            <div className="flex items-center justify-between">
              <p className="text-gray-600">Discover new recipe ideas</p>
              <button
                onClick={handleRandomRecipes}
                className="btn-secondary flex items-center space-x-2"
              >
                <Shuffle size={16} />
                <span>Get New Ideas</span>
              </button>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader className="animate-spin mr-2" size={24} />
              <span className="text-gray-600">Loading recipes...</span>
            </div>
          )}

          {!loading && recipes.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              {activeTab === 'search' && searchQuery.length < 2 ? 
                'Start typing to search for recipes...' :
                'No recipes found. Try a different search term or browse categories.'
              }
            </div>
          )}

          {!loading && recipes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {recipes.map(recipe => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onSelect={handleSelectRecipe}
                  onPreview={handlePreviewRecipe}
                  isSelected={selectedRecipe?.id === recipe.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recipe Preview Modal */}
      {showPreview && (
        <RecipePreview
          recipe={selectedRecipe}
          onClose={() => setShowPreview(false)}
          onSelect={handleSelectRecipe}
        />
      )}

      {/* Quick Add Modal */}
      {showQuickAdd && selectedRecipe && (
        <QuickAddRecipeModal
          recipe={selectedRecipe}
          onClose={() => setShowQuickAdd(false)}
          onAddToWeek={handleAddToWeek}
        />
      )}
    </div>
  );
};

export default RecipeSearch;
