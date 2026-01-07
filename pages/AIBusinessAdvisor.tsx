import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import FeatureCard from '../components/FeatureCard';
import LoadingSpinner from '../components/LoadingSpinner';
import FeedbackButtons from '../components/FeedbackButtons'; // Import FeedbackButtons
import { startChatSession, sendChatMessage } from '../services/geminiService';
import { Chat } from '@google/genai';
import { Message } from '../types'; // Assuming Message interface is in types.ts

const AIBusinessAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialAdvisorMessage: Message = {
    id: 'initial-model',
    role: 'model',
    content: "Hi there! I'm your AI Business Advisor. How can I help you unlock your business potential today?",
    feedback: null,
  };

  const resetChat = useCallback(() => {
    setIsLoading(true); 
    setError(null);
    chatRef.current = startChatSession(); // Create a new chat session
    setMessages([initialAdvisorMessage]);
    setInput('');
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Initialize chat session only once when component mounts
    if (!chatRef.current) {
      resetChat(); // Use resetChat to initialize
    }
    return () => {
      chatRef.current = null;
    };
  }, [resetChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString() + '-user', role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    const modelMessageId = Date.now().toString() + '-model';
    setMessages((prev) => [...prev, { id: modelMessageId, role: 'model', content: '', isStreaming: true, feedback: null }]); // Initialize feedback for new model message

    try {
      let fullResponseContent = '';
      if (chatRef.current) {
        for await (const chunk of sendChatMessage(chatRef.current, input)) {
          fullResponseContent += chunk;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === modelMessageId ? { ...msg, content: fullResponseContent } : msg
            )
          );
        }
      }
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === modelMessageId ? { ...msg, isStreaming: false } : msg
        )
      );
    } catch (err) {
      setError((err as Error).message || 'An unknown error occurred.');
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === modelMessageId ? { ...msg, content: `Error: ${(err as Error).message}`, isStreaming: false } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  const handleFeedback = useCallback((messageId: string, type: 'liked' | 'disliked') => {
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === messageId
          ? { ...msg, feedback: msg.feedback === type ? null : type } // Toggle feedback
          : msg
      )
    );
    console.log(`Feedback for message ${messageId}: ${type}`);
    // In a real app, you would send this feedback to a backend API,
    // possibly along with the message content and other context.
  }, []);


  return (
    <FeatureCard title="AI Business Advisor">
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

      <div className="flex flex-col h-[70vh] max-h-[70vh] bg-card-bg rounded-lg shadow-inner overflow-hidden border border-gray-200">
        {/* Chat Header with Clear Button */}
        <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gradient-start to-gradient-end border-b border-gray-200">
          <h3 className="text-lg font-semibold text-text-primary">Conversation</h3>
          <button
            onClick={resetChat}
            disabled={isLoading}
            className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 border border-gray-400 text-text-secondary rounded-md text-sm hover:bg-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-gray-500 active:scale-95"
            aria-label="Clear chat history"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.5V6m0 3.75V19.5M4.5 9.75H19.5M17.25 15V9.75M17.25 15H9.75m0 0L6 21.75H3v-3.75Zm5.25-10.5L12 3m-4.5 0L6 3m6 0L9.75 3" />
            </svg>
            Clear Chat
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`p-3 rounded-lg max-w-[80%] shadow-sm ${
                  message.role === 'user' 
                    ? 'bg-primary-light text-text-primary' 
                    : 'bg-card-bg text-text-primary border border-gray-100'
                }`}
              >
                <div className="prose prose-sm max-w-none text-text-primary"> {/* Added prose class, ensure text color */}
                  {message.content.split('\n').map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                  {message.isStreaming && <span className="animate-pulse">_</span>}
                </div>
                {message.role === 'model' && !message.isStreaming && message.content.trim() !== '' && ( // Only show feedback if content exists
                  <FeedbackButtons 
                    onFeedback={(type) => handleFeedback(message.id, type)}
                    initialFeedback={message.feedback}
                    disabled={isLoading}
                  />
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Loading and Error */}
        {isLoading && <LoadingSpinner />}
        {error && (
          <div className="mt-4 p-3 bg-accent/20 text-accent border border-accent rounded-md" role="alert">
            <p className="font-medium">Error: {error}</p>
          </div>
        )}

        {/* Chat Input */}
        <form onSubmit={handleSubmit} className="flex p-4 bg-gradient-to-r from-gradient-start to-gradient-end border-t border-gray-200">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your business question..."
            className="flex-grow p-3 bg-card-bg border border-gray-300 rounded-l-md shadow-sm focus:ring-primary focus:border-primary text-text-primary placeholder-text-muted"
            disabled={isLoading}
            aria-label="Chat input"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-primary text-white font-semibold rounded-r-md hover:bg-primary-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl focus:outline-none focus:ring-4 focus:ring-primary active:scale-95 border-2 border-primary-dark"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
          >
            Send
          </button>
        </form>
      </div>
    </FeatureCard>
  );
};

export default AIBusinessAdvisor;