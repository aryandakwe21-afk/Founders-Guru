import React from 'react';

interface FeatureCardProps {
  title: string;
  children: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, children }) => {
  return (
    <div className="bg-card-bg p-6 rounded-lg shadow-xl mb-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-text-primary mb-4">{title}</h2>
      {children}
    </div>
  );
};

export default FeatureCard;