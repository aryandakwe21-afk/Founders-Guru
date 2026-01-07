import React, { useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';

interface LoginPageProps {
  onLoginSuccess: (userName: string) => void;
}

// Google Logo SVG (simplified for direct inclusion)
const GoogleLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.476 12.016c0-.62-.054-1.218-.16-1.791H12.23v3.388h5.684a4.032 4.032 0 01-1.758 2.637v2.203h2.836c1.658-1.529 2.617-3.791 2.617-6.437z" fill="#4285F4"/>
    <path d="M12.23 22.002c2.724 0 5.01-0.898 6.68-2.433l-2.836-2.203c-0.783.525-1.79.833-2.91.833-2.112 0-3.903-1.427-4.542-3.32H4.851v2.277c1.321 2.607 4.024 4.419 7.379 4.419z" fill="#34A853"/>
    <path d="M7.688 14.545c-0.187-0.525-0.29-1.096-0.29-1.71c0-0.613 0.103-1.185 0.29-1.71V9.215H4.851C4.306 10.334 4 11.603 4 12.835c0 1.232 0.306 2.501 0.851 3.621l2.837-2.203z" fill="#FBBC04"/>
    <path d="M12.23 7.68c1.474 0 2.793 0.505 3.834 1.493l2.502-2.45C16.94 4.793 14.805 4 12.23 4c-3.355 0-6.058 1.812-7.379 4.419l2.837 2.203c0.639-1.893 2.43-3.32 4.542-3.32z" fill="#EA4335"/>
  </svg>
);


const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    // Simulate a network request for Google Login
    setTimeout(() => {
      onLoginSuccess("Pranav Godbole"); // Simulate passing the user's name
      setIsLoading(false);
    }, 1500); // Simulate 1.5 seconds login process
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="bg-card-bg p-8 md:p-12 rounded-xl shadow-xl border border-gray-100 max-w-md w-full text-center">
        <h1 className="text-4xl font-extrabold text-text-primary mb-6">Welcome to Founders Guru!</h1>
        <p className="text-text-secondary text-lg mb-8">Unlock Your Business Potential with AI</p>

        <button
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-md shadow-2xl text-lg font-semibold hover:from-primary-dark hover:to-primary focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-card-bg focus:ring-primary transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 border-4 border-white"
          aria-label="Login with Google"
        >
          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <GoogleLogo className="w-6 h-6 mr-3" />
              Login with Google
            </>
          )}
        </button>
      </div>

      <footer className="mt-8 text-text-muted text-sm">
        <p>&copy; {new Date().getFullYear()} Founders Guru. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LoginPage;