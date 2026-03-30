import React from 'react';

export const COMPONENT_LIBRARY = {
  'wokwi-led': {
    name: 'LED',
    category: 'basic',
    width: 20,
    height: 30,
    pins: {
      '+': { x: 10, y: 5, type: 'positive' },
      '-': { x: 10, y: 25, type: 'negative' }
    },
    defaultAttrs: { color: 'red' },
    render: (attrs) => (
      <div 
        className="component-led" 
        style={{ 
          backgroundColor: attrs.color,
          width: '20px',
          height: '30px',
          borderRadius: '10px 10px 50% 50%',
          border: '2px solid #333',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="led-glow" style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255,255,255,0.8)',
          border: '1px solid rgba(0,0,0,0.2)'
        }} />
      </div>
    )
  },
  
  'wokwi-resistor': {
    name: 'Resistor',
    category: 'basic', 
    width: 40,
    height: 15,
    pins: {
      '1': { x: 0, y: 7.5, type: 'generic' },
      '2': { x: 40, y: 7.5, type: 'generic' }
    },
    defaultAttrs: { value: '1000' },
    render: (attrs) => (
      <div className="component-resistor" style={{
        width: '40px',
        height: '15px',
        backgroundColor: '#d4af37',
        position: 'relative',
        border: '1px solid #333',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '8px',
        fontWeight: 'bold',
        color: '#000'
      }}>
        <span>{attrs.value}Ω</span>
        {/* Color bands for resistor */}
        <div style={{
          position: 'absolute',
          left: '8px',
          top: '2px',
          bottom: '2px',
          width: '2px',
          backgroundColor: '#8B4513'
        }} />
        <div style={{
          position: 'absolute',
          left: '12px',
          top: '2px',
          bottom: '2px',
          width: '2px',
          backgroundColor: '#000'
        }} />
        <div style={{
          position: 'absolute',
          left: '16px',
          top: '2px',
          bottom: '2px',
          width: '2px',
          backgroundColor: '#8B4513'
        }} />
      </div>
    )
  },
  
  'wokwi-arduino-uno': {
    name: 'Arduino Uno',
    category: 'boards',
    width: 68,
    height: 53,
    pins: {
      '0': { x: 15, y: 10, type: 'digital' },
      '1': { x: 15, y: 15, type: 'digital' },
      '2': { x: 15, y: 20, type: 'digital' },
      '13': { x: 15, y: 45, type: 'digital' },
      'GND': { x: 5, y: 10, type: 'ground' },
      '5V': { x: 5, y: 15, type: 'power' },
      'A0': { x: 60, y: 10, type: 'analog' },
      'A1': { x: 60, y: 15, type: 'analog' }
    },
    defaultAttrs: {},
    render: () => (
      <div className="component-arduino" style={{
        width: '68px',
        height: '53px',
        backgroundColor: '#006699',
        borderRadius: '3px',
        position: 'relative',
        border: '2px solid #004466',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '10px',
        fontWeight: 'bold'
      }}>
        <span>ARDUINO</span>
        <span style={{ fontSize: '8px', marginTop: '2px' }}>UNO</span>
        
        {/* USB connector */}
        <div style={{
          position: 'absolute',
          top: '-2px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '12px',
          height: '4px',
          backgroundColor: '#silver',
          border: '1px solid #333'
        }} />
        
        {/* Power jack */}
        <div style={{
          position: 'absolute',
          top: '5px',
          right: '-3px',
          width: '6px',
          height: '8px',
          backgroundColor: '#000',
          borderRadius: '2px'
        }} />
      </div>
    )
  },
  
  'wokwi-button': {
    name: 'Pushbutton',
    category: 'inputs',
    width: 25,
    height: 25,
    pins: {
      '1': { x: 5, y: 5, type: 'generic' },
      '2': { x: 20, y: 5, type: 'generic' },
      '3': { x: 5, y: 20, type: 'generic' },
      '4': { x: 20, y: 20, type: 'generic' }
    },
    defaultAttrs: { pressed: false },
    render: (attrs) => (
      <div className="component-button" style={{
        width: '25px',
        height: '25px',
        backgroundColor: '#f0f0f0',
        border: '2px solid #333',
        borderRadius: '3px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: '15px',
          height: '15px',
          backgroundColor: attrs.pressed ? '#ccc' : '#fff',
          border: '1px solid #666',
          borderRadius: '50%',
          boxShadow: attrs.pressed ? 'inset 0 2px 4px rgba(0,0,0,0.3)' : '0 2px 4px rgba(0,0,0,0.2)'
        }} />
      </div>
    )
  }
};

export const COMPONENT_CATEGORIES = {
  'basic': ['wokwi-led', 'wokwi-resistor'],
  'boards': ['wokwi-arduino-uno'],
  'inputs': ['wokwi-button']
};
