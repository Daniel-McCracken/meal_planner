import React, { useState } from 'react';
import { Heart, Plus, Trash2, Calendar } from 'lucide-react';
import { DAYS_OF_WEEK, MEAL_SLOTS } from '../types';

const QuickAddModal = ({ meal, onClose, onAddToWeek }) => {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  const handleAdd = () => {
    if (selectedDay && selectedSlot) {
      onAddToWeek(meal, selectedDay, selectedSlot);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Add "{meal.name}" to Week</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day
              </label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="input"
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
                className="input"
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

const FavoriteCard = ({ meal, onAddToWeek, onRemove }) => {
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  return (
    <>
      <div className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 truncate">{meal.name}</h4>
            {meal.description && (
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {meal.description}
              </p>
            )}
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-xs text-gray-400">
                {meal.ingredients?.length || 0} ingredients
              </span>
              {meal.addedToFavorites && (
                <span className="text-xs text-gray-400">
                  Added {new Date(meal.addedToFavorites).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1 ml-3">
            <button
              onClick={() => setShowQuickAdd(true)}
              className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded"
              title="Add to week"
            >
              <Plus size={16} />
            </button>
            <button
              onClick={() => onRemove(meal.id)}
              className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
              title="Remove from favorites"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
        
        {/* Ingredient preview */}
        {meal.ingredients && meal.ingredients.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="text-xs text-gray-500 mb-1">Ingredients:</div>
            <div className="text-xs text-gray-600">
              {meal.ingredients.slice(0, 3).map(ing => ing.name).join(', ')}
              {meal.ingredients.length > 3 && ` +${meal.ingredients.length - 3} more`}
            </div>
          </div>
        )}
      </div>

      {showQuickAdd && (
        <QuickAddModal
          meal={meal}
          onClose={() => setShowQuickAdd(false)}
          onAddToWeek={onAddToWeek}
        />
      )}
    </>
  );
};

const Favorites = ({ favorites, onAddToWeek, onRemoveFromFavorites }) => {
  if (favorites.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        <Heart size={48} className="mx-auto mb-4 text-gray-300" />
        <p>No favorite meals yet.</p>
        <p className="text-sm mt-1">
          Add meals to your weekly plan and click the heart icon to save them as favorites!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="max-h-96 overflow-y-auto">
        {favorites
          .sort((a, b) => new Date(b.addedToFavorites) - new Date(a.addedToFavorites))
          .map(meal => (
            <FavoriteCard
              key={meal.id}
              meal={meal}
              onAddToWeek={onAddToWeek}
              onRemove={onRemoveFromFavorites}
            />
          ))
        }
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">
            {favorites.length} favorite meal{favorites.length !== 1 ? 's' : ''}
          </div>
          <div className="text-xs text-gray-500">
            Click <Plus size={12} className="inline" /> to quickly add to your week
          </div>
        </div>
      </div>
    </div>
  );
};

export default Favorites;
