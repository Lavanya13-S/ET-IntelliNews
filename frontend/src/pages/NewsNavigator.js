import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CaretDown, CaretUp, Lightning, Sparkle } from '@phosphor-icons/react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const NewsNavigator = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [topic, setTopic] = useState(location.state?.topic || '');
  const [briefing, setBriefing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [askLoading, setAskLoading] = useState(false);

  const suggestedTopics = [
    'Union Budget 2026',
    'RBI Monetary Policy',
    'Startup Funding Winter',
    'Tech Layoffs 2026',
    'Inflation Trends',
    'EV Market Growth'
  ];

  const generateBriefing = async () => {
    if (!topic) return;
    
    setLoading(true);
    try {
      // Fetch related articles first
      const newsResponse = await axios.post(`${API}/news/fetch`, {
        query: topic,
        category: 'business',
        page: 1
      });

      const articles = newsResponse.data.articles?.slice(0, 5) || [];

      // Generate AI briefing
      const briefingResponse = await axios.post(`${API}/ai/briefing`, {
        topic,
        articles,
        user_profile: JSON.parse(localStorage.getItem('userProfile') || '{}')
      });

      // Parse the briefing text into sections
      const briefingText = briefingResponse.data.briefing;
      setBriefing({
        raw: briefingText,
        articles
      });
    } catch (error) {
      console.error('Failed to generate briefing:', error);
      setBriefing({
        raw: 'Failed to generate briefing. Please try again.',
        articles: []
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async () => {
    if (!question || !briefing) return;
    
    setAskLoading(true);
    try {
      const response = await axios.post(`${API}/ai/ask`, {
        article_content: briefing.raw,
        question
      });
      setAnswer(response.data.answer);
    } catch (error) {
      console.error('Failed to get answer:', error);
      setAnswer('Failed to get answer. Please try again.');
    } finally {
      setAskLoading(false);
    }
  };

  useEffect(() => {
    if (location.state?.topic) {
      generateBriefing();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
              data-testid="back-btn"
            >
              <ArrowLeft size={20} />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center gap-2">
              <Lightning size={24} weight="fill" className="text-[#D4AF37]" />
              <span className="text-xl font-bold font-serif">News Navigator</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        {/* Topic Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Generate <span className="text-[#E31837]">Intelligence Briefing</span>
            </h1>
            <p className="text-lg text-white/60">
              Get comprehensive AI-powered analysis on any business topic
            </p>
          </div>

          <div className="flex gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && generateBriefing()}
              placeholder="Enter a topic (e.g., Union Budget 2026)"
              className="flex-1 px-6 py-4 bg-[#0F0F0F] border border-white/20 rounded-sm focus:border-[#D4AF37] focus:outline-none text-lg"
              data-testid="topic-input"
            />
            <button
              onClick={generateBriefing}
              disabled={!topic || loading}
              className="px-8 py-4 bg-[#E31837] hover:bg-[#FF2A4D] rounded-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
              data-testid="generate-btn"
            >
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </div>

          {/* Suggested Topics */}
          <div className="space-y-3">
            <p className="text-sm text-white/40">Suggested topics:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedTopics.map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTopic(t);
                    setLoading(true);
                    setTimeout(() => {
                      generateBriefing();
                    }, 100);
                  }}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-sm text-sm transition-all"
                  data-testid={`suggested-topic-${idx}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Briefing Display */}
        {loading && (
          <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-[#E31837]"></div>
            <p className="mt-4 text-white/60">Analyzing articles and generating briefing...</p>
          </div>
        )}

        {briefing && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Briefing Content */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <Sparkle size={24} weight="fill" className="text-[#D4AF37]" />
                <h2 className="text-2xl font-bold">Intelligence Briefing: {topic}</h2>
              </div>
              
              <div className="prose prose-invert max-w-none space-y-4">
                <div className="text-white/80 leading-relaxed whitespace-pre-wrap">
                  {briefing.raw}
                </div>
              </div>

              {/* Source Articles */}
              {briefing.articles && briefing.articles.length > 0 && (
                <div className="pt-6 border-t border-white/10 space-y-3">
                  <p className="text-sm text-white/40">Based on {briefing.articles.length} articles from:</p>
                  <div className="flex flex-wrap gap-2">
                    {briefing.articles.map((article, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-xs">
                        {article.source?.name || 'Unknown'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Q&A */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Ask AI About This Topic</h3>
                <p className="text-sm text-white/60">Get instant answers to your questions</p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {['How does this affect investors?', 'What happens next?', 'Which sectors benefit?'].map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setQuestion(q)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm text-sm transition-all"
                      data-testid={`quick-question-${idx}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                    placeholder="Type your question..."
                    className="flex-1 px-4 py-3 bg-black/40 border border-white/20 rounded-sm focus:border-[#D4AF37] focus:outline-none"
                    data-testid="question-input"
                  />
                  <button
                    onClick={handleAsk}
                    disabled={!question || askLoading}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#F0C74A] text-black font-semibold rounded-sm disabled:opacity-50 transition-all"
                    data-testid="ask-btn"
                  >
                    {askLoading ? 'Thinking...' : 'Ask'}
                  </button>
                </div>

                {answer && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm p-6"
                    data-testid="answer-display"
                  >
                    <p className="text-xs text-[#D4AF37] uppercase tracking-wider mb-2">AI Answer</p>
                    <p className="text-white/90 leading-relaxed">{answer}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default NewsNavigator;