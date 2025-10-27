import React from 'react';

interface CareerZoLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'horizontal' | 'stacked' | 'icon-only';
  showTagline?: boolean;
  lang?: 'en' | 'fr';
  monochrome?: boolean;
  theme?: 'light' | 'dark';
}

export default function CareerZoLogo({ 
  className = '', 
  size = 'md', 
  variant = 'horizontal',
  showTagline = false,
  lang = 'en',
  monochrome = false,
  theme = 'light'
}: CareerZoLogoProps) {
  
  // Size configurations for different variants
  const sizes = {
    xs: { 
      icon: 24,
      wordmarkHeight: 16, 
      taglineSize: 'text-xs',
      gap: 'gap-2'
    },
    sm: { 
      icon: 32,
      wordmarkHeight: 20, 
      taglineSize: 'text-sm',
      gap: 'gap-2'
    },
    md: { 
      icon: 40,
      wordmarkHeight: 24, 
      taglineSize: 'text-base',
      gap: 'gap-3'
    },
    lg: { 
      icon: 56,
      wordmarkHeight: 32, 
      taglineSize: 'text-lg',
      gap: 'gap-4'
    },
    xl: { 
      icon: 80,
      wordmarkHeight: 48, 
      taglineSize: 'text-xl',
      gap: 'gap-5'
    }
  };

  const currentSize = sizes[size];

  const taglines = {
    en: 'Your AI Career Companion',
    fr: 'Votre compagnon de carrière IA'
  };

  // Icon SVG Component - "Zo" mark with compass/path
  const ZoIcon = ({ width, height }: { width: number; height: number }) => (
    <svg
      width={width}
      height={height}
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      <defs>
        {/* Primary Gradient: Plum → Magenta → Peach */}
        <linearGradient id="zo-gradient" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(35)">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="50%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        
        {/* High-Contrast Gradient (for small sizes) */}
        <linearGradient id="zo-gradient-hc" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(35)">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#D946EF" />
        </linearGradient>
      </defs>

      {/* Background circle for app icon variant */}
      {variant === 'icon-only' && (
        <rect
          width="256"
          height="256"
          rx="61.44"
          fill={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient)'}
          opacity={monochrome ? 1 : 0.12}
        />
      )}

      {/* Letter "Z" - Custom with softened terminals */}
      <path
        d="M 75 80 L 145 80 L 75 150 L 145 150"
        stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient)'}
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Letter "o" with compass/path inside */}
      <g>
        {/* Outer circle "o" */}
        <circle
          cx="190"
          cy="115"
          r="40"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient)'}
          strokeWidth="18"
          fill="none"
        />
        
        {/* Inner compass path - upward right curve with arrow */}
        <path
          d="M 190 125 Q 195 115, 205 105"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient)'}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Arrow indicator at 1-2 o'clock */}
        <path
          d="M 205 105 L 201 112 M 205 105 L 212 109"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient)'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );

  // Wordmark Component
  const Wordmark = () => {
    const fontSize = currentSize.wordmarkHeight;
    
    return (
      <div className="flex flex-col items-start">
        <div className="flex items-baseline" style={{ fontFamily: 'DM Sans, Inter, Poppins, sans-serif' }}>
          {/* "Career" - Solid ink */}
          <span
            className={monochrome 
              ? (theme === 'dark' ? 'text-white' : 'text-gray-900')
              : 'text-gray-900 dark:text-white'
            }
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: 500,
              letterSpacing: '0px'
            }}
          >
            Career
          </span>
          
          {/* "Zo" - Gradient accent */}
          <span
            className={monochrome 
              ? (theme === 'dark' ? 'text-white' : 'text-gray-900')
              : 'bg-clip-text text-transparent'
            }
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: 600,
              letterSpacing: '2px',
              backgroundImage: monochrome ? 'none' : 'linear-gradient(35deg, #8B5CF6 0%, #D946EF 50%, #F59E0B 100%)',
              WebkitBackgroundClip: monochrome ? 'unset' : 'text',
              WebkitTextFillColor: monochrome ? 'inherit' : 'transparent'
            }}
          >
            Zo
          </span>
        </div>
        
        {/* Tagline */}
        {showTagline && (
          <p 
            className={`${currentSize.taglineSize} ${
              monochrome 
                ? (theme === 'dark' ? 'text-white/80' : 'text-gray-700')
                : 'text-gray-700 dark:text-gray-300'
            } mt-1`}
            style={{ fontFamily: 'Inter, Poppins, sans-serif', fontWeight: 500 }}
          >
            {taglines[lang]}
          </p>
        )}
      </div>
    );
  };

  // Render based on variant
  if (variant === 'icon-only') {
    return (
      <div className={className}>
        <ZoIcon width={currentSize.icon} height={currentSize.icon} />
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center ${currentSize.gap} ${className}`}>
        <ZoIcon width={currentSize.icon} height={currentSize.icon} />
        <Wordmark />
      </div>
    );
  }

  // Default: horizontal
  return (
    <div className={`flex items-center ${currentSize.gap} ${className}`}>
      <ZoIcon width={currentSize.icon} height={currentSize.icon} />
      <Wordmark />
    </div>
  );
}

// Export individual icon component for use in other contexts
export function ZoIconOnly({ 
  size = 40, 
  monochrome = false,
  theme = 'light',
  className = ''
}: { 
  size?: number; 
  monochrome?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div className={className}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="zo-gradient-icon" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(35)">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#D946EF" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Letter "Z" */}
        <path
          d="M 75 80 L 145 80 L 75 150 L 145 150"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient-icon)'}
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Letter "o" with compass */}
        <circle
          cx="190"
          cy="115"
          r="40"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient-icon)'}
          strokeWidth="18"
          fill="none"
        />
        
        {/* Compass path */}
        <path
          d="M 190 125 Q 195 115, 205 105"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient-icon)'}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Arrow */}
        <path
          d="M 205 105 L 201 112 M 205 105 L 212 109"
          stroke={monochrome ? (theme === 'dark' ? '#FFFFFF' : '#111827') : 'url(#zo-gradient-icon)'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
