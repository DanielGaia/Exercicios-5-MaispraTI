import React from 'react';
import '../index.css';

const Button = ({ children, variant = 'solid', ...props }) => (
  <button className={`button ${variant}`} {...props}>
    {children}
  </button>
);

export default Button;