import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Calendar, ShoppingCart, Heart, Menu, X, ChefHat, Plus } from 'lucide-react';
import { useMealPlanner } from './hooks/useMealPlanner';
import { VIEW_MODES } from './types';
import WeeklyCalendar from './components/WeeklyCalendar';
import MealForm from './components/MealForm';
import GroceryList from './components/GroceryList';
import ViewTabs from './components/ViewTabs';
import Favorites from './components/Favorites';
import RecipeSearch from './components/RecipeSearch';
import MealDetailsModal from './components/MealDetailsModal';
import QuickCopyModal from './components/QuickCopyModal';

function App() {
  const mealPlanner = useMealPlanner();
  const [currentView, setCurrentView] = useState(VIEW_MODES.DAY);
  const [showMealForm, setShowMealForm] = useState(false);
  const [showGroceryList, setShowGroceryList] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRecipeSearch, setShowRecipeSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMealSlot, setSelectedMealSlot] = useState(null); // { day, slot } for pre-filling form
  const [prefilledRecipe, setPrefilledRecipe] = useState(null); // Recipe to prefill form with
  const [mealDetailsModal, setMealDetailsModal] = useState(null); // { meal, day, slot } for meal details modal
  const [quickCopyModal, setQuickCopyModal] = useState(null); // { meal, day, slot } for quick copy modal

  const handleAddMeal = (day, slot) => {
    setSelectedMealSlot({ day, slot });
    setShowMealForm(true);
    setMobileMenuOpen(false);
  };

  const handleEditMeal = (day, slot) => {
    const existingMeal = mealPlanner.getDayMeals(day)[slot];
    setSelectedMealSlot({ day, slot });
    setPrefilledRecipe(existingMeal); // Pre-fill form with existing meal data
    setShowMealForm(true);
    setMobileMenuOpen(false);
  };

  const handleSaveMeal = (mealData) => {
    if (selectedMealSlot) {
      mealPlanner.setMeal(selectedMealSlot.day, selectedMealSlot.slot, mealData);
    }
    setShowMealForm(false);
    setSelectedMealSlot(null);
    setPrefilledRecipe(null);
  };

  const handleSelectRecipe = (recipe, day, slot) => {
    if (day && slot) {
      // Add recipe directly to the specified day and slot
      mealPlanner.setMeal(day, slot, recipe);
    } else if (selectedMealSlot) {
      // Add to pre-selected slot (when opened from a specific meal slot)
      mealPlanner.setMeal(selectedMealSlot.day, selectedMealSlot.slot, recipe);
      setSelectedMealSlot(null);
    } else {
      // Fallback: open meal form with recipe data pre-filled
      // This shouldn't happen with the new modal, but kept for safety
      setPrefilledRecipe(recipe);
      setShowMealForm(true);
      return; // Don't close recipe search yet
    }
    setShowRecipeSearch(false);
  };

  const handleCancelMealForm = () => {
    setShowMealForm(false);
    setSelectedMealSlot(null);
    setPrefilledRecipe(null);
  };

  const handleViewMealDetails = (meal, day, slot) => {
    setMealDetailsModal({ meal, day, slot });
  };

  const handleCloseMealDetails = () => {
    setMealDetailsModal(null);
  };

  const handleCopyMeal = (meal, targetDay, targetSlot) => {
    mealPlanner.setMeal(targetDay, targetSlot, meal);
  };

  const handleQuickCopy = (meal, day, slot) => {
    console.log('Quick copy triggered from App level:', { meal: meal.name, day, slot });
    setQuickCopyModal({ meal, day, slot });
  };

  const handleCloseQuickCopy = () => {
    setQuickCopyModal(null);
  };

  const handleAddToFavorites = (meal) => {
    if (mealPlanner.isFavorite(meal)) {
      // Find and remove from favorites
      const favorite = mealPlanner.favorites.find(fav => 
        fav.name.toLowerCase() === meal.name.toLowerCase() &&
        fav.description.toLowerCase() === meal.description.toLowerCase()
      );
      if (favorite) {
        mealPlanner.removeFromFavorites(favorite.id);
      }
    } else {
      mealPlanner.addToFavorites(meal);
    }
  };

  const totalMeals = mealPlanner.getTotalMeals();
  const groceryListCount = Object.values(mealPlanner.groceryList)
    .reduce((total, items) => total + items.length, 0);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-white/20 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-18 py-3">
              <div className="flex items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <span className="text-xl">🍽️</span>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      Meal Planner
                    </h1>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm text-gray-600">
                        {totalMeals} meals planned this week
                      </span>
                      {totalMeals > 0 && (
                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-3">
                <button
                  onClick={() => setShowMealForm(true)}
                  className="bg-gradient-to-r from-primary-500 to-indigo-600 hover:from-primary-600 hover:to-indigo-700 text-white font-semibold py-2.5 px-5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 hover:scale-105"
                >
                  <Plus size={16} />
                  <span>Add Meal</span>
                </button>
                <button
                  onClick={() => setShowRecipeSearch(true)}
                  className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 flex items-center space-x-2 hover:shadow-md"
                >
                  <ChefHat size={16} />
                  <span>Browse Recipes</span>
                </button>
                <button
                  onClick={() => setShowFavorites(!showFavorites)}
                  className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 flex items-center space-x-2 hover:shadow-md"
                >
                  <Heart size={16} />
                  <span>Favorites</span>
                </button>
                <button
                  onClick={() => setShowGroceryList(!showGroceryList)}
                  className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 flex items-center space-x-2 hover:shadow-md relative"
                >
                  <ShoppingCart size={16} />
                  <span>Shopping List</span>
                  {groceryListCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-pulse">
                      {groceryListCount}
                    </span>
                  )}
                </button>
              </nav>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden border-t border-gray-200 py-4 space-y-2">
                <button
                  onClick={() => {
                    setShowMealForm(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-primary text-left"
                >
                  Add Meal
                </button>
                <button
                  onClick={() => {
                    setShowRecipeSearch(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-secondary text-left flex items-center space-x-2"
                >
                  <ChefHat size={16} />
                  <span>Browse Recipes</span>
                </button>
                <button
                  onClick={() => {
                    setShowFavorites(!showFavorites);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-secondary text-left flex items-center space-x-2"
                >
                  <Heart size={16} />
                  <span>Favorites</span>
                </button>
                <button
                  onClick={() => {
                    setShowGroceryList(!showGroceryList);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-secondary text-left flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <ShoppingCart size={16} />
                    <span>Shopping List</span>
                  </div>
                  {groceryListCount > 0 && (
                    <span className="bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {groceryListCount}
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Planning Area */}
            <div className={`${showGroceryList || showFavorites ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <ViewTabs 
                  currentView={currentView} 
                  onViewChange={setCurrentView}
                  mealPlanner={mealPlanner}
                />
                
                <div className="mt-8">
                                     <WeeklyCalendar
                     mealPlanner={mealPlanner}
                     currentView={currentView}
                     onAddMeal={handleAddMeal}
                     onEditMeal={handleEditMeal}
                     onViewDetails={handleViewMealDetails}
                     onAddToFavorites={handleAddToFavorites}
                     onCopyMeal={handleQuickCopy}
                   />
                </div>
              </div>
            </div>

            {/* Side Panels */}
            {(showGroceryList || showFavorites) && (
              <div className="lg:col-span-1 space-y-6">
                {showFavorites && (
                  <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 overflow-hidden">
                    <div className="p-6 border-b border-white/30 flex items-center justify-between bg-gradient-to-r from-pink-50 to-red-50">
                      <h3 className="text-lg font-bold flex items-center space-x-2 text-gray-800">
                        <Heart size={20} className="text-red-500" />
                        <span>Favorites</span>
                      </h3>
                      <button
                        onClick={() => setShowFavorites(false)}
                        className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/50 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <Favorites
                      favorites={mealPlanner.favorites}
                      onAddToWeek={(meal, day, slot) => {
                        mealPlanner.setMeal(day, slot, meal);
                      }}
                      onRemoveFromFavorites={mealPlanner.removeFromFavorites}
                    />
                  </div>
                )}

                {showGroceryList && (
                  <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 overflow-hidden">
                    <div className="p-6 border-b border-white/30 flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50">
                      <h3 className="text-lg font-bold flex items-center space-x-2 text-gray-800">
                        <ShoppingCart size={20} className="text-green-600" />
                        <span>Shopping List</span>
                      </h3>
                      <button
                        onClick={() => setShowGroceryList(false)}
                        className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/50 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <GroceryList
                      groceryList={mealPlanner.groceryList}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {/* Meal Form Modal */}
        {showMealForm && (
          <MealForm
            onSave={handleSaveMeal}
            onCancel={handleCancelMealForm}
            selectedSlot={selectedMealSlot}
            favorites={mealPlanner.favorites}
            prefilledRecipe={prefilledRecipe}
          />
        )}

        {/* Recipe Search Modal */}
        {showRecipeSearch && (
          <RecipeSearch
            onSelectRecipe={handleSelectRecipe}
            onClose={() => setShowRecipeSearch(false)}
          />
        )}

                 {/* Meal Details Modal */}
         {mealDetailsModal && (
           <MealDetailsModal
             meal={mealDetailsModal.meal}
             currentDay={mealDetailsModal.day}
             currentSlot={mealDetailsModal.slot}
             onClose={handleCloseMealDetails}
             onCopyMeal={handleCopyMeal}
             onEditMeal={handleEditMeal}
             onDeleteMeal={mealPlanner.removeMeal}
             onAddToFavorites={handleAddToFavorites}
             isInFavorites={mealPlanner.isFavorite(mealDetailsModal.meal)}
           />
         )}

         {/* Quick Copy Modal - Rendered at top level for complete independence */}
         {quickCopyModal && (
           <QuickCopyModal
             meal={quickCopyModal.meal}
             currentDay={quickCopyModal.day}
             currentSlot={quickCopyModal.slot}
             onClose={handleCloseQuickCopy}
             onCopyMeal={handleCopyMeal}
           />
         )}
      </div>
    </DndProvider>
  );
}

export default App;
