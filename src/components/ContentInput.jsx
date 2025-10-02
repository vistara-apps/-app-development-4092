import React, { useState } from 'react';
import { Upload, Youtube, FileText, Sparkles } from 'lucide-react';
import Button from './Button.jsx';
import { useAppStore } from '../store/AppStore.js';
import { SourceType } from '../types.js';

const ContentInput = () => {
  const [inputType, setInputType] = useState('youtube');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [blogText, setBlogText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { createContentPiece, generateDerivatives, setCurrentStep, setError } = useAppStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    try {
      let source;

      if (inputType === 'youtube') {
        if (!youtubeUrl.trim()) {
          throw new Error('Please enter a YouTube URL');
        }

        // Simulate YouTube processing
        source = {
          type: SourceType.YOUTUBE,
          url: youtubeUrl,
          transcript: `This is a simulated transcript from the YouTube video: ${youtubeUrl}. The content discusses innovative approaches to content creation, the power of AI-driven workflows, and how creators can scale their reach across multiple platforms without burning out. Key insights include the importance of repurposing content, maintaining authentic voice across platforms, and leveraging automation for consistency.`,
          ideas: [
            'AI-powered workflows can 10x content output',
            'Repurposing beats creating from scratch every time',
            'Platform-specific optimization drives engagement',
            'Authentic voice maintains audience trust',
            'Automation enables consistent posting schedules'
          ]
        };
      } else if (inputType === 'blog') {
        if (!blogText.trim()) {
          throw new Error('Please enter your blog text');
        }

        // Simulate blog text processing
        source = {
          type: SourceType.BLOG_TEXT,
          transcript: blogText,
          ideas: [
            'Quality content requires strategic distribution',
            'Cross-platform presence amplifies reach',
            'AI tools enhance human creativity',
            'Consistent messaging builds brand trust',
            'Data-driven optimization improves performance'
          ]
        };
      }

      // Create content piece
      const contentPiece = createContentPiece(source);
      
      // Generate derivatives
      await generateDerivatives(contentPiece.id);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-text mb-4">
          Paste your long-form content here
        </h1>
        <p className="text-xl text-textMuted">
          Transform one piece into platform-optimized content in seconds
        </p>
      </div>

      <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
        {/* Input type selector */}
        <div className="flex space-x-1 mb-6 bg-bg rounded-lg p-1">
          <button
            onClick={() => setInputType('youtube')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
              inputType === 'youtube' 
                ? 'bg-primary text-white' 
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Youtube size={18} />
            <span>YouTube URL</span>
          </button>
          <button
            onClick={() => setInputType('blog')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
              inputType === 'blog' 
                ? 'bg-primary text-white' 
                : 'text-textMuted hover:text-text'
            }`}
          >
            <FileText size={18} />
            <span>Blog Text</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {inputType === 'youtube' ? (
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                YouTube URL
              </label>
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full px-4 py-3 bg-bg border border-border rounded-lg text-text placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Blog Post Content
              </label>
              <textarea
                value={blogText}
                onChange={(e) => setBlogText(e.target.value)}
                placeholder="Paste your blog post content here..."
                rows={8}
                className="w-full px-4 py-3 bg-bg border border-border rounded-lg text-text placeholder-textMuted resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full flex items-center justify-center space-x-2"
            loading={isProcessing}
            disabled={isProcessing}
          >
            <Sparkles size={20} />
            <span>{isProcessing ? 'Processing...' : 'Generate Content'}</span>
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-textMuted">
          Free tier: 3 repurpose sessions per month • 
          <span className="text-primary cursor-pointer hover:underline ml-1">
            Upgrade for unlimited
          </span>
        </div>
      </div>
    </div>
  );
};

export default ContentInput;