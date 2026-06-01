import React, { useState } from 'react';
import { 
  Sparkles, Mic, Zap, Shield, Crown, Play, Star, HelpCircle, 
  ArrowRight, Users, MessageSquare, Volume2, Globe, Heart, ChevronDown, Check, Activity, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LandingPageProps {
  onStartFree: () => void;
  onLogin: () => void;
  currentLang: 'ar' | 'en';
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartFree, onLogin, currentLang }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [annualBilling, setAnnualBilling] = useState(false);

  const t = {
    ar: {
      heroTitle: "أنشئ أصوات ذكاء اصطناعي بجودة الاستوديو في ثوانٍ",
      heroSubtitle: "قم بتوليد أصوات واقعية للغاية، واستنساخ صوتك، وإنشاء تعليق صوتي احترافي فائق النقاء لمقاطعك وإعلاناتك بدقة متناهية عبر محرك JOX AI الهجين.",
      startFree: "ابدأ مجاناً",
      learnMore: "عرض ميزات الاستوديو",
      viewDemo: "مشاهدة العرض التجريبي",
      trustedBy: "محل ثقة كبار صناع المحتوى وفرق التصميم في الشرق الأوسط",
      fast: "فائق السرعة",
      secure: "آمن بالكامل",
      aiPowered: "مدعوم بنظام تفوقي",
      unlimited: "إمكانيات لا محدودة",
      featuresTitle: "قمرة صوتية احترافية شاملة مدمجة",
      featuresSubtitle: "أدوات متطورة للغاية تلبي متطلبات دور الإنتاج، القنوات، والمسوقين المحترفين.",
      priceTitle: "خطط تسعير مرنة تناسب طموحاتك",
      priceSubtitle: "اختر الباقة المثلى لعملك وابدأ التوليف فوراً بأسعار تنافسية وحصص كافية ومستدامة.",
      priceSave: "وفر 25% مع الاشتراك السنوي",
      faqTitle: "الأسئلة الشائعة والمكررة",
      reviewTitle: "ماذا يقول شركاء النجاح عن JOX AI",
    },
    en: {
      heroTitle: "Create Studio Quality AI Voices In Seconds",
      heroSubtitle: "Generate highly realistic voices, clone your own voice, and create professional ultra-fidelity narration with multi-accent capabilities via JOX AI.",
      startFree: "Start Free Trial",
      learnMore: "Explore Studio Features",
      viewDemo: "Watch Demo",
      trustedBy: "Trusted by top creators and design studios in the Middle East & globally",
      fast: "Fast Processing",
      secure: "Completely Secure",
      aiPowered: "Next-gen AI Engine",
      unlimited: "Infinite Possibilities",
      featuresTitle: "The All-In-One Professional Voice Studio",
      featuresSubtitle: "Advanced production-grade modules engineered for broadcast houses, streaming agencies, and modern content creators.",
      priceTitle: "Transparent Pricing Tailored To Your Needs",
      priceSubtitle: "Select the perfect plan and unlock premium speech synthesis with robust monthly allocation credits.",
      priceSave: "Save 25% with Annual Billing",
      faqTitle: "Frequently Asked Questions",
      reviewTitle: "What Our Partners Say About JOX AI",
    }
  }[currentLang];

  const featuresList = [
    {
      icon: <Mic className="w-6 h-6 text-[#00D9FF]" />,
      title: currentLang === 'ar' ? "توليف أصوات فائقة الواقعية" : "Ultra-Realistic Synthesis",
      desc: currentLang === 'ar' ? "تحويل نصوصك إلى أداء صوتي نابض بالحياة يحاكي أسلوب ونبرة المعلقين البشريين المحترفين." : "Convert static texts to raw lifelike speech emulating breath, pace, and intonations of top-tier voiceover actors.",
      badge: "Gemini 3.1 TTS"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#4D7CFE]" />,
      title: currentLang === 'ar' ? "استنساخ فوري للأصوات (Cloning)" : "Instant Voice Cloning",
      desc: currentLang === 'ar' ? "سجل عينة صوتية مدتها دقيقة واحدة واستخدم نبرتك في قراءة أي نص بجميع اللهجات المتوفرة." : "Record a 60-second vocal sample and clone your voice immediately, outputting any written script in your unique tone.",
      badge: "PRO feature"
    },
    {
      icon: <Activity className="w-6 h-6 text-[#00D084]" />,
      title: currentLang === 'ar' ? "ضبط الأداء والأبعاد الصوتية" : "Acoustic Mastering Tuning",
      desc: currentLang === 'ar' ? "تحكم كامل في نبرة المتحدث، سرعة الإلقاء، مستوى الشجن، ومعدل الحماسة الدرامية المناسبة لمشروعك." : "Complete command over speed, pitch, emotional expression, warmth, and sound master details tailored to your projects.",
      badge: "Creative Control"
    },
    {
      icon: <Globe className="w-6 h-6 text-[#F7B500]" />,
      title: currentLang === 'ar' ? "مكتبة اللهجات العربية الإقليمية" : "Multi-Accent Arab Dialects",
      desc: currentLang === 'ar' ? "دعم اللهجات المصرية، السعودية، الشامية، العراقية، المغربية، الخليجية، والفصحى الرصينة." : "Full coverage of major dialects: Egyptian, Saudi, Levantine, Iraqi, North African, Khaleeji, and Classical Fus'ha.",
      badge: "9+ Profiles"
    },
    {
      icon: <Shield className="w-6 h-6 text-[#FF5A6B]" />,
      title: currentLang === 'ar' ? "إدارة المشاريع والمصنفات" : "Voiceover Project Space",
      desc: currentLang === 'ar' ? "نظم تسجيلاتك ونصوصك في مستودعات ملائمة للإنتاج المستقبلي والتعديل وإعادة التوليد الفوري." : "Store your clips, scripts, and master recordings in organized folders. Archive, duplicate, or fine-tune anytime.",
      badge: "Local Hub"
    },
    {
      icon: <Award className="w-6 h-6 text-purple-400" />,
      title: currentLang === 'ar' ? "نظام ترويجي وعمولات" : "Viral Referral Credits",
      desc: currentLang === 'ar' ? "ادعُ أصدقاءك وسجل عملاء جدد لتكسب ما يصل إلى 10,000 نقطة إضافية لكل إحالة مستوفية للشروط." : "Share your link to earn major credits bonuses on successful referrals. Unlock pro seats on total invites milestones.",
      badge: "+10,000 Points"
    }
  ];

  const pricingPlans = [
    {
      name: currentLang === 'ar' ? "الباقة التجريبية (FREE)" : "Free Trial",
      price: "0",
      credits: "1,000",
      desc: currentLang === 'ar' ? "مثالية لتجربة جودة المحرك وتوليف مقاطع قصيرة لأي مشروع شخصي." : "Perfect to test engine capabilities and output test snippets.",
      features: [
        currentLang === 'ar' ? "حصة 1,000 نقطة توليد" : "1,000 generation credits",
        currentLang === 'ar' ? "أصوات قياسية محدودة" : "Standard multi-accent voices",
        currentLang === 'ar' ? "تحسين النصوص الأساسي بالذكاء الاصطناعي" : "Basic AI script optimize",
        currentLang === 'ar' ? "تنزيل بصيغة WAV" : "WAV audio downloads",
        currentLang === 'ar' ? "دعم عبر البريد" : "Email support ticket access"
      ],
      cta: currentLang === 'ar' ? "ابدأ تجربتك المجانية" : "Get Started Now",
      accent: "#101827",
      border: "border-white/5",
      isPro: false,
    },
    {
      name: currentLang === 'ar' ? "باقة المبتدئين (STARTER)" : "Starter Plan",
      price: annualBilling ? "9" : "12",
      credits: "10,000",
      desc: currentLang === 'ar' ? "أفضل خيار للمدونين وصناع المحتوى الناشئين على يوتيوب ومنصات التواصل." : "Best for content creators, vloggers, and social media specialists.",
      features: [
        currentLang === 'ar' ? "حصة 10,000 نقطة شهرياً" : "10,000 credits monthly",
        currentLang === 'ar' ? "إمكانية الوصول لكل اللهجات" : "All local regional dialects",
        currentLang === 'ar' ? "سرعة مضاعفة في معالجة الصوت" : "High-speed rendering queue",
        currentLang === 'ar' ? "أرشيف يتسع لـ 50 مشروع" : "Up to 50 active projects",
        currentLang === 'ar' ? "تحسين متقدم للنصوص وصياغتها" : "Advanced AI text polishing"
      ],
      cta: currentLang === 'ar' ? "اختر باقة المبتدئين" : "Upgrade to Starter",
      accent: "#141D2E",
      border: "border-white/[0.08]",
      isPro: false,
    },
    {
      name: "باقة المحترفين (PRO)",
      price: annualBilling ? "29" : "39",
      credits: "50,000",
      desc: currentLang === 'ar' ? "باقة غير محدودة النقط للمبدعين والأستوديوهات الإنتاجية الكبرى." : "Unlimited allocations tailored for high-output agencies.",
      features: [
        currentLang === 'ar' ? "نقاط PRO غير محدودة للتوليد" : "Unlimited PRO Generations",
        currentLang === 'ar' ? "استنساخ غير محدود للأصوات (Voice Cloning)" : "Unlimited Voice Cloning slots",
        currentLang === 'ar' ? "أصوات فائقة النقاء (Super-HD Studio)" : "Studio Ultra-HD audio synthesis",
        currentLang === 'ar' ? "مستودعات غير محدودة للمشاريع" : "Infinite projects & downloads",
        currentLang === 'ar' ? "دعم برونزي مباشر 24/7" : "Priority tickets direct handling"
      ],
      cta: currentLang === 'ar' ? "اشترك بالباقة البلاتينية" : "Get Unlimited PRO",
      accent: "#111c30",
      border: "border-[#F7B500]/35",
      glow: "shadow-[0_0_25px_rgba(247,181,0,0.15)]",
      isPro: true,
    },
    {
      name: "الشركات (ENTERPRISE)",
      price: "199",
      credits: "∞ Unlimited",
      desc: currentLang === 'ar' ? "مخصصة للشبكات التلفزيونية والمنصات التعليمية ذات المتطلبات اللامحدودة." : "Bespoke service with dedicated voice engineers and customized APIs.",
      features: [
        currentLang === 'ar' ? "وصول كامل للواجهة البرمجية (API Keys)" : "Full REST API access and webhooks",
        currentLang === 'ar' ? "استنساخ أصوات خاص بالشركة" : "Custom private voice models",
        currentLang === 'ar' ? "مدير حساب مخصص تقني" : "Dedicated developer engineer support",
        currentLang === 'ar' ? "فواتير شهرية مرنة للعقود" : "Bespoke billing contracts / SLA",
        currentLang === 'ar' ? "حقوق تجارية كاملة للمصنفات" : "Full corporate legal releases"
      ],
      cta: currentLang === 'ar' ? "تواصل مع المبيعات" : "Contact Sales",
      accent: "#101827",
      border: "border-white/5",
      isPro: false,
    }
  ];

  const faqList = [
    {
      q: currentLang === 'ar' ? "ما هو نظام حساب النقط بـ JOX AI صراحةً؟" : "How does the credits allocation work?",
      a: currentLang === 'ar' ? "كل حرف تقوم بتوليده يستهلك نقطاً. الحساب المجاني يحصل على 1,000 نقطة مجانية. الترقية لباقة المبتدئين تمنحك 10,000 نقطة، بينما تمنحك باقة PRO ما يقارب 50,000 نقطة توليد مع خصائص استنساخ غير محدودة تماماً." : "Every character synthesized consumes basic credits (e.g., 50 credits per standard Generation, 500 for cloning operations). Free accounts get 1k as a bonus. PRO opens up unlimited runs and high-fidelity vocal mastering."
    },
    {
      q: currentLang === 'ar' ? "كيف يمكنني استنساخ صوتي (Voice Cloning)؟" : "How do I clone my own voice?",
      a: currentLang === 'ar' ? "بعد تفعيل باقة PRO، يمكنك الانتقال إلى قسم 'استنساخ الأصوات'، وتسجيل عينة بصوتك الطبيعي لمدة 60 ثانية عبر الميكروفون المدمج، ليقوم نموذج تفوق الذكاء الاصطناعي ببناء الهوية الرقمية لصوتك قابلة للكلام فوراً." : "With a PRO plan active, go to voice-cloning page, record a 60-second raw voice file inside the UI, and our system dynamically structures a digital twin usable instantly for any Arabic script."
    },
    {
      q: currentLang === 'ar' ? "هل يمكنني تنزيل الملفات الصوتية واستخدامها تجاريًا؟" : "Can I download files and use them commercially?",
      a: currentLang === 'ar' ? "نعم بالتأكيد! جميع خططنا المدفوعة (Starter & PRO & Enterprise) تمنحك ترخيصًا تجارياً كاملاً دون قيود لاستخدام الملفات المنتجة على يوتيوب، تيك توك، فيسبوك، التلفاز، والمواد الإعلانية." : "Yes! All subscription plans starting from 'Starter' convey full perpetual, global rights releases for commercial use across podcasts, broadcast, social, and TV."
    },
    {
      q: currentLang === 'ar' ? "ما هي طرق الدفع المدعومة؟" : "What payment gateways are supported?",
      a: currentLang === 'ar' ? "نحن ندعم بوابات دفع آمنة عالمية ومحلية تشمل بطاقات الائتمان (Stripe)، ومحافظ بايبال (PayPal)، وخدمات الدفع السريع فودافون كاش وبطاقات الهاتف وسداد آبل باي بالكامل." : "We process secure global payments, supporting credit cards via Stripe, PayPal, Apple Pay, Google Pay, and regional local payment pathways seamlessly."
    }
  ];

  return (
    <div className="bg-[#070B14] text-gray-100 min-h-screen relative overflow-hidden font-sans text-right" dir="rtl">
      
      {/* Dynamic Visual Glowing Accents */}
      <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-[#00D9FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[5%] w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-[#F7B500]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Landing Navbar */}
      <header className="relative z-50 w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/[0.03]">
        <div className="flex items-center gap-3">
          <div className="flex flex-col text-right">
            <h1 className="text-2xl font-black bg-gradient-to-r from-white via-[#00D9FF] to-indigo-400 bg-clip-text text-transparent">
              JOX AI
            </h1>
            <span className="text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase mt-0.5">
              VOICE STUDIO
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/60">
          <a href="#features" className="hover:text-white transition-colors">الميزات</a>
          <a href="#pricing" className="hover:text-white transition-colors">الأسعار</a>
          <a href="#testimonials" className="hover:text-white transition-colors font-sans">تجارب المستخدمين</a>
          <a href="#faq" className="hover:text-white transition-colors">الأسئلة الشائعة</a>
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={onLogin}
            className="px-4 py-2 rounded-xl text-sm font-bold text-white/80 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            تسجيل الدخول
          </button>
          <button 
            onClick={onStartFree}
            className="px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#00D9FF] hover:bg-[#00c5ee] text-black shadow-lg shadow-[#00D9FF]/15 transition-all cursor-pointer hover:scale-103 active:scale-97"
          >
            {t.startFree}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-20 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101827]/80 border border-white/[0.08] text-xs font-bold text-[#00D9FF] mb-6 shadow-md shadow-black/40">
            <Crown className="w-3.5 h-3.5 fill-[#F7B500] text-[#F7B500]" />
            <span>الجيل الجديد من منصة التوليد الصوتي الاحترافي</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-[1.2] text-white max-w-4xl tracking-tight mb-6">
            {t.heroTitle}
          </h1>

          <p className="text-base md:text-xl text-white/65 max-w-2xl font-medium leading-relaxed mb-10">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full sm:w-auto">
            <button 
              onClick={onStartFree}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-md font-extrabold bg-gradient-to-r from-[#00D9FF] to-blue-500 hover:opacity-95 text-black shadow-xl shadow-[#00D9FF]/20 transition-all cursor-pointer flex items-center justify-center gap-3 hover:-translate-y-0.5"
            >
              <span>{t.startFree}</span>
              <ArrowRight className="w-4 h-4 text-black transform rotate-180" />
            </button>
            <button 
              onClick={onStartFree}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-md font-extrabold bg-[#101827] hover:bg-[#141D2E] border border-white/[0.08] hover:border-white/[0.15] text-white transition-all cursor-pointer flex items-center justify-center gap-2.5 active:scale-98"
            >
              <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              <span>{t.viewDemo}</span>
            </button>
          </div>
        </motion.div>

        {/* Dashboard Preview Representation */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full max-w-5xl mt-16 rounded-2xl border border-white/[0.08] bg-[#101827]/60 overflow-hidden shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent z-10" />

          {/* Window Mock Header */}
          <div className="h-11 px-4 border-b border-white/[0.05] bg-[#0c121e] flex items-center justify-between select-none">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-amber-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/40" />
            </div>
            <span className="text-[10px] font-bold text-white/30 tracking-widest font-mono">JOX VOICE STUDIO AGENT</span>
            <div className="w-12 h-2 rounded-full bg-white/5" />
          </div>

          <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 text-right">
            <div className="w-full md:w-1/3 flex flex-col gap-4 text-right">
              <div className="p-4 bg-[#141D2E]/90 rounded-xl border border-white/[0.05] space-y-3">
                <span className="text-[9px] font-bold text-white/30 block">هوية المؤدي الصوتي</span>
                <div className="flex items-center gap-3 border border-[#00D9FF]/25 p-2 bg-[#00D9FF]/5 rounded-lg justify-start">
                  <div className="w-8 h-8 rounded-lg bg-[#00D9FF] text-black flex items-center justify-center font-bold text-sm">أ</div>
                  <div className="text-right">
                    <span className="text-xs font-black block text-white">الراوي أحمد</span>
                    <span className="text-[9px] text-white/40 block">اللهجة المصرية • وثائقي</span>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-[#141D2E]/90 rounded-xl border border-white/[0.05] space-y-2">
                <span className="text-[9px] font-bold text-white/30 block">المؤثرات والأداء</span>
                <div className="flex justify-between text-[11px] text-white/60"><span>العاطفة</span><span className="text-[#00D9FF]">حماس قوى</span></div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden"><div className="w-4/5 h-full bg-[#00D9FF]" /></div>
              </div>
            </div>
            <div className="w-full md:w-2/3 bg-black/40 rounded-xl border border-white/[0.05] p-5 relative">
              <div className="text-xs font-bold text-[#00D9FF] flex items-center gap-2 justify-end mb-3">
                <span>مسودة النص المحسن</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-sans text-right">
                أهلاً بكم في عالم الإمكانات اللامحدودة! يسر استديو JOX AI أن يقدم لكم هذه التجربة الفريدة في تحويل النصوص المكتوبة إلى معجزات صوتية مسموعة بنبراتكم الخاصة وبلهجات ممتازة في غضون ثوانٍ قليلة.
              </p>
              <div className="absolute bottom-4 left-4 outline-none">
                <div className="h-8 px-3 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-[11px] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 fill-emerald-500 text-emerald-400" />
                  <span>توليف فوري دقيق</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust Grid Stats */}
      <section className="border-t border-b border-white/[0.03] bg-[#101827]/15">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <span className="block text-3xl md:text-4xl font-black text-[#00D9FF] mb-1">99.8%</span>
            <span className="text-xs text-white/40 font-bold font-sans">{t.fast}</span>
          </div>
          <div>
            <span className="block text-3xl md:text-4xl font-black text-indigo-400 mb-1">650,000+</span>
            <span className="text-xs text-white/40 font-bold font-sans">ملف تم إنتاجه</span>
          </div>
          <div>
            <span className="block text-3xl md:text-4xl font-black text-[#F7B500] mb-1">100%</span>
            <span className="text-xs text-white/40 font-bold font-sans">{t.secure}</span>
          </div>
          <div>
            <span className="block text-3xl md:text-4xl font-black text-emerald-400 mb-1">9 اللهجات</span>
            <span className="text-xs text-white/40 font-bold font-sans">{t.unlimited}</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 text-right">
        <div className="max-w-3xl mr-0 mb-16 text-right">
          <h2 className="text-3xl font-black text-white mb-4">{t.featuresTitle}</h2>
          <p className="text-base text-white/50">{t.featuresSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((f, i) => (
            <div 
              key={i} 
              className="p-6 rounded-2xl bg-[#101827] border border-white/[0.04] hover:border-white/[0.1] hover:bg-[#141D2E] transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 p-2 text-[8px] font-black uppercase tracking-wider text-[#00D9FF] bg-[#00D9FF]/5 rounded-br-xl">
                {f.badge}
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-lg font-black text-white mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Comparison */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20 text-right">
        <div className="flex flex-col items-center text-center justify-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-white mb-4">{t.priceTitle}</h2>
          <p className="text-base text-white/50 mb-8">{t.priceSubtitle}</p>
          
          {/* Toggle Billing */}
          <div className="flex items-center gap-3 bg-[#101827] border border-white/[0.06] p-1.5 rounded-xl">
            <button 
              onClick={() => setAnnualBilling(false)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${!annualBilling ? 'bg-white/5 text-white' : 'text-white/40'}`}
            >
              شهرياً
            </button>
            <button 
              onClick={() => setAnnualBilling(true)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${annualBilling ? 'bg-[#F7B500] text-black shadow-md' : 'text-[#F7B500]/70'}`}
            >
              سنوياً
            </button>
          </div>
          <span className="text-[10px] text-amber-400 font-bold font-sans mt-3">{t.priceSave}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pricingPlans.map((p, i) => (
            <div 
              key={i} 
              className={`p-6 rounded-2xl bg-[#101827] border ${p.border} flex flex-col justify-between transition-all duration-300 relative ${p.glow || ''}`}
              style={{ backgroundColor: p.accent }}
            >
              {p.isPro && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-400/10 text-amber-400 border border-amber-400/20 text-[9px] font-black rounded-lg uppercase tracking-widest flex items-center gap-1.5">
                  <Crown className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>العرض الأكثر شعبية</span>
                </div>
              )}

              <div>
                <h3 className="text-lg font-black text-white mb-3">{p.name}</h3>
                <p className="text-xs text-white/40 min-h-[40px] leading-relaxed mb-4">{p.desc}</p>
                
                {/* Price Display */}
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-white font-sans">${p.price}</span>
                  <span className="text-xs text-white/40 block mt-1">/{annualBilling ? 'سنوياً' : 'شهرياً'}</span>
                </div>

                <div className="h-px bg-white/5 my-4" />

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/40">حصة النقط:</span>
                    <span className="font-bold text-white bg-white/5 border border-white/5 rounded-md px-2 py-0.5">{p.credits} pts</span>
                  </div>
                  {p.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex gap-2.5 items-start justify-end text-xs text-white/70">
                      <span className="leading-relaxed">{f}</span>
                      <Check className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={onStartFree}
                className={`w-full py-3 rounded-xl text-xs font-black transition-all cursor-pointer ${p.isPro ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black hover:opacity-95 shadow-md shadow-amber-400/10' : 'bg-white/5 hover:bg-white/10 text-white'}`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-20 text-right bg-[#101827]/10 border-t border-b border-white/[0.02]">
        <div className="max-w-3xl mr-0 mb-12 text-right">
          <h2 className="text-3xl font-black text-white mb-3">{t.reviewTitle}</h2>
          <p className="text-sm text-white/50">آراء ومراجعات رواد الإبداع، وأصحاب البودكاست، ووكالات التسويق الرقمي بـ JOX AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#101827] border border-white/5 relative">
            <div className="flex items-center gap-1.5 text-amber-400 mb-4 justify-end">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              "لقد وفر علينا JOX AI ميزانية مخصصة لاستئجار ممثلي صوت خارجيين. استطعت استنساخ صوتي لتقديم دروسي التعليمية بلهجات عربية أخرى مما تسبب في زيادة تفاعل طلابي بالآلاف!"
            </p>
            <div className="flex items-center gap-3 justify-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-white flex items-center justify-center font-bold text-sm">أ</div>
              <div className="text-right">
                <span className="font-extrabold text-white text-xs block">د. أسعد الحامد</span>
                <span className="text-[10px] text-white/40 block">مدرس أول ومعد بودكاست علمي</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#101827] border border-white/5 relative">
            <div className="flex items-center gap-1.5 text-amber-400 mb-4 justify-end">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              "باقة PRO تمنحنا إنتاجاً صوتياً بلهجة خليجية رفيعة للغاية في دقائق. استخدمناه في حملاتنا التسويقية الرمضانية، والنتائج كانت مذهلة ومقاربة بنسبة 95% لصوت مذيع حقيقي."
            </p>
            <div className="flex items-center gap-3 justify-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm">ش</div>
              <div className="text-right">
                <span className="font-extrabold text-white text-xs block">شهد الرشيدي</span>
                <span className="text-[10px] text-white/40 block">مديرة التسويق لدى وكالة ريف</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#101827] border border-white/5 relative">
            <div className="flex items-center gap-1.5 text-amber-400 mb-4 justify-end">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              "التحسين الذكي للنصوص بالذكاء الاصطناعي هو ميزتي المفضلة. ينسق النص ويضيف الإشارات الدرامية التلقائية ليظهر الملف رصيناً وبنبرات رائعة ومريحة لآذان النظارة."
            </p>
            <div className="flex items-center gap-3 justify-start">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold text-sm">ك</div>
              <div className="text-right">
                <span className="font-extrabold text-white text-xs block">كريم العراقي</span>
                <span className="text-[10px] text-white/40 block">معد فيديوهات يوتيوب تاريخية</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-20 text-right">
        <h2 className="text-3xl font-black text-white text-center mb-10">{t.faqTitle}</h2>
        <div className="space-y-4">
          {faqList.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-[#101827] border border-white/[0.04] rounded-2xl overflow-hidden transition-colors"
            >
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-5 text-right flex items-center justify-between gap-4 font-bold text-white text-sm hover:bg-white/[0.02] cursor-pointer"
              >
                <ChevronDown className={`w-4 h-4 text-[#00D9FF] shrink-0 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                <span>{faq.q}</span>
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-[#0c121e]"
                  >
                    <p className="p-5 text-xs text-white/60 leading-relaxed border-t border-white/[0.03]">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Pre-footer Call to Action */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-center bg-gradient-to-br from-[#101827] to-[#141D2E]/80 border border-white/[0.06] rounded-3xl mb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D9FF]/5 rounded-full blur-[80px]" />
        <h2 className="text-3xl font-black text-white mb-4">جاهز لإبهار جمهورك بأصوات لا تصدق؟</h2>
        <p className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed mb-8">ابدأ الآن معنا بـ 1,000 نقطة مجانية وسجل صوتك وجرب اللهجات الرهيبة في ثوانٍ.</p>
        <button 
          onClick={onStartFree}
          className="px-8 py-3.5 bg-[#00D9FF] hover:bg-[#00c5ee] text-black font-extrabold text-sm rounded-xl transition-all shadow-lg hover:scale-104 shadow-[#00D9FF]/20 cursor-pointer"
        >
          {t.startFree}
        </button>
      </section>

      {/* Elegant Footer */}
      <footer className="border-t border-white/[0.03] bg-[#0c121e]/80 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-right">
          <div>
            <h1 className="text-xl font-black bg-gradient-to-r from-white via-[#00D9FF] to-indigo-400 bg-clip-text text-transparent">JOX AI</h1>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">أفضل منصة توليد واستنساخ وتعليق صوتي احترافي في الشرق الأوسط لمشاريعك وإبداعك الصوتي في ثانية.</p>
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase mb-4">المنتج</h4>
            <ul className="space-y-2 text-xs text-white/50">
              <li>تحويل النص لكلام</li>
              <li>استنساخ الأصوات</li>
              <li>مكتبة الأصوات الفريدة</li>
              <li>الحزم اللغوية</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-xs text-white/50">
              <li>الميزات</li>
              <li>الباقات والخطط</li>
              <li>دليل الاستخدام</li>
              <li>بوابة الدعم المباشر</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase mb-4">الأمن والخصوصية</h4>
            <ul className="space-y-2 text-xs text-white/50">
              <li>اتفاقية الاستخدام</li>
              <li>سياسة حماية الأصوات والمحتوى</li>
              <li>أمن البيانات</li>
              <li>تراخيص الملفات</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between border-t border-white/[0.03] pt-6 text-xs text-white/30 text-center">
          <p>© 2026 استوديو JOX AI الصوتي المبتدئ. جميع الحقوق محفوظة لرواد التعليق الصوتي.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer">العربية</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">English</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
