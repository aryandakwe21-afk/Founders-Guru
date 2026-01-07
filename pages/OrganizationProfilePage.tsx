import React, { useState, useCallback, useEffect } from 'react';
import FeatureCard from '../components/FeatureCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { OrganizationProfileData } from '../types';

interface OrganizationProfilePageProps {
  initialProfileData?: OrganizationProfileData; // Optional, for editing
  onSaveProfile: (profile: OrganizationProfileData) => void; // Renamed from onProfileComplete
  onBack: () => void; // Still `onBack`, but its behavior is determined by parent
}

// Updated legal forms to reflect Indian business organizations
const legalForms = [
  'Sole Proprietorship',
  'Partnership Firm',
  'Limited Liability Partnership (LLP)',
  'Private Limited Company (Pvt Ltd)',
  'One Person Company (OPC)',
  'Public Limited Company (Ltd)',
  'Hindu Undivided Family (HUF)',
  'Co-operative Society',
  'Trust / NGO',
  'Other'
];
const businessTypes = ['Product-based', 'Service-based', 'Hybrid'];
const operationModes = ['Online', 'Offline', 'Hybrid'];
const industries = [
  'Technology', 'Healthcare', 'Finance', 'Retail', 'Education', 'Food & Beverage',
  'Real Estate', 'Manufacturing', 'Automotive', 'Media & Entertainment',
  'Consulting', 'Marketing & Advertising', 'Agriculture', 'Energy', 'Logistics', 'Other'
];

const OrganizationProfilePage: React.FC<OrganizationProfilePageProps> = ({ initialProfileData, onSaveProfile, onBack }) => {
  const [orgName, setOrgName] = useState<string>('');
  const [industry, setIndustry] = useState<string>('');
  const [legalForm, setLegalForm] = useState<string>('');
  const [businessType, setBusinessType] = useState<string>('');
  const [modeOfOperation, setModeOfOperation] = useState<string>('');
  const [establishmentYear, setEstablishmentYear] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Effect to pre-fill form fields when initialProfileData is provided (for edit mode)
  useEffect(() => {
    if (initialProfileData) {
      setOrgName(initialProfileData.name);
      setIndustry(initialProfileData.industry);
      setLegalForm(initialProfileData.legalForm);
      setBusinessType(initialProfileData.businessType);
      setModeOfOperation(initialProfileData.modeOfOperation);
      setEstablishmentYear(initialProfileData.establishmentYear?.toString() || '');
      setDescription(initialProfileData.description);
    } else {
      // Clear form if not in edit mode (important if component re-mounts or initialData removed)
      setOrgName('');
      setIndustry('');
      setLegalForm('');
      setBusinessType('');
      setModeOfOperation('');
      setEstablishmentYear('');
      setDescription('');
    }
  }, [initialProfileData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!orgName.trim() || !industry.trim() || !legalForm.trim() || !businessType.trim() || !modeOfOperation.trim() || !establishmentYear.trim() || !description.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    const yearNum = parseInt(establishmentYear, 10);
    // Relaxed lower bound for establishment year, allowing very old companies (e.g., from 1500)
    // and up to 5 years into the future for planning.
    if (isNaN(yearNum) || yearNum < 1500 || yearNum > new Date().getFullYear() + 5) { 
      setError('Please enter a valid year of establishment (e.g., between 1500 and the current year + 5).');
      return;
    }

    setIsLoading(true);

    const profileData: OrganizationProfileData = {
      name: orgName,
      industry,
      legalForm,
      businessType,
      modeOfOperation,
      establishmentYear: yearNum,
      description,
    };

    try {
      // Simulate API call to save organization profile
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Organization profile saved:', profileData);
      onSaveProfile(profileData); // Call the updated prop
    } catch (err) {
      setError((err as Error).message || 'Failed to save organization profile.');
    } finally {
      setIsLoading(false);
    }
  }, [orgName, industry, legalForm, businessType, modeOfOperation, establishmentYear, description, onSaveProfile]);

  const pageTitle = initialProfileData ? "Edit Your Organization Profile" : "Create Your Organization Profile";
  const submitButtonText = initialProfileData ? "Update Profile" : "Save Profile";
  const backButtonText = initialProfileData ? "Cancel Edit" : "Back to Language Selection";


  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-80px)] p-4">
      <FeatureCard title={pageTitle}>
        {/* Back Button */}
        <button 
          onClick={onBack} 
          className="inline-flex items-center px-4 py-2 rounded-md transition-colors duration-200 bg-white border border-gray-300 shadow-sm text-text-secondary hover:bg-gray-50 hover:border-gray-400 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card-bg mb-4" 
          aria-label={backButtonText}
          disabled={isLoading}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          {backButtonText}
        </button>

        <p className="text-text-secondary mb-6">Please provide some details about your organization to get started.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Organization Name */}
          <div>
            <label htmlFor="orgName" className="block text-sm font-medium text-text-primary mb-1">Organization Name:</label>
            <input
              type="text"
              id="orgName"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary placeholder-text-muted"
              placeholder="e.g., Innovate Solutions Pvt. Ltd."
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          {/* Industry */}
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-text-primary mb-1">Industry:</label>
            <select
              id="industry"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              disabled={isLoading}
              required
            >
              <option value="">Select Industry</option>
              {industries.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Legal Form */}
          <div>
            <label htmlFor="legalForm" className="block text-sm font-medium text-text-primary mb-1">Legal Form:</label>
            <select
              id="legalForm"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
              value={legalForm}
              onChange={(e) => setLegalForm(e.target.value)}
              disabled={isLoading}
              required
            >
              <option value="">Select Legal Form</option>
              {legalForms.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Business Type */}
          <div>
            <label htmlFor="businessType" className="block text-sm font-medium text-text-primary mb-1">Business Type:</label>
            <select
              id="businessType"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              disabled={isLoading}
              required
            >
              <option value="">Select Business Type</option>
              {businessTypes.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Mode of Operation */}
          <div>
            <label htmlFor="modeOfOperation" className="block text-sm font-medium text-text-primary mb-1">Mode of Operation:</label>
            <select
              id="modeOfOperation"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary"
              value={modeOfOperation}
              onChange={(e) => setModeOfOperation(e.target.value)}
              disabled={isLoading}
              required
            >
              <option value="">Select Mode of Operation</option>
              {operationModes.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Year of Establishment */}
          <div>
            <label htmlFor="establishmentYear" className="block text-sm font-medium text-text-primary mb-1">Year of Establishment:</label>
            <input
              type="number"
              id="establishmentYear"
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary placeholder-text-muted"
              placeholder="e.g., 2023"
              value={establishmentYear}
              onChange={(e) => setEstablishmentYear(e.target.value)}
              disabled={isLoading}
              // Removed min="1800" to allow more historical years
              max={new Date().getFullYear() + 5} // Allow a bit into the future for planning
              required
            />
          </div>

          {/* Short Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text-primary mb-1">Short Description:</label>
            <textarea
              id="description"
              rows={4}
              className="w-full p-3 bg-card-bg border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-text-primary resize-y placeholder-text-muted"
              placeholder="Briefly describe what your organization does..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
              required
            ></textarea>
          </div>

          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="mt-4 p-3 bg-accent/20 text-accent border border-accent rounded-md" role="alert">
              <p className="font-medium">Error: {error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-md hover:from-primary-dark hover:to-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-card-bg focus:ring-primary active:scale-95 border-2 border-primary-dark"
            disabled={isLoading}
            aria-label={submitButtonText}
          >
            {isLoading ? 'Saving Profile...' : submitButtonText}
          </button>
        </form>
      </FeatureCard>
    </div>
  );
};

export default OrganizationProfilePage;