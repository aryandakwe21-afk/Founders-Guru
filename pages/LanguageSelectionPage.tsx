import React, { useState } from 'react';
import FeatureCard from '../components/FeatureCard';

interface LanguageSelectionPageProps {
  currentLanguage: string;
  onLanguageSelectionComplete: (lang: string) => void;
  onBack: () => void; // New prop for back navigation
}

const LanguageSelectionPage: React.FC<LanguageSelectionPageProps> = ({ currentLanguage, onLanguageSelectionComplete, onBack }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedLanguage(e.target.value);
  };

  const handleContinue = () => {
    onLanguageSelectionComplete(selectedLanguage);
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-80px)] p-4">
      <FeatureCard title="Select Your Language">
        {/* Back Button */}
        <button 
          onClick={onBack} 
          className="inline-flex items-center px-4 py-2 rounded-md transition-colors duration-200 bg-white border border-gray-300 shadow-sm text-text-secondary hover:bg-gray-50 hover:border-gray-400 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card-bg mb-4" 
          aria-label="Back to Login Page"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Login
        </button>

        <p className="text-text-secondary mb-6">Please choose your preferred language to continue.</p>

        <div className="space-y-4">
          <div className="flex flex-col space-y-3">
            <label className="inline-flex items-center text-text-primary cursor-pointer">
              <input
                type="radio"
                className="form-radio text-primary h-5 w-5 border-gray-300 focus:ring-primary focus:ring-offset-0"
                name="language"
                value="en"
                checked={selectedLanguage === 'en'}
                onChange={handleLanguageChange}
                aria-label="Select English language"
              />
              <span className="ml-2 text-lg">English</span>
            </label>
            <label className="inline-flex items-center text-text-primary cursor-pointer">
              <input
                type="radio"
                className="form-radio text-primary h-5 w-5 border-gray-300 focus:ring-primary focus:ring-offset-0"
                name="language"
                value="mr"
                checked={selectedLanguage === 'mr'}
                onChange={handleLanguageChange}
                aria-label="Select Marathi language"
              />
              <span className="ml-2 text-lg">मराठी</span>
            </label>
            <label className="inline-flex items-center text-text-primary cursor-pointer">
              <input
                type="radio"
                className="form-radio text-primary h-5 w-5 border-gray-300 focus:ring-primary focus:ring-offset-0"
                name="language"
                value="hi"
                checked={selectedLanguage === 'hi'}
                onChange={handleLanguageChange}
                aria-label="Select Hindi language"
              />
              <span className="ml-2 text-lg">हिन्दी</span>
            </label>
          </div>
          <p className="text-sm text-text-muted mt-2">
            (Note: Actual content translation is not yet implemented, but this sets your preference.)
          </p>
        </div>

        <button
          onClick={handleContinue}
          className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-md shadow-xl focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-card-bg focus:ring-primary transition-all duration-300 ease-in-out active:scale-95 hover:from-primary-dark hover:to-primary border-2 border-primary-dark"
          aria-label="Continue with selected language"
        >
          Continue
        </button>
      </FeatureCard>
    </div>
  );
};

export default LanguageSelectionPage;