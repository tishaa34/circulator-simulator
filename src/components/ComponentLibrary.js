import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComponent } from '../redux/diagramSlice';
import { COMPONENT_LIBRARY, COMPONENT_CATEGORIES } from '../data/componentLibrary';

const ComponentLibrary = () => {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState('basic');

  const handleComponentSelect = (componentType) => {
    // Add component at random position to avoid overlap
    const randomOffset = () => Math.floor(Math.random() * 100) + 50;
    dispatch(addComponent({
      type: componentType,
      position: { 
        x: 200 + randomOffset(), 
        y: 150 + randomOffset() 
      }
    }));
  };

  return (
    <div className="component-library">
      <h3>Component Library</h3>
      
      {/* Category tabs */}
      <div className="category-tabs">
        {Object.keys(COMPONENT_CATEGORIES).map(category => (
          <button
            key={category}
            className={`category-tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Components in active category */}
      <div className="component-categories">
        {COMPONENT_CATEGORIES[activeCategory].map(componentType => {
          const definition = COMPONENT_LIBRARY[componentType];
          return (
            <div
              key={componentType}
              className="component-library-item"
              onClick={() => handleComponentSelect(componentType)}
              title={`Click to add ${definition.name}`}
            >
              <div className="component-preview">
                {definition.render(definition.defaultAttrs)}
              </div>
              <span className="component-name">{definition.name}</span>
            </div>
          );
        })}
      </div>

      {/* Instructions */}
      <div className="library-instructions">
        <h4>Instructions:</h4>
        <ul>
          <li>Click components to add them</li>
          <li>Drag components to move</li>
          <li>Click pins to create wires</li>
          <li>Press Delete to remove selected</li>
        </ul>
      </div>
    </div>
  );
};

export default ComponentLibrary;
