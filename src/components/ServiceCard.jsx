import React from 'react';
import Card from './Card';
import { motion } from 'framer-motion';

/**
 * Service Card component.
 * @param {object} props - Component props.
 * @param {React.ElementType} props.icon - Lucide React icon component.
 * @param {string} props.title - Service title.
 * @param {string} props.description - Service description.
 * @param {string} props.price - Service price/starting price.
 * @param {Array<string>} props.features - List of features.
 * @returns {JSX.Element}
 */
const ServiceCard = ({ icon: Icon, title, description, price, features }) => {
  return (
    <Card animate={true} className="flex flex-col items-center text-center p-6">
      <div className="p-4 bg-primary text-white rounded-full mb-4">
        <Icon size={48} />
      </div>
      <h3 className="text-2xl font-semibold text-neutral mb-2">{title}</h3>
      <p className="text-neutral-light mb-4 flex-grow">{description}</p>
      <div className="text-3xl font-bold text-secondary mb-4">{price}</div>
      <ul className="text-neutral-light text-left space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <motion.button
        className="mt-auto bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Pilih Paket
      </motion.button>
    </Card>
  );
};

export default ServiceCard;