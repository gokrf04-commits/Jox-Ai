import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, Sparkles, BookOpen, Lightbulb, Play, Layers, 
  Crown, Activity, CheckCircle, ArrowRight, Video, Podcast, Building, HelpCircle 
} from 'lucide-react';

interface OnboardingWizardProps {
  userEmail: string;
  onComplete: (data: { lang: 'ar' | 'en'; useCase: string; planName: string; creditsGranted: number }) => void;
  currentLang: 'ar' | 'en';
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ userEmail, onComplete, currentLang }) => {
  const [step, setStep] = useState(1);
  const [selectedLang, setSelectedLang] = useState<'ar' | 'en'>('ar');
  const [selectedUseCase, setSelectedUseCase] = useState<string>('');

  const useCases = [
    { id: 'youtube', title: selectedLang === 'ar' ? 'يوتيوب وصناعة المحتوى' : 'YouTube & Vlogging', icon: <Video className="w-5 h-5 text-red-400" /> },
    { id: 'podcast', title: selectedLang === 'ar' ? 'البودكاست والكتب الصوتية' : 'Podcast & Audiobooks', icon: <Podcast className="w-5 h-5 text-purple-400" /> },
    { id: 'marketing', title: selectedLang === 'ar' ? 'التسويق والإعلانات' : 'Marketing & Advertising', icon: <Layers className="w-5 h-5 text-[#00D9FF]" /> },
    { id: 'corporate', title: selectedLang === 'ar' ? 'محتوى الشركات والتدريب' : 'Corporate & eLearning', icon: <Building className="w-5 h-5 text-indigo-400" /> },
    { id: 'other', title: selectedLang === 'ar' ? 'مشاريع شخصية مخصصة' : 'Other Personal Projects', icon: <Lightbulb className="w-5 h-5 text-amber-400" /> }
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete({
        lang: selectedLang,
        useCase: selectedUseCase,
        planName: 'FREE',
        creditsGranted: 100
      });
    }
  };

  return (
    <div className="flex items-center justify-center p-4 min-h-screen bg-[#070B14] relative overflow-hidden" dir={selectedLang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Dynamic Ambient Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#00D9FF]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[200px] h-[200px] bg-purple-500/5 rounded-full blur-[90px] pointer-events-none" />

      <motion.div 
        layout
        className="w-full max-w-xl bg-[#101827] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 text-right"
      >
        {/* Progress Dots header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <span className="text-[10px] font-black tracking-widest text-[#00D9FF] bg-[#00D9FF]/5 px-2.5 py-1 rounded-md">
            {selectedLang === 'ar' ? `المرحلة ${step} من 3` : `Step ${step} of 3`}
          </span>
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-[#00D9FF]' : i < step ? 'w-2 bg-[#00D9FF]/40' : 'w-2 bg-white/10'}`} 
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: selectedLang === 'ar' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: selectedLang === 'ar' ? -20 : 20 }}
              className="space-y-6 text-right"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
                  {selectedLang === 'ar' ? 'اختر لغة واجهتك المفضلة' : 'Select Display Language'}
                </h2>
                <p className="text-xs text-white/50 leading-relaxed">
                  {selectedLang === 'ar' ? 'اختر لغة البدء بـ JOX AI. ستتمكن من توليف الأصوات بجميع اللغات بغض النظر عن هذا الخيار.' : 'Choose the display language. TTS synthesizing is unaffected.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setSelectedLang('ar');
                  }}
                  className={`p-6 rounded-2xl border flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${selectedLang === 'ar' ? 'bg-[#00D9FF]/10 border-[#00D9FF] text-white shadow-lg shadow-[#00D9FF]/10' : 'bg-black/30 border-white/5 text-white/50'}`}
                >
                  <Globe className={`w-8 h-8 ${selectedLang === 'ar' ? 'text-[#00D9FF]' : 'text-white/20'}`} />
                  <span className="font-bold text-sm">العربية</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedLang('en');
                  }}
                  className={`p-6 rounded-2xl border flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${selectedLang === 'en' ? 'bg-[#00D9FF]/10 border-[#00D9FF] text-white shadow-lg shadow-[#00D9FF]/10' : 'bg-black/30 border-white/5 text-white/50'}`}
                >
                  <Globe className={`w-8 h-8 ${selectedLang === 'en' ? 'text-[#00D9FF]' : 'text-white/20'}`} />
                  <span className="font-bold text-sm font-sans">English</span>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: selectedLang === 'ar' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: selectedLang === 'ar' ? -20 : 20 }}
              className="space-y-6 text-right"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white mb-2">
                  {selectedLang === 'ar' ? 'حدد الغرض الأساسي من استخدام الاستوديو' : 'What is your primary usecase?'}
                </h2>
                <p className="text-xs text-white/50 leading-relaxed">
                  {selectedLang === 'ar' ? 'سنقوم بضبط خيارات الهوات الصوتية وخصائص معالجة الصوت التلقائية وفقاً لطبيعة مشروعك.' : 'This presets sound parameters and models in your project room.'}
                </p>
              </div>

              <div className="space-y-3">
                {useCases.map((uc) => (
                  <button
                    key={uc.id}
                    onClick={() => setSelectedUseCase(uc.id)}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between gap-4 transition-all cursor-pointer text-right ${selectedUseCase === uc.id ? 'bg-[#00D9FF]/5 border-[#00D9FF] text-white' : 'bg-black/40 border-white/5 text-white/60 hover:border-white/10'}`}
                  >
                    <div className="flex items-center gap-3">
                      {uc.icon}
                      <span className="text-xs sm:text-sm font-semibold">{uc.title}</span>
                    </div>
                    {selectedUseCase === uc.id && <CheckCircle className="w-5 h-5 text-[#00D9FF]" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-center"
            >
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-2xl bg-[#00D9FF]/10 border border-[#00D9FF]/20 flex items-center justify-center animate-bounce text-[#00D9FF]">
                  <CheckCircle className="w-8 h-8" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-white">
                  {selectedLang === 'ar' ? 'جاهز للانطلاق والتجربة!' : "You're All Set!"}
                </h2>
                <p className="text-xs text-white/50 max-w-sm mx-auto leading-relaxed">
                  {selectedLang === 'ar' ? 'أكملنا إعداد استوديو المحاكاة الصوتي الخاص بك بنجاح. ابدأ الآن في توليف أول روائعك الصوتي بكل حرية.' : `Your sandbox has been initialized successfully. Welcome to JOX AI Voice Studio (${userEmail}).`}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Button */}
        <div className="mt-8 pt-4 border-t border-white/5 flex gap-3 justify-end">
          {step > 1 && step < 3 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white/60 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              {selectedLang === 'ar' ? 'رجوع' : 'Back'}
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={step === 2 && !selectedUseCase}
            className="px-6 py-2.5 rounded-xl text-xs font-black bg-[#00D9FF] hover:bg-[#00c5ee] text-black shadow-lg shadow-[#00D9FF]/10 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <span>{step === 3 ? (selectedLang === 'ar' ? 'دخول الاستوديو' : 'Enter Studio') : (selectedLang === 'ar' ? 'التالي' : 'Continue')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
