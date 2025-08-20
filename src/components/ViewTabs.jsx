import React from 'react';
import { Calendar, Utensils, Package } from 'lucide-react';
import { VIEW_MODES } from '../types';

const ViewTabs = ({ currentView, onViewChange, mealPlanner }) => {
  const tabs = [
    {
      id: VIEW_MODES.DAY,
      name: 'Daily View',
      icon: Calendar,
      description: 'Week calendar with all meals'
    },
    {
      id: VIEW_MODES.MEAL,
      name: 'By Meal Type',
      icon: Utensils,
      description: 'Grouped by breakfast, lunch, dinner, snacks'
    },
    {
      id: VIEW_MODES.INGREDIENT,
      name: 'Ingredients',
      icon: Package,
      description: 'Ingredient usage across the week'
    }
  ];

  const totalMeals = mealPlanner.getTotalMeals();
  const ingredientCount = mealPlanner.getIngredientUsage().length;

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-2 sm:space-y-0">
        <h2 className="text-2xl font-bold text-gray-900">Your Weekly Plan</h2>
        <div className="text-sm text-gray-500">
          Switch views to organize your meals differently
        </div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20">
        <nav className="flex space-x-1" aria-label="Views">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = currentView === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onViewChange(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm whitespace-nowrap flex items-center justify-center space-x-2 transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500 to-indigo-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/60'
                }`}
              >
                <Icon size={16} />
                <span>{tab.name}</span>
                {tab.id === VIEW_MODES.DAY && totalMeals > 0 && (
                  <span className={`ml-2 py-1 px-2 rounded-full text-xs font-semibold ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-primary-100 text-primary-700'
                  }`}>
                    {totalMeals}
                  </span>
                )}
                {tab.id === VIEW_MODES.INGREDIENT && ingredientCount > 0 && (
                  <span className={`ml-2 py-1 px-2 rounded-full text-xs font-semibold ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-primary-100 text-primary-700'
                  }`}>
                    {ingredientCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default ViewTabs;
