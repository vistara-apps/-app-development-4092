import React, { useState } from 'react';
import { Calendar, Download, Share2, ArrowLeft } from 'lucide-react';
import ContentCard from './ContentCard.jsx';
import Button from './Button.jsx';
import { useAppStore } from '../store/AppStore.js';
import { Platform } from '../types.js';

const ResultsGrid = () => {
  const { derivatives, setCurrentStep } = useAppStore();
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  const filteredDerivatives = selectedPlatform === 'all' 
    ? derivatives 
    : derivatives.filter(d => d.platform === selectedPlatform);

  const platformCounts = {
    [Platform.TWITTER]: derivatives.filter(d => d.platform === Platform.TWITTER).length,
    [Platform.TIKTOK]: derivatives.filter(d => d.platform === Platform.TIKTOK).length,
    [Platform.LINKEDIN]: derivatives.filter(d => d.platform === Platform.LINKEDIN).length,
    [Platform.INSTAGRAM]: derivatives.filter(d => d.platform === Platform.INSTAGRAM).length,
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentStep('input')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft size={16} />
              <span>New Content</span>
            </Button>
          </div>
          <h2 className="text-3xl font-bold text-text">
            Your content is ready! 🚀
          </h2>
          <p className="text-textMuted mt-1">
            {derivatives.length} platform-optimized posts generated
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="secondary" className="flex items-center space-x-2">
            <Download size={16} />
            <span>Export All</span>
          </Button>
          <Button variant="secondary" className="flex items-center space-x-2">
            <Calendar size={16} />
            <span>Schedule All</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Share2 size={16} />
            <span>Publish Now</span>
          </Button>
        </div>
      </div>

      {/* Platform filter */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        <button
          onClick={() => setSelectedPlatform('all')}
          className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedPlatform === 'all'
              ? 'bg-primary text-white'
              : 'bg-surface text-textMuted hover:text-text border border-border'
          }`}
        >
          All Posts ({derivatives.length})
        </button>
        
        {Object.entries(platformCounts).map(([platform, count]) => (
          <button
            key={platform}
            onClick={() => setSelectedPlatform(platform)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedPlatform === platform
                ? 'bg-primary text-white'
                : 'bg-surface text-textMuted hover:text-text border border-border'
            }`}
          >
            {platform.charAt(0).toUpperCase() + platform.slice(1)} ({count})
          </button>
        ))}
      </div>

      {/* Results grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDerivatives.map((derivative) => (
          <ContentCard 
            key={derivative.id} 
            derivative={derivative} 
            variant="expanded"
          />
        ))}
      </div>

      {filteredDerivatives.length === 0 && (
        <div className="text-center py-12">
          <p className="text-textMuted">
            No content found for the selected platform.
          </p>
        </div>
      )}
    </div>
  );
};

export default ResultsGrid;