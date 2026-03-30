import React, { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addConnection, setWiringState } from '../redux/diagramSlice';
import { COMPONENT_LIBRARY } from '../data/componentLibrary';

const WireSystem = ({ connections, components, canvasRef }) => {
  const dispatch = useDispatch();
  const wiringState = useSelector(state => state.diagram.wiringState);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const getPinWorldPosition = useCallback((componentId, pinId) => {
    const component = components.find(c => c.id === componentId);
    if (!component) return null;
    
    const definition = COMPONENT_LIBRARY[component.type];
    if (!definition || !definition.pins[pinId]) return null;
    
    const pin = definition.pins[pinId];
    return {
      x: component.left + pin.x,
      y: component.top + pin.y
    };
  }, [components]);

  const handlePinClick = useCallback((event) => {
    const pinElement = event.target.closest('.component-pin');
    if (!pinElement) return;
    
    event.stopPropagation();
    
    const componentId = pinElement.dataset.componentId;
    const pinId = pinElement.dataset.pinId;
    const fullPinId = `${componentId}:${pinId}`;
    
    if (!wiringState.isWiring) {
      // Start wiring
      dispatch(setWiringState({
        isWiring: true,
        sourcePin: fullPinId
      }));
    } else {
      // Complete wire connection
      if (wiringState.sourcePin !== fullPinId) {
        dispatch(addConnection({
          sourcePin: wiringState.sourcePin,
          targetPin: fullPinId,
          color: 'green'
        }));
      }
      
      // Reset wiring state
      dispatch(setWiringState({
        isWiring: false,
        sourcePin: null
      }));
    }
  }, [wiringState, dispatch]);

  const handleMouseMove = useCallback((event) => {
    if (!wiringState.isWiring) return;
    
    const canvasRect = canvasRef.current.getBoundingClientRect();
    setMousePosition({
      x: event.clientX - canvasRect.left,
      y: event.clientY - canvasRect.top
    });
  }, [wiringState.isWiring]);

  const handleCanvasClick = useCallback((event) => {
    // Cancel wiring if clicking on empty space
    if (wiringState.isWiring && !event.target.closest('.component-pin')) {
      dispatch(setWiringState({
        isWiring: false,
        sourcePin: null
      }));
    }
  }, [wiringState.isWiring, dispatch]);

  // Add event listeners for mouse tracking during wiring
  React.useEffect(() => {
    if (wiringState.isWiring) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('click', handleCanvasClick);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('click', handleCanvasClick);
      };
    }
  }, [wiringState.isWiring, handleMouseMove, handleCanvasClick]);

  const renderConnections = () => {
    return connections.map((connection, index) => {
      const [sourcePin, targetPin, color] = connection;
      const [sourceComponentId, sourcePinId] = sourcePin.split(':');
      const [targetComponentId, targetPinId] = targetPin.split(':');
      
      const startPos = getPinWorldPosition(sourceComponentId, sourcePinId);
      const endPos = getPinWorldPosition(targetComponentId, targetPinId);
      
      if (!startPos || !endPos) return null;
      
      return (
        <Wire
          key={`${sourcePin}-${targetPin}`}
          startPos={startPos}
          endPos={endPos}
          color={color}
          onClick={() => {
            // Future: Allow wire deletion
            console.log(`Clicked wire: ${sourcePin} -> ${targetPin}`);
          }}
        />
      );
    });
  };

  const renderPins = () => {
    return components.map(component => {
      const definition = COMPONENT_LIBRARY[component.type];
      if (!definition) return null;
      
      return Object.entries(definition.pins).map(([pinId, pin]) => {
        const worldPos = getPinWorldPosition(component.id, pinId);
        if (!worldPos) return null;
        
        const isSourcePin = wiringState.sourcePin === `${component.id}:${pinId}`;
        
        return (
          <div
            key={`${component.id}:${pinId}`}
            className={`wire-pin ${isSourcePin ? 'source-pin' : ''} ${wiringState.isWiring ? 'wiring-mode' : ''}`}
            style={{
              position: 'absolute',
              left: worldPos.x - 4,
              top: worldPos.y - 4,
              width: '8px',
              height: '8px',
              backgroundColor: isSourcePin ? '#ff4444' : wiringState.isWiring ? '#44ff44' : '#ffd700',
              border: '2px solid #333',
              borderRadius: '50%',
              cursor: 'crosshair',
              zIndex: 200,
              boxShadow: isSourcePin ? '0 0 10px #ff4444' : '0 0 4px rgba(0,0,0,0.3)'
            }}
            data-component-id={component.id}
            data-pin-id={pinId}
            onClick={handlePinClick}
            title={`${component.id}:${pinId} (${pin.type})`}
          />
        );
      });
    });
  };

  const renderActiveWire = () => {
    if (!wiringState.isWiring || !wiringState.sourcePin) return null;
    
    const [sourceComponentId, sourcePinId] = wiringState.sourcePin.split(':');
    const startPos = getPinWorldPosition(sourceComponentId, sourcePinId);
    
    if (!startPos) return null;
    
    return (
      <line
        x1={startPos.x}
        y1={startPos.y}
        x2={mousePosition.x}
        y2={mousePosition.y}
        stroke="#ff4444"
        strokeWidth="2"
        strokeDasharray="5,5"
        fill="none"
        style={{ pointerEvents: 'none' }}
      />
    );
  };

  return (
    <div className="wire-system">
      {/* SVG for rendering wires */}
      <svg 
        className="wire-svg"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 50
        }}
      >
        {renderConnections()}
        {renderActiveWire()}
      </svg>
      
      {/* Clickable pins */}
      {renderPins()}
      
      {/* Wiring instructions */}
      {wiringState.isWiring && (
        <div className="wiring-instructions">
          Click another pin to complete connection, or click empty space to cancel
        </div>
      )}
    </div>
  );
};

// Wire component for rendering individual connections
const Wire = ({ startPos, endPos, color = 'green', onClick }) => {
  // Calculate L-shaped path for better routing
  const midX = startPos.x + (endPos.x - startPos.x) * 0.7;
  
  const pathData = `
    M ${startPos.x} ${startPos.y}
    L ${midX} ${startPos.y}
    L ${midX} ${endPos.y}
    L ${endPos.x} ${endPos.y}
  `;

  return (
    <path
      d={pathData}
      stroke={color}
      strokeWidth="2"
      fill="none"
      style={{ 
        cursor: 'pointer',
        pointerEvents: 'stroke'
      }}
      onClick={onClick}
    />
  );
};

export default WireSystem;
