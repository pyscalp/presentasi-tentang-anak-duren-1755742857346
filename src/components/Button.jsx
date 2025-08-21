import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * Reusable Button component with variants and Framer Motion animations.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - Button style variant.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Button content.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {Function} [props.onClick] - Click handler.
 * @param {string} [props.type='button'] - Button type (e.g., 'submit', 'button').
 * @returns {JSX.Element}
 */
const Button = ({ variant = 'primary', className = '', children, disabled = false, onClick, type = 'button' }) => {
  const baseClasses = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-green-700 focus:ring-primary',
    secondary: 'bg-secondary text-neutral hover:bg-yellow-600 focus:ring-secondary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  return (
    <motion.button
      type={type}
      className={cn(baseClasses, variantClasses[variant], disabled ? 'opacity-50 cursor-not-allowed' : '', className)}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;