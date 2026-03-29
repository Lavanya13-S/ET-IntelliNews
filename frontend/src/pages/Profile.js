import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, BookOpen, TrendUp, Globe } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl text-white/60">No profile found</p>
          <button
            onClick={() => navigate('/onboarding')}
            className="px-6 py-3 bg-[#E31837] hover:bg-[#FF2A4D] rounded-sm transition-all"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Topics Followed', value: profile.interests?.length || 0, icon: <BookOpen size={24} /> },
    { label: 'Sectors Tracked', value: profile.sectors?.length || 0, icon: <TrendUp size={24} /> },
    { label: 'Languages', value: 1, icon: <Globe size={24} /> },
  ];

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
              <User size={24} weight="duotone" className="text-[#D4AF37]" />
              <span className="text-xl font-bold font-serif">Your Profile</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1200px] mx-auto px-6 py-12 space-y-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#E31837]/10 to-[#D4AF37]/10 border border-white/10 rounded-sm p-8"
          data-testid="profile-header"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold capitalize">{profile.profession?.replace('_', ' ')}</h1>
              <p className="text-white/60">Member since {new Date(profile.created_at).toLocaleDateString()}</p>
            </div>
            <button
              onClick={() => navigate('/onboarding')}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm transition-all"
              data-testid="edit-profile-btn"
            >
              Edit Profile
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#0F0F0F] border border-white/10 rounded-sm p-6 space-y-3"
              data-testid={`stat-card-${idx}`}
            >
              <div className="text-[#D4AF37]">{stat.icon}</div>
              <div className="space-y-1">
                <p className="text-3xl font-bold tabular-nums">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interests */}
        <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-6">
          <h2 className="text-2xl font-bold">Your Interests</h2>
          <div className="flex flex-wrap gap-3">
            {profile.interests?.map((interest, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm text-[#D4AF37]"
                data-testid={`interest-tag-${idx}`}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Sectors */}
        <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-6">
          <h2 className="text-2xl font-bold">Sectors You Follow</h2>
          <div className="flex flex-wrap gap-3">
            {profile.sectors?.map((sector, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-[#E31837]/10 border border-[#E31837]/30 rounded-sm text-[#E31837]"
                data-testid={`sector-tag-${idx}`}
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-4">
            <h3 className="text-xl font-bold">Language Preference</h3>
            <p className="text-2xl text-[#D4AF37]">{profile.language}</p>
          </div>
          <div className="bg-[#0F0F0F] border border-white/10 rounded-sm p-8 space-y-4">
            <h3 className="text-xl font-bold">Reading Style</h3>
            <p className="text-2xl text-[#D4AF37] capitalize">{profile.reading_style?.replace('_', ' ')}</p>
          </div>
        </div>

        {/* Personalization Score */}
        <div className="bg-gradient-to-r from-[#E31837]/10 to-[#D4AF37]/10 border border-white/10 rounded-sm p-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Personalization Confidence</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#E31837] to-[#D4AF37] rounded-full" style={{ width: '85%' }}></div>
              </div>
              <span className="text-2xl font-bold text-[#D4AF37]">85%</span>
            </div>
            <p className="text-sm text-white/60">
              Based on your profile completeness and reading behavior. Higher score means better personalization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;