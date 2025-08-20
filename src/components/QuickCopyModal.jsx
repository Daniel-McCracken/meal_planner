import React, { useState } from 'react';
import { X, Copy, Calendar } from 'lucide-react';
import { DAYS_OF_WEEK, MEAL_SLOTS } from '../types';

const QuickCopyModal = ({ meal, currentDay, currentSlot, onClose, onCopyMeal }) => {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedTargets, setSelectedTargets] = useState([]); // Array of {day, slot} objects for multi-selection

  // Handle ESC key to close modal
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleCopy = () => {
    if (selectedDay && selectedSlot) {
      onCopyMeal(meal, selectedDay, selectedSlot);
      onClose();
    }
  };

  const handleQuickCopy = (day, slot) => {
    console.log(`Copying "${meal.name}" to ${day} • ${slot}`);
    onCopyMeal(meal, day, slot);
    onClose();
  };

  const handleMultiCopy = () => {
    if (selectedTargets.length > 0) {
      console.log(`Copying "${meal.name}" to ${selectedTargets.length} locations:`, selectedTargets);
      selectedTargets.forEach(({ day, slot }) => {
        onCopyMeal(meal, day, slot);
      });
      onClose();
    }
  };

  const toggleTargetSelection = (day, slot) => {
    const target = { day, slot };
    setSelectedTargets(prev => {
      const exists = prev.some(t => t.day === day && t.slot === slot);
      if (exists) {
        return prev.filter(t => !(t.day === day && t.slot === slot));
      } else {
        return [...prev, target];
      }
    });
  };

  const isTargetSelected = (day, slot) => {
    return selectedTargets.some(t => t.day === day && t.slot === slot);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999]" onClick={onClose}>
             <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col animate-in fade-in duration-200" onClick={(e) => e.stopPropagation()}>
         {/* Header */}
         <div className="p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Copy size={20} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Copy "{meal.name}"</h3>
                <p className="text-sm text-gray-600">Currently: {currentDay} • {currentSlot}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

                 {/* Content */}
         <div className="p-6 flex-1 overflow-y-auto min-h-0">
          {/* Quick Copy Options */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Copy to Same Meal Time:</h4>
            <div className="grid grid-cols-2 gap-2">
              {DAYS_OF_WEEK.filter(day => day !== currentDay).map(day => (
                <button
                  key={day}
                  onClick={() => handleQuickCopy(day, currentSlot)}
                  className="p-3 text-sm bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-lg border border-gray-200 hover:border-blue-300 transition-all duration-200 text-left group"
                >
                  <div className="font-medium group-hover:text-blue-700">{day}</div>
                  <div className="text-xs text-gray-500">{currentSlot}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Copy to Different Meal Times */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Copy to Different Meal Times:</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(MEAL_SLOTS).filter(slot => slot !== currentSlot).map(slot => (
                <button
                  key={slot}
                  onClick={() => handleQuickCopy(currentDay, slot)}
                  className="p-3 text-sm bg-gray-50 hover:bg-green-50 hover:text-green-700 rounded-lg border border-gray-200 hover:border-green-300 transition-all duration-200 text-left group"
                >
                  <div className="font-medium group-hover:text-green-700">{currentDay}</div>
                  <div className="text-xs text-gray-500">{slot}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Multi-Selection Copy */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-700">Copy to Multiple Locations:</h4>
              <div className="flex items-center space-x-2">
                {selectedTargets.length > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {selectedTargets.length} selected
                  </span>
                )}
                <button
                  onClick={() => setSelectedTargets([])}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="mb-3 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const allTargets = DAYS_OF_WEEK.flatMap(day => 
                    Object.values(MEAL_SLOTS).map(slot => ({ day, slot }))
                  ).filter(({ day, slot }) => !(day === currentDay && slot === currentSlot));
                  setSelectedTargets(allTargets);
                }}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded border transition-colors"
              >
                Select All
              </button>
              <button
                onClick={() => {
                  const sameSlotTargets = DAYS_OF_WEEK.filter(day => day !== currentDay)
                    .map(day => ({ day, slot: currentSlot }));
                  setSelectedTargets(sameSlotTargets);
                }}
                className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded border transition-colors"
              >
                Same Time All Days
              </button>
              <button
                onClick={() => {
                  const sameDayTargets = Object.values(MEAL_SLOTS).filter(slot => slot !== currentSlot)
                    .map(slot => ({ day: currentDay, slot }));
                  setSelectedTargets(sameDayTargets);
                }}
                className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded border transition-colors"
              >
                Same Day All Times
              </button>
            </div>
                         <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {DAYS_OF_WEEK.map(day => 
                Object.values(MEAL_SLOTS).map(slot => {
                  // Skip current location
                  if (day === currentDay && slot === currentSlot) return null;
                  
                  const isSelected = isTargetSelected(day, slot);
                  return (
                    <button
                      key={`${day}-${slot}`}
                      onClick={() => toggleTargetSelection(day, slot)}
                      className={`p-3 text-sm rounded-lg border transition-all duration-200 text-left group flex items-center space-x-2 ${
                        isSelected
                          ? 'bg-blue-50 border-blue-300 text-blue-700'
                          : 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                        isSelected 
                          ? 'bg-blue-500 border-blue-500' 
                          : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className={`font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>{day}</div>
                        <div className="text-xs text-gray-500">{slot}</div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
            {selectedTargets.length > 0 && (
              <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-sm text-blue-700 font-medium mb-1">
                  Selected locations ({selectedTargets.length}):
                </div>
                <div className="text-xs text-blue-600">
                  {selectedTargets.map(({ day, slot }, index) => (
                    <span key={`${day}-${slot}`}>
                      {day} • {slot}
                      {index < selectedTargets.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Custom Copy */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Or copy to any specific day/slot:</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day
              </label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select a meal slot...</option>
                {Object.values(MEAL_SLOTS).map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

                 {/* Actions */}
         <div className="p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
          <div className="flex justify-between items-center">
            <div className="flex space-x-3">
              {selectedTargets.length > 0 && (
                <button
                  onClick={handleMultiCopy}
                  className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Copy size={16} />
                  <span>Copy to {selectedTargets.length} Location{selectedTargets.length !== 1 ? 's' : ''}</span>
                </button>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCopy}
                disabled={!selectedDay || !selectedSlot}
                className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <Copy size={16} />
                <span>Copy Meal</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickCopyModal;
