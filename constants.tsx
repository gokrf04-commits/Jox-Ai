
export interface VoiceProfile {
  name: string;
  gender: 'male' | 'female';
  voiceType: string;
  category: string;
  categoryKey: 'doc' | 'ads' | 'podcast' | 'novels' | 'youtube' | 'drama' | 'edu' | 'corporate';
  description: string;
}

export interface DialectInfo {
  id: string;
  title: string;
  description: string;
  profiles: VoiceProfile[];
}

export interface VoiceField {
  id: string;
  title: string;
  description: string;
  color: string;
  glow: string;
}

export const DIALECTS: DialectInfo[] = [
  {
    id: 'egyptian',
    title: 'اللهجة المصرية',
    description: 'خفيفة الظل، سريعة الوتيرة، مثالية للإعلانات والدراما.',
    profiles: [
      // شاب - ذكر
      { name: 'أحمد', gender: 'male', voiceType: 'شاب', category: 'إعلاني حماسي', categoryKey: 'ads', description: '' },
      { name: 'محمد', gender: 'male', voiceType: 'شاب', category: 'وثائقي قوي', categoryKey: 'doc', description: '' },
      { name: 'عمر', gender: 'male', voiceType: 'شاب', category: 'بودكاست هادئ', categoryKey: 'podcast', description: '' },
      { name: 'إبراهيم', gender: 'male', voiceType: 'شاب', category: 'تمثيلي درامي', categoryKey: 'drama', description: '' },
      { name: 'مصطفى', gender: 'male', voiceType: 'شاب', category: 'يوتيوب نشط', categoryKey: 'youtube', description: '' },
      // شاب - أنثى
      { name: 'مريم', gender: 'female', voiceType: 'شاب', category: 'إعلاني ناعم', categoryKey: 'ads', description: '' },
      { name: 'سارة', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'نورهان', gender: 'female', voiceType: 'شاب', category: 'قصصي دافئ', categoryKey: 'novels', description: '' },
      { name: 'هدير', gender: 'female', voiceType: 'شاب', category: 'تعليمي واضح', categoryKey: 'edu', description: '' },
      { name: 'منى', gender: 'female', voiceType: 'شاب', category: 'بودكاست مريح', categoryKey: 'podcast', description: '' },
      // كبار السن - ذكر
      { name: 'عم عبده', gender: 'male', voiceType: 'كبار السن', category: 'حكايات زمان', categoryKey: 'novels', description: '' },
      { name: 'الحاج محمود', gender: 'male', voiceType: 'كبار السن', category: 'وقار مصري', categoryKey: 'doc', description: '' },
      { name: 'الأستاذ صبري', gender: 'male', voiceType: 'كبار السن', category: 'لغة رصينة', categoryKey: 'corporate', description: '' },
      { name: 'جدي توفيق', gender: 'male', voiceType: 'كبار السن', category: 'نصيحة هادئة', categoryKey: 'edu', description: '' },
      { name: 'عم عثمان', gender: 'male', voiceType: 'كبار السن', category: 'أصالة مصرية', categoryKey: 'drama', description: '' },
      // كبار السن - أنثى
      { name: 'ماما سناء', gender: 'female', voiceType: 'كبار السن', category: 'حنان مصري', categoryKey: 'novels', description: '' },
      { name: 'الحاجة زينب', gender: 'female', voiceType: 'كبار السن', category: 'طيبة وبساطة', categoryKey: 'drama', description: '' },
      { name: 'الست هانم', gender: 'female', voiceType: 'كبار السن', category: 'أرستقراطية قديمة', categoryKey: 'podcast', description: '' },
      { name: 'تيتة فوزية', gender: 'female', voiceType: 'كبار السن', category: 'قصص دافئة', categoryKey: 'edu', description: '' },
      { name: 'الست أمينة', gender: 'female', voiceType: 'كبار السن', category: 'وقار وهيبة', categoryKey: 'doc', description: '' }
    ]
  },
  {
    id: 'saudi',
    title: 'اللهجة السعودية',
    description: 'فخامة، رصانة، تعكس الهوية السعودية الأصيلة.',
    profiles: [
      // شاب - ذكر
      { name: 'فيصل', gender: 'male', voiceType: 'شاب', category: 'رسمي فخم', categoryKey: 'corporate', description: '' },
      { name: 'سلطان', gender: 'male', voiceType: 'شاب', category: 'وثائقي عميق', categoryKey: 'doc', description: '' },
      { name: 'راكان', gender: 'male', voiceType: 'شاب', category: 'إعلاني سريع', categoryKey: 'ads', description: '' },
      { name: 'بندر', gender: 'male', voiceType: 'شاب', category: 'يوتيوب تقني', categoryKey: 'youtube', description: '' },
      { name: 'عبد العزيز', gender: 'male', voiceType: 'شاب', category: 'بودكاست واعي', categoryKey: 'podcast', description: '' },
      // شاب - أنثى
      { name: 'نورة', gender: 'female', voiceType: 'شاب', category: 'إعلاني راقٍ', categoryKey: 'ads', description: '' },
      { name: 'الجوهرة', gender: 'female', voiceType: 'شاب', category: 'وثائقي رسمي', categoryKey: 'doc', description: '' },
      { name: 'العنود', gender: 'female', voiceType: 'شاب', category: 'تعليمي سلس', categoryKey: 'edu', description: '' },
      { name: 'مضاوي', gender: 'female', voiceType: 'شاب', category: 'قصصي شجي', categoryKey: 'novels', description: '' },
      { name: 'سديم', gender: 'female', voiceType: 'شاب', category: 'بودكاست حواري', categoryKey: 'podcast', description: '' },
      // كبار السن - ذكر
      { name: 'الشيخ حمد', gender: 'male', voiceType: 'كبار السن', category: 'فخامة بدوية', categoryKey: 'drama', description: '' },
      { name: 'أبو متعب', gender: 'male', voiceType: 'كبار السن', category: 'شيخ وقور', categoryKey: 'doc', description: '' },
      { name: 'الوالد صالح', gender: 'male', voiceType: 'كبار السن', category: 'حكمة وتراث', categoryKey: 'novels', description: '' },
      { name: 'أبو سعود', gender: 'male', voiceType: 'كبار السن', category: 'رصانة خليجية', categoryKey: 'corporate', description: '' },
      { name: 'أبو راشد', gender: 'male', voiceType: 'كبار السن', category: 'نبرة أبوية', categoryKey: 'edu', description: '' },
      // كبار السن - أنثى
      { name: 'أم خالد', gender: 'female', voiceType: 'كبار السن', category: 'وقار سعودي', categoryKey: 'doc', description: '' },
      { name: 'الجدة سارة', gender: 'female', voiceType: 'كبار السن', category: 'حكاية جدة', categoryKey: 'novels', description: '' },
      { name: 'الوالدة حصة', gender: 'female', voiceType: 'كبار السن', category: 'طيبة الفريج', categoryKey: 'drama', description: '' },
      { name: 'أم فيصل', gender: 'female', voiceType: 'كبار السن', category: 'نصيحة هادئة', categoryKey: 'edu', description: '' },
      { name: 'الجدة مزنة', gender: 'female', voiceType: 'كبار السن', category: 'أصالة نجدية', categoryKey: 'podcast', description: '' }
    ]
  },
  {
    id: 'levantine',
    title: 'اللهجة الشامية',
    description: 'عذوبة، موسيقى، رائعة للروايات والقصص والدراما.',
    profiles: [
      // شاب - ذكر
      { name: 'جاد', gender: 'male', voiceType: 'شاب', category: 'إعلاني مودرن', categoryKey: 'ads', description: '' },
      { name: 'ربيع', gender: 'male', voiceType: 'شاب', category: 'وثائقي درامي', categoryKey: 'doc', description: '' },
      { name: 'باسل', gender: 'male', voiceType: 'شاب', category: 'روايات أدبية', categoryKey: 'novels', description: '' },
      { name: 'كرم', gender: 'male', voiceType: 'شاب', category: 'بودكاست ممتع', categoryKey: 'podcast', description: '' },
      { name: 'فادي', gender: 'male', voiceType: 'شاب', category: 'يوتيوب منوع', categoryKey: 'youtube', description: '' },
      // شاب - أنثى
      { name: 'لين', gender: 'female', voiceType: 'شاب', category: 'رومانسية ناعمة', categoryKey: 'novels', description: '' },
      { name: 'رهف', gender: 'female', voiceType: 'شاب', category: 'إعلاني لامع', categoryKey: 'ads', description: '' },
      { name: 'ميس', gender: 'female', voiceType: 'شاب', category: 'بودكاست حواري', categoryKey: 'podcast', description: '' },
      { name: 'تالا', gender: 'female', voiceType: 'شاب', category: 'تعليمي مبسط', categoryKey: 'edu', description: '' },
      { name: 'جمانة', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      // كبار السن - ذكر
      { name: 'أبو سليم', gender: 'male', voiceType: 'كبار السن', category: 'حكيم شامي', categoryKey: 'novels', description: '' },
      { name: 'أبو صبحي', gender: 'male', voiceType: 'كبار السن', category: 'تراث شام', categoryKey: 'doc', description: '' },
      { name: 'الحج رضوان', gender: 'male', voiceType: 'كبار السن', category: 'سكينة وهدوء', categoryKey: 'edu', description: '' },
      { name: 'الشيخ خليل', gender: 'male', voiceType: 'كبار السن', category: 'وقار وهيبة', categoryKey: 'corporate', description: '' },
      { name: 'أبو عصام', gender: 'male', voiceType: 'كبار السن', category: 'نخوة شامية', categoryKey: 'drama', description: '' },
      // كبار السن - أنثى
      { name: 'إم عصام', gender: 'female', voiceType: 'كبار السن', category: 'بركة البيت', categoryKey: 'novels', description: '' },
      { name: 'التيتا ليلى', gender: 'female', voiceType: 'كبار السن', category: 'قصص وحكايا', categoryKey: 'edu', description: '' },
      { name: 'الست شام', gender: 'female', voiceType: 'كبار السن', category: 'أناقة قديمة', categoryKey: 'podcast', description: '' },
      { name: 'الحجة نظمية', gender: 'female', voiceType: 'كبار السن', category: 'طيبة شامية', categoryKey: 'drama', description: '' },
      { name: 'إم عادل', gender: 'female', voiceType: 'كبار السن', category: 'سرد تاريخي', categoryKey: 'doc', description: '' }
    ]
  },
  {
    id: 'iraqi',
    title: 'اللهجة العراقية',
    description: 'عمق، شجن، قوة التعبير الرافدينية العريقة.',
    profiles: [
      // شاب - ذكر
      { name: 'مهند', gender: 'male', voiceType: 'شاب', category: 'وثائقي شجي', categoryKey: 'doc', description: '' },
      { name: 'سيف', gender: 'male', voiceType: 'شاب', category: 'إعلاني مؤثر', categoryKey: 'ads', description: '' },
      { name: 'كرار', gender: 'male', voiceType: 'شاب', category: 'بودكاست فكري', categoryKey: 'podcast', description: '' },
      { name: 'مرتضى', gender: 'male', voiceType: 'شاب', category: 'يوتيوب حماسي', categoryKey: 'youtube', description: '' },
      { name: 'ليث', gender: 'male', voiceType: 'شاب', category: 'تمثيل درامي', categoryKey: 'drama', description: '' },
      // شاب - أنثى
      { name: 'زهراء', gender: 'female', voiceType: 'شاب', category: 'إعلاني جذاب', categoryKey: 'ads', description: '' },
      { name: 'ريم', gender: 'female', voiceType: 'شاب', category: 'بودكاست هادئ', categoryKey: 'podcast', description: '' },
      { name: 'تبارك', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'هاجر', gender: 'female', voiceType: 'شاب', category: 'سرد قصصي', categoryKey: 'novels', description: '' },
      { name: 'غدير', gender: 'female', voiceType: 'شاب', category: 'تعليمي متميز', categoryKey: 'edu', description: '' },
      // كبار السن - ذكر
      { name: 'أبو حيدر', gender: 'male', voiceType: 'كبار السن', category: 'وقار عراقي', categoryKey: 'doc', description: '' },
      { name: 'العم كاظم', gender: 'male', voiceType: 'كبار السن', category: 'حكايا الفرات', categoryKey: 'novels', description: '' },
      { name: 'الشيخ مظفر', gender: 'male', voiceType: 'كبار السن', category: 'رصانة وهيبة', categoryKey: 'corporate', description: '' },
      { name: 'أبو سيف', gender: 'male', voiceType: 'كبار السن', category: 'نبرة تراثية', categoryKey: 'drama', description: '' },
      { name: 'الحاج جواد', gender: 'male', voiceType: 'كبار السن', category: 'حكمة عراقية', categoryKey: 'edu', description: '' },
      // كبار السن - أنثى
      { name: 'أم عباس', gender: 'female', voiceType: 'كبار السن', category: 'حنان دافئ', categoryKey: 'novels', description: '' },
      { name: 'بيبي فطيم', gender: 'female', voiceType: 'كبار السن', category: 'أصالة قديمة', categoryKey: 'drama', description: '' },
      { name: 'الست نرجس', gender: 'female', voiceType: 'كبار السن', category: 'ثقافة ووقار', categoryKey: 'podcast', description: '' },
      { name: 'الحجة عالية', gender: 'female', voiceType: 'كبار السن', category: 'سرد تاريخي', categoryKey: 'doc', description: '' },
      { name: 'أم طيبة', gender: 'female', voiceType: 'كبار السن', category: 'نصيحة هادئة', categoryKey: 'edu', description: '' }
    ]
  },
  {
    id: 'algerian',
    title: 'اللهجة الجزائرية',
    description: 'قوة، أصالة، ومزيج فريد من النغمات المغربية.',
    profiles: [
      // شاب - ذكر
      { name: 'أنور', gender: 'male', voiceType: 'شاب', category: 'وثائقي هادئ', categoryKey: 'doc', description: '' },
      { name: 'قيس', gender: 'male', voiceType: 'شاب', category: 'إعلاني قوي', categoryKey: 'ads', description: '' },
      { name: 'رياض', gender: 'male', voiceType: 'شاب', category: 'رياضي حماسي', categoryKey: 'youtube', description: '' },
      { name: 'سفيان', gender: 'male', voiceType: 'شاب', category: 'بودكاست ودي', categoryKey: 'podcast', description: '' },
      { name: 'لمين', gender: 'male', voiceType: 'شاب', category: 'تعليمي متميز', categoryKey: 'edu', description: '' },
      // شاب - أنثى
      { name: 'عايدة', gender: 'female', voiceType: 'شاب', category: 'قصصية ناعمة', categoryKey: 'novels', description: '' },
      { name: 'هاجر الجزائر', gender: 'female', voiceType: 'شاب', category: 'إعلاني مودرن', categoryKey: 'ads', description: '' },
      { name: 'كنزة', gender: 'female', voiceType: 'شاب', category: 'بودكاست راقٍ', categoryKey: 'podcast', description: '' },
      { name: 'ميرا', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'صوفيا', gender: 'female', voiceType: 'شاب', category: 'تعليمي واضح', categoryKey: 'edu', description: '' },
      // كبار السن - ذكر
      { name: 'الجد أحمد', gender: 'male', voiceType: 'كبار السن', category: 'وقار جزائري', categoryKey: 'doc', description: '' },
      { name: 'العم الطاهر', gender: 'male', voiceType: 'كبار السن', category: 'حكيم جزائري', categoryKey: 'novels', description: '' },
      { name: 'الشيخ بوجمعة', gender: 'male', voiceType: 'كبار السن', category: 'هدوء وسكينة', categoryKey: 'edu', description: '' },
      { name: 'الحاج بوعلام', gender: 'male', voiceType: 'كبار السن', category: 'أصالة قديمة', categoryKey: 'drama', description: '' },
      { name: 'عمي رابح', gender: 'male', voiceType: 'كبار السن', category: 'نصيحة أبوية', categoryKey: 'podcast', description: '' },
      // كبار السن - أنثى
      { name: 'الجدة زهرة', gender: 'female', voiceType: 'كبار السن', category: 'حنان جزائري', categoryKey: 'novels', description: '' },
      { name: 'الخالة يمينة', gender: 'female', voiceType: 'كبار السن', category: 'وقار وهيبة', categoryKey: 'doc', description: '' },
      { name: 'لالة مريم', gender: 'female', voiceType: 'كبار السن', category: 'لطافة جزائرية', categoryKey: 'podcast', description: '' },
      { name: 'خالتي فطيمة', gender: 'female', voiceType: 'كبار السن', category: 'طيبة وبساطة', categoryKey: 'drama', description: '' },
      { name: 'ماني زليخة', gender: 'female', voiceType: 'كبار السن', category: 'قصص وحكايا', categoryKey: 'edu', description: '' }
    ]
  },
  {
    id: 'moroccan',
    title: 'اللهجة المغربية',
    description: 'إيقاع مميز، غني بالتفاصيل، يعكس التراث المغربي العريق.',
    profiles: [
      // شاب - ذكر
      { name: 'المهدي', gender: 'male', voiceType: 'شاب', category: 'معلوماتي واضحة', categoryKey: 'edu', description: '' },
      { name: 'ياسين', gender: 'male', voiceType: 'شاب', category: 'إعلاني سريع', categoryKey: 'ads', description: '' },
      { name: 'أمين', gender: 'male', voiceType: 'شاب', category: 'بودكاست مريح', categoryKey: 'podcast', description: '' },
      { name: 'حمزة', gender: 'male', voiceType: 'شاب', category: 'وثائقي قوي', categoryKey: 'doc', description: '' },
      { name: 'بدر', gender: 'male', voiceType: 'شاب', category: 'درامي مؤثر', categoryKey: 'drama', description: '' },
      // شاب - أنثى
      { name: 'إيمان', gender: 'female', voiceType: 'شاب', category: 'إعلاني ناعم', categoryKey: 'ads', description: '' },
      { name: 'كوثر', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'سلمى المغرب', gender: 'female', voiceType: 'شاب', category: 'بودكاست حواري', categoryKey: 'podcast', description: '' },
      { name: 'لمياء', gender: 'female', voiceType: 'شاب', category: 'قصصية دافئة', categoryKey: 'novels', description: '' },
      { name: 'غيثة', gender: 'female', voiceType: 'شاب', category: 'تعليمي متميز', categoryKey: 'edu', description: '' },
      // كبار السن - ذكر
      { name: 'الجد إدريس', gender: 'male', voiceType: 'كبار السن', category: 'وقار مغربي', categoryKey: 'doc', description: '' },
      { name: 'العم عبد القادر', gender: 'male', voiceType: 'كبار السن', category: 'حكيم مغربي', categoryKey: 'novels', description: '' },
      { name: 'الشيخ العربي', gender: 'male', voiceType: 'كبار السن', category: 'هدوء وسكينة', categoryKey: 'edu', description: '' },
      { name: 'الحاج المعطي', gender: 'male', voiceType: 'كبار السن', category: 'أصالة مغربية', categoryKey: 'drama', description: '' },
      { name: 'با جيلالي', gender: 'male', voiceType: 'كبار السن', category: 'نصيحة شعبية', categoryKey: 'podcast', description: '' },
      // كبار السن - أنثى
      { name: 'الجدة فاطمة', gender: 'female', voiceType: 'كبار السن', category: 'حنان مغربي', categoryKey: 'novels', description: '' },
      { name: 'لالة رقية', gender: 'female', voiceType: 'كبار السن', category: 'وقار وهيبة', categoryKey: 'doc', description: '' },
      { name: 'الخالة كنزة', gender: 'female', voiceType: 'كبار السن', category: 'لطافة مغربية', categoryKey: 'podcast', description: '' },
      { name: 'مي حليمة', gender: 'female', voiceType: 'كبار السن', category: 'طيبة بريئة', categoryKey: 'drama', description: '' },
      { name: 'لالة مينة', gender: 'female', voiceType: 'كبار السن', category: 'قصص التراث', categoryKey: 'edu', description: '' }
    ]
  },
  {
    id: 'tunisian',
    title: 'اللهجة التونسية',
    description: 'لبق، منفتح، مثالي للمحتوى الثقافي والاجتماعي المعاصر.',
    profiles: [
      // شاب - ذكر
      { name: 'كريم', gender: 'male', voiceType: 'شاب', category: 'ثقافي متوازن', categoryKey: 'doc', description: '' },
      { name: 'نادر تونس', gender: 'male', voiceType: 'شاب', category: 'إعلاني عصري', categoryKey: 'ads', description: '' },
      { name: 'حسام تونس', gender: 'male', voiceType: 'شاب', category: 'بودكاست ودي', categoryKey: 'podcast', description: '' },
      { name: 'أنيس تونس', gender: 'male', voiceType: 'شاب', category: 'تعليمي واضح', categoryKey: 'edu', description: '' },
      { name: 'سليم تونس', gender: 'male', voiceType: 'شاب', category: 'درامي قوي', categoryKey: 'drama', description: '' },
      // شاب - أنثى
      { name: 'يسرى تونس', gender: 'female', voiceType: 'شاب', category: 'درامية عميقة', categoryKey: 'novels', description: '' },
      { name: 'هند تونس', gender: 'female', voiceType: 'شاب', category: 'إعلاني مبهج', categoryKey: 'ads', description: '' },
      { name: 'مروى تونس', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'إيناس تونس', gender: 'female', voiceType: 'شاب', category: 'بودكاست حواري', categoryKey: 'podcast', description: '' },
      { name: 'درة تونس', gender: 'female', voiceType: 'شاب', category: 'تعليمي متميز', categoryKey: 'edu', description: '' },
      // كبار السن - ذكر
      { name: 'الجد الهادي', gender: 'male', voiceType: 'كبار السن', category: 'وقار تونسي', categoryKey: 'doc', description: '' },
      { name: 'العم منصف', gender: 'male', voiceType: 'كبار السن', category: 'حكيم تونسي', categoryKey: 'novels', description: '' },
      { name: 'الحاج بشير', gender: 'male', voiceType: 'كبار السن', category: 'هدوء تونس', categoryKey: 'edu', description: '' },
      { name: 'عمي المبروك', gender: 'male', voiceType: 'كبار السن', category: 'أصالة قديمة', categoryKey: 'drama', description: '' },
      { name: 'الأستاذ الشاذلي', gender: 'male', voiceType: 'كبار السن', category: 'رصانة لغوية', categoryKey: 'corporate', description: '' },
      // كبار السن - أنثى
      { name: 'الجدة وسيلة', gender: 'female', voiceType: 'كبار السن', category: 'حنان تونسي', categoryKey: 'novels', description: '' },
      { name: 'لالة شافية', gender: 'female', voiceType: 'كبار السن', category: 'وقار وهيبة', categoryKey: 'doc', description: '' },
      { name: 'الخالة ناجية', gender: 'female', voiceType: 'كبار السن', category: 'لطافة تونسية', categoryKey: 'podcast', description: '' },
      { name: 'تيتة زكية', gender: 'female', voiceType: 'كبار السن', category: 'طيبة دافئة', categoryKey: 'drama', description: '' },
      { name: 'الست زينة', gender: 'female', voiceType: 'كبار السن', category: 'قصص التاريخ', categoryKey: 'edu', description: '' }
    ]
  },
  {
    id: 'khaleeji',
    title: 'اللهجة الخليجية',
    description: 'أداء هادئ وواثق، يعكس الفخامة والأصالة الخليجية.',
    profiles: [
      // شاب - ذكر
      { name: 'جاسم', gender: 'male', voiceType: 'شاب', category: 'إعلاني فخم', categoryKey: 'ads', description: '' },
      { name: 'راشد الخليج', gender: 'male', voiceType: 'شاب', category: 'وثائقي عريق', categoryKey: 'doc', description: '' },
      { name: 'خليفة الخليج', gender: 'male', voiceType: 'شاب', category: 'بودكاست هادئ', categoryKey: 'podcast', description: '' },
      { name: 'عيسى الخليج', gender: 'male', voiceType: 'شاب', category: 'رسمي ووقور', categoryKey: 'corporate', description: '' },
      { name: 'مبارك الخليج', gender: 'male', voiceType: 'شاب', category: 'يوتيوب نشط', categoryKey: 'youtube', description: '' },
      // شاب - أنثى
      { name: 'حصة الخليج', gender: 'female', voiceType: 'شاب', category: 'إعلاني راقٍ', categoryKey: 'ads', description: '' },
      { name: 'شيخة الخليج', gender: 'female', voiceType: 'شاب', category: 'وثائقي رسمي', categoryKey: 'doc', description: '' },
      { name: 'لطيفة الخليج', gender: 'female', voiceType: 'شاب', category: 'قصصية ناعمة', categoryKey: 'novels', description: '' },
      { name: 'وضحة الخليج', gender: 'female', voiceType: 'شاب', category: 'بودكاست مريح', categoryKey: 'podcast', description: '' },
      { name: 'مشاعل الخليج', gender: 'female', voiceType: 'شاب', category: 'تعليمي سلس', categoryKey: 'edu', description: '' },
      // كبار السن - ذكر
      { name: 'النوخذة جاسم', gender: 'male', voiceType: 'كبار السن', category: 'حكيم بحار', categoryKey: 'novels', description: '' },
      { name: 'الوالد مبارك', gender: 'male', voiceType: 'كبار السن', category: 'هدوء وسكينة', categoryKey: 'edu', description: '' },
      { name: 'أبو فهد الخليج', gender: 'male', voiceType: 'كبار السن', category: 'وقار خليجي', categoryKey: 'doc', description: '' },
      { name: 'أبو جابر الخليج', gender: 'male', voiceType: 'كبار السن', category: 'أصالة قديمة', categoryKey: 'drama', description: '' },
      { name: 'الشيخ حمدان', gender: 'male', voiceType: 'كبار السن', category: 'هيبة خليجية', categoryKey: 'corporate', description: '' },
      // كبار السن - أنثى
      { name: 'الجدة موزة', gender: 'female', voiceType: 'كبار السن', category: 'حنان خليجي', categoryKey: 'novels', description: '' },
      { name: 'أم سعود', gender: 'female', voiceType: 'كبار السن', category: 'وقار بدوي', categoryKey: 'doc', description: '' },
      { name: 'أم خليفة', gender: 'female', voiceType: 'كبار السن', category: 'طيبة الفريج', categoryKey: 'drama', description: '' },
      { name: 'الجدة مريم الخليج', gender: 'female', voiceType: 'كبار السن', category: 'قصص التراث', categoryKey: 'edu', description: '' },
      { name: 'الوالدة فاطمة الخليج', gender: 'female', voiceType: 'كبار السن', category: 'لطافة ووقار', categoryKey: 'podcast', description: '' }
    ]
  },
  {
    id: 'fusha',
    title: 'فصحى',
    description: 'لغة الضاد، معايير النطق السليم، للوثائقيات والتعليم.',
    profiles: [
      // شاب - ذكر
      { name: 'طارق', gender: 'male', voiceType: 'شاب', category: 'وثائقي تاريخي', categoryKey: 'doc', description: '' },
      { name: 'سامر', gender: 'male', voiceType: 'شاب', category: 'تقديم رسمي', categoryKey: 'corporate', description: '' },
      { name: 'نديم', gender: 'male', voiceType: 'شاب', category: 'روايات أدبية', categoryKey: 'novels', description: '' },
      { name: 'وائل', gender: 'male', voiceType: 'شاب', category: 'تعليمي متقن', categoryKey: 'edu', description: '' },
      { name: 'خالد الفصيح', gender: 'male', voiceType: 'شاب', category: 'بودكاست فكري', categoryKey: 'podcast', description: '' },
      // شاب - أنثى
      { name: 'سلمى الفصحى', gender: 'female', voiceType: 'شاب', category: 'قصص أدبية', categoryKey: 'novels', description: '' },
      { name: 'جود الفصحى', gender: 'female', voiceType: 'شاب', category: 'وثائقي رصين', categoryKey: 'doc', description: '' },
      { name: 'خلود الفصحى', gender: 'female', voiceType: 'شاب', category: 'تقديم إخباري', categoryKey: 'corporate', description: '' },
      { name: 'آلاء الفصحى', gender: 'female', voiceType: 'شاب', category: 'تعليم ودروس', categoryKey: 'edu', description: '' },
      { name: 'مروة الفصحى', gender: 'female', voiceType: 'شاب', category: 'بودكاست ثقافي', categoryKey: 'podcast', description: '' },
      // كبار السن - ذكر
      { name: 'الراوي', gender: 'male', voiceType: 'كبار السن', category: 'أساطير وتراث', categoryKey: 'novels', description: '' },
      { name: 'الأديب', gender: 'male', voiceType: 'كبار السن', category: 'نقد وتحليل', categoryKey: 'podcast', description: '' },
      { name: 'العالم', gender: 'male', voiceType: 'كبار السن', category: 'دروس وقيم', categoryKey: 'edu', description: '' },
      { name: 'الشيخ الجليل', gender: 'male', voiceType: 'كبار السن', category: 'وقار فصيح', categoryKey: 'doc', description: '' },
      { name: 'الحكيم القديم', gender: 'male', voiceType: 'كبار السن', category: 'سرد تاريخي', categoryKey: 'doc', description: '' },
      // كبار السن - أنثى
      { name: 'المربية', gender: 'female', voiceType: 'كبار السن', category: 'توجيه تربوي', categoryKey: 'edu', description: '' },
      { name: 'الأديبة', gender: 'female', voiceType: 'كبار السن', category: 'فكر وأدب', categoryKey: 'podcast', description: '' },
      { name: 'الراوية', gender: 'female', voiceType: 'كبار السن', category: 'قصص الشعوب', categoryKey: 'novels', description: '' },
      { name: 'الحكيمة الفصيحة', gender: 'female', voiceType: 'كبار السن', category: 'هيبة وثقافة', categoryKey: 'doc', description: '' },
      { name: 'السيدة الوقورة', gender: 'female', voiceType: 'كبار السن', category: 'إلقاء شعري', categoryKey: 'drama', description: '' }
    ]
  }
];

export const VOICE_TYPES = [
  'شاب', 'كبار السن'
];

export const VOICE_FIELDS: VoiceField[] = [
  { id: 'ads', title: 'مجال الإعلانات التجارية', description: 'صوت سريع ومباشر مليء بالعاطفة والطاقة.', color: 'from-[#FF3B30] to-[#FF9F0A]', glow: 'shadow-[rgba(255,159,10,0.15)]' },
  { id: 'doc', title: 'مجال الوثائقيات والأفلام', description: 'صوت عميق ورسمي للسرد التاريخي ذو فخامة.', color: 'from-[#007AFF] to-[#5E5CE6]', glow: 'shadow-[rgba(94,92,230,0.15)]' },
  { id: 'podcast', title: 'مجال البودكاست الصوتي', description: 'أسلوب طبيعي متوازن للحوار الودي الهادئ.', color: 'from-[#BF5AF2] to-[#FF2D55]', glow: 'shadow-[rgba(191,90,242,0.15)]' },
  { id: 'novels', title: 'مجال الروايات والكتب الصوتية', description: 'أداء سلس غني بالتعبير والعمق الأدبي الراقي.', color: 'from-[#FF9F0A] to-[#E0A96D]', glow: 'shadow-[rgba(255,159,10,0.12)]' },
  { id: 'youtube', title: 'مجال فيديوهات اليوتيوب', description: 'صوت شبابي متحمس مناسب للترفيه وصناعة المحتوى.', color: 'from-[#FF453A] to-[#FF2D55]', glow: 'shadow-[rgba(255,69,58,0.15)]' },
  { id: 'corporate', title: 'مجال محتوى الشركات', description: 'صوت رسمي ومهني رفيع ومقنع للعروض.', color: 'from-[#8E8E93] to-[#3A3A3C]', glow: 'shadow-neutral-500/5' },
  { id: 'edu', title: 'مجال التعليم والدروس', description: 'إلقاء واضح ومفهوم يناسب الشروحات والبرامج.', color: 'from-[#00E5FF] to-[#00F59B]', glow: 'shadow-[rgba(0,245,155,0.15)]' },
  { id: 'drama', title: 'مجال الدراما والتمثيل', description: 'أداء سينمائي ينبض بالشعر ونقل أدق المشاعر.', color: 'from-[#FF2D55] to-[#BF5AF2]', glow: 'shadow-[rgba(255,45,85,0.15)]' }
];

export const STUDIO_CONTROLS = {
  temp: {
    title: 'طابع الصوت',
    options: [
      { label: 'دافئ', desc: 'صوت دافئ مُشبع بنبرة إنسانية.' },
      { label: 'متوازن', desc: 'صوت متوازن وموضوعي.' },
      { label: 'حاد', desc: 'صوت حاد محايد.' }
    ]
  },
  emotion: {
    title: 'مستوى الانفعال',
    options: [
      { label: 'هادئ', desc: 'إلقاء سلس هادئ.' },
      { label: 'متوسط', desc: 'توازن بين الحماس والهدوء.' },
      { label: 'قوي', desc: 'نبرة مؤثرة مليئة بالحيوية.' }
    ]
  },
  speed: {
    title: 'سرعة الإلقاء',
    options: [
      { label: 'بطيئة', desc: 'لتقديم روايات وقصص.' },
      { label: 'متوسطة', desc: 'عامة ومتوازنة.' },
      { label: 'سريعة', desc: 'للإعلانات والتسويق.' },
      { label: 'حر', desc: 'سريع جداً (تيكتوك).' }
    ]
  },
  pitch: {
    title: 'طبقة الصوت',
    options: [
      { label: 'عالية', desc: 'نبرة مرتفعة.' },
      { label: 'متوسطة', desc: 'نبرة طبيعية.' },
      { label: 'منخفضة', desc: 'صوت رجولي عميق.' }
    ]
  },
  drama: {
    title: 'شدة التأثير الدرامي',
    options: [
      { label: 'خفيف', desc: 'أداء بسيط وواقعي.' },
      { label: 'متوسط', desc: 'تعبير درامي متزن.' },
      { label: 'قوي', desc: 'أداء ملحمي ومؤثر.' }
    ]
  }
};

export const getBaseVoiceForType = (type: string, gender: string) => {
  if (gender === 'female' || gender === 'أنثى') return 'Kore';
  if (type === 'كبار السن') return 'Charon';
  return 'Fenrir';
};
