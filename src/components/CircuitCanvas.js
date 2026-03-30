import React, { useRef, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearSelection } from '../redux/diagramSlice';
import DraggableComponent from './DraggableComponent';
import WireSystem from './WireSystem';

const CircuitCanvas = () => {
  const dispatch = useDispatch();
  const canvasRef = useRef(null);
  const { parts, connections, selectedComponents } = useSelector(state => state.diagram);

  const handleCanvasClick = useCallback((event) => {
    // Only clear selection if clicking on empty canvas
    if (event.target === canvasRef.current || event.target.classList.contains('grid-background')) {
      dispatch(clearSelection());
    }
  }, [dispatch]);

  const handleKeyDown = useCallback((event) => {
    if (event.key === 'Delete' || event.key === 'Backspace') {
      // Delete selected components
      selectedComponents.forEach(componentId => {
        dispatch({ type: 'diagram/removeComponent', payload: { id: componentId } });
      });
    }
  }, [selectedComponents, dispatch]);

  // Focus canvas for keyboard events
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.focus();
    }
  }, []);

  return (
    <div 
      ref={canvasRef}
      className="circuit-canvas"
      onClick={handleCanvasClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Grid background */}
      <div className="grid-background" />
      
      {/* Components */}
      {parts.map(component => (
        <DraggableComponent
          key={component.id}
          component={component}
          canvasRef={canvasRef}
        />
      ))}
      
      {/* Wire system */}
      <WireSystem 
        connections={connections}
        components={parts}
        canvasRef={canvasRef}
      />
      
      {/* Placeholder text when empty */}
      {parts.length === 0 && (
        <div className="placeholder-text">
          <h3>Welcome to Circuit Simulator!</h3>
          <p>Click components from the sidebar to start building your circuit.</p>
          <div className="quick-tips">
            <p>💡 <strong>Quick Tips:</strong></p>
            <p>• Drag components to move them</p>
            <p>• Click component pins to create wires</p>
            <p>• Use Shift+Click to select multiple components</p>
          </div>
        </div>
      )}
      
      {/* Selection info */}
      {selectedComponents.length > 0 && (
        <div className="selection-info">
          Selected: {selectedComponents.length} component{selectedComponents.length > 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
};

export default CircuitCanvas;
