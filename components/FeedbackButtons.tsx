import React from 'react';

interface FeedbackButtonsProps {
  onFeedback: (type: 'liked' | 'disliked') => void;
  initialFeedback?: 'liked' | 'disliked' | null;
  disabled?: boolean;
}

const FeedbackButtons: React.FC<FeedbackButtonsProps> = ({ onFeedback, initialFeedback = null, disabled = false }) => {
  const handleButtonClick = (type: 'liked' | 'disliked') => {
    // If the same button is clicked, it means deselect. Otherwise, select the new one.
    if (initialFeedback === type) {
      // For this example, allow toggling off
      onFeedback(null as any); // Type assertion as 'null' is not directly 'liked' | 'disliked'
    } else {
      onFeedback(type);
    }
  };

  return (
    <div className="flex space-x-2 items-center mt-3">
      <button
        onClick={() => handleButtonClick('liked')}
        disabled={disabled}
        className={`p-2 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card-bg shadow-md
          ${initialFeedback === 'liked' ? 'bg-primary text-white ring-primary border-2 border-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-400'}
          disabled:opacity-50 disabled:cursor-not-allowed`}
        aria-label="Give positive feedback"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.844-1.425 2.094-2.535 3.552-3.375s3.328-1.2 5-.125c1.171.697 1.95 1.77 2.488 2.955l.81 1.967-.393.197a10.025 10.025 0 01-4.705 1.488L13 14.5l-2.706 1.764L11.534 17.5a1 1 0 00.916.51h.008a.997.997 0 00.906-.628l.192-.48a.75.75 0 01.696-.45l1.638-.118a.75.75 0 01.767.575l.192.482a.997.997 0 00.906.628h.008a1 1 0 00.916-.51l1.248-2.093M11.5 19.5h1M6.633 4.5l-.558.423a2 2 0 00-.73 1.29l-.26 1.3M11.5 9h-1" />
        </svg>
      </button>
      <button
        onClick={() => handleButtonClick('disliked')}
        disabled={disabled}
        className={`p-2 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card-bg shadow-md
          ${initialFeedback === 'disliked' ? 'bg-accent text-white ring-accent border-2 border-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-400'}
          disabled:opacity-50 disabled:cursor-not-allowed`}
        aria-label="Give negative feedback"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.757 13.5H3.75a1.5 1.5 0 01-1.5-1.5V10.5m10.707 3.5H17.25a1.5 1.5 0 001.5-1.5V10.5m-1.5 3.5V10.5m0 0V7.5m0 0V6.341c0-.537.185-1.051.517-1.49l1.262-1.731a1.5 1.5 0 00-.12-2.104A1.5 1.5 0 0014.25 2.25H5.781a1.5 1.5 0 00-1.077.341c-.244.22-.4.532-.47.854L3.064 7.5l-2.52 1.492a.5.5 0 00-.236.425v2.857A2.25 2.25 0 004.5 14.5H7.757m9.75 0V19.5M10.5 19.5V14.5M12 14.5v-3M9 14.5v-3" />
        </svg>
      </button>
    </div>
  );
};

export default FeedbackButtons;