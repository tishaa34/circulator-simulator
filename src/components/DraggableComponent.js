import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateComponentPosition, selectComponent, removeComponent } from '../redux/diagramSlice';
import { COMPONENT_LIBRARY } from '../data/componentLibrary';

const DraggableComponent = ({ component, canvasRef }) => {
  const dispatch = useDispatch();
  const selectedComponents = useSelector(state => state.diagram.selectedComponents);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const componentRef = useRef(null);

  const isSelected = selectedComponents.includes(component.id);
  const definition = COMPONENT_LIBRARY[component.type];

  const snapToGrid = useCallback((position, gridSize = 10) => {
    return {
      x: Math.round(position.x / gridSize) * gridSize,
      y: Math.round(position.y / gridSize) * gridSize
    };
  }, []);

  const handleMouseDown = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    
    // Calculate offset from component's top-left corner
    const rect = componentRef.current.getBoundingClientRect();
    const canvasRect = canvasRef.current.getBoundingClientRect();
    
    setDragOffset({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    });
    
    setIsDragging(true);
    
    // Select component (with multi-select support)
    dispatch(selectComponent({ 
      id: component.id, 
      multiSelect: event.shiftKey 
    }));
    
    // Add global event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [component.id, dispatch]);

  const handleMouseMove = useCallback((event) => {
    if (!isDragging) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    
    // Calculate new position relative to canvas
    const newPosition = {
      x: event.clientX - canvasRect.left - dragOffset.x,
      y: event.clientY - canvasRect.top - dragOffset.y
    };
    
    // Apply grid snapping
    const snappedPosition = snapToGrid(newPosition);
    
    // Ensure component stays within canvas bounds
    const boundedPosition = {
      x: Math.max(0, Math.min(snappedPosition.x, canvasRef.current.clientWidth - definition.width)),
      y: Math.max(0, Math.min(snappedPosition.y, canvasRef.current.clientHeight - definition.height))
    };
    
    // Update position for this component (and selected ones if part of selection)
    if (selectedComponents.length > 1 && isSelected) {
      // Move all selected components by the same delta
      const deltaX = boundedPosition.x - component.left;
      const deltaY = boundedPosition.y - component.top;
      
      selectedComponents.forEach(componentId => {
        if (componentId !== component.id) {
          dispatch(updateComponentPosition({
            id: componentId,
            position: { x: deltaX, y: deltaY },
            relative: true
          }));
        }
      });
    }
    
    dispatch(updateComponentPosition({
      id: component.id,
      position: boundedPosition
    }));
  }, [isDragging, dragOffset, dispatch, component.id, component.left, component.top, definition, snapToGrid, selectedComponents, isSelected]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const handleDoubleClick = useCallback((event) => {
    event.stopPropagation();
    // Future: Open property editor
    console.log(`Double-clicked component: ${component.type}`, component);
  }, [component]);

  // Cleanup event listeners on unmount
  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  if (!definition) {
    console.warn(`Unknown component type: ${component.type}`);
    return null;
  }

  return (
    <div
      ref={componentRef}
      className={`draggable-component ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        position: 'absolute',
        left: `${component.left}px`,
        top: `${component.top}px`,
        width: `${definition.width}px`,
        height: `${definition.height}px`,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 1000 : isSelected ? 100 : 10
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      title={`${definition.name} - ${component.id}`}
    >
      {definition.render(component.attrs)}
      
      {isSelected && (
        <div className="selection-outline" />
      )}
      
      {/* Component pins (for wiring) */}
      {Object.entries(definition.pins).map(([pinId, pin]) => (
        <div
          key={pinId}
          className="component-pin"
          style={{
            position: 'absolute',
            left: `${pin.x - 3}px`,
            top: `${pin.y - 3}px`,
            width: '6px',
            height: '6px'
          }}
          data-component-id={component.id}
          data-pin-id={pinId}
          title={`${component.id}:${pinId}`}
        />
      ))}
    </div>
  );
};

export default DraggableComponent;
