// خدمة محلية لتحسين المنشورات بدون الاعتماد على خوادم خارجية
// Local Post Improvement Service - No External Dependencies

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'facebook';
export type Tone = 'professional' | 'funny' | 'inspiring' | 'formal' | 'marketing';
export type Lang = 'ar' | 'en' | 'fr' | 'ar_en';

interface ImproveOptions {
  text: string;
  platform: Platform;
  tone: Tone;
  lang: Lang;
}

// قاموس تحسينات النصوص
const improvementDictionary = {
  ar: {
    weak_words: [
      { from: 'جميل', to: ['رائع', 'مذهل', 'خيالي'] },
      { from: 'حقيقي', to: ['فعلي', 'حقاني', 'واقعي'] },
      { from: 'جيد', to: ['ممتاز', 'فائق', 'رائع جداً'] },
      { from: 'كبير', to: ['ضخم', 'هائل', 'عملاق'] },
      { from: 'صغير', to: ['ضئيل', 'محدود', 'قليل'] },
      { from: 'أحب', to: ['أعشق', 'أفضل', 'أتمنى'] },
      { from: 'أكره', to: ['أكرهه بشدة', 'لا أطيقه', 'مرفوض'] },
      { from: 'ممل', to: ['مؤسف', 'محبط', 'مخيب للآمال'] },
    ],
    hashtags: {
      instagram: ['#اكسبلور', '#اللايك', '#الفولو', '#اكتشف', '#تسويق', '#عرب'],
      linkedin: ['#وظائف', '#مهنة', '#تطوير', '#نجاح', '#ريادة'],
      twitter: ['#السعودية', '#الإمارات', '#مصر', '#عام', '#اليوم'],
      facebook: ['#شارك', '#تفاعل', '#احب', '#اهتم', '#اتابع'],
    },
    platform_tips: {
      instagram: 'أضف رموز تعبيرية جاذبة وأغلق المنشور بسؤال للتفاعل',
      linkedin: 'ركز على الفائدة المهنية واستخدم أرقام وإحصائيات',
      twitter: 'كن مختصراً وأضف رابط إن أمكن',
      facebook: 'استخدم قصة شخصية وأطلب تفاعل من الأصدقاء',
    },
  },
  en: {
    weak_words: [
      { from: 'nice', to: ['amazing', 'incredible', 'fantastic'] },
      { from: 'good', to: ['excellent', 'outstanding', 'superb'] },
      { from: 'big', to: ['massive', 'enormous', 'huge'] },
      { from: 'small', to: ['tiny', 'minimal', 'modest'] },
      { from: 'love', to: ['adore', 'cherish', 'treasure'] },
      { from: 'hate', to: ['despise', 'detest', 'abhor'] },
      { from: 'boring', to: ['tedious', 'dull', 'monotonous'] },
    ],
    hashtags: {
      instagram: ['#explore', '#instagood', '#photooftheday', '#picoftheday', '#instafollow'],
      linkedin: ['#jobs', '#career', '#business', '#success', '#entrepreneurship'],
      twitter: ['#trending', '#news', '#today', '#viral', '#follow'],
      facebook: ['#share', '#like', '#comment', '#follow', '#friends'],
    },
    platform_tips: {
      instagram: 'Add emojis and end with a call-to-action question',
      linkedin: 'Focus on professional value and include statistics',
      twitter: 'Keep it short and add a link if possible',
      facebook: 'Tell a personal story and ask for engagement',
    },
  },
};

// تطبيق نبرة الصوت
const applyTone = (text: string, tone: Tone, lang: Lang): string => {
  const tonePatterns = {
    professional: { prefix: '', suffix: '✓' },
    funny: { prefix: '😂 ', suffix: ' 😄' },
    inspiring: { prefix: '✨ ', suffix: ' 🌟' },
    formal: { prefix: '', suffix: '.' },
    marketing: { prefix: '🚀 ', suffix: ' 💎' },
  };

  const pattern = tonePatterns[tone];
  if (text.endsWith('.') || text.endsWith('!') || text.endsWith('؟')) {
    return pattern.prefix + text.slice(0, -1) + pattern.suffix;
  }
  return pattern.prefix + text + pattern.suffix;
};

// استبدال الكلمات الضعيفة
const replaceWeakWords = (text: string, lang: Lang): string => {
  const dict = improvementDictionary[lang as keyof typeof improvementDictionary];
  if (!dict) return text;

  let result = text;
  dict.weak_words.forEach((item) => {
    const regex = new RegExp(`\\b${item.from}\\b`, 'gi');
    const replacement = item.to[Math.floor(Math.random() * item.to.length)];
    result = result.replace(regex, replacement);
  });
  return result;
};

// إضافة هاشتاجات
const addHashtags = (text: string, platform: Platform, lang: Lang): string => {
  const dict = improvementDictionary[lang as keyof typeof improvementDictionary];
  if (!dict) return text;

  const hashtags = dict.hashtags[platform];
  if (!hashtags) return text;

  const selectedHashtags = hashtags
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .join(' ');

  return text.endsWith('\n') ? text + selectedHashtags : text + '\n' + selectedHashtags;
};

// تقصير النصوص الطويلة
const optimizeLength = (text: string, platform: Platform): string => {
  const maxLengths = {
    instagram: 2200,
    linkedin: 3000,
    twitter: 280,
    facebook: 63206,
  };

  const max = maxLengths[platform];
  if (text.length > max) {
    return text.substring(0, max - 3) + '...';
  }
  return text;
};

// إضافة رموز تعبيرية ذكية
const addEmojis = (text: string, tone: Tone, lang: Lang): string => {
  const emojis = ['✨', '🌟', '💎', '🚀', '❤️', '👍', '🎯', '⭐', '🔥', '💪'];
  
  if (tone === 'funny') {
    return text.replace(/\./g, '. 😄').replace(/!/g, '! 😂');
  }
  if (tone === 'inspiring') {
    return text.replace(/\./g, '. ✨').replace(/!/g, '! 🌟');
  }
  
  // إضافة رموز عشوائية
  const sentences = text.split(/[.!؟]/);
  return sentences
    .map((sentence) => {
      if (sentence.trim().length > 0) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        return sentence + ' ' + emoji;
      }
      return sentence;
    })
    .join('. ');
};

// الخدمة الرئيسية لتحسين المنشورات
export const improvePost = (options: ImproveOptions): string => {
  let { text, platform, tone, lang } = options;

  if (!text || text.trim().length === 0) {
    throw new Error('النص المدخل فارغ');
  }

  // تطبيق التحسينات بالترتيب
  let improved = text.trim();

  // 1. استبدال الكلمات الضعيفة
  improved = replaceWeakWords(improved, lang);

  // 2. تطبيق نبرة الصوت
  improved = applyTone(improved, tone, lang);

  // 3. إضافة رموز تعبيرية
  if (platform === 'instagram') {
    improved = addEmojis(improved, tone, lang);
  }

  // 4. إضافة هاشتاجات
  if (platform !== 'linkedin') {
    improved = addHashtags(improved, platform, lang);
  }

  // 5. تحسين الطول
  improved = optimizeLength(improved, platform);

  return improved;
};

// الحصول على نصيحة منصة
export const getPlatformTip = (platform: Platform, lang: Lang): string => {
  const dict = improvementDictionary[lang as keyof typeof improvementDictionary];
  if (!dict) return '';
  return dict.platform_tips[platform] || '';
};
