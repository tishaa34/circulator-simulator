import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loadDiagram } from '../redux/diagramSlice';
import ComponentLibrary from './ComponentLibrary';
import CircuitCanvas from './CircuitCanvas';

const CircuitEditor = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load saved diagram from localStorage on startup
    const savedDiagram = localStorage.getItem('circuit-diagram');
    if (savedDiagram) {
      try {
        const diagramData = JSON.parse(savedDiagram);
        dispatch(loadDiagram(diagramData));
      } catch (error) {
        console.error('Failed to load saved diagram:', error);
      }
    }
  }, [dispatch]);

  return (
    <div className="circuit-editor">
      <div className="editor-sidebar">
        <ComponentLibrary />
      </div>
      <div className="editor-main">
        <CircuitCanvas />
      </div>
    </div>
  );
};

export default CircuitEditor;
