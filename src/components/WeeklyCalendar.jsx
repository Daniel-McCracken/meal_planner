import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Plus, Trash2, Heart, GripVertical, Copy, Calendar } from 'lucide-react';
import { DAYS_OF_WEEK, MEAL_SLOTS, VIEW_MODES } from '../types';

const DRAG_TYPE = 'meal';

// Individual meal card component  
const MealCard = ({ meal, day, slot, onRemove, onAddToFavorites, isInFavorites, onViewDetails, onCopyMeal }) => {
  const [{ isDragging }, drag, preview] = useDrag({
    type: DRAG_TYPE,
    item: { meal, sourceDay: day, sourceSlot: slot },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(meal, day, slot);
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging && onViewDetails) {
      onViewDetails(meal, day, slot);
    }
  };

  return (
    <div
      ref={preview}
      onClick={handleClick}
      className={`group bg-gradient-to-r from-white to-gray-50 border-l-4 border-primary-500 rounded-lg p-4 shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-95' : 'hover:-translate-y-1'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-2 cursor-pointer" onClick={handleCardClick}>
          <h4 className="text-base font-semibold text-gray-900 leading-tight mb-2 break-words">
            {meal.name}
          </h4>
          {meal.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed break-words">
              {meal.description}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <span className="flex items-center space-x-1 flex-shrink-0">
              <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
              <span>{meal.ingredients?.length || 0} ingredients</span>
            </span>
            {meal.source && (
              <span className="px-2 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium flex-shrink-0">
                {meal.source}
              </span>
            )}
          </div>
        </div>
                 <div className="flex flex-col space-y-1 ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
           <div
             ref={drag}
             className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors cursor-move"
             title="Drag to move meal"
           >
             <GripVertical size={14} />
           </div>
                       <button
              onClick={(e) => {
                e.stopPropagation();
                console.log('Copy button clicked for:', meal.name);
                onCopyMeal(meal, day, slot);
              }}
              className="p-2 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
              title="Copy meal to another day/slot"
            >
              <Copy size={14} />
            </button>
           <button
             onClick={(e) => {
               e.stopPropagation();
               onAddToFavorites(meal);
             }}
             className={`p-2 rounded-lg transition-colors ${
               isInFavorites 
                 ? 'text-red-500 bg-red-50 hover:bg-red-100' 
                 : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
             }`}
             title={isInFavorites ? 'Remove from favorites' : 'Add to favorites'}
           >
             <Heart size={14} fill={isInFavorites ? 'currentColor' : 'none'} />
           </button>
           <button
             onClick={(e) => {
               e.stopPropagation();
               onRemove();
             }}
             className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
             title="Remove meal"
           >
             <Trash2 size={14} />
           </button>
         </div>
      </div>
    </div>
  );
};

// Meal slot component (droppable area)
const MealSlot = ({ day, slot, meal, onAddMeal, onRemoveMeal, onMoveMeal, onAddToFavorites, isInFavorites, onViewDetails, onCopyMeal }) => {
  const [{ isOver }, drop] = useDrop({
    accept: DRAG_TYPE,
    drop: (item) => {
      if (item.sourceDay !== day || item.sourceSlot !== slot) {
        onMoveMeal(item.sourceDay, item.sourceSlot, day, slot);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`min-h-[140px] rounded-xl border-2 border-dashed p-3 transition-all duration-200 ${
        isOver 
          ? 'border-primary-400 bg-primary-50 shadow-lg scale-105' 
          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
      }`}
    >
      <div className="text-sm font-semibold text-gray-700 mb-3 flex items-center space-x-2">
        <span className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-400 to-primary-500"></span>
        <span>{slot}</span>
      </div>
      
      {meal ? (
                 <MealCard
           meal={meal}
           day={day}
           slot={slot}
           onRemove={() => onRemoveMeal(day, slot)}
           onAddToFavorites={onAddToFavorites}
           isInFavorites={isInFavorites(meal)}
           onViewDetails={onViewDetails}
           onCopyMeal={onCopyMeal}
         />
      ) : (
        <button
          onClick={() => onAddMeal(day, slot)}
          className="w-full h-full min-h-[60px] flex flex-col items-center justify-center text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all duration-200 group"
        >
          <Plus size={20} className="mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium">Add meal</span>
        </button>
      )}
    </div>
  );
};

// Day column component
const DayColumn = ({ day, dayMeals, onAddMeal, onRemoveMeal, onMoveMeal, onClearDay, onAddToFavorites, isInFavorites, onViewDetails, onCopyMeal }) => {
  const mealCount = Object.values(dayMeals).filter(meal => meal !== null).length;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const isToday = day === today;

  return (
    <div className={`bg-white rounded-2xl shadow-sm border-2 p-6 transition-all duration-200 hover:shadow-md min-w-0 ${
      isToday ? 'border-primary-300 bg-gradient-to-b from-primary-50 to-white' : 'border-gray-100 hover:border-gray-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h3 className={`text-lg font-bold ${isToday ? 'text-primary-700' : 'text-gray-900'}`}>
            {day}
          </h3>
          {isToday && (
            <span className="px-2 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
              Today
            </span>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <span className={`text-sm font-medium px-3 py-1 rounded-full ${
            mealCount > 0 
              ? 'bg-green-100 text-green-700' 
              : 'bg-gray-100 text-gray-500'
          }`}>
            {mealCount} meal{mealCount !== 1 ? 's' : ''}
          </span>
          {mealCount > 0 && (
            <button
              onClick={() => onClearDay(day)}
              className="text-sm text-red-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors"
              title="Clear all meals for this day"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      
      <div className="space-y-4">
        {Object.values(MEAL_SLOTS).map(slot => (
                      <MealSlot
              key={slot}
              day={day}
              slot={slot}
              meal={dayMeals[slot]}
              onAddMeal={onAddMeal}
              onRemoveMeal={onRemoveMeal}
              onMoveMeal={onMoveMeal}
                                   onAddToFavorites={onAddToFavorites}
                     isInFavorites={isInFavorites}
                     onViewDetails={onViewDetails}
                     onCopyMeal={onCopyMeal}
                   />
        ))}
      </div>
    </div>
  );
};

// Meal type view - shows all meals of a specific type across the week
const MealTypeView = ({ mealType, mealPlanner, onAddMeal, onAddToFavorites, onViewDetails, onCopyMeal }) => {
  const mealsOfType = mealPlanner.getMealsByType(mealType);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        {mealType} Meals This Week
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {DAYS_OF_WEEK.map(day => {
          const dayMeal = mealsOfType.find(item => item.day === day);
          return (
            <div key={day} className="card p-4">
              <h4 className="font-medium text-gray-700 mb-3">{day}</h4>
              {dayMeal?.meal ? (
                                 <MealCard
                   meal={dayMeal.meal}
                   day={day}
                   slot={mealType}
                   onRemove={() => mealPlanner.removeMeal(day, mealType)}
                                        onAddToFavorites={onAddToFavorites}
                     isInFavorites={mealPlanner.isFavorite}
                     onViewDetails={onViewDetails}
                     onCopyMeal={onCopyMeal}
                   />
              ) : (
                <button
                  onClick={() => onAddMeal(day, mealType)}
                  className="w-full h-20 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-md border-2 border-dashed border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <Plus size={20} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Ingredient usage view
const IngredientView = ({ mealPlanner }) => {
  const ingredientUsage = mealPlanner.getIngredientUsage();

  if (ingredientUsage.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No ingredients planned yet. Add some meals to see ingredient usage!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Ingredient Usage This Week
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ingredientUsage.map((ingredient, index) => (
          <div key={index} className="card p-4">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-900 capitalize">
                {ingredient.name}
              </h4>
              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                {ingredient.usage.length} meal{ingredient.usage.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="text-sm text-gray-600 mb-3">
              Category: {ingredient.category}
            </div>
            
            <div className="space-y-1">
              {ingredient.usage.map((use, i) => (
                <div key={i} className="text-xs text-gray-500 flex justify-between">
                  <span>{use.day} - {use.slot}</span>
                  <span className="text-gray-400">{use.meal}</span>
                </div>
              ))}
            </div>
            
            {ingredient.totalQuantity && ingredient.totalQuantity.trim() && (
              <div className="mt-2 pt-2 border-t border-gray-100">
                <div className="text-xs text-gray-600 font-medium mb-1">
                  Recipe Total: {ingredient.totalQuantity}
                </div>
                <div className="text-xs text-primary-600 font-medium">
                  Shopping: {ingredient.shoppingPackage || ingredient.totalQuantity}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Main WeeklyCalendar component
const WeeklyCalendar = ({ mealPlanner, currentView, onAddMeal, onEditMeal, onViewDetails, onAddToFavorites, onCopyMeal }) => {

  return (
    <>
      {/* Main content based on current view */}
      {(() => {
        // Day view - traditional weekly calendar
        if (currentView === VIEW_MODES.DAY) {
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Weekly Meal Plan</h2>
                  <p className="text-gray-600">Drag meals between slots or add new ones</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={mealPlanner.clearWeek}
                    className="text-sm text-red-500 hover:text-red-600 font-medium px-4 py-2 rounded-xl border border-red-200 hover:border-red-300 hover:bg-red-50 transition-colors"
                  >
                    Clear Week
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {DAYS_OF_WEEK.map(day => (
                  <DayColumn
                    key={day}
                    day={day}
                    dayMeals={mealPlanner.getDayMeals(day)}
                    onAddMeal={onAddMeal}
                    onRemoveMeal={mealPlanner.removeMeal}
                    onMoveMeal={mealPlanner.moveMeal}
                    onClearDay={mealPlanner.clearDay}
                                                              onAddToFavorites={onAddToFavorites}
                     isInFavorites={mealPlanner.isFavorite}
                     onViewDetails={onViewDetails}
                     onCopyMeal={onCopyMeal}
                   />
                ))}
              </div>
            </div>
          );
        }

        // Meal view - grouped by meal type
        if (currentView === VIEW_MODES.MEAL) {
          return (
            <div className="space-y-8">
              {Object.values(MEAL_SLOTS).map(mealType => (
                                 <MealTypeView
                   key={mealType}
                   mealType={mealType}
                   mealPlanner={mealPlanner}
                   onAddMeal={onAddMeal}
                   onAddToFavorites={onAddToFavorites}
                   onViewDetails={onViewDetails}
                   onCopyMeal={onCopyMeal}
                 />
              ))}
            </div>
          );
        }

        // Ingredient view - ingredient usage analysis
        if (currentView === VIEW_MODES.INGREDIENT) {
          return <IngredientView mealPlanner={mealPlanner} />;
        }

                 return null;
       })()}
    </>
  );
};

export default WeeklyCalendar;
