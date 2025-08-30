'use client';

import { useState } from 'react';

interface FinderFormProps {
  onSubmit: (data: { industry: string; stage: string; fundingNeed: number }) => void;
  isLoading?: boolean;
}

const industries = [
  'Technology',
  'Software',
  'SaaS',
  'Healthcare',
  'MedTech',
  'FinTech',
  'Clean Energy',
  'EdTech',
  'Manufacturing',
  'Retail',
  'Food & Beverage',
  'Services'
];

const stages = [
  'Pre-seed',
  'Seed',
  'Series A',
  'Series B',
  'Series C'
];

export default function FinderForm({ onSubmit, isLoading = false }: FinderFormProps) {
  const [formData, setFormData] = useState({
    industry: '',
    stage: '',
    fundingNeed: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fundingNeed = parseFloat(formData.fundingNeed);
    
    if (!formData.industry || !formData.stage || isNaN(fundingNeed) || fundingNeed <= 0) {
      alert('Please fill in all fields with valid values.');
      return;
    }

    onSubmit({
      industry: formData.industry,
      stage: formData.stage,
      fundingNeed
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Find Your Perfect Funding Match
        </h2>
        
        <div className="space-y-4">
          {/* Industry Dropdown */}
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-gray-800 mb-2">
              Industry *
            </label>
            <select
              id="industry"
              value={formData.industry}
              onChange={(e) => handleInputChange('industry', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select your industry</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          {/* Stage Dropdown */}
          <div>
            <label htmlFor="stage" className="block text-sm font-medium text-gray-800 mb-2">
              Funding Stage *
            </label>
            <select
              id="stage"
              value={formData.stage}
              onChange={(e) => handleInputChange('stage', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select your funding stage</option>
              {stages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          {/* Funding Need Input */}
          <div>
            <label htmlFor="fundingNeed" className="block text-sm font-medium text-gray-800 mb-2">
              Funding Need (USD) *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                id="fundingNeed"
                value={formData.fundingNeed}
                onChange={(e) => handleInputChange('fundingNeed', e.target.value)}
                placeholder="50000"
                min="1000"
                step="1000"
                className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <p className="mt-1 text-sm text-gray-600">
              Enter the amount of funding you're seeking
            </p>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 font-semibold text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Finding matches...
              </div>
            ) : (
              'Find Funding Matches'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
