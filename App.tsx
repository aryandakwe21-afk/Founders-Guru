import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import IdeaGenerator from './pages/IdeaGenerator';
import MarketResearch from './pages/MarketResearch';
import PitchDeckAssistant from './pages/PitchDeckAssistant';
import AIBusinessAdvisor from './pages/AIBusinessAdvisor';
import BusinessPlanMaker from './pages/BusinessPlanMaker';
import Settings from './pages/Settings';
import OrganizationProfilePage from './pages/OrganizationProfilePage';
import LanguageSelectionPage from './pages/LanguageSelectionPage';
import LoginPage from './pages/LoginPage';
import NavCard from './components/NavCard';
import { Feature, OrganizationProfileData } from './types';

// Placeholder Icons (use actual SVG icons in a real app)
const SmileyIcon: React.FC<{ className?: string }> = ({ className = '' }) => <span className={`text-3xl ${className}`}>😀</span>;
const BulbIcon: React.FC<{ className?: string }> = ({ className = '' }) => <span className={`text-3xl ${className}`}>💡</span>;
const MagnifyingGlassIcon: React.FC<{ className?: string }> = ({ className = '' }) => <span className={`text-3xl ${className}`}>🔎</span>;
const PresentationIcon: React.FC<{ className?: string }> = ({ className = '' }) => <span className={`text-3xl ${className}`}>📊</span>;
const FileTextIcon: React.FC<{ className?: string }> = ({ className = '' }) => <span className={`text-3xl ${className}`}>📄</span>;
const PowerIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1 0 12.728 0M12 2.5v9" />
  </svg>
);
// Cog Icon for Settings
const CogIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.75c.06-.34.33-.62.67-.704 1.2-.32 2.47-.32 3.67 0 .34.084.61.364.67.704M15 13.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4.5 7.75l.169.59c.074.26.136.52.193.78l.019.294v.005c.036.54.103 1.08.199 1.616l.135.61.026.113c.04.17.078.336.115.5.074.34.116.68.147 1.02l.024.18c.026.2.052.396.077.592c.002 0 .003.001.006.002l-.004.024c-.006.05.012.1.017.152a.229.229 0 01-.03.228.25.25 0 01-.22.083.275.275 0 01-.082-.016l-.078-.027a.128.128 0 00-.087-.013c-.22-.05-.44-.1-.66-.145c-.092-.019-.184-.035-.275-.05l-.014-.002a.274.274 0 01-.252-.224c-.004-.017-.008-.035-.011-.052-.02-.1-.035-.2-.05-.3l-.042-.236c-.026-.142-.045-.286-.062-.43-.016-.143-.028-.288-.04-.43-.022-.26-.03-.52-.034-.78l-.001-.005a.25.25 0 01-.002-.027c-.002-.03-.002-.06-.002-.09c0-.022-.001-.043-.001-.064a.275.275 0 01-.002-.054c-.002-.03-.002-.06-.002-.09c0-.02-.001-.04-.001-.06c0-.022-.001-.044-.001-.066a.25.25 0 01-.002-.055c-.002-.03-.002-.06-.002-.09c0-.022-.001-.043-.001-.064c0-.02-.001-.04-.001-.06c0-.02-.001-.04-.001-.06C4.5 7.75 4.5 7.75 4.5 7.75ZM19.5 7.75l-.169.59c-.074.26-.136.52-.193.78l-.019.294v.005c-.036.54-.103 1.08-.199 1.616l-.135.61-.026.113c-.04.17-.078.336-.115.5-.074.34-.116.68-.147 1.02l.024.18c-.026.2.052.396.077.592c-.002 0-.003.001-.006.002l-.004.024c-.006.05-.012.1-.017.152a.229.229 0 00.03.228.25.25 0 00.22.083.275.275 0 00.082-.016l.078-.027a.128.128 0 00.087-.013c.22-.05.44-.1.66-.145c.092-.019.184-.035.275-.05l-.014-.002a.274.274 0 00.252-.224c.004-.017-.008-.035-.011-.052.02-.1.035-.2.05-.3l-.042-.236c-.026-.142-.045-.286-.062-.43.016-.143-.028-.288-.04-.43-.022-.26.03-.52.034-.78l-.001-.005a.25.25 0 01-.002-.027c-.002-.03-.002-.06-.002-.09c0-.022-.001-.043-.001-.064a.275.275 0 01-.002-.054c-.002-.03-.002-.06-.002-.09c0-.02-.001-.04-.001-.06c0-.022-.001-.044-.001-.066a.25.25 0 01-.002-.055c-.002-.03-.002-.06-.002-.09c0-.022-.001-.043-.001-.064c0-.02-.001-.04-.001-.06c0-.02-.001-.04-.001-.06C19.5 7.75 19.5 7.75 19.5 7.75Z" />
  </svg>
);

// Array of inspirational quotes
const inspirationalQuotes = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    source: "Stanford Commencement Speech",
  },
  {
    quote: "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work.",
    author: "Steve Jobs",
    source: "Stanford Commencement Speech",
  },
  {
    quote: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
    source: "Long Walk to Freedom",
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    source: "My Day: The Autobiography of Eleanor Roosevelt",
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    source: "Speech to the House of Commons",
  },
  {
    quote: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
    source: "Interview with Fortune Magazine",
  },
  {
    quote: "Don't be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller",
    source: "Random Reminiscences of Men and Events",
  },
  {
    quote: "If you want to build a ship, don't drum up the men to gather wood, divide the work, and give orders. Instead, teach them to yearn for the vast and endless sea.",
    author: "Antoine de Saint-Exupéry",
    source: "Citadelle (The Wisdom of the Sands)",
  },
];


// AppLayout component to encapsulate the main application content once logged in
const AppLayout: React.FC<{
  onLogout: () => void;
  organizationProfile: OrganizationProfileData | null;
  userName: string | null; // NEW prop for user's name
  onSaveProfile: (profile: OrganizationProfileData) => void; // Pass down for edit route
}> = ({ onLogout, organizationProfile, userName, onSaveProfile }) => {
  const location = useLocation();
  const navigate = useNavigate(); // For programmatic navigation within AppLayout
  const isHomePage = location.pathname === '/';
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prevIndex) =>
        (prevIndex + 1) % inspirationalQuotes.length
      );
    }, 10000); // Change quote every 10 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  const currentQuote = inspirationalQuotes[currentQuoteIndex];

  // Determine the name to display in the header
  const displayGreetingName = organizationProfile?.name || userName || 'User';

  return (
    <div className="flex flex-col min-h-screen text-text-primary">
      {/* Conditional Header */}
      {isHomePage ? (
        <header className="relative bg-gradient-to-r from-header-bg-start to-header-bg-end text-white p-6 rounded-b-3xl shadow-2xl mx-auto w-full max-w-4xl -mt-4 z-10">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-4xl font-extrabold tracking-tight">Hi, {displayGreetingName}</h1> {/* Dynamic name here */}
            <button className="text-white hover:text-gray-300 transition-colors" aria-label="Logout" onClick={onLogout}>
              <PowerIcon className="w-8 h-8" />
            </button>
          </div>
          <p className="text-xl text-gray-100 font-light mb-2">Unlock Your Business Potential</p>
          <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-gradient-start to-transparent"></div>
        </header>
      ) : (
        <header className="bg-gradient-to-r from-gradient-start to-gradient-end text-text-primary p-4 shadow-xl sticky top-0 z-10 border-b border-gray-100">
          <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
            {/* Group Founders Guru title and the greeting */}
            <div className="flex items-center mb-2 sm:mb-0">
              <Link to="/" className="text-3xl font-extrabold text-primary hover:text-primary-dark transition-colors" aria-label="Go to Home">
                Founders Guru
              </Link>
              <span className="ml-4 text-xl font-medium text-text-secondary hidden sm:inline">Hi, {displayGreetingName}</span> {/* Added greeting, hidden on small screens */}
            </div>
            <nav className="mt-2 sm:mt-0">
              <ul className="flex flex-wrap justify-center sm:justify-start space-x-4 md:space-x-6">
                <li>
                  <Link
                    to={`/${Feature.IDEA_GENERATOR}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to Idea Generator"
                  >
                    Idea Generator
                  </Link>
                </li>
                <li>
                  <Link
                    to={`/${Feature.MARKET_RESEARCH}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to Market Research"
                  >
                    Market Research
                  </Link>
                </li>
                <li>
                  <Link
                    to={`/${Feature.PITCH_DECK_ASSISTANT}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to Pitch Deck Assistant"
                  >
                    Pitch Deck
                  </Link>
                </li>
                <li>
                  <Link
                    to={`/${Feature.AI_BUSINESS_ADVISOR}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to AI Business Advisor"
                  >
                    AI Advisor
                  </Link>
                </li>
                <li>
                  <Link
                    to={`/${Feature.BUSINESS_PLAN_MAKER}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to Business Plan Maker"
                  >
                    Business Plan
                  </Link>
                </li>
                {/* Settings in main nav too */}
                <li>
                  <Link
                    to={`/${Feature.SETTINGS}`}
                    className="text-text-primary hover:text-primary transition-colors duration-200 text-base font-medium"
                    aria-label="Navigate to Settings"
                  >
                    Settings
                  </Link>
                </li>
              </ul>
            </nav>
            {/* Logout button for non-homepage header */}
            <button className="hidden sm:block text-text-primary hover:text-primary transition-colors ml-4" aria-label="Logout" onClick={onLogout}>
              <PowerIcon className="w-6 h-6" />
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto p-4 md:p-8 max-w-4xl">
        <Routes>
          <Route path="/" element={
            <div className="text-center py-8">
              <h2 className="text-4xl font-bold text-text-primary mb-8 sr-only">Founders Guru Features</h2> {/* SR-only for accessibility, as main welcome is in header */}

              {/* Display Organization Profile Details */}
              {isHomePage && organizationProfile && (
                <div className="mb-12 p-6 bg-card-bg rounded-xl shadow-xl mx-auto border border-gray-100 text-left">
                  <h3 className="text-2xl font-bold text-text-primary mb-4">Your Organization Profile</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-text-primary">
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Organization Name:</p>
                      <p className="font-semibold text-lg">{organizationProfile.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Industry:</p>
                      <p className="font-semibold text-lg">{organizationProfile.industry}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Legal Form:</p>
                      <p className="font-semibold text-lg">{organizationProfile.legalForm}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Business Type:</p>
                      <p className="font-semibold text-lg">{organizationProfile.businessType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Mode of Operation:</p>
                      <p className="font-semibold text-lg">{organizationProfile.modeOfOperation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-medium mb-1">Established:</p>
                      <p className="font-semibold text-lg">{organizationProfile.establishmentYear}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-text-secondary font-medium mb-1">Description:</p>
                      <p className="text-text-primary leading-relaxed">{organizationProfile.description}</p>
                    </div>
                    {/* NEW: Edit Profile Button */}
                    <div className="md:col-span-2 mt-4 text-right">
                      <Link
                        to="/organization-profile-edit"
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-md hover:from-primary-dark hover:to-primary transition-colors duration-200 shadow-2xl focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-card-bg focus:ring-primary active:scale-95 border-2 border-primary-dark"
                        aria-label="Edit Organization Profile"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v4.5m-6.75-4.5h.008v.008H12V14.25zm-2.25 4.5v-4.5m-3.75 0V7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Edit Profile
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
                <NavCard
                  to={`/${Feature.AI_BUSINESS_ADVISOR}`}
                  icon={<SmileyIcon />}
                  iconBgColor="bg-icon-advisor-bg"
                  title="AI Business Advisor"
                  description="Get instant answers, strategies, and growth tips for your business."
                  ariaLabel="Go to AI Business Advisor"
                />
                <NavCard
                  to={`/${Feature.BUSINESS_PLAN_MAKER}`}
                  icon={<FileTextIcon />}
                  iconBgColor="bg-icon-plan-bg"
                  title="Business Plan Maker"
                  description="Create and download your comprehensive business plan."
                  ariaLabel="Go to Business Plan Maker"
                />
                 <NavCard
                  to={`/${Feature.IDEA_GENERATOR}`}
                  icon={<BulbIcon />}
                  iconBgColor="bg-icon-idea-bg"
                  title="Idea Generator"
                  description="Spark new business concepts."
                  ariaLabel="Go to Idea Generator"
                />
                 <NavCard
                  to={`/${Feature.MARKET_RESEARCH}`}
                  icon={<MagnifyingGlassIcon />}
                  iconBgColor="bg-icon-market-bg"
                  title="Market Research Assistant"
                  description="Understand your industry and competitors."
                  ariaLabel="Go to Market Research Assistant"
                />
                 <NavCard
                  to={`/${Feature.PITCH_DECK_ASSISTANT}`}
                  icon={<PresentationIcon />}
                  iconBgColor="bg-icon-pitch-bg"
                  title="Pitch Deck Assistant"
                  description="Craft compelling pitch deck content."
                  ariaLabel="Go to Pitch Deck Assistant"
                />
                {/* Settings - links to a dedicated page */}
                <NavCard
                  to={`/${Feature.SETTINGS}`}
                  icon={<CogIcon />}
                  iconBgColor="bg-icon-settings-bg"
                  title="Settings"
                  description="Customize your app preferences."
                  ariaLabel="Go to Settings"
                />
              </div>

              {/* Innovation Quote */}
              <div className="mt-12 p-6 bg-card-bg rounded-xl shadow-xl max-w-xl mx-auto border border-gray-100">
                <p className="text-xl italic font-medium text-text-primary">
                  "{currentQuote.quote}"
                </p>
                <p className="text-sm text-text-muted mt-2">
                  — {currentQuote.author}, from "{currentQuote.source}"
                </p>
              </div>
            </div>
          } />
          <Route path={`/${Feature.IDEA_GENERATOR}`} element={<IdeaGenerator />} />
          <Route path={`/${Feature.MARKET_RESEARCH}`} element={<MarketResearch />} />
          <Route path={`/${Feature.PITCH_DECK_ASSISTANT}`} element={<PitchDeckAssistant />} />
          <Route path={`/${Feature.AI_BUSINESS_ADVISOR}`} element={<AIBusinessAdvisor />} />
          <Route path={`/${Feature.BUSINESS_PLAN_MAKER}`} element={<BusinessPlanMaker />} />
          {/* Settings no longer takes language props as language selection is an onboarding step */}
          <Route path={`/${Feature.SETTINGS}`} element={<Settings />} />

          {/* NEW: Route for editing organization profile */}
          <Route path="/organization-profile-edit" element={
            <OrganizationProfilePage
              initialProfileData={organizationProfile || undefined} // Pass existing data
              onSaveProfile={onSaveProfile} // Use the unified handler
              onBack={() => navigate('/')} // Back to home on cancel edit
            />
          } />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-card-bg text-text-muted p-4 text-center text-sm shadow-inner mt-auto border-t border-gray-100">
        <p>&copy; {new Date().getFullYear()} Founders Guru. All rights reserved.</p>
        <p className="mt-1">Powered by Google Gemini API.</p>
      </footer>
    </div>
  );
};

// Main App component to handle authentication and routing
const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(false); // New: Tracks if language is selected
  const [hasOrganizationProfile, setHasOrganizationProfile] = useState(false);
  const [organizationProfile, setOrganizationProfile] = useState<OrganizationProfileData | null>(null); // New: Stores profile data
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [userName, setUserName] = useState<string | null>(null); // NEW: Stores the logged-in user's name
  const navigate = useNavigate(); // Initialize useNavigate hook

  const handleLoginSuccess = (name: string) => { // Accept name from LoginPage
    setIsLoggedIn(true);
    setUserName(name); // Set the user's name
    // Reset onboarding flags on new login for demo purposes.
    // In a real app, these would be loaded from user preferences/backend.
    setHasSelectedLanguage(false);
    setHasOrganizationProfile(false);
    setOrganizationProfile(null);
    navigate('/'); // Navigate to home after login success
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName(null); // Clear user's name on logout
    setHasSelectedLanguage(false);
    setHasOrganizationProfile(false);
    setOrganizationProfile(null);
    navigate('/login'); // Redirect to login on logout
  };

  const handleLanguageSelectionComplete = (lang: string) => {
    setCurrentLanguage(lang);
    setHasSelectedLanguage(true);
    console.log(`Language selected: ${lang}. Proceeding to organization profile.`);
    navigate('/organization-profile-setup'); // Redirect to initial profile setup
  };

  const handleBackToLogin = () => {
    setIsLoggedIn(false);
    setUserName(null); // Clear user's name if going back to login
    console.log('Navigating back to login from language selection.');
    navigate('/login'); // Explicitly navigate to login
  };

  const handleBackToLanguageSelection = () => {
    setHasSelectedLanguage(false);
    console.log('Navigating back to language selection.');
    navigate('/language-selection'); // Explicitly navigate back
  };

  const handleSaveOrganizationProfile = (profile: OrganizationProfileData) => {
    console.log('Organization profile saved/updated:', profile);
    setOrganizationProfile(profile); // Save the profile data
    setHasOrganizationProfile(true); // Mark profile as existing
    navigate('/'); // Redirect to homepage after saving/updating
  };

  // Conditional rendering based on onboarding state
  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  if (!hasSelectedLanguage) {
    return (
      <LanguageSelectionPage
        currentLanguage={currentLanguage}
        onLanguageSelectionComplete={handleLanguageSelectionComplete}
        onBack={handleBackToLogin}
      />
    );
  }

  if (!hasOrganizationProfile) {
    return (
      <OrganizationProfilePage
        onSaveProfile={handleSaveOrganizationProfile}
        onBack={handleBackToLanguageSelection}
      />
    );
  }

  // If logged in, language selected, and profile exists, render the main app layout
  return (
    <AppLayout
      onLogout={handleLogout}
      organizationProfile={organizationProfile}
      userName={userName} // Pass the user's name
      onSaveProfile={handleSaveOrganizationProfile} // Pass down for the edit route
    />
  );
};

// Top-level wrapper to ensure useNavigate works within Router context
const RootApp: React.FC = () => (
  <Router>
    <App />
  </Router>
);

export default RootApp;