import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import FeatureCard from '../components/FeatureCard';
import LoadingSpinner from '../components/LoadingSpinner';
import GroundingLinks from '../components/GroundingLinks';
import FeedbackButtons from '../components/FeedbackButtons'; // Import FeedbackButtons
import DownloadButton from '../components/DownloadButton'; // Import DownloadButton
import { marketResearch } from '../services/geminiService';
import { GroundingLink } from '../types';

const MarketResearch: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [links, setLinks] = useState<GroundingLink[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'liked' | 'disliked' | null>(null); // State for feedback

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please enter a market research query.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResponse('');
    setLinks([]);
    setFeedback(null); // Reset feedback on new submission

    try {
      const { text, links: generatedLinks } = await marketResearch(query);
      setResponse(text);
      setLinks(generatedLinks);
    } catch (err) {
      setError((err as Error).message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [query]);

  const handleFeedback = useCallback((type: 'liked' | 'disliked') => {
    setFeedback(prev => (prev === type ? null : type)); // Toggle feedback
    console.log(`Feedback for Market Research: ${type}`);
    // In a real app, you would send this feedback to a backend API
  }, []);

  return (
    <FeatureCard title="Market Research Assistant">
      {/* Back Button */}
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="marketQuery" className="block text-sm font-medium text-text-primary mb-1">
            What market research do you need? (e.g., 'latest trends in sustainable packaging', 'competitors in AI education'):
          </label>
          <textarea
            id="marketQuery"
            rows={4}
            className="w-full p-3 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary resize-y placeholder-text-muted"
            placeholder="Enter your market research query here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl focus:outline-none focus:ring-4 focus:ring-primary active:scale-95 border-2 border-primary-dark"
          disabled={isLoading}
        >
          {isLoading ? 'Researching...' : 'Perform Research'}
        </button>
      </form>

      {isLoading && <LoadingSpinner />}

      {error && (
        <div className="mt-4 p-3 bg-accent/20 text-accent border border-accent rounded-md" role="alert">
          <p className="font-medium">Error: {error}</p>
        </div>
      )}

      {response && (
        <div className="mt-6 p-4 bg-primary-light rounded-md shadow-inner border border-blue-200">
          <h3 className="text-xl font-semibold text-text-primary mb-3">Research Results:</h3>
          <div 
            className="prose prose-sm sm:prose-base max-w-none text-text-primary" // Added prose class
            dangerouslySetInnerHTML={{ __html: response }} // No need for replace(/\n/g, '<br />') with prose
          ></div>
          <GroundingLinks links={links} />
          <div className="flex flex-wrap gap-3 mt-4 justify-start"> {/* Flex container for buttons */}
            <FeedbackButtons onFeedback={handleFeedback} initialFeedback={feedback} disabled={isLoading} />
            <DownloadButton 
              content={response} 
              filename="founders-guru-market-research.md" 
              label="Download Research" 
              disabled={isLoading} 
            />
          </div>
        </div>
      )}
    </FeatureCard>
  );
};

export default MarketResearch;