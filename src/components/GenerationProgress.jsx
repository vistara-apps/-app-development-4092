import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle } from 'lucide-react';

const GenerationProgress = () => {
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    'Analyzing content structure...',
    'Extracting key insights...',
    'Applying your voice profile...',
    'Generating Twitter threads...',
    'Creating TikTok captions...',
    'Crafting LinkedIn posts...',
    'Designing Instagram content...',
    'Optimizing for engagement...',
    'Finalizing derivatives...'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-primary animate-pulse" />
        </div>
        <h2 className="text-3xl font-bold text-text mb-2">
          Creating your content
        </h2>
        <p className="text-textMuted">
          Our AI is transforming your content into platform-optimized posts
        </p>
      </div>

      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`flex items-center space-x-3 transition-all duration-300 ${
                index <= currentStep ? 'opacity-100' : 'opacity-30'
              }`}
            >
              {index < currentStep ? (
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
              ) : index === currentStep ? (
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin flex-shrink-0" />
              ) : (
                <div className="w-5 h-5 border-2 border-border rounded-full flex-shrink-0" />
              )}
              <span className={`text-sm ${
                index <= currentStep ? 'text-text' : 'text-textMuted'
              }`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm text-textMuted mb-2">
            <span>Progress</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-bg rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationProgress;