import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';

interface SettingsProps {
  // currentLanguage and onLanguageChange are no longer needed here
}

const Settings: React.FC<SettingsProps> = () => {
  return (
    <FeatureCard title="Settings">
      <Link 
        to="/" 
        className="inline-flex items-center px-4 py-2 rounded-md transition-colors duration-200 bg-white border border-gray-300 shadow-sm text-text-secondary hover:bg-gray-50 hover:border-gray-400 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card-bg mb-4" 
        aria-label="Back to Home"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Home
      </Link>

      <div className="space-y-6">
        {/* Placeholder for future settings */}
        <p className="text-text-muted">
          More settings options will be available here soon!
        </p>
        {/* Other settings can be added here in the future */}
      </div>
    </FeatureCard>
  );
};

export default Settings;