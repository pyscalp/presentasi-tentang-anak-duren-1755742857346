import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - Card content.
 * @param {boolean} [props.animate=false] - Whether to apply Framer Motion fade-in animation.
 * @returns {JSX.Element}
 */
const Card = ({ className = '', children, animate = false }) => {
  const baseClasses = 'bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300';

  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: 'easeOut' },
      }
    : {};

  return (
    <motion.div className={cn(baseClasses, className)} {...animationProps}>
      {children}
    </motion.div>
  );
};

export default Card;