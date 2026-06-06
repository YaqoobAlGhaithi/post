// خدمة محلية لتوليد صور بدون API
// Local Image Generation Service - No External Dependencies

export interface ImageOptions {
  text: string;
  style?: 'gradient' | 'pattern' | 'geometric' | 'minimal';
  colors?: string[];
}

// ألوان مخصصة
const colorPalettes = {
  vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'],
  professional: ['#2C3E50', '#3498DB', '#E74C3C', '#ECF0F1', '#95A5A6'],
  creative: ['#FF1493', '#00CED1', '#FFD700', '#32CD32', '#FF69B4'],
  sunset: ['#FF6B35', '#F7931E', '#FDB833', '#F37335', '#C73E1D'],
  ocean: ['#0077BE', '#0096FF', '#00B4D8', '#48CAE4', '#90E0EF'],
};

// توليد SVG للصور
const generateSVG = (
  text: string,
  style: string,
  colors: string[]
): string => {
  const width = 1200;
  const height = 630;
  const truncatedText = text.substring(0, 100);

  const svgTemplates = {
    gradient: () => `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#grad)"/>
        <text x="${width / 2}" y="${height / 2}" font-size="48" font-weight="bold" 
              text-anchor="middle" fill="white" font-family="Arial">
          ${truncatedText}
        </text>
      </svg>
    `,
    geometric: () => `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="${colors[0]}"/>
        <circle cx="${width * 0.2}" cy="${height * 0.3}" r="100" fill="${colors[1]}" opacity="0.8"/>
        <circle cx="${width * 0.8}" cy="${height * 0.7}" r="150" fill="${colors[2]}" opacity="0.6"/>
        <text x="${width / 2}" y="${height / 2}" font-size="48" font-weight="bold" 
              text-anchor="middle" fill="white" font-family="Arial">
          ${truncatedText}
        </text>
      </svg>
    `,
    minimal: () => `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="${colors[0]}"/>
        <rect x="50" y="50" width="${width - 100}" height="${height - 100}" 
              fill="none" stroke="${colors[1]}" stroke-width="3"/>
        <text x="${width / 2}" y="${height / 2}" font-size="42" font-weight="bold" 
              text-anchor="middle" fill="${colors[1]}" font-family="Arial">
          ${truncatedText}
        </text>
      </svg>
    `,
    pattern: () => `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="${colors[0]}"/>
            <circle cx="50" cy="50" r="30" fill="${colors[1]}"/>
          </pattern>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#pattern)"/>
        <rect width="${width}" height="${height}" fill="${colors[0]}" opacity="0.3"/>
        <text x="${width / 2}" y="${height / 2}" font-size="48" font-weight="bold" 
              text-anchor="middle" fill="${colors[3] || 'white'}" font-family="Arial">
          ${truncatedText}
        </text>
      </svg>
    `,
  };

  const generator = svgTemplates[style as keyof typeof svgTemplates] || svgTemplates.gradient;
  return generator();
};

// تحويل SVG إلى Data URL
const svgToDataUrl = (svg: string): string => {
  const encoded = encodeURIComponent(svg);
  return `data:image/svg+xml,${encoded}`;
};

// الخدمة الرئيسية لتوليد الصور
export const generateImage = (options: ImageOptions): string => {
  const {
    text,
    style = 'gradient',
    colors = colorPalettes.vibrant,
  } = options;

  if (!text || text.trim().length === 0) {
    throw new Error('النص مطلوب لتوليد الصورة');
  }

  const svg = generateSVG(text, style, colors);
  return svgToDataUrl(svg);
};

// الحصول على قائمة الألوان المتاحة
export const getAvailablePalettes = () => colorPalettes;

// الحصول على قائمة الأنماط المتاحة
export const getAvailableStyles = () => ['gradient', 'pattern', 'geometric', 'minimal'];
