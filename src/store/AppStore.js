import { useState, useCallback, createContext, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { SubscriptionTier, SourceType, Platform, DerivativeStatus } from '../types.js';

const AppContext = createContext();

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState({
    id: uuidv4(),
    email: 'demo@resonance.app',
    subscriptionTier: SubscriptionTier.FREE,
    voiceProfile: {
      tone: 'casual',
      emojiUsage: 'medium',
      humorLevel: 3,
      industry: 'tech',
      targetAudience: 'professionals'
    },
    repurposeSessionsUsed: 0,
    repurposeSessionsLimit: 3
  });

  // Content pieces state
  const [contentPieces, setContentPieces] = useState([]);
  
  // Derivatives state
  const [derivatives, setDerivatives] = useState([]);
  
  // UI state
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState('input'); // input | generating | results
  const [error, setError] = useState(null);

  // Create new content piece
  const createContentPiece = useCallback((source) => {
    const contentPiece = {
      id: uuidv4(),
      userId: user.id,
      sourceType: source.type,
      sourceUrl: source.url || null,
      rawTranscript: source.transcript || '',
      extractedIdeas: source.ideas || [],
      createdAt: new Date().toISOString()
    };

    setContentPieces(prev => [contentPiece, ...prev]);
    return contentPiece;
  }, [user.id]);

  // Generate derivatives for a content piece
  const generateDerivatives = useCallback(async (contentPieceId) => {
    if (user.subscriptionTier === SubscriptionTier.FREE && user.repurposeSessionsUsed >= user.repurposeSessionsLimit) {
      setError('Free tier limit reached. Upgrade to Pro for unlimited repurposing.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setCurrentStep('generating');

    try {
      const contentPiece = contentPieces.find(cp => cp.id === contentPieceId);
      if (!contentPiece) throw new Error('Content piece not found');

      // Simulate AI generation
      const platformDerivatives = [
        // Twitter threads (5)
        ...Array.from({ length: 5 }, (_, i) => ({
          id: uuidv4(),
          contentPieceId,
          platform: Platform.TWITTER,
          generatedText: `🧵 Thread ${i + 1}/5: ${contentPiece.extractedIdeas[0] || 'Key insight from your content'}\n\nThis is where the magic happens. AI transforms your long-form content into engaging Twitter threads that actually convert.\n\n${user.voiceProfile.emojiUsage === 'high' ? '🔥💡🚀' : ''}`,
          editedText: null,
          status: DerivativeStatus.DRAFT,
          scheduledAt: null,
          publishedAt: null,
          engagementMetrics: {},
          createdAt: new Date().toISOString()
        })),
        
        // TikTok captions (3)
        ...Array.from({ length: 3 }, (_, i) => ({
          id: uuidv4(),
          contentPieceId,
          platform: Platform.TIKTOK,
          generatedText: `POV: You just discovered the secret to ${contentPiece.extractedIdeas[0] || 'content creation'} ✨\n\n${user.voiceProfile.tone === 'casual' ? 'No cap, this changed everything for me!' : 'This approach has transformed my workflow.'}\n\n#ContentCreator #ProductivityHack #TechTips #CreatorEconomy #AITools`,
          editedText: null,
          status: DerivativeStatus.DRAFT,
          scheduledAt: null,
          publishedAt: null,
          engagementMetrics: {},
          createdAt: new Date().toISOString()
        })),
        
        // LinkedIn post (1)
        {
          id: uuidv4(),
          contentPieceId,
          platform: Platform.LINKEDIN,
          generatedText: `The future of content creation isn't about working harder—it's about working smarter.\n\nAfter analyzing ${contentPiece.sourceType === SourceType.YOUTUBE ? 'this video' : 'this content'}, here are the key takeaways:\n\n${contentPiece.extractedIdeas.map((idea, i) => `${i + 1}. ${idea}`).join('\n') || '• Automation amplifies creativity\n• AI handles the repetitive tasks\n• Creators focus on strategy and connection'}\n\nWhat's your take on AI-powered workflows? Drop your thoughts below 👇\n\n#ContentStrategy #AIAutomation #CreatorEconomy #LinkedIn`,
          editedText: null,
          status: DerivativeStatus.DRAFT,
          scheduledAt: null,
          publishedAt: null,
          engagementMetrics: {},
          createdAt: new Date().toISOString()
        },
        
        // Instagram carousels (3)
        ...Array.from({ length: 3 }, (_, i) => ({
          id: uuidv4(),
          contentPieceId,
          platform: Platform.INSTAGRAM,
          generatedText: `Swipe for the content hack that changed my game ${user.voiceProfile.emojiUsage === 'high' ? '✨🔥' : '→'}\n\nSlide ${i + 1}: ${contentPiece.extractedIdeas[i] || 'Transform one piece of content into 10+ posts'}\n\nThis is how creators scale without burning out. Save this post and try it yourself!\n\n#ContentHack #CreatorTips #InstagramGrowth #ContentRepurposing #SocialMediaStrategy`,
          editedText: null,
          status: DerivativeStatus.DRAFT,
          scheduledAt: null,
          publishedAt: null,
          engagementMetrics: {},
          createdAt: new Date().toISOString()
        }))
      ];

      // Add derivatives to state
      setDerivatives(prev => [...platformDerivatives, ...prev]);

      // Update usage count for free tier
      if (user.subscriptionTier === SubscriptionTier.FREE) {
        setUser(prev => ({
          ...prev,
          repurposeSessionsUsed: prev.repurposeSessionsUsed + 1
        }));
      }

      setCurrentStep('results');
    } catch (err) {
      setError(err.message);
      setCurrentStep('input');
    } finally {
      setIsGenerating(false);
    }
  }, [contentPieces, user, derivatives]);

  // Update voice profile
  const updateVoiceProfile = useCallback((newProfile) => {
    setUser(prev => ({
      ...prev,
      voiceProfile: { ...prev.voiceProfile, ...newProfile }
    }));
  }, []);

  // Schedule derivative
  const scheduleDerivative = useCallback((derivativeId, scheduledTime) => {
    setDerivatives(prev => prev.map(d => 
      d.id === derivativeId 
        ? { ...d, status: DerivativeStatus.SCHEDULED, scheduledAt: scheduledTime }
        : d
    ));
  }, []);

  // Edit derivative text
  const editDerivative = useCallback((derivativeId, newText) => {
    setDerivatives(prev => prev.map(d => 
      d.id === derivativeId 
        ? { ...d, editedText: newText }
        : d
    ));
  }, []);

  const value = {
    // State
    user,
    contentPieces,
    derivatives,
    isGenerating,
    currentStep,
    error,
    
    // Actions
    createContentPiece,
    generateDerivatives,
    updateVoiceProfile,
    scheduleDerivative,
    editDerivative,
    setCurrentStep,
    setError
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};