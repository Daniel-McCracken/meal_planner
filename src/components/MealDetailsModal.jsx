import React, { useState, useEffect } from 'react';
import { X, Copy, Edit, Heart, Trash2, Calendar, Clock, Users, ChefHat } from 'lucide-react';
import { DAYS_OF_WEEK, MEAL_SLOTS } from '../types';

const MealDetailsModal = ({ 
  meal, 
  currentDay, 
  currentSlot, 
  onClose, 
  onCopyMeal, 
  onEditMeal, 
  onDeleteMeal, 
  onAddToFavorites,
  isInFavorites 
}) => {
  const [showCopyMenu, setShowCopyMenu] = useState(false);

  if (!meal) return null;

  const handleCopyTo = (targetDay, targetSlot) => {
    onCopyMeal(meal, targetDay, targetSlot);
    setShowCopyMenu(false);
    onClose();
  };

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 p-8 border-b border-gray-200 bg-gradient-to-r from-primary-50 via-blue-50 to-indigo-50">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">{meal.name}</h1>
              
              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-2 text-gray-600">
                  <Calendar size={16} className="text-primary-500" />
                  <span className="font-medium">{currentDay} • {currentSlot}</span>
                </span>
                
                {meal.cookingTime && (
                  <span className="flex items-center gap-2 text-gray-600">
                    <Clock size={16} className="text-primary-500" />
                    <span>{meal.cookingTime}</span>
                  </span>
                )}
                
                {meal.servings && (
                  <span className="flex items-center gap-2 text-gray-600">
                    <Users size={16} className="text-primary-500" />
                    <span>{meal.servings} serving{meal.servings !== '1' ? 's' : ''}</span>
                  </span>
                )}
                
                {meal.source && (
                  <span className="flex items-center gap-2 px-3 py-1.5 bg-primary-100 text-primary-700 rounded-full font-medium text-xs">
                    <ChefHat size={14} />
                    <span>{meal.source}</span>
                  </span>
                )}
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="flex-shrink-0 p-3 hover:bg-white/80 rounded-xl transition-all duration-200 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="p-8 space-y-8">
            {/* Description */}
            {meal.description && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-primary-500 rounded-full"></div>
                  Description
                </h2>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <p className="text-gray-700 leading-relaxed text-base">{meal.description}</p>
                </div>
              </section>
            )}

            {/* Recipe Instructions */}
            {meal.instructions && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-green-500 rounded-full"></div>
                  Instructions
                </h2>
                <div className="bg-green-50 rounded-2xl p-6">
                  {typeof meal.instructions === 'string' ? (
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{meal.instructions}</p>
                  ) : Array.isArray(meal.instructions) ? (
                    <ol className="space-y-4">
                      {meal.instructions.map((step, index) => (
                        <li key={index} className="flex gap-4">
                          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </span>
                          <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              </section>
            )}

            {/* Ingredients */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                Ingredients
                <span className="text-sm font-normal text-gray-500">
                  ({meal.ingredients?.length || 0} items)
                </span>
              </h2>
              {meal.ingredients && meal.ingredients.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {meal.ingredients.map((ingredient, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                      <span className="font-medium text-gray-900 capitalize flex-1 min-w-0 mr-3">
                        {ingredient.name}
                      </span>
                      {ingredient.quantity && (
                        <span className="text-sm font-semibold text-blue-700 bg-white px-3 py-1.5 rounded-lg shadow-sm flex-shrink-0">
                          {ingredient.quantity}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-2xl p-6 text-center">
                  <p className="text-gray-500 italic">No ingredients listed</p>
                </div>
              )}
            </section>

            {/* Recipe Notes */}
            {meal.notes && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-yellow-500 rounded-full"></div>
                  Notes
                </h2>
                <div className="bg-yellow-50 rounded-2xl p-6">
                  <p className="text-gray-700 leading-relaxed">{meal.notes}</p>
                </div>
              </section>
            )}

            {/* Copy Menu */}
            {showCopyMenu && (
              <section>
                <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Copy meal to...</h2>
                  <div className="space-y-4">
                    {DAYS_OF_WEEK.map(day => (
                      <div key={day} className="space-y-3">
                        <h3 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">{day}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {Object.values(MEAL_SLOTS).map(slot => (
                            <button
                              key={`${day}-${slot}`}
                              onClick={() => handleCopyTo(day, slot)}
                              disabled={day === currentDay && slot === currentSlot}
                              className={`p-3 text-sm rounded-xl font-medium transition-all duration-200 ${
                                day === currentDay && slot === currentSlot
                                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed opacity-50'
                                  : 'bg-white border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-700 text-gray-700 hover:shadow-md hover:-translate-y-0.5'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => setShowCopyMenu(false)}
                      className="px-6 py-2.5 text-gray-600 hover:text-gray-800 font-medium rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0 p-8 border-t border-gray-200 bg-white/80 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:justify-between">
            {/* Primary Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowCopyMenu(!showCopyMenu)}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Copy size={18} />
                <span>Copy to...</span>
              </button>
              
              <button
                onClick={() => {
                  onEditMeal(currentDay, currentSlot);
                  onClose();
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium border border-gray-200 hover:border-gray-300"
              >
                <Edit size={18} />
                <span>Edit</span>
              </button>
            </div>

            {/* Secondary Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onAddToFavorites(meal)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-200 font-medium border-2 ${
                  isInFavorites
                    ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:border-red-300'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                }`}
              >
                <Heart size={18} fill={isInFavorites ? 'currentColor' : 'none'} />
                <span>{isInFavorites ? 'Unfavorite' : 'Add to Favorites'}</span>
              </button>
              
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this meal?')) {
                    onDeleteMeal(currentDay, currentSlot);
                    onClose();
                  }
                }}
                className="flex items-center gap-3 px-6 py-3 bg-red-50 text-red-700 border-2 border-red-200 rounded-xl hover:bg-red-100 hover:border-red-300 transition-all duration-200 font-medium"
              >
                <Trash2 size={18} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetailsModal;
