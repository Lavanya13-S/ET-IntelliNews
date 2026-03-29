import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkle, TrendUp, TrendDown, BookmarkSimple, Globe, 
  Lightning, ChartLine, Newspaper, ArrowRight
} from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('business');

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
    fetchNews();
  }, [selectedCategory]);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/news/fetch`, {
        category: selectedCategory,
        page: 1
      });
      
      const articlesWithAI = await Promise.all(
        (response.data.articles || []).slice(0, 12).map(async (article) => {
          try {
            const aiResponse = await axios.post(`${API}/ai/summarize`, {
              article_title: article.title,
              article_content: article.description || article.content || '',
              user_profile: userProfile
            });
            return { ...article, ai: aiResponse.data };
          } catch (error) {
            return { 
              ...article, 
              ai: { 
                summary: article.description || 'Summary not available',
                sentiment: 'Neutral',
                impact_score: 5,
                why_matters: 'Relevant to your interests'
              }
            };
          }
        })
      );
      
      setArticles(articlesWithAI);
    } catch (error) {
      console.error('Failed to fetch news:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'business', label: 'Business', icon: <ChartLine size={18} /> },
    { id: 'technology', label: 'Technology', icon: <Lightning size={18} /> },
    { id: 'markets', label: 'Markets', icon: <TrendUp size={18} /> },
  ];

  const getSentimentColor = (sentiment) => {
    if (!sentiment) return 'bg-white/10 text-white/60';
    const s = sentiment.toLowerCase();
    if (s.includes('bull') || s.includes('positive')) return 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30';
    if (s.includes('bear') || s.includes('negative')) return 'bg-[#EF4444]/20 text-[#EF4444] border-[#EF4444]/30';
    return 'bg-white/10 text-white/60 border-white/10';
  };

  const saveArticle = async (article) => {
    try {
      const userId = localStorage.getItem('userId') || 'demo-user';
      await axios.post(`${API}/article/save`, {
        user_id: userId,
        article_data: article
      });
    } catch (error) {
      console.error('Failed to save article:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Header */}
      <header className="glass sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => navigate('/')}
              >
                <span className="text-2xl font-bold text-[#E31837] font-serif tracking-tighter">ET</span>
                <span className="text-2xl font-light font-serif">IntelliNews</span>
              </div>
              <nav className="hidden md:flex items-center gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-sm transition-all flex items-center gap-2 ${
                      selectedCategory === cat.id
                        ? 'bg-[#E31837] text-white'
                        : 'hover:bg-white/5'
                    }`}
                    data-testid={`category-${cat.id}`}
                  >
                    {cat.icon}
                    <span>{cat.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/profile')}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm transition-all"
                data-testid="profile-btn"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Feed */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            {/* Welcome Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[#E31837]/10 to-[#D4AF37]/10 border border-white/10 rounded-sm p-8"
              data-testid="welcome-banner"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold">
                    Welcome back{userProfile?.profession ? `, ${userProfile.profession}` : ''}
                  </h1>
                  <p className="text-white/60">
                    Your personalized intelligence feed is ready
                    {userProfile?.interests && ` • Following: ${userProfile.interests.slice(0, 3).join(', ')}`}
                  </p>
                </div>
                <Sparkle size={32} weight="duotone" className="text-[#D4AF37]" />
              </div>
            </motion.div>

            {/* Articles Grid */}
            {loading ? (
              <div className="grid grid-cols-1 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-[#0F0F0F] border border-white/10 rounded-sm p-6 animate-pulse">
                    <div className="h-4 bg-white/10 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-white/10 rounded w-full mb-2"></div>
                    <div className="h-3 bg-white/10 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6" data-testid="articles-grid">
                {articles.map((article, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-[#0F0F0F] border border-white/10 rounded-sm hover:border-white/20 transition-all group"
                    data-testid={`article-card-${idx}`}
                  >
                    <div className="p-6 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-white/40">
                            <span>{article.source?.name || 'Unknown Source'}</span>
                            <span>•</span>
                            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                          </div>
                          <h3 className="text-xl font-semibold leading-tight group-hover:text-[#D4AF37] transition-colors">
                            {article.title}
                          </h3>
                        </div>
                        <button
                          onClick={() => saveArticle(article)}
                          className="p-2 hover:bg-white/5 rounded-sm transition-all"
                          data-testid={`save-article-${idx}`}
                        >
                          <BookmarkSimple size={20} className="text-white/60 hover:text-[#D4AF37]" />
                        </button>
                      </div>

                      {/* AI Summary */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                          <Lightning size={14} weight="fill" />
                          <span className="uppercase tracking-wider">AI Summary</span>
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed">
                          {article.ai?.summary || article.description}
                        </p>
                      </div>

                      {/* Why This Matters */}
                      {article.ai?.why_matters && (
                        <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-sm p-4">
                          <div className="flex items-start gap-3">
                            <Sparkle size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                            <div className="space-y-1">
                              <p className="text-xs text-[#D4AF37] uppercase tracking-wider">Why this matters to you</p>
                              <p className="text-sm text-white/80">{article.ai.why_matters}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Metadata */}
                      <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                        <div className={`px-3 py-1 rounded-sm border text-xs font-medium ${getSentimentColor(article.ai?.sentiment)}`}>
                          {article.ai?.sentiment || 'Neutral'}
                        </div>
                        <div className="px-3 py-1 bg-white/5 rounded-sm text-xs">
                          Impact: {article.ai?.impact_score || 5}/10
                        </div>
                        <button
                          onClick={() => navigate(`/article/${idx}`, { state: { article } })}
                          className="ml-auto text-sm text-white/60 hover:text-white flex items-center gap-1 group/btn"
                          data-testid={`read-article-${idx}`}
                        >
                          Read Full Story
                          <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* Quick Actions */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-6 space-y-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={() => navigate('/navigator')}
                  className="w-full p-3 bg-[#E31837]/10 border border-[#E31837]/30 rounded-sm hover:bg-[#E31837]/20 transition-all text-left flex items-center gap-3"
                  data-testid="navigator-btn"
                >
                  <Newspaper size={20} className="text-[#E31837]" />
                  <span className="text-sm">AI News Navigator</span>
                </button>
                <button
                  onClick={() => navigate('/story-arc')}
                  className="w-full p-3 bg-white/5 border border-white/10 rounded-sm hover:bg-white/10 transition-all text-left flex items-center gap-3"
                  data-testid="story-arc-btn"
                >
                  <ChartLine size={20} className="text-[#D4AF37]" />
                  <span className="text-sm">Story Arc Tracker</span>
                </button>
                <button
                  onClick={() => navigate('/vernacular')}
                  className="w-full p-3 bg-white/5 border border-white/10 rounded-sm hover:bg-white/10 transition-all text-left flex items-center gap-3"
                  data-testid="vernacular-btn"
                >
                  <Globe size={20} className="text-[#D4AF37]" />
                  <span className="text-sm">Vernacular News</span>
                </button>
              </div>
            </div>

            {/* Market Widget */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-6 space-y-4">
              <h3 className="text-lg font-semibold">Market Snapshot</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-white/40">NIFTY 50</p>
                    <p className="text-lg font-bold tabular-nums">23,456.78</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#10B981]">
                    <TrendUp size={16} weight="bold" />
                    <span className="text-sm font-medium">+1.2%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-white/40">SENSEX</p>
                    <p className="text-lg font-bold tabular-nums">78,234.56</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#10B981]">
                    <TrendUp size={16} weight="bold" />
                    <span className="text-sm font-medium">+0.8%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-6 space-y-4">
              <h3 className="text-lg font-semibold">Trending Topics</h3>
              <div className="space-y-2">
                {['Union Budget 2026', 'RBI Rate Decision', 'Startup Funding', 'Tech Layoffs'].map((topic, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate('/navigator', { state: { topic } })}
                    className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-sm transition-all text-left text-sm"
                    data-testid={`trending-topic-${idx}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
