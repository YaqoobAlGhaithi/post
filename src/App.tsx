import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Phone, 
  Mail, 
  Github, 
  Info, 
  ShieldCheck, 
  FileText, 
  ChevronRight, 
  ChevronLeft, 
  ExternalLink, 
  MessageSquare, 
  HelpCircle, 
  Send,
  Check,
  Search,
  BookOpen,
  Copy,
  Loader2,
  Share2,
  Image,
  RefreshCw,
  Sparkle
} from "lucide-react";

// Types for interactive help section
interface FAQItem {
  q: string;
  a: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  { q: "ما هو تطبيق POST PRO؟", a: "تطبيق POST PRO هو منصة ذكية واحترافية تعتمد على محركات الذكاء الاصطناعي التوليدي لتمكين صناع المحتوى والمسوقين من تحسين منشوراتهم وتصاميمهم وتدويناتها لتلائم مختلف الشبكات الاجتماعية بالتفصيل.", category: "حول التطبيق" },
  { q: "كيف يعمل مولد الصور بالذكاء الاصطناعي؟", a: "يقوم التطبيق بتحليل الكلمات الدلالية في منشورك ومحاكاة النبرة والمنشور وموضوعه لإنشاء تصميم مرئي معبر ومجاني يتطابق مع مضمون النص.", category: "ميزات" },
  { q: "كيف يمكنني التواصل مع فريق المطورين؟", a: "يمكنك التواصل مباشرة مع المطور المهندس يعقوب الغيثي عبر قنوات الاتصال المتاحة مثل WhatsApp، البريد الإلكتروني، أو من خلال تفقد حساب GitHub المتاح بالمنصة.", category: "الدعم" },
  { q: "هل يدعم التطبيق لغتي العربية والإنجليزية؟", a: "نعم، تم تدريب خوارزميات POST PRO على فهم اللهجات العربية المتنوعة والترجمة الاحترافية إلى الإنجليزية والفرنسية للحفاظ على غاية المعنى وطبيعة التسويق العالية.", category: "اللغات" },
  { q: "هل بياناتي ومعلومات منشوراَتي آمنة؟", a: "بالتأكيد، نلتزم بحماية خصوصية المستخدمين بالكامل وحمايتها محلياً، حيث لا يتم تخزين أو مشاركة أي بيانات مدخلة مع أي جهات خارجية غير مصرح لها.", category: "الخصوصية" }
];

export default function App() {
  // Current active core module ('improver' or 'support')
  const [activeModule, setActiveModule] = useState<'improver' | 'support'>('improver');

  // Improver States
  const [platform, setPlatform] = useState<'instagram' | 'linkedin' | 'twitter' | 'facebook'>('instagram');
  const [tone, setTone] = useState<'professional' | 'funny' | 'inspiring' | 'formal' | 'marketing'>('professional');
  const [lang, setLang] = useState<'ar' | 'en' | 'fr' | 'ar_en'>('ar');
  const [inputText, setInputText] = useState('');
  const [improvedText, setImprovedText] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isImproving, setIsImproving] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [errorLocal, setErrorLocal] = useState('');
  const [warningMessage, setWarningMessage] = useState('');

  // Support-Section States
  const [helpTab, setHelpTab] = useState<'hub' | 'help' | 'chat'>('hub');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFAQ, setSelectedFAQ] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [aboutSectionOpen, setAboutSectionOpen] = useState<'info' | 'terms' | 'privacy' | null>(null);

  // Custom chat simulator state
  const [chatMessages, setChatMessages] = useState<Array<{sender: 'user' | 'ai', text: string, time: string}>>([
    { sender: 'ai', text: "مرحبًا بك في مركز دعم POST PRO الذكي. كيف يمكنني مساعدتك اليوم؟", time: "الآن" }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Triggering the AI Post Improvement
  const handleImprovePost = async () => {
    if (!inputText.trim()) return;
    setIsImproving(true);
    setErrorLocal('');
    setWarningMessage('');
    setImprovedText('');
    setGeneratedImage('');

    try {
      const res = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, platform, tone, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "فشل تحسين المنشور.");
      }
      setImprovedText(data.improvedText);
    } catch (err: any) {
      console.error(err);
      setErrorLocal(err.message || "حدث خطأ أثناء رصد التحسينات بالذكاء الاصطناعي.");
    } finally {
      setIsImproving(false);
    }
  };

  // Triggering AI Image Generation
  const handleGenerateImage = async () => {
    if (!improvedText) return;
    setIsGeneratingImage(true);
    setErrorLocal('');
    setWarningMessage('');

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: improvedText }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "فشل توليد الصورة الفنية.");
      }
      setGeneratedImage(data.imageUrl);
      if (data.warning) {
        setWarningMessage(data.warning);
      }
    } catch (err: any) {
      console.error(err);
      setErrorLocal(err.message || "عذراً، فشل توليد الصورة الفنية بالذكاء الاصطناعي.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Copy Improved state
  const handleCopyText = () => {
    if (!improvedText) return;
    navigator.clipboard.writeText(improvedText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    const userMsg = inputMessage;
    const timeNow = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: timeNow }]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = "شكرًا لتواصلك معنا! لقد تم تسجيل استفسارك وسيقوم المطور يعقوب الغيثي بمراجعته والرد عليك قريباً.";
      const lowerMsg = userMsg.toLowerCase();
      
      if (lowerMsg.includes('بوت') || lowerMsg.includes('ذكاء') || lowerMsg.includes('ai')) {
        aiReply = "تطبيق POST PRO يعتمد على نماذج Gemini المتقدمة من جوجل لصياغة وتحليل النصوص وتوليد مرئيات متكاملة بجودة فائقة بنقرة زر واحدة.";
      } else if (lowerMsg.includes('رقم') || lowerMsg.includes('تواصل') || lowerMsg.includes('اتصال') || lowerMsg.includes('واتس')) {
        aiReply = "يمكنك الاتصال بالمطور يعقوب مباشرة عبر الرقم 967771142060+ أو النقر على زر واتساب للانتقال فورا وتلقي دعم مباشر.";
      } else if (lowerMsg.includes('مطور') || lowerMsg.includes('صاحب') || lowerMsg.includes('يعقوب')) {
        aiReply = "مطور هذا التطبيق الرائع هو المبرمج يعقوب الغيثي، مطور ويب متكامل (Full-Stack Developer) متخصص في تكنولوجيا الذكاء الاصطناعي وحلول السحاب.";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply, time: "الآن" }]);
      setIsTyping(false);
    }, 1200);
  };

  const filteredFAQs = FAQ_DATA.filter(faq => 
    faq.q.includes(searchQuery) || 
    faq.a.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#1a1a1a] font-sans pb-12 selection:bg-[#00FF66] selection:text-black" dir="rtl">
      
      {/* Visual Header Grid Accent */}
      <div className="h-2 bg-gradient-to-r from-[#00FF66] via-orange-500 to-[#00fc60]" />

      {/* Hero Banner Grid Section */}
      <header className="max-w-6xl mx-auto w-full px-4 pt-8 pb-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          {/* Neon Logo Brutalist Box */}
          <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_#00FF66] shrink-0">
            <Sparkle className="w-7 h-7 text-[#00FF66]" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight font-display flex items-center gap-2">
              POST <span className="text-[#00FF66] text-stroke">PRO</span>
            </h1>
            <p className="text-xs font-bold text-gray-600 mt-0.5">
              النسخة الاحترافية: تحسين، ترجمة، وتوليد صور بذكاء اصطناعي فائق.
            </p>
          </div>
        </div>

        {/* Global Modular Tab Switcher */}
        <div className="flex gap-2 p-1 bg-white border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] rounded-xl shrink-0">
          <button
            id="tab-improver"
            onClick={() => setActiveModule('improver')}
            className={`px-4 py-2 text-xs font-bold transition-all rounded-lg flex items-center gap-1.5 ${
              activeModule === 'improver'
                ? 'bg-[#00FF66] text-black border-2 border-black shadow-[1.5px_1.5px_0px_rgba(0,0,0,1)]'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>تحسين المنشورات ✨</span>
          </button>
          
          <button
            id="tab-support"
            onClick={() => setActiveModule('support')}
            className={`px-4 py-2 text-xs font-bold transition-all rounded-lg flex items-center gap-1.5 ${
              activeModule === 'support'
                ? 'bg-orange-400 text-black border-2 border-black shadow-[1.5px_1.5px_0px_rgba(0,0,0,1)]'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>الدعم ومساعدة المطور 💬</span>
          </button>
        </div>
      </header>

      {/* Main Body container */}
      <main className="max-w-6xl mx-auto w-full px-4 mt-4">
        
        {/* Error Notification Block */}
        {errorLocal && (
          <div className="mb-6 bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-xl font-bold text-xs shadow-[3px_3px_0px_rgba(0,0,0,0.15)] flex justify-between items-center brutal-border">
            <span>⚠️ {errorLocal}</span>
            <button onClick={() => setErrorLocal('')} className="bg-red-200 hover:bg-red-300 text-red-800 px-2 py-0.5 rounded text-xs">إغلاق</button>
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* --- MODULE 1: AI INSTANT IMPROVER --- */}
          {activeModule === 'improver' && (
            <motion.div
              key="improver-module"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              
              {/* Left Column Controls */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Section Panel */}
                <div className="brutal-card rounded-2xl">
                  
                  {/* Platform Choice Grid */}
                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-800 block uppercase tracking-wider">
                      📱 المنصة المستهدفة
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'instagram', label: 'إنستغرام 📸' },
                        { id: 'linkedin', label: 'لينكد إن 💼' },
                        { id: 'twitter', label: 'إكس / تويتر 🐦' },
                        { id: 'facebook', label: 'فيسبوك 👥' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setPlatform(item.id as any)}
                          className={`p-2.5 text-xs font-bold rounded-lg text-center border-2 transition-all ${
                            platform === item.id
                              ? 'bg-black text-[#00FF66] border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] scale-[1.02]'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-black'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t-2 border-dashed border-gray-200 my-4" />

                  {/* Tone of voice Panel */}
                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-800 block uppercase tracking-wider">
                      🗣️ نبرة الصوت
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'professional', label: '💼 احترافي' },
                        { id: 'funny', label: '😂 مرح' },
                        { id: 'inspiring', label: '✨ ملهم' },
                        { id: 'formal', label: '🏨 رسمي' },
                        { id: 'marketing', label: '🚀 تسويقي' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setTone(item.id as any)}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg border-2 transition-all ${
                            tone === item.id
                              ? 'bg-[#00FF66] text-black border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-black'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t-2 border-dashed border-gray-200 my-4" />

                  {/* Language & Translation Dropdown */}
                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-800 block uppercase tracking-wider">
                      🌐 الترجمة التلقائية
                    </label>
                    <select
                      value={lang}
                      onChange={(e) => setLang(e.target.value as any)}
                      className="w-full bg-white border-2 border-black rounded-xl p-3 text-xs font-bold focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                    >
                      <option value="ar">العربية فقط 🇸🇦</option>
                      <option value="en">الإنجليزية بالكامل 🇬🇧</option>
                      <option value="fr">الفرنسية بالكامل 🇫🇷</option>
                      <option value="ar_en">العربية ومترجم إنجليزي 🔄</option>
                    </select>
                  </div>

                </div>

                {/* Main Action Form */}
                <div className="brutal-card rounded-2xl space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-black text-gray-800 uppercase tracking-widest">
                        ✍️ النص الأصلي للطلب
                      </label>
                      <span className="text-[10px] font-bold text-gray-400 font-mono">
                        {inputText.length} حرفًا
                      </span>
                    </div>
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="امسح النص الحالي أو اكتب فكرتك أو منشورك هنا..."
                      rows={6}
                      className="w-full bg-white border-2 border-black rounded-xl p-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#00FF66] resize-none"
                    />
                  </div>

                  <button
                    onClick={handleImprovePost}
                    disabled={isImproving || !inputText.trim()}
                    className="w-full brutal-button rounded-xl bg-[#00FF66] hover:bg-[#00fc60] text-black text-xs font-black flex items-center justify-center gap-2 py-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isImproving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>جاري صياغة وتحسين منشورك...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>تحسين المنشور الآن ✨</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Right Column Core Results */}
              <div className="lg:col-span-7">
                <div className="brutal-card rounded-2xl min-h-[460px] flex flex-col justify-between">
                  
                  {/* Result Header */}
                  <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-4">
                    <h3 className="text-sm font-black text-gray-800 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-orange-500" />
                      النتيجة والتحسينات الذكية
                    </h3>
                    
                    {improvedText && (
                      <div className="flex gap-2">
                        <button
                          onClick={handleCopyText}
                          className="px-2.5 py-1.5 text-xs font-bold bg-white hover:bg-gray-100 border-2 border-black rounded-lg flex items-center gap-1 shadow-[1.5px_1.5px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
                          title="نسخ النص"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{isCopied ? 'تم النسخ!' : 'نسخ النص'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Interchanging Content Screens */}
                  <div className="flex-grow flex flex-col justify-start">
                    
                    {isImproving ? (
                      <div className="flex-grow flex flex-col items-center justify-center py-16 space-y-4">
                        <div className="w-12 h-12 rounded-full border-4 border-black border-t-[#00FF66] animate-spin" />
                        <p className="text-xs font-bold text-gray-500 animate-pulse text-center">
                          تقوم نماذج Gemini المتقدمة بتحليل المنشور، تنقيح الألفاظ، <br/>وصياغة خطافات وهاشتاجات إبداعية...
                        </p>
                      </div>
                    ) : improvedText ? (
                      <div className="space-y-4">
                        
                        {/* Perfect Markdown Rendered Container */}
                        <div className="bg-gray-50 border-2 border-black rounded-xl p-4 text-xs leading-relaxed font-bold font-sans text-gray-800 whitespace-pre-wrap selection:bg-[#00FF66]">
                          {improvedText}
                        </div>

                        {/* Quick Warning block about fallback images */}
                        {warningMessage && (
                          <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3 text-[10px] text-amber-800 font-bold">
                            💡 {warningMessage}
                          </div>
                        )}

                        {/* Image Panel wrapper */}
                        {generatedImage ? (
                          <div className="border-2 border-black rounded-xl overflow-hidden shadow-[3px_3px_0px_rgba(0,0,0,1)] bg-white">
                            <div className="p-2 border-b-2 border-black bg-gray-50 flex justify-between items-center">
                              <span className="text-[10px] font-black uppercase text-gray-600">Generated AI Illustration / الصورة الفنية المولدة</span>
                              <a
                                href={generatedImage}
                                download="post_pro_image.png"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-0.5 bg-[#00FF66] border-2 border-black text-[9px] font-bold rounded hover:bg-[#00fc60]"
                              >
                                تحميل بالحجم الكامل
                              </a>
                            </div>
                            <img
                              src={generatedImage}
                              alt="Generated Creative Output"
                              className="w-full h-auto object-cover max-h-[350px]"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ) : (
                          <div className="pt-4">
                            <button
                              onClick={handleGenerateImage}
                              disabled={isGeneratingImage}
                              className="w-full brutal-button rounded-xl bg-orange-400 hover:bg-orange-500 text-black text-xs font-black flex items-center justify-center gap-2 py-3"
                            >
                              {isGeneratingImage ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  <span>جاري تركيب وتوليد الصورة الذكية...</span>
                                </>
                              ) : (
                                <>
                                  <Image className="w-4 h-4" />
                                  <span>توليد صورة فنية بالذكاء الاصطناعي للمنشور ✨</span>
                                </>
                              )}
                            </button>
                            <p className="text-[10px] font-bold text-gray-500 text-center mt-1.5">
                              * سيقوم التطبيق بإنشاء محاكاة بصرية لموضوع المنشور باستخدام محرك الرسم بذكاء Gemini.
                            </p>
                          </div>
                        )}

                      </div>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center py-24 text-center">
                        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-400 text-gray-400 mb-4">
                          <Sparkles className="w-8 h-8" />
                        </div>
                        <h4 className="text-sm font-black text-gray-700">بانتظار إبداعك...</h4>
                        <p className="text-xs text-gray-500 max-w-sm mt-1">
                          ادخل النص في المستطيل الأيمن، واختر المنصة والنبرة واللغة لعرض تحسينات المحتوى الفائقة هنا.
                        </p>
                      </div>
                    )}

                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {/* --- MODULE 2: BEAUTIFUL SUPPORT & DEVELOPER HUB --- */}
          {activeModule === 'support' && (
            <motion.div
              key="support-module"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              
              {/* Left sidebar nav inside the support system */}
              <div className="md:col-span-4 space-y-4">
                
                <div className="brutal-card rounded-2xl p-4 bg-white space-y-2">
                  <h3 className="text-xs font-black uppercase text-gray-500 tracking-wider mb-2">
                    📱 أقسام الدعم الفني
                  </h3>
                  
                  <button
                    onClick={() => setHelpTab('hub')}
                    className={`w-full text-right p-3 rounded-lg text-xs font-bold border-2 transition-all flex items-center justify-between ${
                      helpTab === 'hub'
                        ? 'bg-black text-[#00FF66] border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span>بطاقة الاتصال بالمطور 👤</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setHelpTab('help')}
                    className={`w-full text-right p-3 rounded-lg text-xs font-bold border-2 transition-all flex items-center justify-between ${
                      helpTab === 'help'
                        ? 'bg-black text-[#00FF66] border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span>الأسئلة الشائعة ❓</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setHelpTab('chat')}
                    className={`w-full text-right p-3 rounded-lg text-xs font-bold border-2 transition-all flex items-center justify-between ${
                      helpTab === 'chat'
                        ? 'bg-black text-[#00FF66] border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <span>مساعد ودردشة الدعم 💬</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                </div>

                {/* Developer Profile card with Glassmorphic styling */}
                <div className="brutal-card rounded-2xl bg-[#0F1015] text-white p-4 flex flex-col items-center text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#00FF66]/10 rounded-full blur-2xl poiner-events-none" />
                  
                  {/* Avatar */}
                  <div className="relative mb-3">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#00FF66] to-[#00fc60] rounded-full blur-sm opacity-60 animate-pulse" />
                    <div className="w-20 h-20 rounded-full p-1 bg-[#00FF66] relative z-10 shadow-xl">
                      <img 
                        src="https://avatars.githubusercontent.com/u/102377508?v=4" 
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200";
                        }}
                        className="w-full h-full object-cover rounded-full"
                        alt="Yaqoub AlGhaithi Avatar"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="absolute bottom-0 right-1 bg-[#00FF66] rounded-full p-1 border-2 border-[#0F1015]">
                      <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                    </span>
                  </div>

                  {/* Name and title */}
                  <h2 className="text-sm font-bold text-white tracking-wide">
                    يعقوب الغيثي | Yaqoub AlGhaithi
                  </h2>
                  <span className="text-[10px] text-[#00FF66] font-medium font-mono mt-1 px-2 py-0.5 rounded bg-[#00FF66]/5 border border-[#00FF66]/20">
                    Full-Stack Software Engineer
                  </span>

                  <div className="w-full border-t border-white/5 my-3" />
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    متخصص في هندسة وتطوير الويب المتكامل وبناء وصيانة منظومات الذكاء الاصطناعي التوليدي والويب المشرق.
                  </p>
                </div>

              </div>

              {/* Right Column details depends on HelpTab switcher */}
              <div className="md:col-span-8">
                <AnimatePresence mode="wait">
                  
                  {/* TAB 1: CARD LIST CONTACTS */}
                  {helpTab === 'hub' && (
                    <motion.div
                      key="hub"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                    >
                      <div className="brutal-card rounded-2xl p-6 bg-white space-y-6">
                        <div>
                          <h3 className="text-lg font-black text-gray-800">بطاقة الاتصال الفوري بقنوات المطور</h3>
                          <p className="text-xs text-gray-500">اختر المنصة التي تناسبك للتوجيه التلقائي الآمن وبدء محادثة الدعم المباشرة مع المهندس يعقوب الغيثي.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Call Tool */}
                          <a 
                            href="tel:+967771142060"
                            className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                                <Phone className="w-4 h-4" />
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-gray-500 font-bold">هاتف / اتصال مباشر</p>
                                <p className="text-xs font-black font-mono text-gray-800" dir="ltr">+967 771142060</p>
                              </div>
                            </div>
                            <ChevronLeft className="w-4 h-4 text-orange-500 group-hover:-translate-x-1 transition-transform" />
                          </a>

                          {/* WhatsApp Support Tool */}
                          <a 
                            href="https://wa.me/967771142060" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-green-50 transition-all border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                  <path d="M17.472 14.382c-.022-.08-.115-.135-.354-.254-.24-.12-1.417-.7-1.629-.778-.21-.078-.36-.118-.515.117-.156.233-.6.779-.737.934-.135.154-.269.173-.51.054-.24-.12-.997-.367-1.9-1.172-.704-.627-1.18-1.402-1.318-1.642-.138-.24-.015-.369.106-.488.11-.107.24-.279.36-.419.12-.14.16-.239.24-.399.08-.16.04-.3-.02-.42-.06-.12-.515-1.24-.705-1.7-.186-.447-.364-.384-.515-.391-.131-.007-.28-.009-.43-.009-.15 0-.395.056-.602.28-.206.224-.788.77-0.788 1.875s.8 2.17 1.1 2.57c.3.4 1.579 2.41 3.824 3.38.536.23 1.05.367 1.412.482.538.171 1.028.147 1.416.09.43-.064 1.325-.54 1.512-1.04.187-.5.187-.928.131-1.04-.056-.11-.207-.179-.447-.298zM12 2C6.48 2 2 6.48 2 12c0 2.17.7 4.21 2 5.87L3 22l4.31-1.13C8.89 21.3 10.41 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.65 0-3.19-.49-4.51-1.34l-.32-.2-2.58.68.69-2.51-.22-.35C4.21 15.02 3.7 13.56 3.7 12c0-4.58 3.72-8.3 8.3-8.3 4.58 0 8.3 3.72 8.3 8.3 0 4.58-3.72 8.3-8.3 8.3z"/>
                                </svg>
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-gray-500 font-bold">دعم واتساب الفوري</p>
                                <p className="text-xs font-black font-mono text-gray-800" dir="ltr">+967 771142060</p>
                              </div>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-500 transition-colors" />
                          </a>

                          {/* Email Contact */}
                          <a 
                            href="mailto:yqwbalghythy69@gmail.com"
                            className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                                <Mail className="w-4 h-4" />
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-gray-500 font-bold">بريد إلكتروني رسمي</p>
                                <p className="text-xs font-black font-mono text-gray-800 break-all">yqwbalghythy69@gmail.com</p>
                              </div>
                            </div>
                            <ChevronLeft className="w-4 h-4 text-orange-500 group-hover:-translate-x-1 transition-transform" />
                          </a>

                          {/* GitHub Network */}
                          <a 
                            href="https://github.com/YaqoubAlGhaithi" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700">
                                <Github className="w-4 h-4" />
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-gray-500 font-bold">حساب GitHub المطور</p>
                                <p className="text-xs font-black font-mono text-gray-800">YaqoubAlGhaithi</p>
                              </div>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                          </a>

                        </div>

                        {/* Collapsible About Platform Info, Terms and Privacy */}
                        <div className="pt-4 border-t-2 border-dashed border-gray-200 space-y-3">
                          
                          {/* Info */}
                          <div className="border-2 border-black rounded-xl overflow-hidden bg-white">
                            <button
                              onClick={() => setAboutSectionOpen(aboutSectionOpen === 'info' ? null : 'info')}
                              className="w-full text-right p-3.5 flex justify-between items-center text-xs font-black text-gray-800 hover:bg-gray-50 transition-colors"
                            >
                              <span className="flex items-center gap-2"><Info className="w-4.5 h-4.5 text-orange-500" /> معلومات الخدمة والتطبيق</span>
                              <ChevronLeft className={`w-4 h-4 text-orange-500 transition-transform ${aboutSectionOpen === 'info' ? '-rotate-90' : ''}`} />
                            </button>
                            {aboutSectionOpen === 'info' && (
                              <div className="p-4 border-t-2 border-black bg-gray-50 text-xs font-bold leading-relaxed text-gray-600">
                                منصة <strong className="text-orange-600 font-display">POST PRO</strong> هي طفرة متقدمة تهدف لأرشفة ذكاء المحتوى العربي وتوظيف الذكاء الاصطناعي التوليدي عبر منصة مصممة بشكل حصري وهالة إبداعية للمبرمج يعقوب الغيثي. يقدم التعديل المتناهي للمنشورات، الترجمة وصناعة الصور الفنية المعبرة.
                              </div>
                            )}
                          </div>

                          {/* Terms */}
                          <div className="border-2 border-black rounded-xl overflow-hidden bg-white">
                            <button
                              onClick={() => setAboutSectionOpen(aboutSectionOpen === 'terms' ? null : 'terms')}
                              className="w-full text-right p-3.5 flex justify-between items-center text-xs font-black text-gray-800 hover:bg-gray-50 transition-colors"
                            >
                              <span className="flex items-center gap-2"><FileText className="w-4.5 h-4.5 text-orange-500" /> الشروط والأحكام</span>
                              <ChevronLeft className={`w-4 h-4 text-orange-500 transition-transform ${aboutSectionOpen === 'terms' ? '-rotate-90' : ''}`} />
                            </button>
                            {aboutSectionOpen === 'terms' && (
                              <div className="p-4 border-t-2 border-black bg-gray-50 text-xs font-bold leading-relaxed text-gray-600 space-y-1.5">
                                <p>• استخدام المنصة متاح للأغراض الفانتاستيكية والقانونية ولا يُسمح باستخدام الذكاء الاصطناعي لتوليد محتوى ضار أو مسيء.</p>
                                <p>• تعود ملكية الرسوم والمحسنات التي يصدرها التطبيق لاستخدامك الشخصي والتجاري المباشر بحرية كاملة.</p>
                              </div>
                            )}
                          </div>

                          {/* Privacy Policy */}
                          <div className="border-2 border-black rounded-xl overflow-hidden bg-white">
                            <button
                              onClick={() => setAboutSectionOpen(aboutSectionOpen === 'privacy' ? null : 'privacy')}
                              className="w-full text-right p-3.5 flex justify-between items-center text-xs font-black text-gray-800 hover:bg-gray-50 transition-colors"
                            >
                              <span className="flex items-center gap-2"><ShieldCheck className="w-4.5 h-4.5 text-orange-500" /> سياسة الخصوصية والأمان</span>
                              <ChevronLeft className={`w-4 h-4 text-orange-500 transition-transform ${aboutSectionOpen === 'privacy' ? '-rotate-90' : ''}`} />
                            </button>
                            {aboutSectionOpen === 'privacy' && (
                              <div className="p-4 border-t-2 border-black bg-gray-50 text-xs font-bold leading-relaxed text-gray-600">
                                نحن في نلتزم أقصى درجات حماية الخصوصية. لا نخزن أي نصوص نقوم بمعالجتها في خوادمنا، ويتم معالجة الطلبات عبر واجهات API التابعة لـ Google بشكل فوري وآمن.
                              </div>
                            )}
                          </div>

                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* TAB 2: EXTREMELY POLISHED FAQ */}
                  {helpTab === 'help' && (
                    <motion.div
                      key="help"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                    >
                      <div className="brutal-card rounded-2xl p-6 bg-white space-y-5">
                        <div className="flex gap-4 items-center bg-gray-50 border-2 border-black p-4 rounded-xl">
                          <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div>
                            <h2 className="text-sm font-black text-gray-800">مركز المساعدة والأسئلة الشائعة</h2>
                            <p className="text-[10px] text-gray-500">اعثر على إجابات فورية ومنظمة حول POST PRO</p>
                          </div>
                        </div>

                        {/* Search in FAQs */}
                        <div className="relative">
                          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
                          <input 
                            type="text" 
                            placeholder="ابحث عن موضوع مساعدة معين..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border-2 border-black rounded-xl py-2.5 pr-11 pl-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                          />
                        </div>

                        {/* FAQ list */}
                        <div className="space-y-3">
                          {filteredFAQs.length > 0 ? (
                            filteredFAQs.map((faq, i) => (
                              <div key={i} className="border-2 border-black rounded-xl overflow-hidden bg-white">
                                <button
                                  onClick={() => setSelectedFAQ(selectedFAQ === i ? null : i)}
                                  className="w-full text-right p-3.5 flex justify-between items-center text-xs font-black text-gray-800 hover:bg-gray-50 transition-colors"
                                >
                                  <span>{faq.q}</span>
                                  <span className="text-[9px] uppercase tracking-wider text-orange-600 bg-orange-100 px-2 py-0.5 rounded ml-2 shrink-0">
                                    {faq.category}
                                  </span>
                                </button>
                                
                                {selectedFAQ === i && (
                                  <div className="border-t-2 border-black bg-gray-50 p-3.5 text-xs text-gray-600 font-bold leading-relaxed">
                                    {faq.a}
                                  </div>
                                )}
                              </div>
                            ))
                          ) : (
                            <div className="text-center py-8 text-gray-400 text-xs font-bold">
                              لا توجد نتائج بحث تطابق استفسارك
                            </div>
                          )}
                        </div>

                        {/* Leave a quick feedback statement */}
                        <div className="pt-4 border-t-2 border-dashed border-gray-200 space-y-3">
                          <h4 className="text-xs font-black text-gray-800">أو أرسل لنا ملاحظة سريعة للمطور:</h4>
                          {feedbackSent ? (
                            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-xl p-3 text-center text-xs text-emerald-700 font-bold shadow-[2px_2px_0px_rgba(0,0,0,0.15)] animate-bounce">
                              ✓ تم إرسال رسالتك وملاحظتك بنجاح لفريق المطور!
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={feedbackText}
                                onChange={(e) => setFeedbackText(e.target.value)}
                                placeholder="ملاحظاتك، استفسارك، أو مشكلة تواجهك..."
                                className="flex-grow bg-white border-2 border-black rounded-xl px-3 py-2 text-xs font-bold focus:outline-none"
                              />
                              <button 
                                onClick={() => {
                                  if (feedbackText.trim()) {
                                    setFeedbackSent(true);
                                    setFeedbackText('');
                                  }
                                }}
                                className="bg-[#00FF66] border-2 border-black hover:bg-[#00fc60] text-black font-black text-xs px-4 rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
                              >
                                إرسال
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* TAB 3: SUPPORT CHAT BOT */}
                  {helpTab === 'chat' && (
                    <motion.div
                      key="chat"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                    >
                      <div className="brutal-card rounded-2xl p-0 bg-[#0A0B0E] text-white flex flex-col h-[520px] overflow-hidden border-2 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                        
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/5 bg-[#0F1015] flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
                            <div>
                              <h2 className="text-xs font-bold text-white">دردشة المساعد الذكي لـ POST PRO</h2>
                              <p className="text-[10px] text-gray-400">يجيبك تلقائياً حول المزايا ومطور النظام</p>
                            </div>
                          </div>
                          <span className="text-[9px] text-[#00FF66] font-mono select-none">ONLINE ASSISTANT</span>
                        </div>

                        {/* Message Feed Area */}
                        <div className="flex-grow p-4 overflow-y-auto space-y-4 custom-scrollbar flex flex-col justify-end">
                          <div className="space-y-3">
                            {chatMessages.map((msg, i) => (
                              <div 
                                key={i}
                                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                              >
                                <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed font-semibold transition-all ${
                                  msg.sender === 'user' 
                                    ? 'bg-[#00FF66] text-black rounded-tr-none shadow-md' 
                                    : 'bg-neutral-900 border border-white/5 text-neutral-200 rounded-tl-none'
                                }`}>
                                  {msg.text}
                                </div>
                                <span className="text-[8px] text-neutral-500 font-mono mt-0.5 px-1">{msg.time}</span>
                              </div>
                            ))}

                            {isTyping && (
                              <div className="flex flex-col items-start">
                                <div className="bg-neutral-900 border border-white/5 text-neutral-400 rounded-2xl rounded-tl-none p-2.5 text-xs flex items-center gap-1.5 font-mono">
                                  <span>يكتب الآن...</span>
                                  <span className="inline-flex gap-0.5">
                                    <span className="w-1 h-1 bg-neutral-400 rounded-full animate-bounce" />
                                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce delay-100" />
                                    <span className="w-1 h-1 bg-neutral-400 rounded-full animate-bounce delay-200" />
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Interactive Message Input */}
                        <div className="p-3 border-t border-white/5 bg-[#0F1015]">
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder="اسألني عن المطور، البوت، أو حلول النظام..."
                              value={inputMessage}
                              onChange={(e) => setInputMessage(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                              className="flex-grow bg-neutral-950 border border-neutral-800 focus:border-[#00FF66] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#00FF66] text-neutral-200 text-right"
                            />
                            <button 
                              onClick={handleSendMessage}
                              className="bg-[#00FF66] hover:bg-[#00fc60] text-black px-4 rounded-xl transition-all flex items-center justify-center shrink-0"
                            >
                              <Send className="w-4 h-4 rotate-180" />
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Decorative Brand footer */}
      <footer className="mt-16 pt-6 border-t border-gray-200 text-center max-w-6xl mx-auto w-full px-4">
        <p className="text-xs font-bold text-gray-500 font-mono">
          © {new Date().getFullYear()} POST PRO. جميع الحقوق محفوظة للمطور المبدع يعقوب الغيثي.
        </p>
      </footer>

    </div>
  );
}
