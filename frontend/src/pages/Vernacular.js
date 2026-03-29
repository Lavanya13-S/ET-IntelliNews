import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Translate } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Vernacular = () => {
  const navigate = useNavigate();
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('Hindi');
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: 'Hindi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'Tamil', label: 'தமிழ்', flag: '🇮🇳' },
    { code: 'Telugu', label: 'తెలుగు', flag: '🇮🇳' },
    { code: 'Bengali', label: 'বাংলা', flag: '🇮🇳' },
  ];

  const sampleArticles = [
    {
      title: 'RBI Keeps Rates Unchanged',
      content: 'The Reserve Bank of India maintained the repo rate at 6.5% in its latest monetary policy review, citing controlled inflation and stable economic growth. Experts suggest this stance supports continued investment while managing price pressures.'
    },
    {
      title: 'Startup Funding Rebounds',
      content: 'Indian startups raised $2.5 billion in Q1 2026, marking a 45% increase from the previous quarter. The surge is led by fintech and AI companies, with investors showing renewed confidence in the ecosystem.'
    },
    {
      title: 'Inflation Eases to 4.8%',
      content: 'Consumer price inflation declined to 4.8% in December, down from 5.2% in November. Food prices moderated significantly, providing relief to households. Economists predict further easing in coming months.'
    }
  ];

  const handleTranslate = async () => {
    if (!sourceText) return;
    
    setLoading(true);
    try {
      const response = await axios.post(`${API}/ai/translate`, {
        text: sourceText,
        target_language: selectedLanguage,
        context: 'business_news'
      });
      setTranslatedText(response.data.translated_text);
    } catch (error) {
      console.error('Translation failed:', error);
      setTranslatedText('Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadSample = (article) => {
    setSourceText(`${article.title}\n\n${article.content}`);
    setTranslatedText('');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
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
              <Globe size={24} weight="duotone" className="text-[#D4AF37]" />
              <span className="text-xl font-bold font-serif">Vernacular Business News</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-12 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Read Business News in <span className="text-[#D4AF37]">Your Language</span>
          </h1>
          <p className="text-lg text-white/60">
            AI-powered translation that adapts concepts culturally, not just words literally
          </p>
        </motion.div>

        {/* Language Selection */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm text-white/60">Translate to:</span>
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`px-6 py-3 rounded-sm border transition-all flex items-center gap-2 ${
                selectedLanguage === lang.code
                  ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                  : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
              }`}
              data-testid={`lang-${lang.code.toLowerCase()}`}
            >
              <span className="text-xl">{lang.flag}</span>
              <span className="font-medium">{lang.label}</span>
            </button>
          ))}
        </div>

        {/* Sample Articles */}
        <div className="space-y-3">
          <p className="text-sm text-white/40">Try a sample article:</p>
          <div className="flex flex-wrap gap-2">
            {sampleArticles.map((article, idx) => (
              <button
                key={idx}
                onClick={() => loadSample(article)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 rounded-sm text-sm transition-all"
                data-testid={`sample-${idx}`}
              >
                {article.title}
              </button>
            ))}
          </div>
        </div>

        {/* Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Source (English) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">English (Source)</h3>
              <div className="text-2xl">🇬🇧</div>
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Paste a business news article here..."
              className="w-full h-[500px] p-6 bg-[#0F0F0F] border border-white/20 rounded-sm focus:border-[#E31837] focus:outline-none resize-none leading-relaxed"
              data-testid="source-textarea"
            />
          </motion.div>

          {/* Translated */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">
                {languages.find(l => l.code === selectedLanguage)?.label || selectedLanguage}
              </h3>
              <div className="text-2xl">{languages.find(l => l.code === selectedLanguage)?.flag}</div>
            </div>
            <div className="relative">
              <div
                className="w-full h-[500px] p-6 bg-[#0F0F0F] border border-white/20 rounded-sm overflow-y-auto leading-relaxed"
                data-testid="translated-display"
              >
                {loading ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-[#D4AF37]"></div>
                      <p className="text-white/60">Translating with cultural adaptation...</p>
                    </div>
                  </div>
                ) : translatedText ? (
                  <p className="whitespace-pre-wrap text-white/90">{translatedText}</p>
                ) : (
                  <p className="text-white/40 text-center mt-12">Translation will appear here</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Translate Button */}
        <div className="flex justify-center">
          <button
            onClick={handleTranslate}
            disabled={!sourceText || loading}
            className="group px-12 py-4 bg-[#E31837] hover:bg-[#FF2A4D] text-white rounded-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-lg flex items-center gap-3 shadow-lg"
            data-testid="translate-btn"
          >
            <Translate size={24} weight="bold" />
            {loading ? 'Translating...' : 'Translate Article'}
          </button>
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm p-6"
        >
          <h4 className="text-lg font-semibold text-[#D4AF37] mb-2">Why Cultural Adaptation Matters</h4>
          <p className="text-sm text-white/80 leading-relaxed">
            Our AI doesn't just translate words—it adapts complex financial concepts using local examples and context. 
            For instance, "inflation" might be explained through local daily goods prices, making business news 
            accessible to vernacular readers.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Vernacular;