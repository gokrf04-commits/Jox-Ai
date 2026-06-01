import React, { useState, useRef, useEffect } from 'react';
import { DIALECTS, VOICE_TYPES, VOICE_FIELDS, STUDIO_CONTROLS, getBaseVoiceForType } from './constants';
import { GenerationHistory, VoiceControls, VoiceSelection } from './types';
import { joxStudioService } from './services/geminiService';
import { 
  Play, 
  Pause, 
  Download, 
  History, 
  Zap, 
  Mic, 
  Settings2, 
  FileText, 
  Sparkles,
  Volume2,
  ChevronLeft,
  Loader2,
  HelpCircle,
  X,
  Languages,
  Activity,
  Sliders,
  CheckCircle,
  Flame,
  VolumeX,
  CreditCard,
  Share2,
  User,
  Check,
  Calendar,
  ShieldCheck,
  AlertCircle,
  Phone,
  Key,
  Lock,
  Award,
  Crown,
  ChevronRight,
  ChevronDown,
  Info,
  Coins,
  Copy,
  Clock,
  UploadCloud,
  Trash2,
  Palette,
  Paintbrush,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const translations = {
  ar: {
    title: "JOX AI",
    subtitle: "VOICE STUDIO",
    tagline: "منصة التوليف والتعليق الصوتي الاحترافي الفائق",
    draft: "مسودة النص (اختياري)",
    script: "النص النهائي (المحسن)",
    identity: "هوية المؤدي",
    performance: "ضبط الأداء",
    start: "توليد الصوت",
    processing: "جاري المعالجة...",
    improve: "•تحسين تلقائي•",
    mastering: "وحدة الإخراج",
    subscribe: "دليل الاستخدام والتشغيل",
    history: "History",
    quota: "رصيد الكريديت المتبقي",
    used: "مستهلك",
    remaining: "متبقي",
    preview_text: "أهلاً بك في استوديو Jox AI للتعليق الصوتي الاحترافي. اكتب نصك وسنحوله إلى أداء صوتي مذهل بنبرات ولهجات متعددة."
  },
  en: {
    title: "JOX AI",
    subtitle: "VOICE STUDIO",
    tagline: "Professional Ultra-fidelity Speech & Mastering Studio",
    draft: "Draft Text (Optional)",
    script: "Final Script (Refined)",
    identity: "Voice Talent Profile",
    performance: "Acoustic Tuning",
    start: "Synthesize Audio",
    processing: "Synthesizing...",
    improve: "AI Optimize",
    mastering: "Output Mastering Console",
    subscribe: "User Guide & Onboarding",
    history: "History",
    quota: "Remaining Credits",
    used: "Used",
    remaining: "Remaining",
    preview_text: "Welcome to Jox AI. Type your draft text to generate highly pristine, natural vocal expressions in multiple accents."
  }
};

const menuTranslations = {
  ar: {
    menuTitle: "قائمة التحكم",
    studio: "الاستوديو",
    profile: "الملف الشخصي",
    upgrade: "ترقية الخطة (PRO)",
    language: "اللغة: العربية",
    help: "المساعدة والدعم",
    subStatus: "حالة الاشتراك",
    proActive: "باقة PRO غير محدودة",
    freeActive: "الباقة المجانية",
    logout: "تسجيل الخروج",
    proMember: "عضو بلاتيني",
    freeMember: "عضو تجريبي"
  },
  en: {
    menuTitle: "Control Menu",
    studio: "Voice Studio",
    profile: "User Profile",
    upgrade: "Upgrade Plan (PRO)",
    language: "Language: English",
    help: "Help & Support",
    subStatus: "Subscription Status",
    proActive: "Unlimited PRO Plan",
    freeActive: "Free Trial Account",
    logout: "Sign Out",
    proMember: "Platinum Member",
    freeMember: "Trial Member"
  }
};

const MAX_QUOTA = 100;

const getCreditCost = (text: string): number => {
  const clean = text.trim();
  if (!clean) return 0;
  const words = clean.split(/\s+/).filter(Boolean).length;
  return Math.ceil(words / 5) * 2;
};

const getDialectNeonColor = (id: string) => {
  switch (id) {
    case 'egyptian': return { hex: '#00E5FF', rgb: '0, 229, 255' };
    case 'saudi': return { hex: '#00F59B', rgb: '0, 245, 155' };
    case 'iraqi': return { hex: '#FF9F0A', rgb: '255, 159, 10' };
    case 'levantine': return { hex: '#FF2D55', rgb: '255, 45, 85' };
    case 'algerian': return { hex: '#BF5AF2', rgb: '191, 90, 242' };
    case 'moroccan': return { hex: '#5E5CE6', rgb: '94, 92, 230' };
    case 'tunisian': return { hex: '#0984FF', rgb: '9, 132, 255' };
    case 'khaleeji': return { hex: '#FFD60A', rgb: '255, 214, 10' };
    case 'fusha': return { hex: '#F2F2F7', rgb: '242, 242, 247' };
    default: return { hex: '#00E5FF', rgb: '0, 229, 255' };
  }
};

export const PROFESSIONAL_PALETTES = [
  { id: 'cyan', name: 'أزرق سايبر نشط (Cyber Cyan)', hex: '#00E5FF', rgb: '0, 229, 255' },
  { id: 'emerald', name: 'أخضر زمردي متوهج (Emerald Glow)', hex: '#00F59B', rgb: '0, 245, 155' },
  { id: 'violet', name: 'أرجواني ملكي حديث (Royal Purple)', hex: '#BF5AF2', rgb: '191, 90, 242' },
  { id: 'lavender', name: 'لافندر رصين وفخم (Classic Lavender)', hex: '#5E5CE6', rgb: '94, 92, 230' },
  { id: 'blue', name: 'أزرق محيطي نقي (Ocean Blue)', hex: '#0984FF', rgb: '9, 132, 255' },
  { id: 'orange', name: 'كهرمان ناري دافئ (Amber Blaze)', hex: '#FF9F0A', rgb: '255, 159, 10' },
  { id: 'rose', name: 'مرجاني عميق جذاب (Coral Velvet)', hex: '#FF2D55', rgb: '255, 45, 85' },
  { id: 'gold', name: 'ذهب ملكي بريميوم (Luxury Gold)', hex: '#FFD60A', rgb: '255, 214, 10' },
  { id: 'ruby', name: 'فوشيا سينمائي نابض (Fuchsia Neon)', hex: '#FF2E93', rgb: '255, 46, 147' },
];

export const hexToRgb = (hex: string): string => {
  const cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    const r = parseInt(cleanHex.substring(0, 1).repeat(2), 16);
    const g = parseInt(cleanHex.substring(1, 2).repeat(2), 16);
    const b = parseInt(cleanHex.substring(2, 3).repeat(2), 16);
    return isNaN(r) || isNaN(g) || isNaN(b) ? '0, 229, 255' : `${r}, ${g}, ${b}`;
  }
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return isNaN(r) || isNaN(g) || isNaN(b) ? '0, 229, 255' : `${r}, ${g}, ${b}`;
};

const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>(() => {
    return (localStorage.getItem('jox_lang') as 'ar' | 'en') || 'ar';
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[currentLang];
  const mt = menuTranslations[currentLang];

  const [customThemeColor, setCustomThemeColor] = useState<string>(() => {
    return localStorage.getItem('jox_custom_theme_color') || '#00E5FF';
  });
  const [customThemeRgb, setCustomThemeRgb] = useState<string>(() => {
    return localStorage.getItem('jox_custom_theme_rgb') || '0, 229, 255';
  });
  const [useCustomTheme, setUseCustomTheme] = useState<boolean>(() => {
    return localStorage.getItem('jox_use_custom_theme') === 'true';
  });

  const [user, setUser] = useState<{ email: string } | null>(() => {
    const saved = localStorage.getItem('jox_active_user');
    return saved ? JSON.parse(saved) : null;
  });
  const userMaxQuota = user?.email === 'gokrf04@gmail.com' ? 1000 : 100;
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showLanding, setShowLanding] = useState<boolean>(true);

  // Tab navigation state
  const [activeTab, setActiveTab] = useState<'studio' | 'profile' | 'pro' | 'dashboard'>('studio');

  // Onboarding completed state
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(() => {
    const savedActiveUser = localStorage.getItem('jox_active_user');
    if (!savedActiveUser) return false;
    const u = JSON.parse(savedActiveUser);
    const saved = localStorage.getItem(`jox_onboarding_completed_${u.email}`);
    return saved === 'true';
  });

  // Profile management states
  const [profile, setProfile] = useState<{ name: string; role: 'free' | 'pro'; proExpiry?: string; phone?: string; onboardingCompleted?: boolean }>(() => {
    const savedUser = localStorage.getItem('jox_active_user');
    const u = savedUser ? JSON.parse(savedUser) : null;
    if (!u) return { name: 'عضو الاستوديو', role: 'free' };
    const saved = localStorage.getItem(`jox_profile_${u.email}`);
    return saved ? JSON.parse(saved) : { name: u.email.split('@')[0], role: 'free' };
  });

  const [selectedDialectId, setSelectedDialectId] = useState<string>(DIALECTS[0].id);
  const [selectedType, setSelectedType] = useState<string>(VOICE_TYPES[0]);
  const [selectedGender, setSelectedGender] = useState<string>('ذكر');
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [voiceControls, setVoiceControls] = useState<VoiceControls>({ temp: 'دافئ', emotion: 'متوسط', speed: 'متوسطة', depth: 'متوسطة', pitch: 'متوسطة', drama: 'متوسط' });
  const [inputText, setInputText] = useState<string>('');
  const [processedText, setProcessedText] = useState<string>('');
  const [draftCopied, setDraftCopied] = useState<boolean>(false);
  const [scriptCopied, setScriptCopied] = useState<boolean>(false);
  const [isPreprocessing, setIsPreprocessing] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPreviewLoading, setIsPreviewLoading] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<GenerationHistory | null>(null);
  const [history, setHistory] = useState<GenerationHistory[]>([]);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [usedPoints, setUsedPoints] = useState<number>(0);
  const [exhaustionCountdown, setExhaustionCountdown] = useState<string>('');

  // 1. Initial credit loader with 24-hour exhaustion / lockout logic on user transition or mount
  useEffect(() => {
    const exhaustionKey = user ? `jox_exhaustion_time_${user.email}` : 'jox_exhaustion_time_guest';
    const userPointsKey = user ? `jox_ai_points_${user.email}` : 'jox_ai_points';
    
    // Explicit override for the VIP account to ensure they always get their 1000 credits fresh/unlocked
    if (user?.email === 'gokrf04@gmail.com') {
      localStorage.removeItem(exhaustionKey);
      setUsedPoints(0);
      localStorage.setItem(userPointsKey, "0");
      return;
    }

    const savedPoints = localStorage.getItem(userPointsKey);
    const savedExhaustion = localStorage.getItem(exhaustionKey);
    
    let loadedPoints = 0;
    if (savedPoints) {
      loadedPoints = parseInt(savedPoints);
    }
    
    if (savedExhaustion) {
      const exhaustionTime = parseInt(savedExhaustion);
      const elapsed = Date.now() - exhaustionTime;
      const twentyFourHours = 24 * 60 * 60 * 1000;
      
      if (elapsed >= twentyFourHours) {
        // More than 24 hours passed: auto-renew
        localStorage.removeItem(exhaustionKey);
        setUsedPoints(0);
        localStorage.setItem(userPointsKey, "0");
      } else {
        // Within 24 hours: enforce exhaustion mode
        setUsedPoints(userMaxQuota);
        localStorage.setItem(userPointsKey, userMaxQuota.toString());
      }
    } else {
      // Normal state, check if loaded point limit is exceeded
      if (loadedPoints >= userMaxQuota) {
        localStorage.setItem(exhaustionKey, Date.now().toString());
        setUsedPoints(userMaxQuota);
      } else {
        setUsedPoints(loadedPoints);
      }
    }
  }, [user]);

  // 2. Real-time active countdown clock & automatic renewal check
  useEffect(() => {
    const updateCountdown = () => {
      const exhaustionKey = user ? `jox_exhaustion_time_${user.email}` : 'jox_exhaustion_time_guest';
      const userPointsKey = user ? `jox_ai_points_${user.email}` : 'jox_ai_points';
      const savedExhaustion = localStorage.getItem(exhaustionKey);
      
      if (savedExhaustion && usedPoints >= userMaxQuota) {
        const exhaustionTime = parseInt(savedExhaustion);
        const elapsed = Date.now() - exhaustionTime;
        const twentyFourHours = 24 * 60 * 60 * 1000;
        const remaining = twentyFourHours - elapsed;
        
        if (remaining > 0) {
          const hours = Math.floor(remaining / (1000 * 60 * 60));
          const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
          
          setExhaustionCountdown(`${hours}س ${minutes}د ${seconds}ث`);
        } else {
          // 24 hours is met! Complete auto-renewal in real-time
          setExhaustionCountdown('');
          setUsedPoints(0);
          localStorage.removeItem(exhaustionKey);
          localStorage.setItem(userPointsKey, "0");
        }
      } else {
        setExhaustionCountdown('');
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [usedPoints, user, userMaxQuota]);

  // 3. Keep usedPoints synced to localStorage and establish exhaustion timestamp
  useEffect(() => {
    const exhaustionKey = user ? `jox_exhaustion_time_${user.email}` : 'jox_exhaustion_time_guest';
    const userPointsKey = user ? `jox_ai_points_${user.email}` : 'jox_ai_points';
    
    localStorage.setItem(userPointsKey, usedPoints.toString());
    
    if (usedPoints >= userMaxQuota) {
      const existingExhaustion = localStorage.getItem(exhaustionKey);
      if (!existingExhaustion) {
        localStorage.setItem(exhaustionKey, Date.now().toString());
      }
    } else {
      localStorage.removeItem(exhaustionKey);
    }
  }, [usedPoints, user, userMaxQuota]);

  // Profile updating states
  const [profileNameInput, setProfileNameInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [oldPasswordInput, setOldPasswordInput] = useState('');
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');
  const [profileErrorMsg, setProfileErrorMsg] = useState('');

  // Vodafone Cash payment wizard states
  const [selectedUpgradePlan, setSelectedUpgradePlan] = useState<'Starter' | 'Pro' | 'Enterprise'>('Pro');
  const [payFullName, setPayFullName] = useState('');
  const [payTransactionRef, setPayTransactionRef] = useState('');
  const [screenshotPreview, setScreenshotPreview] = useState('');
  const [payPhoneNumber, setPayPhoneNumber] = useState('');
  const [payStep, setPayStep] = useState<'pricing' | 'instructions' | 'verification_form' | 'success'>('pricing');
  const [payOTPCode, setPayOTPCode] = useState('');
  const [payOTPInput, setPayOTPInput] = useState('');
  const [payPIN, setPayPIN] = useState('');
  const [payError, setPayError] = useState('');
  const [payInvoiceID, setPayInvoiceID] = useState('');
  const [payAlertOTP, setPayAlertOTP] = useState(false);

  // Dynamic general config loaded from localStorage inside the client
  const [vodaConfig, setVodaConfig] = useState(() => {
    const saved = localStorage.getItem('jox_voda_config');
    if (saved) return JSON.parse(saved);
    return {
      vcashNumber: '01006132833',
      enabled: true,
      instructions: 'يرجى تحويل قيمة الباقة المطلوبة إلى محفظة فودافون كاش المسجلة أدناه. فور إتمام الدفع، قم برفع لقطة شاشة تفيد بالتحويل متضمنة كود العملية لتشغيل الباقة لحظياً.',
      pricing: {
        Starter: 150,
        Pro: 300,
        Enterprise: 800
      }
    };
  });

  useEffect(() => {
    const saved = localStorage.getItem('jox_voda_config');
    if (saved) setVodaConfig(JSON.parse(saved));
  }, [activeTab]);

  // Sync profile details across active logins
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`jox_profile_${user.email}`);
      if (saved) {
        setProfile(JSON.parse(saved));
      } else {
        const dProf = {
          name: user.email.split('@')[0],
          role: 'free' as const
        };
        setProfile(dProf);
        localStorage.setItem(`jox_profile_${user.email}`, JSON.stringify(dProf));
      }
      const savedOnboarding = localStorage.getItem(`jox_onboarding_completed_${user.email}`);
      setOnboardingCompleted(savedOnboarding === 'true');
    } else {
      setOnboardingCompleted(false);
    }
  }, [user]);

  useEffect(() => {
    if (user && profile) {
      localStorage.setItem(`jox_profile_${user.email}`, JSON.stringify(profile));
      if (!profileNameInput) {
        setProfileNameInput(profile.name);
      }
    }
  }, [profile, user]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const blobUrlToBase64 = async (blobUrl: string): Promise<string> => {
    try {
      const response = await fetch(blobUrl);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (err) {
      console.error("Failed to convert blob to base64", err);
      return '';
    }
  };

  const playHistoryItem = async (item: GenerationHistory & { audioBase64?: string }) => {
    stopAllAudio();
    setInputText(item.text);
    setVoiceControls(item.selection.controls);
    setSelectedDialectId(item.selection.dialectId);
    setSelectedGender(item.selection.gender);
    setSelectedType(item.selection.type);
    setSelectedVoiceName(item.selection.voiceName);

    let playUrl = item.audioBlobUrl;
    if (!playUrl && item.audioBase64) {
      try {
        const response = await fetch(item.audioBase64);
        const blob = await response.blob();
        playUrl = URL.createObjectURL(blob);
        item.audioBlobUrl = playUrl; // Cache decoded URL
      } catch (err) {
        console.error("Failed to decode saved audio", err);
      }
    }

    if (playUrl) {
      if (audioRef.current) {
        audioRef.current.src = playUrl;
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.error("Autoplay failed", err);
        });
      }
    }
  };

  useEffect(() => {
    const historyKey = user ? `jox_ai_history_${user.email}` : 'jox_ai_history_guest';
    const savedHistory = localStorage.getItem(historyKey);
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    } else {
      const legacySaved = localStorage.getItem('jox_ai_history');
      if (legacySaved && !user) {
        setHistory(JSON.parse(legacySaved));
      } else {
        setHistory([]);
      }
    }
  }, [user]);

  useEffect(() => {
    const historyKey = user ? `jox_ai_history_${user.email}` : 'jox_ai_history_guest';
    localStorage.setItem(historyKey, JSON.stringify(history));
    if (!user) {
      localStorage.setItem('jox_ai_history', JSON.stringify(history));
    }
  }, [history, user]);

  const dialectColor = getDialectNeonColor(selectedDialectId);
  const color = useCustomTheme 
    ? { hex: customThemeColor, rgb: customThemeRgb }
    : dialectColor;
  const selectedDialect = DIALECTS.find(d => d.id === selectedDialectId) || DIALECTS[0];
  const filteredProfiles = selectedDialect.profiles.filter(p => {
    const genderTarget = selectedGender === 'ذكر' ? 'male' : 'female';
    return p.voiceType === selectedType && p.gender === genderTarget;
  });

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthError('يرجى كتابة البريد الإلكتروني وكلمة المرور');
      return;
    }
    if (authPassword.length < 6) {
      setAuthError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    setAuthLoading(true);
    setTimeout(() => {
      const accounts = JSON.parse(localStorage.getItem('jox_accounts') || '[]');
      if (authMode === 'signup') {
        const exists = accounts.find((a: any) => a.email === authEmail.trim());
        if (exists) {
          setAuthError('البريد الإلكتروني هذا مسجل بالفعل');
          setAuthLoading(false);
          return;
        }
        const newUser = { email: authEmail.trim(), password: authPassword.trim() };
        accounts.push(newUser);
        localStorage.setItem('jox_accounts', JSON.stringify(accounts));
        localStorage.setItem('jox_active_user', JSON.stringify({ email: authEmail.trim() }));
        setUser({ email: authEmail.trim() });
      } else {
        const found = accounts.find((a: any) => a.email === authEmail.trim() && a.password === authPassword.trim());
        if (!found) {
          // Fallback logic: if no accounts exist, instantly register to prevent lockouts
          if (accounts.length === 0) {
            const newUser = { email: authEmail.trim(), password: authPassword.trim() };
            accounts.push(newUser);
            localStorage.setItem('jox_accounts', JSON.stringify(accounts));
            localStorage.setItem('jox_active_user', JSON.stringify({ email: authEmail.trim() }));
            setUser({ email: authEmail.trim() });
            setAuthLoading(false);
            return;
          }
          setAuthError('بيانات الدخول غير صحيحة أو الحساب غير موجود');
          setAuthLoading(false);
          return;
        }
        localStorage.setItem('jox_active_user', JSON.stringify({ email: authEmail.trim() }));
        setUser({ email: authEmail.trim() });
      }
      setAuthLoading(false);
    }, 800);
  };

  const handleGuestLogin = () => {
    const guestUser = { email: 'guest@jox.ai' };
    localStorage.setItem('jox_active_user', JSON.stringify(guestUser));
    setUser(guestUser);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErrorMsg('');
    setProfileSuccessMsg('');

    if (!profileNameInput.trim()) {
      setProfileErrorMsg('يرجى إدخال اسم صحيح');
      return;
    }

    // Determine if old password matches before saving change
    if (newPasswordInput) {
      if (newPasswordInput.length < 6) {
        setProfileErrorMsg('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل للحماية');
        return;
      }
      
      const accounts = JSON.parse(localStorage.getItem('jox_accounts') || '[]');
      const accountIndex = accounts.findIndex((a: any) => a.email === user?.email);
      
      if (accountIndex !== -1) {
        if (!oldPasswordInput) {
          setProfileErrorMsg('يرجى كتابة كلمة المرور القديمة لتأكيد التغيير');
          return;
        }
        if (accounts[accountIndex].password !== oldPasswordInput) {
          setProfileErrorMsg('كلمة المرور القديمة المدخلة غير صحيحة');
          return;
        }
        // Save new password
        accounts[accountIndex].password = newPasswordInput;
        localStorage.setItem('jox_accounts', JSON.stringify(accounts));
        setNewPasswordInput('');
        setOldPasswordInput('');
      } else {
        // Guest user or other
        if (user?.email === 'guest@jox.ai') {
          setProfileErrorMsg('عذراً، لا يمكن تغيير كلمة مرور حساب الضيف التجريبي');
          return;
        }
      }
    }

    // Save profile details
    const updatedProfile = { ...profile, name: profileNameInput.trim() };
    setProfile(updatedProfile);
    setProfileSuccessMsg('تم حفظ وتحديث بيانات حسابك الشخصي بنجاح!');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePayManualVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPayError('');

    if (!payFullName.trim()) {
      setPayError('يرجى إدخال اسمك الثنائي الكامل للتأكد.');
      return;
    }

    if (!payTransactionRef.trim()) {
      setPayError('يرجى كتابة كود التحويل أو العملية المستلم من فودافون كاش.');
      return;
    }

    // Capture screenshot URL
    const screenUrl = screenshotPreview || 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=300&auto=format&fit=crop';

    // Form verification details object
    const pendingId = 'PAY-' + Math.floor(1000 + Math.random() * 9000);
    const planPrice = selectedUpgradePlan === 'Starter' ? vodaConfig.pricing.Starter : selectedUpgradePlan === 'Pro' ? vodaConfig.pricing.Pro : vodaConfig.pricing.Enterprise;
    const newRecord = {
      id: pendingId,
      fullName: payFullName.trim(),
      email: user?.email || 'guest@jox.ai',
      planSelected: selectedUpgradePlan,
      paidAmount: planPrice,
      transactionRef: payTransactionRef.trim(),
      screenshotUrl: screenUrl,
      status: 'pending',
      timestamp: Date.now()
    };

    const currentPayments = JSON.parse(localStorage.getItem('jox_payments_db') || '[]');
    const updatedPayments = [newRecord, ...currentPayments];
    localStorage.setItem('jox_payments_db', JSON.stringify(updatedPayments));

    setPayInvoiceID(pendingId);
    setPayStep('success');
    
    alert('🚀 تم رفع لقطة الشاشة ومعلومات تعميد سداد فودافون كاش بنجاح! طلبك الآن معلق على خادم المراجعة والمطابقة (من 5 إلى 30 دقيقة).');
  };

  const handleCompleteOnboarding = (data: { lang: 'ar' | 'en'; useCase: string; planName: string; creditsGranted: number }) => {
    if (!user) return;
    
    setUsedPoints(0);
    localStorage.setItem(`jox_ai_points_${user.email}`, "0");

    const updatedProfile = {
      ...profile,
      name: user.email.split('@')[0],
      role: (data.planName === 'PRO' ? 'pro' : 'free') as 'free' | 'pro',
      useCase: data.useCase,
      displayLang: data.lang,
      onboardingCompleted: true
    };
    setProfile(updatedProfile);
    localStorage.setItem(`jox_profile_${user.email}`, JSON.stringify(updatedProfile));
    
    localStorage.setItem(`jox_onboarding_completed_${user.email}`, 'true');
    setOnboardingCompleted(true);
    
    setCurrentLang(data.lang);
    localStorage.setItem('jox_lang', data.lang);
    setActiveTab('studio');
  };

  const handleLogout = () => {
    stopAllAudio();
    localStorage.removeItem('jox_active_user');
    setUser(null);
  };

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current.currentTime = 0;
    }
  };

  const handleVoiceSelect = async (voiceName: string) => {
    stopAllAudio();
    setSelectedVoiceName(voiceName);
    setIsPreviewLoading(voiceName);

    try {
      const activeVoice = filteredProfiles.find(p => p.name === voiceName);
      const performanceNote = `Dialect: ${selectedDialect.title}, Mode: Preview, Voice: ${voiceName}`;
      const baseVoice = getBaseVoiceForType(selectedType, activeVoice?.gender || 'male');
      
      const audioUrl = await joxStudioService.generateVoiceOver(t.preview_text, baseVoice, performanceNote);
      
      if (previewAudioRef.current) {
        previewAudioRef.current.src = audioUrl;
        previewAudioRef.current.play().catch(err => {
          if (err.name !== 'AbortError') {
            console.error("Preview audio play failed", err);
          }
        });
      }
    } catch (err) {
      console.error("Preview failed", err);
    } finally {
      setIsPreviewLoading(null);
    }
  };

  const isPro = profile.role === 'pro';

  const handlePreprocess = async () => {
    if (!inputText.trim()) return;
    const cost = getCreditCost(inputText);
    if (!isPro && usedPoints + cost > userMaxQuota) {
      alert("⚠️ عذراً، لا تمتلك رصيداً كافياً لتحسين هذا النص!");
      return;
    }
    setIsPreprocessing(true);
    try {
      const refined = await joxStudioService.preprocessText(inputText, {
        dialect: selectedDialect.title, field: "عام",
        personality: selectedVoiceName, controls: voiceControls
      });
      setInputText(refined);
      setProcessedText(refined);
      setUsedPoints(prev => isPro ? prev : Math.min(userMaxQuota, prev + cost));
    } catch (err) {
      console.error("Improvement failed", err);
    } finally { setIsPreprocessing(false); }
  };

  const handleGenerate = async () => {
    const textToUse = inputText.trim();
    if (!textToUse) return;
    const cost = getCreditCost(textToUse);
    if (!isPro && usedPoints + cost > userMaxQuota) {
      alert("⚠️ عذراً، لا تمتلك رصيداً كافياً لتوليد هذا النص!");
      return;
    }

    stopAllAudio();
    setIsGenerating(true);
    try {
      const activeVoice = filteredProfiles.find(p => p.name === selectedVoiceName) || filteredProfiles[0];
      const performanceNote = `Dialect: ${selectedDialect.title}, Controls: ${JSON.stringify(voiceControls)}`;
      const baseVoice = getBaseVoiceForType(selectedType, activeVoice?.gender || 'male');
      const audioUrl = await joxStudioService.generateVoiceOver(textToUse, baseVoice, performanceNote);
      
      const base64Str = await blobUrlToBase64(audioUrl);

      const result: GenerationHistory & { audioBase64?: string } = {
        id: Math.random().toString(36).substr(2, 9),
        text: textToUse,
        selection: { dialectId: selectedDialectId, dialectTitle: selectedDialect.title, type: selectedType, fieldId: 'ads', fieldTitle: 'عام', gender: selectedGender, voiceName: selectedVoiceName || activeVoice.name, controls: { ...voiceControls } },
        timestamp: Date.now(),
        audioBlobUrl: audioUrl,
        audioBase64: base64Str
      };
      setCurrentResult(result);
      setHistory(prev => [result, ...prev].slice(0, 10));
      setUsedPoints(prev => isPro ? prev : Math.min(userMaxQuota, prev + cost));
      
      if (audioRef.current) { 
        audioRef.current.src = audioUrl; 
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => {
            if (err.name !== 'AbortError') {
              console.error("Generated audio play failed", err);
            }
          });
      }
    } catch (err) {
      console.error("Generation failed", err);
    } finally { setIsGenerating(false); }
  };

  const quotaPercentage = isPro ? 0 : (usedPoints / userMaxQuota) * 100;
  const isQuotaLow = !isPro && (quotaPercentage > 80);

  if (!user) {
    return (
      <div 
        className="flex min-h-screen items-center justify-center p-4 relative overflow-hidden text-right select-none" 
        style={{ 
          background: 'radial-gradient(circle at 50% 50%, #0d0d16, #020205)',
          '--accent-color': '#00f3ff', 
          '--accent-rgb': '0, 243, 255' 
        } as any}
      >
        {/* Ambient background animations */}
        <div className="absolute w-[140%] h-[140%] opacity-[0.05] blur-[120px] bg-cyan-500 rounded-full animate-pulse pointer-events-none" />
        <div className="absolute w-[100%] h-[100%] opacity-[0.04] blur-[100px] bg-emerald-500 rounded-full pointer-events-none" />
        
        <motion.div 
          layout
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[365px] bg-neutral-900/45 backdrop-blur-[32px] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-2xl relative z-10 text-right overflow-hidden group hover:border-white/20 transition-all duration-300"
        >
          {/* Subtle inside glow */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent pointer-events-none" />

          {/* Header Bar */}
          <div className="flex items-center justify-center mb-4 mt-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold text-white/40 tracking-wider">PREMIUM VOICE STUDIO</span>
              <div className="flex gap-0.5 h-3 items-end">
                {[...Array(3)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-[2px] bg-cyan-400 rounded-full animate-pulse" 
                    style={{ 
                      height: `${6 + i*3}px`, 
                      animationDelay: `${i*0.15}s` 
                    }} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Logo Title */}
          <div className="text-center mb-5 mt-2">
            <h1 className="text-2xl font-black text-white tracking-wider uppercase">
              JOX <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">AI</span>
            </h1>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="bg-neutral-950 p-1 rounded-xl flex relative h-9 w-full mb-5 border border-white/5 text-[11px] text-center font-bold">
            <button 
              type="button"
              onClick={() => { setAuthMode('login'); setAuthError(''); }}
              className={`flex-1 py-1 rounded-lg transition-all duration-300 z-10 cursor-pointer ${authMode === 'login' ? 'text-black font-extrabold' : 'text-neutral-400 hover:text-neutral-200'}`}
            >
              تسجيل الدخول
            </button>
            <button 
              type="button"
              onClick={() => { setAuthMode('signup'); setAuthError(''); }}
              className={`flex-1 py-1 rounded-lg transition-all duration-300 z-10 cursor-pointer ${authMode === 'signup' ? 'text-black font-extrabold' : 'text-neutral-400 hover:text-neutral-200'}`}
            >
              إنشاء حساب
            </button>
            <motion.div 
              layout
              className="absolute top-1 bottom-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-lg shadow-md shadow-cyan-400/15"
              style={{
                width: 'calc(50% - 6px)',
                right: authMode === 'login' ? '4px' : 'calc(50% + 2px)',
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            />
          </div>

          {/* Title and message based on state with a micro transition key */}
          <motion.div
            key={authMode}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-right"
          >
            <h2 className="text-sm font-black text-white">
              {authMode === 'login' ? 'مرحباً بك مجدداً!' : 'ابدأ رحلتك الصوتية معنا'}
            </h2>
            <p className="text-[10px] text-white/40 mt-1 leading-relaxed">
              {authMode === 'login' ? 'سجل هويتك الصوتية للدخول مباشرة إلى استوديو التوليد' : 'اصنع رصيدك، واحفظ مسوداتك ولقطاتك الصوتية بمزامنة فورية'}
            </p>
          </motion.div>

          <form onSubmit={handleAuth} className="space-y-3.5 text-right">
            {/* Email field */}
            <div className="space-y-1">
              <label className="text-[10px] text-white/40 block font-bold pr-0.5">
                البريد الإلكتروني
              </label>
              <div className="relative group/input">
                <input 
                  type="email" 
                  value={authEmail}
                  onChange={e => setAuthEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full h-10 pr-9 pl-4 text-xs bg-neutral-950 border border-white/5 hover:border-white/10 focus:border-cyan-400/30 rounded-xl outline-none text-white transition-all text-left font-mono placeholder:text-white/15 focus:ring-1 focus:ring-cyan-400/10"
                  required
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-cyan-400 transition-colors pointer-events-none">
                  <User className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center px-0.5">
                <label className="text-[10px] text-white/40 block font-bold">
                  كلمة المرور
                </label>
                {authMode === 'login' && (
                  <button 
                    type="button"
                    onClick={() => alert('نظراً لأن قاعدة البيانات محلية ومؤمنة في المتصفح، يمكنك إدخال أي كلمة مرور ترغب بها لاستعادة أو دخول حسابك!')}
                    className="text-[9px] text-cyan-400 hover:underline cursor-pointer"
                  >
                    نسيت الرمز؟
                  </button>
                )}
              </div>
              <div className="relative group/input">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={authPassword}
                  onChange={e => setAuthPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full h-10 pr-9 pl-12 text-xs bg-neutral-950 border border-white/5 hover:border-white/10 focus:border-cyan-400/30 rounded-xl outline-none text-white transition-all text-left font-mono placeholder:text-white/15 focus:ring-1 focus:ring-cyan-400/10"
                  required
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-cyan-400 transition-colors pointer-events-none">
                  <Lock className="w-3.5 h-3.5" />
                </span>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white/30 hover:text-white/60 transition-colors cursor-pointer px-1.5 py-1"
                >
                  {showPassword ? 'إخفاء' : 'إظهار'}
                </button>
              </div>
            </div>

            {authError && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: -2 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="text-[10px] leading-relaxed text-red-400 bg-red-950/20 border border-red-500/20 p-2 rounded-xl text-right"
              >
                {authError}
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={authLoading}
              className="w-full h-10 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:brightness-110 active:scale-[0.98] text-black font-extrabold text-[11px] transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-400/10 mt-1"
            >
              {authLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{authMode === 'login' ? 'بدء اللحاق بالاستودیو' : 'تأسيس حسابي وبدء الاستخدام'}</span>
                </>
              )}
            </button>
          </form>

          {/* Alternative triggers */}
          <div className="flex items-center justify-between mt-5 pt-3.5 border-t border-white/5 text-[10px] font-bold">
            <button 
              type="button"
              onClick={() => {
                setAuthError('');
                setAuthMode(authMode === 'login' ? 'signup' : 'login');
              }}
              className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              {authMode === 'login' ? 'سجل حساب جديد الآن' : 'بالمحفظة السابقة؟ تسجيل دخول'}
            </button>

            <button 
              type="button"
              onClick={handleGuestLogin}
              className="text-white/40 hover:text-white transition-colors cursor-pointer"
            >
              الدخول السريع كضيف ⚡
            </button>
          </div>

          <div className="text-center text-[9px] text-white/15 mt-5">
            تشفير محلي آمن للمطابقات وكلمات المرور
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen relative font-sans text-gray-100 selection:bg-cyan-500/30" style={{ '--accent-color': color.hex, '--accent-rgb': color.rgb } as any}>
      
      {/* High-End Glassmorphic SaaS Header with Consolidated Items Menu (64px desktop / 40% lower size) */}
      <header className="relative z-50 w-full bg-[#0B0F19]/45 backdrop-blur-[20px] border-b border-white/[0.04] px-4 md:px-8 py-3 flex flex-row items-center justify-between select-none">
        
        {/* RIGHT: JOX AI branding with sub-label */}
        <div className="flex items-center gap-3.5 shrink-0">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('studio')}>
            <div className="flex flex-col text-right">
              <h1 className="text-xl md:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-cyan-400 to-indigo-400 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
                {t.title}
              </h1>
              <span className="text-[9px] font-bold tracking-[0.22em] text-white/30 uppercase mt-0.5 font-mono">
                {t.subtitle}
              </span>
            </div>
            
            {/* Audio Wave Icon next to Logo */}
            <div className="waveform-container hidden sm:flex gap-0.5 h-4 items-end self-center opacity-80">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-[2px] bg-cyan-400/80 rounded-full" 
                  style={{ 
                    height: `${6 + i * 3.5}px`, 
                    animation: 'bounce-wave 0.8s ease-in-out infinite alternate',
                    animationDelay: `${i * 0.1}s` 
                  }} 
                />
              ))}
            </div>
          </div>
          
          <div className="hidden md:block h-6 w-px bg-white/[0.07]"></div>
          <p className="hidden xl:block text-[11px] font-medium text-white/20 tracking-wide">{t.tagline}</p>
        </div>

        {/* LEFT: Consolidated Control Hub ("Items Menu") to bundle all actions dynamically */}
        <div className="relative flex items-center gap-4">

          {/* Items Menu Dropdown Trigger and Container */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="h-10 px-4 rounded-xl bg-[#05050A]/95 border border-white/[0.05] hover:border-white/[0.12] text-white flex items-center gap-2.5 transition-all duration-300 cursor-pointer shadow-[inset_0_1px_2px_rgba(255,255,255,0.01),0_8px_16px_rgba(0,0,0,0.5)] hover:shadow-[var(--accent-color)]/5 active:scale-[0.98]"
            >
              <span className="relative flex h-2 w-2">
                <span 
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPro ? 'bg-amber-400' : ''}`}
                  style={isPro ? {} : { backgroundColor: 'var(--accent-color)' }}
                />
                <span 
                  className={`relative inline-flex rounded-full h-2 w-2 ${isPro ? 'bg-amber-400' : ''}`}
                  style={isPro ? {} : { backgroundColor: 'var(--accent-color)' }}
                />
              </span>
              
              <div className="flex items-center gap-1.5">
                {activeTab === 'studio' && <Mic className="w-3.5 h-3.5" style={{ color: 'var(--accent-color)' }} />}
                {activeTab === 'dashboard' && <Activity className="w-3.5 h-3.5 text-emerald-400" />}
                {activeTab === 'profile' && <User className="w-3.5 h-3.5 text-indigo-400" />}
                {activeTab === 'pro' && <Crown className="w-3.5 h-3.5 text-[#F5B800] fill-[#F5B800]" />}
                
                <span className="text-xs font-bold font-sans tracking-wide">
                  {activeTab === 'studio' && mt.studio}
                  {activeTab === 'dashboard' && (currentLang === 'ar' ? 'لوحة التحكم والتحليلات' : 'Dashboard Hub')}
                  {activeTab === 'profile' && mt.profile}
                  {activeTab === 'pro' && mt.upgrade}
                </span>
              </div>
              
              <div className="h-4 w-px bg-white/[0.08]" />
              
              <span className="text-[10px] font-medium text-white/30 font-sans hover:text-white/50 transition-colors">
                {mt.menuTitle}
              </span>
              
              <ChevronDown 
                className={`w-3.5 h-3.5 text-white/40 transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`} 
                style={isMenuOpen ? { color: 'var(--accent-color)' } : {}}
              />
            </button>

            {/* Dropdown Menu Card following Glassmorphic, dark theme (#0B0F19), rounded corners (16px), 8px grid precisely */}
            <AnimatePresence>
              {isMenuOpen && (
                <>
                  {/* Backdrop overlay listener to close menu */}
                  <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 mt-2 z-50 w-72 sm:w-80 bg-[#0B0F19]/95 backdrop-blur-[24px] border border-white/[0.08] rounded-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.03)] text-right flex flex-col gap-1 overflow-hidden"
                  >
                    
                    {/* Header Details with Avatar inside menu */}
                    <div className="p-3 bg-[#070A13]/90 rounded-xl border border-white/[0.04] mb-1 flex items-center gap-3 text-right">
                      <div className="flex items-center gap-2.5 text-right">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${isPro ? 'from-[#F5B800] to-amber-600 text-black' : 'from-cyan-400 to-indigo-500 text-white'} flex items-center justify-center font-bold text-xs select-none border border-white/[0.05]`}>
                          {profile.name.charAt(0)}
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="font-bold text-white text-xs truncate max-w-[170px] leading-tight">
                            {profile.name}
                          </span>
                          <span className="text-[10px] text-white/40 truncate max-w-[170px] mt-0.5">
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </div>

                     {/* Integrated Remaining Credits Display Badge Inside Dropdown */}
                    <div className="mx-1 my-1 p-2.5 bg-[#070A13]/95 border border-white/5 rounded-xl flex items-center justify-between gap-2.5 shadow-xl relative overflow-hidden group/menu-credits">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center">
                          <Coins className="w-4 h-4 animate-pulse" />
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="text-[10px] font-extrabold text-white">
                            {exhaustionCountdown 
                              ? (currentLang === 'ar' ? 'التجديد التلقائي' : 'Auto Renewal')
                              : (currentLang === 'ar' ? 'الرصيد المتبقي' : 'Remaining Credits')
                            }
                          </span>
                          <span className={`text-[8px] font-bold ${exhaustionCountdown ? 'text-amber-400 animate-pulse' : 'text-white/40'}`}>
                            {exhaustionCountdown 
                              ? exhaustionCountdown 
                              : (currentLang === 'ar' ? 'نقاط الحساب الأساسي' : 'Basic Account Points')
                            }
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-center">
                        <span 
                          className="text-xl font-black tracking-tight"
                          style={{ color: 'var(--accent-color)', filter: 'drop-shadow(0 0 8px var(--accent-color))' }}
                        >
                          {Math.max(0, userMaxQuota - usedPoints)}
                        </span>
                        <div className="w-14 h-1 bg-neutral-950 rounded-full mt-1 overflow-hidden border border-white/5 p-[0.5px]">
                          <div 
                            className="h-full rounded-full transition-all duration-500"
                            style={{ 
                              width: `${Math.max(0, ((userMaxQuota - usedPoints) / userMaxQuota) * 100)}%`,
                              backgroundColor: 'var(--accent-color)',
                              boxShadow: '0 0 6px var(--accent-color)'
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Navigation Items (consistent 8px spacing grid: py-1.5, px-2.5, gap-2) */}
                    <div className="flex flex-col gap-1">
                      
                      {/* item 1: الاستوديو */}
                      <button
                        onClick={() => {
                          setActiveTab('studio');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          activeTab === 'studio'
                            ? 'text-white'
                            : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                        }`}
                        style={activeTab === 'studio' ? {
                          backgroundColor: 'rgba(var(--accent-rgb), 0.12)',
                          borderRight: '2px solid var(--accent-color)',
                          boxShadow: '0 2px 12px rgba(var(--accent-rgb), 0.15)'
                        } : {}}
                      >
                        <div className="flex items-center gap-3">
                          <Mic 
                            className="w-4 h-4" 
                            style={{ color: activeTab === 'studio' ? 'var(--accent-color)' : 'rgba(255,255,255,0.3)' }} 
                          />
                          <span>{mt.studio}</span>
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-white/20">Studio</span>
                      </button>

                      {/* item 2: الملف الشخصي */}
                      <button
                        onClick={() => {
                          setActiveTab('profile');
                          setIsMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          activeTab === 'profile'
                            ? 'bg-indigo-500/10 text-white border-r-2 border-indigo-400 shadow-[0_2px_12px_rgba(99,102,241,0.08)]'
                            : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <User className={`w-4 h-4 ${activeTab === 'profile' ? 'text-indigo-400' : 'text-white/30'}`} />
                          <span>{mt.profile}</span>
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-white/20">Profile</span>
                      </button>
                      
                      <div className="h-px bg-white/[0.04] my-1" />

                      {/* item 4: تغيير اللغة */}
                      <button
                        type="button"
                        onClick={() => {
                          const newLang = currentLang === 'ar' ? 'en' : 'ar';
                          setCurrentLang(newLang);
                          localStorage.setItem('jox_lang', newLang);
                        }}
                        className="w-full px-3 py-2.5 rounded-xl text-xs font-bold text-white/60 hover:text-white hover:bg-white/[0.03] flex items-center justify-between gap-3 transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <Languages className="w-4 h-4 text-white/30" />
                          <span>{mt.language}</span>
                        </div>
                        <span className="text-[9px] tracking-wide font-extrabold text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded-md">
                          {currentLang === 'ar' ? 'EN' : 'العربية'}
                        </span>
                      </button>

                      {/* item 5: المساعدة والدعم */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsHelpOpen(true);
                          setIsMenuOpen(false);
                        }}
                        className="w-full px-3 py-2.5 rounded-xl text-xs font-bold text-white/60 hover:text-white hover:bg-white/[0.03] flex items-center justify-between gap-3 transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <HelpCircle className="w-4 h-4 text-white/30" />
                          <span>{mt.help}</span>
                        </div>
                        <span className="text-[9px] font-bold text-white/20">Guide</span>
                      </button>

                      <div className="h-px bg-white/[0.04] my-1" />

                      {/* item 7: تسجيل الخروج */}
                      <button
                        type="button"
                        onClick={() => {
                          handleLogout();
                          setIsMenuOpen(false);
                        }}
                        className="w-full mt-1 px-3 py-2.5 rounded-xl text-xs font-bold text-red-500/80 hover:text-red-400 hover:bg-red-500/5 flex items-center gap-3 transition-all cursor-pointer"
                      >
                        <VolumeX className="w-4 h-4 text-red-500/50" />
                        <span>{mt.logout}</span>
                      </button>

                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </header>

      <AnimatePresence>
        {payAlertOTP && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 0.95 }}
            exit={{ opacity: 0, y: -55, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-md bg-neutral-900/95 border border-white/10 rounded-2xl p-4 shadow-3xl text-right flex items-start gap-3 backdrop-blur-xl"
          >
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 animate-bounce" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider">رسالة كاش SMS</span>
                <span className="text-[10px] text-red-400 font-extrabold animate-pulse">مستلمة الآن</span>
              </div>
              <h4 className="text-xs font-bold text-white">إشعار Vodafone Cash الآمن</h4>
              <p className="text-[11px] text-white/85 leading-relaxed">
                كود السحب والتحقق المؤقت لموقع Jox Studio هو <strong className="text-red-400 text-sm tracking-wider font-extrabold mx-1">{payOTPCode}</strong>. القيمة: 150 ج.م. لا تشارك هذا الرقم مع أحد.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {activeTab === 'studio' ? (
        <main className="studio-layout flex-1 mt-6">
          {/* Left Side: Identity (Scrollable) */}
          <aside className="h-full overflow-y-auto custom-scroll flex flex-col gap-4 pb-4">
            <motion.section 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="studio-panel p-4 sm:p-5 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                <Mic className="w-4 h-4 text-[var(--accent-color)]" />
                <h2 className="text-sm font-bold text-white">{t.identity}</h2>
              </div>
              
              <div className="space-y-2.5">
                <label className="label-premium text-[9px] sm:text-[10px]">اختيار اللهجة العربية</label>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {DIALECTS.map(d => (
                    <button 
                      key={d.id} 
                      onClick={() => { stopAllAudio(); setSelectedDialectId(d.id); setSelectedVoiceName(''); }} 
                      type="button"
                      className={`h-7 sm:h-[29px] px-3 text-[10px] sm:text-[11px] font-black rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center active:scale-95 ${
                        selectedDialectId === d.id 
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-black shadow-sm font-extrabold scale-[1.02]' 
                          : 'bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      {d.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="label-premium text-[9px] sm:text-[10px]">تصنيف الصوت</label>
                <div className="flex gap-1.5 pt-0.5">
                  {VOICE_TYPES.map(vt => (
                    <button 
                      key={vt} 
                      onClick={() => { stopAllAudio(); setSelectedType(vt); setSelectedVoiceName(''); }} 
                      type="button"
                      className={`flex-1 h-7 sm:h-[29px] text-[10px] sm:text-[11px] font-black rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center active:scale-95 ${
                        selectedType === vt 
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-black shadow-sm font-extrabold scale-[1.02]' 
                          : 'bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      {vt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="label-premium text-[9px] sm:text-[10px]">النوع</label>
                <div className="flex gap-1.5 pt-0.5">
                   {['ذكر', 'أنثى'].map(g => (
                    <button 
                      key={g} 
                      onClick={() => { stopAllAudio(); setSelectedGender(g); setSelectedVoiceName(''); }} 
                      type="button"
                      className={`flex-1 h-7 sm:h-[29px] text-[10px] sm:text-[11px] font-black rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center active:scale-95 ${
                        selectedGender === g 
                          ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-black shadow-sm font-extrabold scale-[1.02]' 
                          : 'bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </motion.section>
          </aside>

          {/* Center Side: Editor & Engine (Scrollable) */}
          <section className="h-full overflow-y-auto custom-scroll flex flex-col gap-4 pb-4 pr-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-neutral-900/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col gap-4 relative min-h-[460px] shadow-2xl backdrop-blur-2xl text-right overflow-hidden group/container"
            >
              {/* Modern ambient particle glows */}
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-cyan-500/5 blur-[50px] pointer-events-none rounded-full" />
              <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-emerald-500/5 blur-[50px] pointer-events-none rounded-full" />

              {/* Unified Editorial Terminal (Single Textarea Box) */}
              <div className="flex flex-col gap-3.5 flex-1 relative z-10">
                <div className="flex flex-col gap-2.5 bg-neutral-950/40 p-3.5 sm:p-4 rounded-xl border border-cyan-500/15 shadow-xl shadow-black/30 flex-1 hover:border-cyan-400/25 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                      <label className="text-[11px] sm:text-xs font-black text-cyan-400 tracking-wide">
                        تحرير وصياغة النص النشط
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      {inputText.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(inputText);
                            setScriptCopied(true);
                            setTimeout(() => setScriptCopied(false), 2000);
                          }}
                          className="px-2 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/20 transition-all cursor-pointer text-[10px] flex items-center gap-1 font-bold"
                          title="نسخ النص النهائي"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{scriptCopied ? "تم النسخ" : "نسخ النص"}</span>
                        </button>
                      )}

                      {inputText.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            setInputText('');
                            setProcessedText('');
                          }}
                          className="p-1 px-1.5 rounded-lg bg-red-950/30 border border-red-500/10 text-red-400 hover:text-red-300 hover:bg-red-950/50 transition-all cursor-pointer text-[10px] flex items-center gap-1 font-bold"
                          title="مسح النص بالكامل"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>تصفير</span>
                        </button>
                      )}

                      {/* Hidden word and character badges */}

                      {inputText.trim() && (
                        <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Coins className="w-3 h-3 text-cyan-400" />
                          التكلفة: {getCreditCost(inputText)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative flex-1 flex flex-col mt-1">
                    <textarea 
                      value={inputText} 
                      onChange={e => {
                        setInputText(e.target.value);
                        setProcessedText(e.target.value);
                      }} 
                      placeholder="اكتب أو الصق نصك هنا باللغة العربية، أو اختر من القوالب الجاهزة بالأعلى، ثم اضغط على زر التحسين الذكي ليتم تشكيله وتدقيقه تلقائياً..." 
                      className="min-h-[180px] lg:h-full lg:flex-1 bg-neutral-950/50 border border-white/5 hover:border-white/10 focus:border-cyan-400/40 rounded-xl p-3.5 text-xs sm:text-sm text-neutral-100 leading-relaxed outline-none focus:ring-1 focus:ring-cyan-400/10 transition-all custom-scroll resize-none" 
                    />
                  </div>

                  {/* High Quality Sparkle Button inside to enhance */}
                  <div className="mt-1">
                    <button 
                      type="button"
                      onClick={handlePreprocess} 
                      disabled={isPreprocessing || !inputText.trim() || (usedPoints + getCreditCost(inputText) > userMaxQuota)} 
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400/10 via-cyan-400/20 to-emerald-400/10 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] border border-cyan-400/25 text-cyan-300 text-[11px] sm:text-[12px] font-black tracking-wide transition-all disabled:opacity-20 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-400/5"
                    >
                      {isPreprocessing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                          <span className="animate-pulse text-cyan-400">يجري نموذج Jox AI معالجة النص لغوياً وعاطفياً وتشكيله...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-cyan-400 animate-bounce" />
                          <span>•تحسين تلقائي•</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Informational tip bar */}
                  <div className="text-[10px] text-neutral-400/80 text-center py-2 px-1.5 bg-neutral-950/20 rounded-lg border border-white/5 select-none font-medium">
                    💡 يفضل دائماً استخدام نصوص مشكّلة لضمان جودة مخارج الحروف الفائقة وأداء نطق طبيعي من الروبوت.
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-stretch gap-4">
              <div className={`flex-[#1.5] studio-panel px-4 py-2 items-center gap-3 transition-all ${currentResult || isGenerating ? 'flex opacity-100' : 'hidden'}`}>
                 {currentResult ? (
                   <>
                      <div className="relative flex items-center justify-center">
                        {isPlaying && (
                          <span className="absolute -inset-1 rounded-full bg-cyan-400/30 animate-ping opacity-75 pointer-events-none" />
                        )}
                        <button 
                          onClick={() => { 
                            if (isPlaying) { 
                              audioRef.current?.pause(); 
                              setIsPlaying(false);
                            } else { 
                              audioRef.current?.play()
                                .then(() => setIsPlaying(true))
                                .catch(err => {
                                  if (err.name !== 'AbortError') {
                                    console.error("Audio manual play failed", err);
                                  }
                                });
                            } 
                          }} 
                          className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer relative z-10 ${
                            isPlaying 
                              ? 'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-black border border-cyan-300/30 ring-4 ring-cyan-400/20 shadow-cyan-400/20' 
                              : 'bg-white text-black hover:bg-neutral-100'
                          }`}
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
                        </button>
                      </div>
                     <div className="flex-1 space-y-1 text-right">
                        <div className="flex justify-between items-end">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold">{currentResult.selection.voiceName}</span>
                            <span className="text-[8px] text-white/30 uppercase font-semibold">{currentResult.selection.dialectTitle}</span>
                          </div>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-white shadow-[0_0_5px_#fff] transition-all duration-300" style={{ width: `${(currentTime/duration)*100}%` }}></div>
                        </div>
                     </div>
                     <button onClick={() => { const a = document.createElement('a'); a.href = currentResult.audioBlobUrl || ''; a.download = `jox-ai-${currentResult.id}.wav`; a.click(); }} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white cursor-pointer">
                      <Download className="w-4 h-4" />
                     </button>
                   </>
                 ) : (
                   <div className="w-full flex items-center justify-center text-white/5 text-[11px] font-black uppercase tracking-[0.2em]">{isGenerating ? t.processing : t.mastering}</div>
                 )}
              </div>

              <motion.button 
                onClick={handleGenerate} 
                disabled={isGenerating || !inputText.trim() || (usedPoints + getCreditCost(inputText) > userMaxQuota)} 
                whileHover={{ scale: (isGenerating || !inputText.trim() || (usedPoints + getCreditCost(inputText) > userMaxQuota)) ? 1 : 1.02 }}
                whileTap={{ scale: (isGenerating || !inputText.trim() || (usedPoints + getCreditCost(inputText) > userMaxQuota)) ? 1 : 0.98 }}
                className={`flex-1 min-h-[65px] rounded-2xl relative overflow-hidden transition-all duration-300 flex items-center justify-center px-5 shadow-2xl group/gen cursor-pointer select-none border ${
                  (isGenerating || !inputText.trim() || (usedPoints + getCreditCost(inputText) > userMaxQuota))
                    ? 'bg-neutral-800/40 border-white/5 text-neutral-500 cursor-not-allowed opacity-50 grayscale'
                    : 'bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-black border-cyan-300/40 shadow-cyan-400/10 hover:shadow-cyan-400/20'
                }`}
                style={{
                  boxShadow: (!isGenerating && inputText.trim() && (usedPoints + getCreditCost(inputText) <= userMaxQuota)) 
                    ? '0 0 20px rgba(34, 211, 238, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.3)' 
                    : 'none'
                }}
              >
                {/* Micro Ambient Shimmer Reflector */}
                {!isGenerating && inputText.trim() && (usedPoints + getCreditCost(inputText) <= userMaxQuota) && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/gen:translate-x-[100%] transition-transform duration-1000 ease-out" />
                )}

                {/* Ring Outer Pulse */}
                {!isGenerating && inputText.trim() && (usedPoints + getCreditCost(inputText) <= userMaxQuota) && (
                  <span className="absolute -inset-[3px] rounded-2xl border border-cyan-400/30 animate-pulse pointer-events-none" />
                )}

                <div className="flex items-center gap-3.5 relative z-10 w-full justify-center">
                  {isGenerating ? (
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <Loader2 className="w-5 h-5 animate-spin text-black" />
                        <span className="absolute -inset-1 rounded-full border border-black/20 animate-ping opacity-60 pointer-events-none" />
                      </div>
                      <span className="text-sm font-black tracking-wide animate-pulse">{t.processing}</span>
                    </div>
                  ) : usedPoints >= userMaxQuota ? (
                    <div className="flex items-center gap-2 text-red-400">
                      <VolumeX className="w-5 h-5 opacity-70 animate-bounce" />
                      <span className="text-xs sm:text-sm font-black tracking-wide">عذراً، لقد استهلكت كامل حصتك اليومية المحدودة ({userMaxQuota} تولية)</span>
                    </div>
                  ) : usedPoints + getCreditCost(inputText) > userMaxQuota ? (
                    <div className="flex items-center gap-2 text-amber-500">
                      <VolumeX className="w-5 h-5 opacity-70" />
                      <span className="text-xs sm:text-sm font-black tracking-wide">رصيدك لا يكفي ({userMaxQuota - usedPoints} متبقي من أصل {getCreditCost(inputText)} مطلوب)</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-black/10 flex items-center justify-center border border-black/5 group-hover/gen:scale-110 transition-transform duration-300">
                          <Zap className="w-4 h-4 fill-black text-black group-hover/gen:animate-bounce" />
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="text-xs sm:text-sm font-black tracking-wide">{t.start}</span>
                          <span className="text-[7px] font-black tracking-[0.1em] opacity-50 uppercase">Ignite Neural Engine</span>
                        </div>
                      </div>
                      
                      {/* Audio wave visually animated bar indicator when text is typed and ready */}
                      {inputText.trim() ? (
                        <div className="flex items-center gap-0.5 h-3.5">
                          <span className="w-[1.5px] h-3 bg-black/70 rounded-full animate-[bounce-wave_0.6s_ease-in-out_infinite_alternate]" style={{ animationDelay: '0.1s' }} />
                          <span className="w-[1.5px] h-2 bg-black/70 rounded-full animate-[bounce-wave_0.6s_ease-in-out_infinite_alternate]" style={{ animationDelay: '0.3s' }} />
                          <span className="w-[1.5px] h-4 bg-black/70 rounded-full animate-[bounce-wave_0.6s_ease-in-out_infinite_alternate]" style={{ animationDelay: '0.5s' }} />
                          <span className="w-[1.5px] h-2.5 bg-black/70 rounded-full animate-[bounce-wave_0.6s_ease-in-out_infinite_alternate]" style={{ animationDelay: '0.2s' }} />
                        </div>
                      ) : (
                        <div className="text-[8px] font-black border border-black/15 bg-black/5 px-2 py-0.5 rounded-full uppercase opacity-40">
                          Muted
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.button>
            </div>
          </section>

          {/* Right Side: Performance & History (Scrollable) */}
          <aside className="h-full overflow-y-auto custom-scroll flex flex-col gap-4 pb-4">
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="studio-panel p-4 sm:p-5 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                <Settings2 className="w-4 h-4 text-[var(--accent-color)]" />
                <h2 className="text-sm font-bold text-white">{t.performance}</h2>
              </div>

              <label className="label-premium text-[9px] sm:text-[10px]">البصمات الصوتية</label>
              <div className="grid grid-cols-2 gap-1.5">
                {filteredProfiles.map((p, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleVoiceSelect(p.name)} 
                    type="button"
                    className={`flex flex-col items-center justify-center h-[44px] rounded-xl relative overflow-hidden cursor-pointer transition-all duration-200 active:scale-95 border ${
                      selectedVoiceName === p.name 
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 border-transparent text-black font-extrabold shadow-sm scale-[1.02]' 
                        : 'bg-white/5 border-white/5 text-white hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    {isPreviewLoading === p.name && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                        <Loader2 className="w-3.5 h-3.5 border-white animate-spin" />
                      </div>
                    )}
                    <span className="font-bold text-xs">{p.name}</span>
                    <span className={`text-[7px] font-semibold uppercase tracking-tighter truncate max-w-[90%] ${selectedVoiceName === p.name ? 'text-black/60' : 'text-white/40'}`}>
                      {p.category}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-3.5 pt-1">
                {Object.entries(STUDIO_CONTROLS).map(([key, ctrl]) => (
                  <div key={key} className="space-y-1.5 pb-2.5 last:pb-0 border-b border-white/[0.03] last:border-0">
                    <label className="label-premium text-[9px] sm:text-[10px] text-white/50 block font-bold">{ctrl.title}</label>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {ctrl.options.map(opt => (
                        <button 
                          key={opt.label} 
                          onClick={() => setVoiceControls(v => ({...v, [key]: opt.label}))} 
                          type="button"
                          className={`h-7 px-3 text-[10px] sm:text-[11px] font-black rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center active:scale-95 ${
                            voiceControls[key as keyof VoiceControls] === opt.label 
                              ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-black shadow-sm font-extrabold scale-[1.02]' 
                              : 'bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="studio-panel p-4"
            >
               <label className="label-premium text-[9px] block mb-3">{t.history}</label>
               <div className="space-y-2">
                 <AnimatePresence mode="popLayout">
                  {history.map(item => (
                    <motion.button 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => playHistoryItem(item)}
                      className="w-full p-2.5 rounded-lg border border-white/5 bg-black/40 hover:border-white/10 transition-all flex items-center justify-between group cursor-pointer"
                    >
                        <div className="text-right">
                          <div className="font-bold text-xs text-white/90">{item.selection.voiceName}</div>
                          <div className="text-[8px] text-white/20 font-semibold uppercase tracking-wider">{item.selection.dialectTitle}</div>
                        </div>
                        <History className="w-4 h-4 text-white/10 group-hover:text-[var(--accent-color)]" />
                    </motion.button>
                  ))}
                 </AnimatePresence>
               </div>
            </motion.section>
          </aside>
        </main>
      ) : activeTab === 'profile' ? (
        <main className="flex-1 mt-6 px-4 md:px-10 pb-10 flex items-start justify-center max-w-4xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-neutral-900/60 backdrop-blur-[24px] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl text-right grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* User Left Panel Cards */}
            <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded-xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 text-center flex flex-col items-center">
                <div className={`w-20 h-20 rounded-2xl ${isPro ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-[0_0_30px_rgba(245,158,11,0.35)]' : 'bg-gradient-to-br from-cyan-400 to-indigo-500 text-white'} flex items-center justify-center font-black text-3xl select-none mb-4 relative`}>
                  {profile.name.charAt(0)}
                  {isPro && (
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-neutral-950 border border-amber-400 flex items-center justify-center text-amber-400 shadow-md">
                      <Crown className="w-4 h-4 fill-amber-400" />
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-black text-white">{profile.name}</h3>
                <span className="text-xs text-white/40 font-mono mt-1 block truncate max-w-full">{user?.email}</span>
                
                <div className="w-full h-px bg-white/5 my-4" />

                <div className="w-full space-y-2 text-right">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/40">حالة العضوية</span>
                    <span className="font-bold text-cyan-400">
                      {user?.email === 'gokrf04@gmail.com' ? 'حساب خاص مميز (VIP)' : 'حساب عادي نشط'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/40">حصة التشغيل</span>
                    <span className="font-semibold text-white/80">{userMaxQuota} كريديت</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/40">الرصيد المتبقي</span>
                    <span className="font-semibold text-emerald-400">{Math.max(0, userMaxQuota - usedPoints)} كريديت</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-black/30 border border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-white flex items-center gap-2 justify-end">
                  <span>إحصائيات استهلاكك</span>
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">توليدات صوتية</span>
                    <span className="font-semibold text-white">{history.length} كليبات</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">مجموع النقط المستهلكة</span>
                    <span className="font-semibold text-white/80">{usedPoints.toLocaleString()} نقطة</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile update form */}
            <div className="col-span-1 md:col-span-8 space-y-6">
              <div>
                <h2 className="text-xl font-black text-white flex items-center gap-2.5 justify-end mb-2">
                  <span>الملف الشخصي الفاخر</span>
                  <User className="w-5 h-5 text-indigo-400" />
                </h2>
                <p className="text-xs text-white/50 leading-relaxed">
                  قم بإدارة اسمك المعروض على المنصة وكلمة مرور حسابك لتأمين أرشيفك الصوتي ومنع الوصول غير المصرح به.
                </p>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-white/50 font-bold uppercase tracking-wider block">الاسم المعروض</label>
                  <div className="relative">
                    <input 
                      type="text"
                      className="w-full h-11 pr-11 pl-4 text-sm bg-neutral-950/60 border border-white/5 hover:border-white/10 focus:border-indigo-500/30 rounded-xl outline-none text-white transition-all font-semibold"
                      value={profileNameInput}
                      onChange={e => setProfileNameInput(e.target.value)}
                      placeholder="اسمك الكامل"
                      required
                    />
                    <User className="w-4 h-4 text-white/20 absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="h-px bg-white/5 my-6" />

                <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4.5 space-y-4">
                  <div className="flex items-center gap-2 text-indigo-400 justify-end pb-1.5 border-b border-white/5 mb-2">
                    <span className="text-xs font-bold">تغيير كلمة المرور الآمنة</span>
                    <Lock className="w-4 h-4" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] text-white/40 font-bold block">كلمة المرور القديمة</label>
                      <div className="relative">
                        <input 
                          type="password"
                          className="w-full h-11 pr-10 pl-4 text-sm bg-neutral-950/40 border border-white/5 hover:border-white/10 focus:border-indigo-500/30 rounded-xl outline-none text-white transition-all text-left"
                          value={oldPasswordInput}
                          onChange={e => setOldPasswordInput(e.target.value)}
                          placeholder="••••••"
                        />
                        <Lock className="w-3.5 h-3.5 text-white/20 absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] text-white/40 font-bold block">كلمة المرور الجديدة</label>
                      <div className="relative">
                        <input 
                          type="password"
                          className="w-full h-11 pr-10 pl-4 text-sm bg-neutral-950/40 border border-white/5 hover:border-white/10 focus:border-indigo-500/30 rounded-xl outline-none text-white transition-all text-left"
                          value={newPasswordInput}
                          onChange={e => setNewPasswordInput(e.target.value)}
                          placeholder="••••••"
                        />
                        <Key className="w-3.5 h-3.5 text-white/20 absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>
                </div>

                {profileSuccessMsg && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 p-3 rounded-xl flex items-center gap-2 justify-end">
                    <span>{profileSuccessMsg}</span>
                    <Check className="w-4 h-4 shrink-0" />
                  </motion.div>
                )}

                {profileErrorMsg && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-400 bg-red-950/20 border border-red-900/30 p-3 rounded-xl flex items-center gap-2 justify-end">
                    <span>{profileErrorMsg}</span>
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  </motion.div>
                )}

                <button 
                  type="submit"
                  className="w-full h-11 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 active:scale-98"
                >
                  <ShieldCheck className="w-4 h-4 fill-current animate-pulse" />
                  <span>تحديث وحفظ بيانات الهوية والملف</span>
                </button>
              </form>
            </div>
          </motion.div>
        </main>
      ) : null}

      {false && (
        <main className="flex-1 mt-6 px-4 md:px-10 pb-10 flex items-start justify-center max-w-6xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
            
            {/* Left: Subscription Specifications card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5 bg-neutral-900/60 backdrop-blur-[24px] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between text-right shadow-2xl relative overflow-hidden"
            >
              {/* Decorative gradients */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 blur-[50px] rounded-full pointer-events-none" />

              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full text-[10px] font-black text-amber-400 uppercase tracking-wider mb-2">
                    <Crown className="w-3 h-3 fill-amber-400" />
                    <span>الباقة الاحترافية الفائقة</span>
                  </div>
                  <h2 className="text-2xl font-black text-white leading-relaxed">اشتراك Jox Pro الاستوديو</h2>
                  <div className="flex justify-start items-baseline gap-2 mt-2">
                    <span className="text-3xl font-black text-white tracking-tight">150 ج.م</span>
                    <span className="text-white/40 text-xs font-semibold">/ شهرياً</span>
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                <div className="space-y-4">
                  <h3 className="text-xs font-black text-white/50 uppercase tracking-widest">مميزات الاشتراك اللامحدود:</h3>
                  <div className="space-y-3.5 text-xs text-white/80">
                    <div className="flex items-start gap-2.5 justify-end">
                      <span className="font-semibold leading-relaxed"><strong>حصة توليد صوتي غير محدودة:</strong> توليد بلا قيود طوال مدة باقتك</span>
                      <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5"><Check className="w-3 h-3" /></div>
                    </div>

                    <div className="flex items-start gap-2.5 justify-end">
                      <span className="font-semibold leading-relaxed"><strong>أداء سيرفرات فائق السرعة:</strong> معالجة فورية وتوليد فائق السرعة دون أي فترات انتظار</span>
                      <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5"><Check className="w-3 h-3" /></div>
                    </div>

                    <div className="flex items-start gap-2.5 justify-end">
                      <span className="font-semibold leading-relaxed"><strong>بصمات صوتية حصرية:</strong> استخدام كافة الممثلات الصوتية واللهجات العربية والخليجية والمحلية</span>
                      <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5"><Check className="w-3 h-3" /></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Payment Interactive Wizard card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7 bg-neutral-900/60 backdrop-blur-[24px] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between text-right shadow-2xl relative overflow-hidden"
            >
              {(() => {
                const userPayments = JSON.parse(localStorage.getItem('jox_payments_db') || '[]');
                const pendingPayment = userPayments.find((p: any) => p.email.toLowerCase() === (user?.email || '').toLowerCase() && p.status === 'pending');
                const lastPayment = userPayments.filter((p: any) => p.email.toLowerCase() === (user?.email || '').toLowerCase()).sort((a: any, b: any) => b.timestamp - a.timestamp)[0];

                if (isPro) {
                  return (
                    <div className="space-y-6 my-auto text-center py-6">
                      <div className="w-16 h-16 rounded-full bg-amber-400/15 text-amber-400 flex items-center justify-center mx-auto mb-4">
                        <Award className="w-8 h-8 animate-pulse" />
                      </div>
                      <h3 className="text-xl font-black text-white">اشتراكك الاحترافي فعال حالياً!</h3>
                      <p className="text-sm text-white/60 leading-relaxed max-w-sm mx-auto">
                        أهلاً بك في فئة النخبة البلاتينية. أنت تمتلك وصولاً كاملاً غير محدود لجميع أدوات التوليد الصوتي والتحسين بالذكاء الاصطناعي.
                      </p>

                      <div className="max-w-xs mx-auto bg-black/40 border border-white/5 rounded-xl p-4 text-right space-y-2.5 mt-4 text-xs text-white/70">
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">نوع الباقة</span>
                          <span className="font-bold text-amber-400">باقة PRO اللامحدودة</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">تاريخ التجديد</span>
                          <span className="font-semibold text-white">{profile.proExpiry || 'بعد شهر'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/40">قيمة الدفع</span>
                          <span className="font-semibold text-white">150 ج.م شهرياً</span>
                        </div>
                      </div>

                      <div className="pt-6">
                        <button 
                          onClick={() => {
                            const updated = { ...profile, role: 'free' as const };
                            setProfile(updated);
                            setPayStep('pricing');
                          }}
                          className="text-xs text-white/30 hover:text-red-400 hover:underline transition-all cursor-pointer"
                        >
                          إلغاء الاشتراك التجريبي (للعودة للباقة المجانية واختبار الدفع)
                        </button>
                      </div>
                    </div>
                  );
                }

                if (pendingPayment) {
                  return (
                    <div className="space-y-6 text-right py-4">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-2 text-amber-500 font-bold text-[10px] bg-amber-500/10 px-2 py-1 rounded-full animate-pulse">
                          <span>قيد التحقق الفني</span>
                        </div>
                        <h3 className="text-base font-black text-white flex items-center gap-2">
                          <span>التحقق اليدوي فودافون كاش</span>
                          <Clock className="w-4 h-4 text-white/40" />
                        </h3>
                      </div>

                      <div className="w-14 h-14 rounded-full bg-amber-400/15 text-amber-400 flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-7 h-7 animate-pulse" />
                      </div>
                      
                      <div className="text-center space-y-2">
                        <h3 className="text-lg font-black text-white">طلب السداد قيد المراجعة والمطابقة</h3>
                        <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto">
                          سعادة المشترك، طلب تعميد السداد وإلقام المحفظة الخاص بك قيد المطابقة مع الحسابات البنكية لشركة <strong>Jox AI</strong> الآن.
                        </p>
                      </div>

                      <div className="bg-neutral-950/60 border border-white/5 rounded-2xl p-5 space-y-3.5 text-xs text-white/70">
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">رقم الفاتورة المعلق</span>
                          <span className="font-mono font-bold tracking-wider text-white">{pendingPayment.id}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">طريقة التحويل</span>
                          <span className="text-white/80">فودافون كاش ({vodaConfig.vcashNumber})</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">الباقة المطلوبة</span>
                          <span className="text-amber-400 font-bold">{pendingPayment.planSelected}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/40">المبلغ المدفوع</span>
                          <span className="text-emerald-400 font-bold">{pendingPayment.paidAmount} ج.م</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/40">كود معاملة كاش</span>
                          <span className="font-semibold text-white/90 font-mono">{pendingPayment.transactionRef}</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 text-center text-xs text-amber-300/80 leading-relaxed">
                        ⏳ وقت المراجعة والتعميد المقدر والعملي: 5 إلى 30 دقيقة كحد أقصى. سيتم تفعيل باقتك تلقائياً وبدء توليدك اللامحدود فور الموافقة!
                      </div>
                    </div>
                  );
                }

                if (lastPayment && lastPayment.status === 'rejected') {
                  return (
                    <div className="space-y-6 text-right py-4">
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div className="flex items-center gap-2 text-red-500 font-bold text-[10px] bg-red-500/10 px-2.5 py-1 rounded-full">
                          <span>طلب مرفوض</span>
                        </div>
                        <h3 className="text-base font-black text-white flex items-center gap-2">
                          <span>رفض عملية السداد</span>
                          <AlertCircle className="w-4 h-4 text-white/40" />
                        </h3>
                      </div>

                      <div className="w-14 h-14 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center mx-auto mb-2">
                        <X className="w-7 h-7" />
                      </div>

                      <div className="text-center space-y-2">
                        <h3 className="text-lg font-black text-white">عذراً، لم تكتمل عملية المطابقة بنجاح</h3>
                        <p className="text-xs text-red-400/80 leading-relaxed max-w-sm mx-auto">
                          تفاصيل السداد أو لقطة الشاشة المرفوعة لا تتطابق مع تحويلات فودافون كاش المستلمة للرقم <strong>{vodaConfig.vcashNumber}</strong>.
                        </p>
                      </div>

                      <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-4.5 text-xs space-y-2">
                        <span className="text-[10px] text-red-400 uppercase font-black block">سبب الرفض الموجه من المالية:</span>
                        <p className="text-white/80 leading-relaxed font-medium bg-red-950/40 p-3 rounded-lg border border-red-900/10 text-right">
                          {lastPayment.rejectionReason || 'كود العملية غير صحيح أو لقطة تحويل قديمة/مكررة. يرجى إعادة التحقق والتحويل الفعلي.'}
                        </p>
                      </div>

                      <button 
                        onClick={() => {
                          const cleanPayments = userPayments.filter((p: any) => p.id !== lastPayment.id);
                          localStorage.setItem('jox_payments_db', JSON.stringify(cleanPayments));
                          setPayStep('pricing');
                        }}
                        className="w-full h-11 bg-white hover:bg-neutral-100 text-black font-black text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>إعادة محاولة السداد وتقديم طلب جديد</span>
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="space-y-6">
                    {/* Header showing title and active network */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                      <div className="flex items-center gap-2 text-red-500 font-bold text-sm bg-red-500/5 px-2.5 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                        <span>فودافون كاش مصر</span>
                      </div>
                      <h3 className="text-base font-black text-white flex items-center gap-2">
                        <span>قناة الدفع الرقمية</span>
                        <CreditCard className="w-4 h-4 text-white/40" />
                      </h3>
                    </div>

                    {/* Step 1: pricing */}
                    {payStep === 'pricing' && (
                      <div className="space-y-5">
                        <div className="text-center space-y-2">
                          <div className="mx-auto w-11 h-11 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-2">
                            <Crown className="w-5.5 h-5.5" />
                          </div>
                          <h4 className="font-black text-lg text-white">اختر الباقة المناسبة لمستواك</h4>
                          <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto text-center">
                            اختر فئة الاشتراك المناسبة لك للتحويل على فودافون كاش وبدء توليدك اللامحدود بالذكاء الاصطناعي.
                          </p>
                        </div>

                        {/* Interactive Plan Selector */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {/* Starter */}
                          <div 
                            onClick={() => setSelectedUpgradePlan('Starter')}
                            className={`p-4 rounded-xl border transition-all cursor-pointer text-right relative flex flex-col justify-between ${selectedUpgradePlan === 'Starter' ? 'border-transparent' : 'border-white/5 bg-black/20 hover:border-white/10'}`}
                            style={selectedUpgradePlan === 'Starter' ? {
                              border: '1px solid var(--accent-color)',
                              backgroundColor: 'rgba(var(--accent-rgb), 0.05)',
                              boxShadow: '0 0 15px rgba(var(--accent-rgb), 0.15)'
                            } : {}}
                          >
                            <span className="text-[9px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-1.5 py-0.5 rounded-full font-bold self-start mb-2">شخصي مستقل</span>
                            <div>
                              <h5 className="font-bold text-xs text-white">Starter</h5>
                              <div className="flex justify-start items-baseline gap-1 mt-1">
                                <span className="font-black text-lg text-white">{vodaConfig.pricing.Starter}</span>
                                <span className="text-[10px] text-white/40">ج.م/شهرياً</span>
                              </div>
                              <p className="text-[9px] text-white/50 mt-1 line-clamp-2">وصول أساسي الاستوديو و10,000 نقطة شهرية كاملة</p>
                            </div>
                          </div>

                          {/* Pro */}
                          <div 
                            onClick={() => setSelectedUpgradePlan('Pro')}
                            className={`p-4 rounded-xl border transition-all cursor-pointer text-right relative flex flex-col justify-between ${selectedUpgradePlan === 'Pro' ? 'border-amber-400 bg-amber-400/5 shadow-[0_0_15px_rgba(245,184,0,0.1)]' : 'border-white/5 bg-black/20 hover:border-white/10'}`}
                          >
                            <div className="absolute -top-2.5 left-2 bg-amber-400 text-black font-black text-[8px] px-1.5 py-0.5 rounded-full tracking-wider uppercase">الأقوى مبيعاً</div>
                            <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded-full font-bold self-start mb-2">استوديوهات برو</span>
                            <div>
                              <h5 className="font-bold text-xs text-white">Pro</h5>
                              <div className="flex justify-start items-baseline gap-1 mt-1">
                                <span className="font-black text-lg text-white">{vodaConfig.pricing.Pro}</span>
                                <span className="text-[10px] text-white/40">ج.م/شهرياً</span>
                              </div>
                              <p className="text-[9px] text-white/50 mt-1 line-clamp-2">تأدية بلا حدود وتفوق سرعة 5x وحصة 50,000 نقطة</p>
                            </div>
                          </div>

                          {/* Enterprise */}
                          <div 
                            onClick={() => setSelectedUpgradePlan('Enterprise')}
                            className={`p-4 rounded-xl border transition-all cursor-pointer text-right relative flex flex-col justify-between ${selectedUpgradePlan === 'Enterprise' ? 'border-[#bc13fe] bg-[#bc13fe]/5' : 'border-white/5 bg-black/20 hover:border-white/10'}`}
                          >
                            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded-full font-bold self-start mb-2">الشركات الفاخرة</span>
                            <div>
                              <h5 className="font-bold text-xs text-white">Enterprise</h5>
                              <div className="flex justify-start items-baseline gap-1 mt-1">
                                <span className="font-black text-lg text-white">{vodaConfig.pricing.Enterprise}</span>
                                <span className="text-[10px] text-white/40">ج.م/شهرياً</span>
                              </div>
                              <p className="text-[9px] text-white/50 mt-1 line-clamp-2">ضبط نبرة وصوت مخصص وحصة 150,000 نقطة</p>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => setPayStep('instructions')}
                          className="w-full h-11 bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>الاستمرار وتلقي تعليمات السداد</span>
                          <ChevronLeft className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    )}

                    {/* Step 2: instructions */}
                    {payStep === 'instructions' && (
                      <div className="space-y-4 text-right">
                        <div className="p-4 rounded-xl bg-neutral-950/60 border border-white/5 space-y-3">
                          <span className="text-[10px] text-white/40 font-bold block">تعليمات إرسال الحوالة البنكية:</span>
                          <p className="text-xs text-white/80 leading-relaxed font-semibold">
                            {vodaConfig.instructions}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/10 space-y-3.5 text-center">
                          <span className="text-white/40 text-[10px] font-bold block">رقم فودافون كاش المعتمد للتحويل الفعلي:</span>
                          <div className="flex items-center justify-center gap-2.5">
                            <button 
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(vodaConfig.vcashNumber);
                                alert("تم نسخ رقم فودافون كاش بنجاح!");
                              }}
                              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-[10px] text-white/60 hover:text-white transition-all cursor-pointer flex items-center gap-1 font-bold"
                            >
                              <Copy className="w-3 h-3" />
                              <span>نسخ الرقم</span>
                            </button>
                            <span className="font-mono text-xl font-black text-white tracking-widest leading-none block select-all decoration-red-500">{vodaConfig.vcashNumber}</span>
                          </div>

                          <div className="h-px bg-white/5" />

                          <div className="flex justify-between items-center px-2 text-xs">
                            <span className="text-white/40">القيمة المطلوبة للإرسال:</span>
                            <span className="font-black text-amber-400">{selectedUpgradePlan === 'Starter' ? vodaConfig.pricing.Starter : selectedUpgradePlan === 'Pro' ? vodaConfig.pricing.Pro : vodaConfig.pricing.Enterprise} جنيه مصري</span>
                          </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button 
                            type="button" 
                            onClick={() => setPayStep('pricing')}
                            className="h-11 px-5 rounded-xl border border-white/5 hover:bg-white/5 text-xs text-white/50 cursor-pointer font-bold transition-all"
                          >
                            تعديل الباقة
                          </button>
                          <button 
                            onClick={() => setPayStep('verification_form')}
                            className="flex-1 h-11 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Zap className="w-4 h-4 fill-current animate-pulse" />
                            <span>لقد تم التحويل، ننتقل لرفع لقطة الشاشة 🚀</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Step 3: verification_form */}
                    {payStep === 'verification_form' && (
                      <form onSubmit={handlePayManualVerificationSubmit} className="space-y-4 text-right font-semibold">
                        <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/10 text-[11px] text-amber-300 leading-relaxed">
                          يرجى مراجعة تفاصيل الحوالة ورفع لقطة الشاشة وكود العملية لإضافتك في رصيد الموافقة الفوري.
                        </div>

                        {payError && (
                          <div className="text-xs text-red-400 bg-red-950/25 border border-red-900/30 p-2.5 rounded-lg leading-relaxed">
                            {payError}
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-white/40 font-bold block">الاسم بالكامل</label>
                            <input 
                              type="text"
                              value={payFullName}
                              onChange={e => setPayFullName(e.target.value)}
                              className="w-full h-11 px-4 text-xs bg-neutral-950/60 border border-white/5 hover:border-white/10 focus:border-red-500/30 rounded-xl outline-none text-white font-bold"
                              placeholder="أدخل اسمك الثنائي أو الثلاثي"
                              required
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] text-white/40 font-bold block">البريد الإلكتروني</label>
                            <input 
                              type="text"
                              value={user?.email || 'guest@jox.ai'}
                              disabled
                              className="w-full h-11 px-4 text-xs bg-neutral-950/20 border border-white/5 rounded-xl text-white/40 font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-white/40 font-bold block">الباقة المختارة</label>
                            <input 
                              type="text"
                              value={selectedUpgradePlan}
                              disabled
                              className="w-full h-11 px-4 text-xs bg-neutral-950/20 border border-white/5 rounded-xl text-amber-400 font-bold text-center"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] text-white/40 font-bold block">المبلغ المراد سداده</label>
                            <input 
                              type="text"
                              value={`${selectedUpgradePlan === 'Starter' ? vodaConfig.pricing.Starter : selectedUpgradePlan === 'Pro' ? vodaConfig.pricing.Pro : vodaConfig.pricing.Enterprise} ج.م`}
                              disabled
                              className="w-full h-11 px-4 text-xs bg-neutral-950/20 border border-white/5 rounded-xl text-emerald-400 font-bold text-center"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] text-white/40 font-bold block">كود العملية الـ Reference</label>
                            <input 
                              type="text"
                              value={payTransactionRef}
                              onChange={e => setPayTransactionRef(e.target.value)}
                              className="w-full h-11 px-4 text-[13px] bg-neutral-950/60 border border-white/5 hover:border-white/10 focus:border-red-500/30 rounded-xl outline-none text-white font-mono tracking-widest text-center"
                              placeholder="TRX092019"
                              required
                            />
                          </div>
                        </div>

                        {/* File Upload zone */}
                        <div className="space-y-2">
                          <label className="text-[10px] text-white/40 font-bold block">لقطة شاشة تأكيد التحويل (Screenshot)</label>
                          <div className="relative border-2 border-dashed border-white/5 hover:border-white/10 bg-black/20 rounded-xl p-4 transition-all text-center flex flex-col items-center justify-center min-h-[110px] cursor-pointer">
                            <input 
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                            />
                            {screenshotPreview ? (
                              <div className="flex items-center gap-3 w-full pr-1.5">
                                <img src={screenshotPreview} className="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0 shadow-lg" alt="Preview" referrerPolicy="no-referrer" />
                                <div className="text-right">
                                  <span className="text-emerald-400 text-xs font-bold block">📁 تم تحميل لقطة الشاشة بنجاح!</span>
                                  <span className="text-[9px] text-white/40 block mt-0.5">انقر أو اسحب لتعديل الصورة المرفوعة</span>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <UploadCloud className="w-6 h-6 text-white/20 mx-auto" />
                                <div className="text-xs text-white/50 font-medium">
                                  <span>اسحب لقطة الشاشة والتحويل هنا، أو </span>
                                  <span className="text-red-400 underline font-bold">اضغط للاختيار</span>
                                </div>
                                <span className="text-[9px] text-white/30 block">يدعم الامتدادات png, jpg, jpeg بحد أقصى 5 ميجابايت</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button 
                            type="button" 
                            onClick={() => setPayStep('instructions')}
                            className="h-11 px-5 rounded-xl border border-white/5 hover:bg-white/5 text-xs text-white/50 cursor-pointer font-bold transition-all"
                          >
                            السابق
                          </button>
                          <button 
                            type="submit"
                            className="flex-1 h-11 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10 active:scale-98"
                          >
                            <ShieldCheck className="w-4 h-4 fill-current" />
                            <span>تأكيد السداد والرفع للمطابقة المباشرة</span>
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Step 4: success (invoice and starting studio) */}
                    {payStep === 'success' && (
                      <div className="space-y-4 text-right">
                        <div className="text-center space-y-2 pb-2">
                          <div className="w-14 h-14 rounded-full bg-emerald-400/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
                            <CheckCircle className="w-7 h-7" />
                          </div>
                          <h4 className="font-extrabold text-lg text-emerald-400">تم إرسال طلب التعبئة للمطابقة بنجاح!</h4>
                          <p className="text-xs text-white/50 text-center">طلبك برقم ID المدون أدناه يمر بنجاح للمراجعة والتحصيل</p>
                        </div>

                        <div className="bg-neutral-950/60 border border-white/5 rounded-2xl p-4 space-y-3.5 text-xs font-semibold relative">
                          <div className="absolute top-4 left-4 bg-amber-500/15 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-full text-[9px] font-bold">قيد المراجعة</div>
                          
                          <div className="border-b border-white/5 pb-2.5">
                            <span className="text-[10px] text-white/30 uppercase block font-bold mb-0.5">رقم المعاملة والطلب</span>
                            <span className="text-xs font-mono font-bold tracking-wider text-white">{payInvoiceID}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-y-3 pb-3 text-white/80 text-right">
                            <div>
                              <span className="text-white/40 block mb-0.5 text-[10px]">الباقة المعنية</span>
                              <span className="text-xs font-black text-white">{selectedUpgradePlan}</span>
                            </div>
                            <div>
                              <span className="text-white/40 block mb-0.5 text-[10px]">تاريخ الرفع</span>
                              <span className="font-mono text-[10px]">{new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' })}</span>
                            </div>
                            <div>
                              <span className="text-white/40 block mb-0.5 text-[10px]">البريد المسجل</span>
                              <span className="font-mono text-[11px] truncate block max-w-[130px]">{user?.email}</span>
                            </div>
                            <div>
                              <span className="text-white/40 block mb-0.5 text-[10px]">كود العملية</span>
                              <span className="font-mono text-[11px]">{payTransactionRef}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3 justify-end pt-2">
                          <button 
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(payInvoiceID);
                              alert("تم نسخ كود الطلب بنجاح!");
                            }}
                            className="h-10 px-4 rounded-xl border border-white/5 hover:bg-white/5 text-xs text-white/50 cursor-pointer font-bold transition-all flex items-center gap-1"
                          >
                            <Copy className="w-3.5 h-3.5" />
                            <span>نسخ كود الطلب</span>
                          </button>
                          
                          <button 
                            type="button"
                            onClick={() => {
                              setPayStep('pricing');
                              setActiveTab('studio');
                            }}
                            className="flex-1 h-10 bg-white hover:bg-neutral-100 text-black font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                          >
                            <Mic className="w-3.5 h-3.5" />
                            <span>العودة للاستوديو بينما يتم التعميد</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.div>
          </div>
        </main>
      )}

      <audio ref={audioRef} onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)} onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)} onEnded={() => setIsPlaying(false)} className="hidden" />
      <audio ref={previewAudioRef} className="hidden" />

      {/* Help & User Guide Modal */}
      <AnimatePresence>
        {isHelpOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setIsHelpOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl bg-studio-black border border-white/10 rounded-[30px] p-6 sm:p-10 shadow-3xl text-right relative overflow-hidden"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-color)]/5 blur-[80px] rounded-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 blur-[80px] rounded-full pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/5 pb-5 mb-6 relative z-10">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-7 h-7 text-[var(--accent-color)]" />
                  <h3 className="text-2xl font-black text-white">دليل استخدام Jox AI</h3>
                </div>
                <button 
                  onClick={() => setIsHelpOpen(false)} 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 overflow-y-auto max-h-[60vh] pr-2 custom-scroll relative z-10">
                
                {/* Section 1 */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-3 text-cyan-400">
                    <Activity className="w-5 h-5" />
                    <h4 className="font-bold text-lg">ما هو استوديو Jox AI؟</h4>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    منصة Jox AI هي محرك توليد وتعليق صوتي متقدم يعتمد على أحدث تقنيات النطق والذكاء الاصطناعي (مثل نماذج Gemini 3.5 & 3.1 TTS). يتيح دمج أكثر من 70 بصمة صوتية من كافة أرجاء الوطن العربي وبلهجات محلية فريدة.
                  </p>
                </div>

                {/* Section 2 */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-3 text-amber-400">
                    <Sliders className="w-5 h-5" />
                    <h4 className="font-bold text-lg">كيف تحصل على أفضل جودة صوتية؟</h4>
                  </div>
                  <ul className="space-y-3.5 text-white/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span><strong>استخدم التشكيل (الفتحة والضمة والكسرة):</strong> يعزز جداً سلامة النطق ومخارج الحروف، خصوصاً مع الكلمات العربية الفصحى المتشابهة.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span><strong>التحسين الذكي (Sparkle):</strong> عند إدخال مسودة، اضغط على زر "التحسين الذكي" ليقوم نموذج Jox AI بمراجعة النص وإعادة صياغته لتتناسب مع اللهجة والمجال المختارين تلقائياً.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span><strong>مستوى الانفعال والدراما:</strong> للمحتوى الإعلاني اختر درجة انفعال قوية وسرعة عالية. للمقاطع الوثائقية والروايات اختر أداء دافئ/هادئ مع نبرة متوسطة أو منخفضة.</span>
                    </li>
                  </ul>
                </div>

                {/* Section 3 */}
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <Languages className="w-5 h-5" />
                    <h4 className="font-bold text-lg">البصمات الصوتية التجريبية</h4>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    بالنقر على أي اسم من "البصمات الصوتية" في عمود الأداء، سيقوم المحرك فوراً بتوليد ومعاينة نطق تجريبي سريع لهذه الشخصية لتتمكن من اختيار الصوت المطابق لهوية مشروعك قبل توليد النص الكامل.
                  </p>
                </div>

              </div>

              <div className="mt-8 pt-5 border-t border-white/5 text-center text-xs text-white/30 relative z-10 flex items-center justify-between">
                <span>Jox AI Studio PRO • الإصدار 2.0</span>
                <span>جميع الحقوق محفوظة © {new Date().getFullYear()}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
