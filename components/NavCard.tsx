import React from 'react';
import { Link } from 'react-router-dom';

interface NavCardProps {
  to: string;
  // Fix: Specify that the icon is a ReactElement that accepts a className prop.
  icon: React.ReactElement<{ className?: string }>;
  title: string;
  description: string;
  ariaLabel: string;
  iconBgColor?: string; // Optional: background color for the icon circle
  iconColor?: string; // Optional: color for the icon itself
}

const NavCard: React.FC<NavCardProps> = ({ to, icon, title, description, ariaLabel, iconBgColor, iconColor = 'text-white' }) => {
  return (
    <Link 
      to={to} 
      className="flex items-center bg-card-bg p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-100"
      aria-label={ariaLabel}
    >
      <div className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center ${iconBgColor || 'bg-gray-400'}`}> {/* Default fallback if no iconBgColor provided */}
        {React.cloneElement(icon, { className: `w-8 h-8 ${iconColor}` })}
      </div>
      <div className="ml-4 flex-grow">
        <h3 className="text-xl font-semibold text-text-primary mb-1">{title}</h3>
        <p className="text-text-secondary text-sm">{description}</p>
      </div>
    </Link>
  );
};

export default NavCard;