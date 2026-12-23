import React, { useState } from 'react';
import type { AlbumTheme } from '../../types/album';
import { ALBUM_THEMES } from '../../services/themes';
import { soundManager } from '../../services/soundEffects';
import { ArrowLeft, Volume2, VolumeX, Palette } from 'lucide-react';

interface HeaderBarProps {
  currentAlbumTitle?: string;
  currentTheme?: AlbumTheme;
  onThemeChange?: (theme: AlbumTheme) => void;
  onBackToBookshelf: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  currentAlbumTitle,
  currentTheme,
  onThemeChange,
  onBackToBookshelf,
}) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundManager.isEnabled());
  const [showThemePicker, setShowThemePicker] = useState<boolean>(false);

  const toggleSound = () => {
    const updated = soundManager.toggleSound();
    setSoundEnabled(updated);
  };

  const handleBack = () => {
    soundManager.playBookClose();
    onBackToBookshelf();
  };

  return (
    <header className="w-full flex items-center justify-between px-4 sm:px-8 py-3 bg-stone-950/80 backdrop-blur-md border-b border-amber-900/30 text-amber-100 select-none z-30">
      {/* Back to Bookshelf */}
      <button
        onClick={handleBack}
        className="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-850 border border-amber-900/40 text-amber-200 text-xs sm:text-sm font-medium transition-all hover:-translate-x-0.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-amber-400" />
        <span>Return to Bookshelf</span>
      </button>

      {/* Album Title */}
      <div className="text-center hidden sm:block">
        <h2 className="text-sm sm:text-base font-serif font-bold text-amber-100 tracking-wider">
          {currentAlbumTitle}
        </h2>
        <span className="text-[10px] text-amber-400/70 font-mono tracking-widest uppercase">
          Tactile Scrapbook Viewer
        </span>
      </div>

      {/* Controls: Theme Selector & Sound Toggle */}
      <div className="flex items-center gap-2 sm:gap-3 relative">
        {/* Theme Changer */}
        {onThemeChange && currentTheme && (
          <div className="relative">
            <button
              onClick={() => setShowThemePicker(!showThemePicker)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-850 border border-amber-900/40 text-amber-200 text-xs font-mono transition-colors cursor-pointer"
              title="Change Album Book Style"
            >
              <Palette className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">{currentTheme.name}</span>
            </button>

            {showThemePicker && (
              <div className="absolute right-0 mt-2 w-52 bg-stone-900 border border-amber-800/60 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in">
                <span className="text-[10px] font-mono uppercase text-amber-400/80 px-2.5 py-1 block">
                  Select Book Cover Style
                </span>
                {Object.values(ALBUM_THEMES).map(th => (
                  <button
                    key={th.id}
                    onClick={() => {
                      onThemeChange(th);
                      setShowThemePicker(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg text-left transition-colors cursor-pointer ${
                      currentTheme.id === th.id
                        ? 'bg-amber-900/40 text-amber-200 font-bold border border-amber-600/30'
                        : 'text-stone-300 hover:bg-stone-800'
                    }`}
                  >
                    <span>{th.name}</span>
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ background: th.coverBg }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Audio Toggle */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-lg bg-stone-900 hover:bg-stone-850 border border-amber-900/40 text-amber-300 transition-colors cursor-pointer"
          title={soundEnabled ? 'Mute Page Turn Sounds' : 'Enable Page Turn Sounds'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
        </button>
      </div>
    </header>
  );
};
