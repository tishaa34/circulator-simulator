import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  version: 1,
  author: 'MVP User',
  editor: 'circuit-simulator-mvp',
  parts: [],
  connections: [],
  selectedComponents: [],
  wiringState: {
    isWiring: false,
    sourcePin: null
  }
};

const diagramSlice = createSlice({
  name: 'diagram',
  initialState,
  reducers: {
    addComponent: (state, action) => {
      const { type, position } = action.payload;
      const newComponent = {
        id: uuidv4(),
        type,
        top: position.y,
        left: position.x,
        attrs: getDefaultAttrs(type)
      };
      state.parts.push(newComponent);
    },
    
    updateComponentPosition: (state, action) => {
      const { id, position } = action.payload;
      const component = state.parts.find(part => part.id === id);
      if (component) {
        component.top = position.y;
        component.left = position.x;
      }
    },
    
    removeComponent: (state, action) => {
      const { id } = action.payload;
      state.parts = state.parts.filter(part => part.id !== id);
      // Remove associated connections
      state.connections = state.connections.filter(
        conn => !conn[0].startsWith(id) && !conn[1].startsWith(id)
      );
      // Remove from selection
      state.selectedComponents = state.selectedComponents.filter(
        componentId => componentId !== id
      );
    },
    
    selectComponent: (state, action) => {
      const { id, multiSelect = false } = action.payload;
      if (multiSelect) {
        if (!state.selectedComponents.includes(id)) {
          state.selectedComponents.push(id);
        }
      } else {
        state.selectedComponents = [id];
      }
    },
    
    clearSelection: (state) => {
      state.selectedComponents = [];
    },
    
    addConnection: (state, action) => {
      const { sourcePin, targetPin, color = 'green' } = action.payload;
      // Check if connection already exists
      const exists = state.connections.some(
        conn => (conn[0] === sourcePin && conn[1] === targetPin) ||
                (conn[0] === targetPin && conn[1] === sourcePin)
      );
      if (!exists) {
        state.connections.push([sourcePin, targetPin, color]);
      }
    },
    
    removeConnection: (state, action) => {
      const { index } = action.payload;
      state.connections.splice(index, 1);
    },
    
    setWiringState: (state, action) => {
      state.wiringState = action.payload;
    },
    
    loadDiagram: (state, action) => {
      return { ...initialState, ...action.payload };
    },
    
    clearDiagram: (state) => {
      state.parts = [];
      state.connections = [];
      state.selectedComponents = [];
      state.wiringState = { isWiring: false, sourcePin: null };
    }
  }
});

function getDefaultAttrs(componentType) {
  const defaults = {
    'wokwi-led': { color: 'red' },
    'wokwi-resistor': { value: '1000' },
    'wokwi-arduino-uno': {}
  };
  return defaults[componentType] || {};
}

export const {
  addComponent,
  updateComponentPosition,
  removeComponent,
  selectComponent,
  clearSelection,
  addConnection,
  removeConnection,
  setWiringState,
  loadDiagram,
  clearDiagram
} = diagramSlice.actions;

export default diagramSlice.reducer;
