import Image from 'next/image';
import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'light' | 'white';
  className?: string;
  height?: number;
  /** Verilirse 640px altında bu yükseklik kullanılır (mobil başlıkta yer kazanmak için). */
  mobileHeight?: number;
  priority?: boolean;
}

const EN_BOY = 2.75;

export function Logo({ variant = 'full', className = '', height = 52, mobileHeight, priority = false }: LogoProps) {
  const isDarkSurface = variant === 'light' || variant === 'white';
  const logoHeight = variant === 'compact' ? Math.min(height, 40) : height;
  const logoWidth = Math.round(logoHeight * EN_BOY);
  const mobilWidth = mobileHeight ? Math.round(mobileHeight * EN_BOY) : logoWidth;

  // Mobil boyut CSS değişkeniyle verilir; tek görsel iki ekran boyutuna da hizmet eder.
  const boyut = mobileHeight
    ? ({ '--logo-w': `${mobilWidth}px`, '--logo-h': `${mobileHeight}px`, '--logo-w-sm': `${logoWidth}px`, '--logo-h-sm': `${logoHeight}px` } as React.CSSProperties)
    : { width: logoWidth, height: logoHeight };
  const boyutSinifi = mobileHeight ? 'w-(--logo-w) h-(--logo-h) sm:w-(--logo-w-sm) sm:h-(--logo-h-sm)' : '';

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden bg-transparent ${boyutSinifi} ${className}`}
      style={boyut}
    >
      <Image
        src="/Logo.png"
        alt="Veli Sigorta"
        fill
        sizes={mobileHeight ? `(min-width: 640px) ${logoWidth}px, ${mobilWidth}px` : `${logoWidth}px`}
        className={`select-none object-cover object-[50%_51%] ${
          isDarkSurface
            ? 'drop-shadow-[0_5px_9px_rgba(0,0,0,0.38)]'
            : 'drop-shadow-[0_4px_8px_rgba(0,51,102,0.18)]'
        }`}
        quality={90}
        priority={priority}
        draggable={false}
      />
    </span>
  );
}
