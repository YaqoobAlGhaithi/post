import { useState } from 'react';
import { improvePost, getPlatformTip } from '../services/improverService';
import { generateImage } from '../services/imageGeneratorService';

export type Platform = 'instagram' | 'linkedin' | 'twitter' | 'facebook';
export type Tone = 'professional' | 'funny' | 'inspiring' | 'formal' | 'marketing';
export type Lang = 'ar' | 'en' | 'fr' | 'ar_en';

export const useImprover = () => {
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [tone, setTone] = useState<Tone>('professional');
  const [lang, setLang] = useState<Lang>('ar');
  const [inputText, setInputText] = useState('');
  const [improvedText, setImprovedText] = useState('');
  const [generatedImage, setGeneratedImage] = useState('');
  const [isImproving, setIsImproving] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [errorLocal, setErrorLocal] = useState('');
  const [warningMessage, setWarningMessage] = useState('');

  const handleImprovePost = async () => {
    if (!inputText.trim()) return;
    setIsImproving(true);
    setErrorLocal('');
    setWarningMessage('');
    setImprovedText('');
    setGeneratedImage('');

    try {
      // معالجة محلية بدون خادم
      const improved = improvePost({ text: inputText, platform, tone, lang });
      setImprovedText(improved);
      
      // الحصول على نصيحة منصة
      const tip = getPlatformTip(platform, lang);
      if (tip) {
        setWarningMessage(tip);
      }
    } catch (err: any) {
      console.error(err);
      setErrorLocal(err.message || 'حدث خطأ أثناء تحسين المنشور.');
    } finally {
      setIsImproving(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!improvedText) return;
    setIsGeneratingImage(true);
    setErrorLocal('');

    try {
      // توليد صورة محلية بدون API
      const imageUrl = generateImage({ 
        text: improvedText,
        style: 'gradient'
      });
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      console.error(err);
      setErrorLocal(err.message || 'فشل توليد الصورة.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleCopyText = () => {
    if (!improvedText) return;
    navigator.clipboard.writeText(improvedText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return {
    platform, setPlatform,
    tone, setTone,
    lang, setLang,
    inputText, setInputText,
    improvedText, setImprovedText,
    generatedImage, setGeneratedImage,
    isImproving,
    isGeneratingImage,
    isCopied,
    errorLocal, setErrorLocal,
    warningMessage,
    handleImprovePost,
    handleGenerateImage,
    handleCopyText
  };
};
