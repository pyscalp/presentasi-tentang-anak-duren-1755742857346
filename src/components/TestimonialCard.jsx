import React from 'react';
import Card from './Card';
import { Star } from 'lucide-react';

/**
 * Testimonial Card component.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} props.role - The author's role/company.
 * @param {number} props.rating - Star rating (1-5).
 * @returns {JSX.Element}
 */
const TestimonialCard = ({ quote, author, role, rating }) => {
  return (
    <Card animate={true} className="flex flex-col justify-between p-6">
      <div>
        <div className="flex mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={20}
              fill={i < rating ? '#FFC107' : 'none'}
              stroke={i < rating ? '#FFC107' : '#E0E0E0'}
              className="text-secondary"
            />
          ))}
        </div>
        <p className="text-neutral italic mb-4 text-lg">"{quote}"</p>
      </div>
      <div>
        <p className="font-semibold text-primary">{author}</p>
        <p className="text-neutral-light text-sm">{role}</p>
      </div>
    </Card>
  );
};

export default TestimonialCard;