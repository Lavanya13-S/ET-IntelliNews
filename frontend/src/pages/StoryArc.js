import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Circle, CheckCircle } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StoryArc = () => {
  const navigate = useNavigate();
  const [selectedStory, setSelectedStory] = useState('rbi-policy');

  const stories = [
    { id: 'rbi-policy', label: 'RBI Policy Evolution', category: 'Monetary Policy' },
    { id: 'startup-winter', label: 'Startup Funding Winter', category: 'Startups' },
    { id: 'inflation-trend', label: 'Inflation Trajectory', category: 'Economy' },
    { id: 'tech-layoffs', label: 'Tech Layoffs Wave', category: 'Technology' },
  ];

  const storyData = {
    'rbi-policy': {
      timeline: [
        { date: 'Jan 2025', event: 'Repo rate at 6.5%', sentiment: 0, status: 'completed' },
        { date: 'Mar 2025', event: 'Rate maintained', sentiment: 5, status: 'completed' },
        { date: 'May 2025', event: 'Inflation concerns raised', sentiment: -10, status: 'completed' },
        { date: 'Aug 2025', event: 'Rate held steady', sentiment: 0, status: 'completed' },
        { date: 'Oct 2025', event: 'Dovish stance signaled', sentiment: 15, status: 'completed' },
        { date: 'Jan 2026', event: 'Current: Rates unchanged', sentiment: 5, status: 'current' },
        { date: 'Mar 2026', event: 'Expected: Possible cut?', sentiment: 0, status: 'future' },
      ],
      sentimentData: [
        { month: 'Jan', sentiment: 65 },
        { month: 'Mar', sentiment: 68 },
        { month: 'May', sentiment: 55 },
        { month: 'Aug', sentiment: 60 },
        { month: 'Oct', sentiment: 72 },
        { month: 'Jan 26', sentiment: 70 },
      ],
      keyPlayers: ['RBI Governor', 'MPC Members', 'Finance Ministry', 'Banking Sector'],
      impact: 'High impact on banking, real estate, and consumer lending sectors.',
      futureWatch: 'Watch for inflation data and global rate trends in Q1 2026.'
    },
    'startup-winter': {
      timeline: [
        { date: 'Q1 2025', event: 'Funding drops 40%', sentiment: -20, status: 'completed' },
        { date: 'Q2 2025', event: 'Mass layoffs begin', sentiment: -30, status: 'completed' },
        { date: 'Q3 2025', event: 'Valuations corrected', sentiment: -15, status: 'completed' },
        { date: 'Q4 2025', event: 'Green shoots appear', sentiment: 10, status: 'completed' },
        { date: 'Q1 2026', event: 'Current: Funding rebounds', sentiment: 25, status: 'current' },
        { date: 'Q2 2026', event: 'Expected: Recovery continues?', sentiment: 0, status: 'future' },
      ],
      sentimentData: [
        { month: 'Q1', sentiment: 40 },
        { month: 'Q2', sentiment: 30 },
        { month: 'Q3', sentiment: 35 },
        { month: 'Q4', sentiment: 55 },
        { month: 'Q1 26', sentiment: 65 },
      ],
      keyPlayers: ['VCs', 'Founders', 'Late-stage startups', 'Government'],
      impact: 'Significant impact on tech jobs, innovation, and IPO pipeline.',
      futureWatch: 'Monitor Series B+ funding announcements and profitability metrics.'
    },
    'inflation-trend': {
      timeline: [
        { date: 'Jan 2025', event: 'CPI at 6.2%', sentiment: -15, status: 'completed' },
        { date: 'Apr 2025', event: 'Food prices spike', sentiment: -25, status: 'completed' },
        { date: 'Jul 2025', event: 'Inflation peaks at 6.8%', sentiment: -30, status: 'completed' },
        { date: 'Oct 2025', event: 'Moderation begins', sentiment: 10, status: 'completed' },
        { date: 'Jan 2026', event: 'Current: CPI at 4.8%', sentiment: 20, status: 'current' },
        { date: 'Apr 2026', event: 'Expected: Further easing?', sentiment: 0, status: 'future' },
      ],
      sentimentData: [
        { month: 'Jan', sentiment: 45 },
        { month: 'Apr', sentiment: 35 },
        { month: 'Jul', sentiment: 30 },
        { month: 'Oct', sentiment: 50 },
        { month: 'Jan 26', sentiment: 65 },
      ],
      keyPlayers: ['RBI', 'Government', 'FMCG companies', 'Consumers'],
      impact: 'Direct impact on household budgets and consumer spending.',
      futureWatch: 'Track food and fuel prices, monsoon forecasts, and global commodity trends.'
    },
    'tech-layoffs': {
      timeline: [
        { date: 'Jan 2025', event: 'First wave begins', sentiment: -20, status: 'completed' },
        { date: 'Mar 2025', event: '50,000+ jobs cut', sentiment: -35, status: 'completed' },
        { date: 'Jun 2025', event: 'Mid-sized firms follow', sentiment: -30, status: 'completed' },
        { date: 'Sep 2025', event: 'Pace slows', sentiment: -10, status: 'completed' },
        { date: 'Dec 2025', event: 'Hiring freezes lifted', sentiment: 15, status: 'completed' },
        { date: 'Jan 2026', event: 'Current: Selective hiring', sentiment: 25, status: 'current' },
        { date: 'Q2 2026', event: 'Expected: Full recovery?', sentiment: 0, status: 'future' },
      ],
      sentimentData: [
        { month: 'Jan', sentiment: 50 },
        { month: 'Mar', sentiment: 30 },
        { month: 'Jun', sentiment: 35 },
        { month: 'Sep', sentiment: 45 },
        { month: 'Dec', sentiment: 60 },
        { month: 'Jan 26', sentiment: 70 },
      ],
      keyPlayers: ['Tech giants', 'Startups', 'Job seekers', 'Recruiters'],
      impact: 'Major impact on IT services, talent market, and immigration.',
      futureWatch: 'Watch for Q1 earnings reports and AI-driven hiring trends.'
    }
  };

  const data = storyData[selectedStory];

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
              <span className="text-xl font-bold font-serif">Story Arc Tracker</span>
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
            Track <span className="text-[#E31837]">Evolving Stories</span>
          </h1>
          <p className="text-lg text-white/60">
            Interactive timelines showing how major business stories unfold over time
          </p>
        </motion.div>

        {/* Story Selection */}
        <div className="flex flex-wrap gap-3">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => setSelectedStory(story.id)}
              className={`px-6 py-3 rounded-sm border transition-all ${
                selectedStory === story.id
                  ? 'bg-[#E31837]/10 border-[#E31837] text-[#E31837]'
                  : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
              }`}
              data-testid={`story-${story.id}`}
            >
              <div className="text-left">
                <div className="font-semibold">{story.label}</div>
                <div className="text-xs text-white/40">{story.category}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          key={selectedStory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8"
        >
          <h2 className="text-2xl font-bold mb-8">Timeline</h2>
          <div className="space-y-6">
            {data.timeline.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6"
                data-testid={`timeline-event-${idx}`}
              >
                <div className="flex flex-col items-center">
                  <div className={`rounded-full p-2 ${
                    event.status === 'completed' ? 'bg-[#10B981]/20 text-[#10B981]' :
                    event.status === 'current' ? 'bg-[#E31837]/20 text-[#E31837]' :
                    'bg-white/10 text-white/40'
                  }`}>
                    {event.status === 'completed' ? <CheckCircle size={20} weight="fill" /> : <Circle size={20} />}
                  </div>
                  {idx < data.timeline.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      event.status === 'completed' ? 'bg-[#10B981]/30' : 'bg-white/10'
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-white/40 font-mono">{event.date}</p>
                      <p className="text-lg font-semibold">{event.event}</p>
                    </div>
                    {event.sentiment !== 0 && (
                      <div className={`px-3 py-1 rounded-sm text-xs font-medium ${
                        event.sentiment > 0 ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-[#EF4444]/20 text-[#EF4444]'
                      }`}>
                        {event.sentiment > 0 ? '+' : ''}{event.sentiment}%
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sentiment Chart */}
        <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8">
          <h2 className="text-2xl font-bold mb-6">Market Sentiment Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.sentimentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" />
              <YAxis stroke="rgba(255,255,255,0.4)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F0F0F',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '4px'
                }}
              />
              <Line
                type="monotone"
                dataKey="sentiment"
                stroke="#D4AF37"
                strokeWidth={3}
                dot={{ fill: '#D4AF37', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Key Players & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-4">
            <h3 className="text-xl font-bold">Key Players</h3>
            <div className="flex flex-wrap gap-2">
              {data.keyPlayers.map((player, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm text-sm text-[#D4AF37]"
                >
                  {player}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-4">
            <h3 className="text-xl font-bold">Impact Analysis</h3>
            <p className="text-white/80 leading-relaxed">{data.impact}</p>
          </div>
        </div>

        {/* Future Watch */}
        <div className="bg-[#E31837]/10 border border-[#E31837]/30 rounded-sm p-8">
          <h3 className="text-xl font-bold text-[#E31837] mb-3">Future Watch</h3>
          <p className="text-white/80 leading-relaxed">{data.futureWatch}</p>
        </div>
      </div>
    </div>
  );
};

export default StoryArc;