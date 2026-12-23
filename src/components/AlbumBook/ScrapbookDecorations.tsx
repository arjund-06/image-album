import React from 'react';
import type { ScrapbookItem } from '../../types/album';

export const WashiTape: React.FC<{
  variant?: string;
  className?: string;
  style?: React.CSSProperties;
  width?: string;
}> = ({ variant = 'washi-gold', className = '', style, width = '90px' }) => {
  return (
    <div
      className={`washi-tape ${variant} ${className}`}
      style={{
        width,
        ...style,
      }}
    />
  );
};

export const CornerBrackets: React.FC<{ styleType?: string }> = ({ styleType = 'vintage-brass' }) => {
  if (styleType === 'black-mount') {
    return (
      <>
        <div className="corner-mount-black mount-tl" />
        <div className="corner-mount-black mount-tr" />
        <div className="corner-mount-black mount-bl" />
        <div className="corner-mount-black mount-br" />
      </>
    );
  }

  if (styleType === 'minimal') {
    return null;
  }

  // Default: vintage-brass
  return (
    <>
      <div className="corner-bracket-brass corner-tl" />
      <div className="corner-bracket-brass corner-tr" />
      <div className="corner-bracket-brass corner-bl" />
      <div className="corner-bracket-brass corner-br" />
    </>
  );
};

export const PostageStamp: React.FC<{
  variant?: string;
  style?: React.CSSProperties;
  className?: string;
}> = ({ variant = 'airmail', style, className = '' }) => {
  return (
    <div
      className={`postage-stamp flex flex-col items-center justify-center select-none ${className}`}
      style={{ width: '64px', height: '76px', ...style }}
    >
      <div className="w-full h-full border border-amber-900/30 flex flex-col items-center justify-between p-1 bg-amber-50/80">
        <div className="text-[8px] font-bold tracking-widest text-amber-900/70 uppercase">
          {variant === 'airmail' ? 'PAR AVION' : 'POSTAGE'}
        </div>
        <div className="my-auto text-amber-800">
          {variant === 'vintage-compass' ? (
            <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <polygon points="12 4 15 12 12 20 9 12 12 4" fill="currentColor" fillOpacity="0.2" />
            </svg>
          ) : (
            <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          )}
        </div>
        <div className="text-[7px] font-mono text-amber-900/60 font-semibold">15¢ AIR MAIL</div>
      </div>
    </div>
  );
};

export const PressedBotanical: React.FC<{
  variant?: string;
  style?: React.CSSProperties;
  className?: string;
}> = ({ variant = 'eucalyptus', style, className = '' }) => {
  return (
    <div
      className={`pointer-events-none select-none opacity-85 ${className}`}
      style={{ width: '56px', height: '110px', ...style }}
    >
      {variant === 'fern-leaf' ? (
        <svg viewBox="0 0 50 120" className="w-full h-full fill-[#3a5335] opacity-75">
          <path d="M25,120 Q24,60 25,0 Q26,60 25,120" stroke="#2d4229" strokeWidth="2" fill="none" />
          <path d="M25,20 Q40,15 45,22 Q35,27 25,25" />
          <path d="M25,35 Q10,30 5,37 Q15,42 25,40" />
          <path d="M25,50 Q42,45 47,52 Q37,57 25,55" />
          <path d="M25,65 Q8,60 3,67 Q13,72 25,70" />
          <path d="M25,80 Q43,75 48,82 Q38,87 25,85" />
          <path d="M25,95 Q10,90 6,97 Q16,102 25,100" />
        </svg>
      ) : (
        <svg viewBox="0 0 60 120" className="w-full h-full fill-[#495b45] opacity-80">
          <path d="M30,120 Q28,50 30,5" stroke="#374734" strokeWidth="1.8" fill="none" />
          <ellipse cx="20" cy="25" rx="14" ry="9" transform="rotate(-25 20 25)" />
          <ellipse cx="40" cy="40" rx="15" ry="10" transform="rotate(25 40 40)" />
          <ellipse cx="18" cy="60" rx="16" ry="10" transform="rotate(-20 18 60)" />
          <ellipse cx="42" cy="78" rx="16" ry="11" transform="rotate(20 42 78)" />
          <ellipse cx="20" cy="95" rx="15" ry="10" transform="rotate(-15 20 95)" />
        </svg>
      )}
    </div>
  );
};

export const Paperclip: React.FC<{ style?: React.CSSProperties; className?: string }> = ({
  style,
  className = '',
}) => {
  return (
    <div
      className={`absolute z-30 pointer-events-none drop-shadow-md ${className}`}
      style={{ width: '22px', height: '48px', ...style }}
    >
      <svg viewBox="0 0 24 50" className="w-full h-full stroke-[#d4af37] fill-none" strokeWidth="2.4" strokeLinecap="round">
        <path d="M8,12 L8,36 A6,6 0 0,0 20,36 L20,10 A8,8 0 0,0 4,10 L4,40 A10,10 0 0,0 24,40" />
      </svg>
    </div>
  );
};

export const TicketStub: React.FC<{ style?: React.CSSProperties; className?: string }> = ({
  style,
  className = '',
}) => {
  return (
    <div
      className={`absolute z-10 px-3 py-1.5 bg-[#d46a4e] text-amber-100 rounded-sm shadow-md font-mono text-[9px] uppercase tracking-wider select-none border-t border-b border-dashed border-amber-200/50 ${className}`}
      style={style}
    >
      <div className="flex items-center gap-2">
        <span className="font-bold">ADMIT ONE</span>
        <span className="opacity-75">№ 08492</span>
      </div>
    </div>
  );
};

export const StickyMemo: React.FC<{
  text?: string;
  style?: React.CSSProperties;
  className?: string;
}> = ({ text = 'Don’t forget this day!', style, className = '' }) => {
  return (
    <div
      className={`sticky-note p-3 text-stone-800 text-sm max-w-[170px] select-none ${className}`}
      style={style}
    >
      <p className="leading-tight">{text}</p>
    </div>
  );
};

export const ScrapbookItemRenderer: React.FC<{ item: ScrapbookItem }> = ({ item }) => {
  switch (item.type) {
    case 'tape':
      return <WashiTape variant={item.variant} style={item.style} className={item.className} />;
    case 'stamp':
      return <PostageStamp variant={item.variant} style={item.style} className={item.className} />;
    case 'botanical':
      return <PressedBotanical variant={item.variant} style={item.style} className={item.className} />;
    case 'paperclip':
      return <Paperclip style={item.style} className={item.className} />;
    case 'ticket':
      return <TicketStub style={item.style} className={item.className} />;
    case 'note':
      return <StickyMemo text={item.text} style={item.style} className={item.className} />;
    default:
      return null;
  }
};
