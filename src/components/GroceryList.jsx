import React, { useState } from 'react';
import { Printer, Download, Check, ShoppingCart } from 'lucide-react';
import { GROCERY_CATEGORIES } from '../types';

const GroceryList = ({ groceryList }) => {
  const [checkedItems, setCheckedItems] = useState(new Set());

  const handleToggleItem = (category, itemName) => {
    const key = `${category}-${itemName}`;
    const newChecked = new Set(checkedItems);
    
    if (newChecked.has(key)) {
      newChecked.delete(key);
    } else {
      newChecked.add(key);
    }
    
    setCheckedItems(newChecked);
  };

  const handlePrint = () => {
    const printContent = generatePrintableList();
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Shopping List</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #333; border-bottom: 2px solid #333; padding-bottom: 10px; }
            h2 { color: #666; margin-top: 25px; margin-bottom: 10px; }
            ul { list-style: none; padding: 0; }
            li { padding: 8px 0; border-bottom: 1px dotted #ccc; }
            .quantity { font-weight: bold; color: #666; }
            .header-info { color: #666; font-size: 14px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleExport = () => {
    const content = generateTextList();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shopping-list-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generatePrintableList = () => {
    const totalItems = Object.values(groceryList).reduce((total, items) => total + items.length, 0);
    
    let content = `
      <h1>🛒 Shopping List</h1>
      <div class="header-info">
        Generated on ${new Date().toLocaleDateString()}<br>
        Total items: ${totalItems}
      </div>
    `;

    Object.entries(groceryList).forEach(([category, items]) => {
      if (items.length > 0) {
        content += `<h2>${category}</h2><ul>`;
        items.forEach(item => {
          content += `<li>□ ${item.quantity}`;
          if (item.originalQuantity && item.originalQuantity !== item.quantity) {
            content += ` <span class="quantity">- Recipe needs: ${item.originalQuantity}</span>`;
          }
          content += `</li>`;
        });
        content += '</ul>';
      }
    });

    return content;
  };

  const generateTextList = () => {
    const totalItems = Object.values(groceryList).reduce((total, items) => total + items.length, 0);
    
    let content = `Shopping List - ${new Date().toLocaleDateString()}\n`;
    content += `Total items: ${totalItems}\n`;
    content += '=' .repeat(50) + '\n\n';

    Object.entries(groceryList).forEach(([category, items]) => {
      if (items.length > 0) {
        content += `${category.toUpperCase()}\n`;
        content += '-'.repeat(category.length) + '\n';
        items.forEach(item => {
          content += `□ ${item.quantity}`;
          if (item.originalQuantity && item.originalQuantity !== item.quantity) {
            content += ` - Recipe needs: ${item.originalQuantity}`;
          }
          content += '\n';
        });
        content += '\n';
      }
    });

    return content;
  };

  const totalItems = Object.values(groceryList).reduce((total, items) => total + items.length, 0);
  const checkedCount = checkedItems.size;

  if (totalItems === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
        <p>No ingredients in your meal plan yet.</p>
        <p className="text-sm mt-1">Add some meals to generate your shopping list!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header with actions */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm text-gray-600">
              {checkedCount} of {totalItems} items checked
            </div>
            {checkedCount > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(checkedCount / totalItems) * 100}%` }}
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded border border-gray-200 hover:border-gray-300"
          >
            <Printer size={14} />
            <span>Print</span>
          </button>
          <button
            onClick={handleExport}
            className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded border border-gray-200 hover:border-gray-300"
          >
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Grocery list */}
      <div className="max-h-96 overflow-y-auto">
        {Object.entries(groceryList).map(([category, items]) => {
          if (items.length === 0) return null;
          
          return (
            <div key={category} className="border-b border-gray-100 last:border-b-0">
              <div className="p-3 bg-gray-50 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 text-sm">{category}</h3>
                <div className="text-xs text-gray-500 mt-1">
                  {items.length} item{items.length !== 1 ? 's' : ''}
                </div>
              </div>
              
              <div className="p-2">
                {items.map((item, index) => {
                  const itemKey = `${category}-${item.name}`;
                  const isChecked = checkedItems.has(itemKey);
                  
                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-3 py-2 px-2 hover:bg-gray-50 rounded"
                    >
                      <button
                        onClick={() => handleToggleItem(category, item.name)}
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                          isChecked
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {isChecked && <Check size={12} />}
                      </button>
                      
                      <div className={`flex-1 min-w-0 ${isChecked ? 'opacity-50' : ''}`}>
                        <div className={`text-sm font-medium ${isChecked ? 'line-through' : ''}`}>
                          {item.quantity}
                        </div>
                        {item.originalQuantity && item.originalQuantity !== item.quantity && (
                          <div className="text-xs text-gray-500 mt-1">
                            Recipe needs: {item.originalQuantity}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GroceryList;
