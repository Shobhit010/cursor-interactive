
import React from 'react';
import { useCursor } from '../App';
import { InteractiveProps } from '../types';

const Interactive: React.FC<InteractiveProps> = ({ 
  children, 
  cursorType = 'pointer', 
  label = '', 
  className = '', 
  onClick 
}) => {
  const { setType } = useCursor();

  return (
    <div 
      className={`cursor-none ${className}`}
      onMouseEnter={() => setType(cursorType, label)}
      onMouseLeave={() => setType('default')}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Interactive;
