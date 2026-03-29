import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, TrendUp, GraduationCap, MapPin, Book, Lightning } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    profession: '',
    interests: [],
    sectors: [],
    language: 'English',
    reading_style: 'quick_summary'
  });

  const professions = [
    { id: 'investor', label: 'Investor', icon: <TrendUp size={24} weight="duotone" /> },
    { id: 'founder', label: 'Startup Founder', icon: <Lightning size={24} weight="duotone" /> },
    { id: 'student', label: 'Student', icon: <GraduationCap size={24} weight="duotone" /> },
    { id: 'professional', label: 'Professional', icon: <Briefcase size={24} weight="duotone" /> },
    { id: 'job_seeker', label: 'Job Seeker', icon: <MapPin size={24} weight="duotone" /> },
    { id: 'researcher', label: 'Researcher', icon: <Book size={24} weight="duotone" /> },
  ];

  const interests = [
    'Startups', 'Stock Market', 'RBI Policy', 'Budget', 'Inflation',
    'Technology', 'Funding', 'IPOs', 'Mutual Funds', 'Economy',
    'Layoffs', 'AI/ML', 'Crypto', 'Real Estate', 'Banking'
  ];

  const sectors = [
    'IT/Software', 'Finance', 'Healthcare', 'Manufacturing', 'E-commerce',
    'Auto', 'Energy', 'Telecom', 'FMCG', 'Pharma', 'Education', 'Agriculture'
  ];

  const languages = [
    { code: 'English', label: 'English' },
    { code: 'Hindi', label: 'हिंदी' },
    { code: 'Tamil', label: 'தமிழ்' },
    { code: 'Telugu', label: 'తెలుగు' },
    { code: 'Bengali', label: 'বাংলা' },
  ];

  const readingStyles = [
    { id: 'quick_summary', label: 'Quick Summary', desc: '3-line summaries, fast insights' },
    { id: 'deep_analysis', label: 'Deep Analysis', desc: 'Detailed briefings, full context' },
  ];

  const toggleSelection = (field, value) => {
    if (field === 'profession' || field === 'language' || field === 'reading_style') {
      setProfile({ ...profile, [field]: value });
    } else {
      const current = profile[field];
      if (current.includes(value)) {
        setProfile({ ...profile, [field]: current.filter(v => v !== value) });
      } else {
        setProfile({ ...profile, [field]: [...current, value] });
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(`${API}/user/profile`, profile);
      const userId = response.data.id;
      localStorage.setItem('userId', userId);
      localStorage.setItem('userProfile', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to create profile:', error);
    }
  };

  const canProceed = () => {
    if (step === 1) return profile.profession;
    if (step === 2) return profile.interests.length > 0;
    if (step === 3) return profile.sectors.length > 0;
    if (step === 4) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6 py-12 noise-bg">
      <div className="max-w-4xl w-full">
        {/* Progress */}
        <div className="mb-12" data-testid="onboarding-progress">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1">
                <div className={`h-1 rounded-full transition-all ${
                  s <= step ? 'bg-[#E31837]' : 'bg-white/10'
                }`} />
              </div>
            ))}
          </div>
          <p className="text-sm text-white/40 text-center">Step {step} of 4</p>
        </div>

        {/* Step 1: Profession */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
            data-testid="onboarding-step-1"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">What's your profession?</h1>
              <p className="text-lg text-white/60">We'll personalize your news feed based on your role</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {professions.map((prof) => (
                <button
                  key={prof.id}
                  onClick={() => toggleSelection('profession', prof.id)}
                  className={`p-6 rounded-sm border transition-all text-left flex items-center gap-4 ${
                    profile.profession === prof.id
                      ? 'bg-[#E31837]/10 border-[#E31837] shadow-[0_0_20px_rgba(227,24,55,0.2)]'
                      : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
                  }`}
                  data-testid={`profession-${prof.id}`}
                >
                  <div className={profile.profession === prof.id ? 'text-[#E31837]' : 'text-[#D4AF37]'}>
                    {prof.icon}
                  </div>
                  <span className="text-lg font-medium">{prof.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Interests */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
            data-testid="onboarding-step-2"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">What interests you?</h1>
              <p className="text-lg text-white/60">Select topics you want to follow (choose multiple)</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleSelection('interests', interest)}
                  className={`px-6 py-3 rounded-sm border transition-all ${
                    profile.interests.includes(interest)
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
                  }`}
                  data-testid={`interest-${interest.toLowerCase().replace(/\//g, '-')}`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Sectors */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
            data-testid="onboarding-step-3"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Which sectors do you follow?</h1>
              <p className="text-lg text-white/60">Track news from specific industries</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {sectors.map((sector) => (
                <button
                  key={sector}
                  onClick={() => toggleSelection('sectors', sector)}
                  className={`px-6 py-3 rounded-sm border transition-all ${
                    profile.sectors.includes(sector)
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
                  }`}
                  data-testid={`sector-${sector.toLowerCase().replace(/\//g, '-')}`}
                >
                  {sector}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 4: Preferences */}
        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
            data-testid="onboarding-step-4"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Final preferences</h1>
              <p className="text-lg text-white/60">Choose your language and reading style</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Preferred Language</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => toggleSelection('language', lang.code)}
                      className={`p-4 rounded-sm border transition-all ${
                        profile.language === lang.code
                          ? 'bg-[#E31837]/10 border-[#E31837]'
                          : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
                      }`}
                      data-testid={`language-${lang.code.toLowerCase()}`}
                    >
                      <span className="text-lg">{lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Reading Style</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {readingStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => toggleSelection('reading_style', style.id)}
                      className={`p-6 rounded-sm border transition-all text-left ${
                        profile.reading_style === style.id
                          ? 'bg-[#E31837]/10 border-[#E31837]'
                          : 'bg-[#0F0F0F] border-white/10 hover:border-white/30'
                      }`}
                      data-testid={`reading-style-${style.id}`}
                    >
                      <div className="text-lg font-semibold mb-1">{style.label}</div>
                      <div className="text-sm text-white/60">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/10">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-6 py-3 bg-white/5 border border-white/10 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all"
            data-testid="onboarding-back-btn"
          >
            Back
          </button>
          <button
            onClick={() => {
              if (step === 4) {
                handleSubmit();
              } else {
                setStep(step + 1);
              }
            }}
            disabled={!canProceed()}
            className="group px-8 py-3 bg-[#E31837] hover:bg-[#FF2A4D] rounded-sm disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            data-testid="onboarding-next-btn"
          >
            {step === 4 ? 'Complete Setup' : 'Continue'}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;