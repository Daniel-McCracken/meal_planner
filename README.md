# 🍽️ Meal Planner

A modern, responsive React web application for planning weekly meals and generating smart shopping lists.

## ✨ Features

### 🍽️ Professional Recipe Integration ⭐ NEW!
- **Recipe Search**: Access thousands of professional recipes from free APIs
- **Browse by Category**: Explore recipes by type (Chicken, Beef, Vegetarian, Dessert, etc.)
- **Random Recipe Ideas**: Discover new meals with random suggestions
- **One-Click Import**: Add professional recipes directly to your meal plan
- **Auto-Ingredient Conversion**: Recipe ingredients automatically populate your grocery list

### 🗓️ Meal Planning
- **Weekly Calendar View**: Plan meals for each day with dedicated slots for Breakfast, Lunch, Dinner, and Snacks
- **Drag & Drop**: Easily move meals between days and time slots
- **Multiple Views**: 
  - **Daily View**: Traditional weekly calendar layout
  - **Meal Type View**: See all breakfasts, lunches, etc. across the week
  - **Ingredient View**: Analyze ingredient usage patterns

### 🛒 Smart Grocery List
- **Auto-Generation**: Automatically creates shopping lists from your planned meals
- **Deduplication**: Prevents duplicate items and combines quantities
- **Categorization**: Groups items by grocery store sections (Produce, Dairy, Meat, etc.)
- **Real-time Updates**: Shopping list updates instantly when meals are modified
- **Export Options**: Print or download your shopping list

### ⭐ Favorites System
- **Save Meals**: Mark frequently used meals as favorites
- **Quick Add**: Easily add favorite meals to any day/slot
- **Persistent Storage**: Favorites are saved locally and persist between sessions

### 📱 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Intuitive Interface**: Clean, modern design with smooth interactions
- **Accessible**: Built with accessibility best practices

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or download** this project to your local machine

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

### Building for Production
```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Use

### Adding Meals
1. **From Scratch**: Click **"Add Meal"** button and create manually
2. **From Recipes**: Click **"Browse Recipes"** to search professional recipes
3. **From Favorites**: Use your saved favorite meals for quick adding

#### Using Professional Recipes (NEW!)
1. Click **"Browse Recipes"** in the header
2. Search for dishes (e.g., "chicken curry") or browse categories
3. Preview full recipe details with ingredients and instructions
4. Click **"Add to Plan"** to import directly to your meal plan
5. Recipe ingredients automatically populate your grocery list!

### Planning Your Week
1. Use the **Daily View** to see your entire week at a glance
2. **Drag and drop** meals between different days and time slots
3. Click the **"+"** button on any empty slot to add a new meal
4. Use the **heart icon** on meals to add them to your favorites

### Managing Favorites
1. Click the **"Favorites"** button to open the favorites panel
2. Click **"+"** on any favorite to quickly add it to your week
3. Use the **trash icon** to remove meals from favorites

### Using the Shopping List
1. Click the **"Shopping List"** button to view your auto-generated list
2. Check off items as you shop
3. Use **"Print"** or **"Export"** to get a physical copy of your list
4. Items are automatically organized by grocery store sections

### Different Views
- **Daily View**: Traditional calendar showing all meals for each day
- **Meal Type View**: See all your breakfasts, lunches, etc. organized separately
- **Ingredient View**: Analyze which ingredients you use most frequently

## 🛠️ Technical Details

### Tech Stack
- **React 18** with hooks for state management
- **Vite** for fast development and building
- **TailwindCSS** for styling and responsive design
- **React DnD** for drag-and-drop functionality
- **Lucide React** for beautiful icons
- **localStorage** for data persistence
- **Recipe APIs**: TheMealDB (free) and Spoonacular (free tier)

### Architecture
- **Component-based**: Modular, reusable React components
- **Custom Hooks**: `useMealPlanner` hook manages all application state
- **Local Storage**: All data persists locally in your browser
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Data Storage
- All meal plans and favorites are stored in your browser's localStorage
- No external database or account required
- Data persists between browser sessions
- Export capabilities for backup
- Recipe data cached locally to minimize API calls

## 🎨 Customization

### Adding New Ingredient Categories
Edit `src/types/index.js` and add new categories to `GROCERY_CATEGORIES` and update the `INGREDIENT_CATEGORY_MAP`.

### Modifying Meal Slots
Update the `MEAL_SLOTS` constant in `src/types/index.js` to add or modify meal time slots.

### Styling
The app uses TailwindCSS. Customize colors and styles in `tailwind.config.js` or component files.

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices. Feel free to:
- Add new features
- Improve the UI/UX
- Add new ingredient categories
- Enhance the export functionality
- Add meal nutrition tracking

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy planning your meals!** 🍽️✨
