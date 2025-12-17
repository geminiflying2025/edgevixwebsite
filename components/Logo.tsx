import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  showText = true,
  showSlogan = false,
  size = 'md' 
}) => {
  const sizeMap = {
    sm: { icon: 30, slogan: 'text-[10px]' },
    md: { icon: 40, slogan: 'text-xs' },
    lg: { icon: 56, slogan: 'text-sm' }
  };

  const { icon: iconSize, slogan: sloganSize } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img 
        src="/logo.png" 
        alt="Edgevix Technology Logo" 
        className="flex-shrink-0"
        style={{ height: `${iconSize}px`, width: 'auto' }}
      />
      {showSlogan && (
        <div className="hidden lg:flex items-center">
          <div className="w-px h-6 bg-gray-200 mx-4"></div>
          <span className="text-gray-400 font-light text-sm tracking-wide">
            Built on the edge of possibility
          </span>
        </div>
      )}
    </div>
  );
};

// 简化版Logo（仅图标，用于favicon等小尺寸场景）
export const LogoIcon: React.FC<{ className?: string; size?: number }> = ({ 
  className = '', 
  size = 32 
}) => {
  return (
    <img 
      src="/logo.png" 
      alt="Edgevix Technology" 
      className={className}
      style={{ height: `${size}px`, width: 'auto' }}
    />
  );
};

