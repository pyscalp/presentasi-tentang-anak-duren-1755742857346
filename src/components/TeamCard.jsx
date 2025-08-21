import React from 'react';
import Card from './Card';

/**
 * Team Member Card component.
 * @param {object} props - Component props.
 * @param {string} props.image - Path to team member image.
 * @param {string} props.name - Team member's name.
 * @param {string} props.role - Team member's role.
 * @param {string} props.description - Short description of the team member.
 * @returns {JSX.Element}
 */
const TeamCard = ({ image, name, role, description }) => {
  return (
    <Card animate={true} className="flex flex-col items-center text-center p-6">
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary shadow-md"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-neutral mb-1">{name}</h3>
      <p className="text-primary font-medium mb-3">{role}</p>
      <p className="text-neutral-light text-sm">{description}</p>
    </Card>
  );
};

export default TeamCard;