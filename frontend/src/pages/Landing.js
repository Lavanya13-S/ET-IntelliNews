import { motion } from 'framer-motion';
import { ArrowRight, TrendUp, Brain, Globe, Sparkle } from '@phosphor-icons/react';
import Marquee from 'react-fast-marquee';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain size={32} weight="duotone" className="text-[#D4AF37]" />,
      title: 'AI-Powered Intelligence',
      description: 'Get instant summaries, sentiment analysis, and personalized insights'
    },
    {
      icon: <Globe size={32} weight="duotone" className="text-[#D4AF37]" />,
      title: 'Vernacular Translation',
      description: 'Read business news in Tamil, Hindi, Telugu, Bengali with cultural context'
    },
    {
      icon: <TrendUp size={32} weight="duotone" className="text-[#D4AF37]" />,
      title: 'Story Arc Tracking',
      description: 'Follow evolving stories with interactive timelines and insights'
    },
    {
      icon: <Sparkle size={32} weight="duotone" className="text-[#D4AF37]" />,
      title: 'Personalized Feed',
      description: 'News tailored to your profession, interests, and investment portfolio'
    }
  ];

  const mockTickers = [
    { symbol: 'NIFTY', value: '23,456.78', change: '+1.2%', positive: true },
    { symbol: 'SENSEX', value: '78,234.56', change: '+0.8%', positive: true },
    { symbol: 'GOLD', value: '₹65,432', change: '-0.3%', positive: false },
    { symbol: 'USD/INR', value: '83.45', change: '+0.1%', positive: true },
    { symbol: 'CRUDE', value: '$82.34', change: '-1.5%', positive: false },
    { symbol: 'BITCOIN', value: '$67,234', change: '+2.3%', positive: true },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white relative noise-bg">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass fixed top-0 left-0 right-0 z-50 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#E31837] font-serif tracking-tighter">ET</span>
            <span className="text-2xl font-light text-white font-serif">IntelliNews</span>
          </div>
          <button 
            onClick={() => navigate('/onboarding')}
            className="px-6 py-2 bg-[#E31837] hover:bg-[#FF2A4D] text-white rounded-sm transition-all hover:-translate-y-[1px] shadow-lg"
            data-testid="header-get-started-btn"
          >
            Get Started
          </button>
        </div>
      </motion.header>

      {/* Market Ticker */}
      <div className="fixed top-[73px] left-0 right-0 z-40 border-y border-white/10 bg-black/60 backdrop-blur-xl" data-testid="market-ticker">
        <Marquee speed={30} gradient={false}>
          {mockTickers.map((ticker, idx) => (
            <div key={idx} className="flex items-center gap-4 px-8 py-2 font-mono text-sm">
              <span className="text-white/80">{ticker.symbol}</span>
              <span className="text-white tabular-nums">{ticker.value}</span>
              <span className={ticker.positive ? 'text-[#10B981]' : 'text-[#EF4444]'}>
                {ticker.change}
              </span>
              <span className="text-white/20">|</span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Hero Section */}
      <div className="pt-[180px] pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="grid grid-cols-12 gap-8"
          >
            {/* Main Hero */}
            <div className="col-span-12 lg:col-span-8 space-y-8" data-testid="hero-section">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                    ET AI Hackathon 2026
                  </span>
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tighter">
                  Your News.
                  <br />
                  <span className="text-[#D4AF37]">Your Language.</span>
                  <br />
                  <span className="text-white/60">Your Intelligence Layer.</span>
                </h1>
                <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
                  Experience the future of business journalism. AI-powered personalization, vernacular translation, and real-time intelligence briefings.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/onboarding')}
                  className="group px-8 py-4 bg-[#E31837] hover:bg-[#FF2A4D] text-white rounded-sm transition-all hover:-translate-y-[1px] shadow-[0_8px_32px_rgba(227,24,55,0.3)] flex items-center gap-2"
                  data-testid="hero-start-feed-btn"
                >
                  Start Personalized Feed
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-white rounded-sm transition-all"
                  data-testid="hero-explore-btn"
                >
                  Explore AI Briefings
                </button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="col-span-12 lg:col-span-4">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="h-full bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-6 hover:border-white/20 transition-all"
                data-testid="stats-card"
              >
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Live Intelligence</p>
                  <h3 className="text-4xl font-bold tabular-nums text-[#D4AF37]">24/7</h3>
                  <p className="text-sm text-white/60">Real-time AI analysis</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Languages</p>
                  <h3 className="text-4xl font-bold tabular-nums">5+</h3>
                  <p className="text-sm text-white/60">Vernacular support</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">Sources</p>
                  <h3 className="text-4xl font-bold tabular-nums">1000+</h3>
                  <p className="text-sm text-white/60">Global news feeds</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Powered by AI. Built for You.</h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
              Every feature designed to give you an unfair advantage in understanding business news
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 hover:border-white/20 transition-all group"
                data-testid={`feature-card-${idx}`}
              >
                <div className="space-y-4">
                  <div className="inline-block p-3 bg-[#D4AF37]/10 rounded-sm group-hover:bg-[#D4AF37]/20 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-semibold">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 px-6 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Ready to <span className="text-[#E31837]">Transform</span> How You Read News?
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Join the future of business intelligence. Get started in under 2 minutes.
          </p>
          <button
            onClick={() => navigate('/onboarding')}
            className="px-10 py-5 bg-[#E31837] hover:bg-[#FF2A4D] text-white text-lg rounded-sm transition-all hover:-translate-y-[1px] shadow-[0_8px_32px_rgba(227,24,55,0.3)] inline-flex items-center gap-2"
            data-testid="cta-start-btn"
          >
            Start Your Personalized Experience
            <ArrowRight size={24} weight="bold" />
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-white/40">
          <p>© 2026 ET IntelliNews. Built for ET AI Hackathon 2026.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;