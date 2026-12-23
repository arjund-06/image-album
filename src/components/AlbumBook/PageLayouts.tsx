import React, { useCallback } from 'react';
import type { AlbumPageData, Photo, AlbumTheme } from '../../types/album';
import { CornerBrackets, ScrapbookItemRenderer, WashiTape } from './ScrapbookDecorations';

interface PageLayoutProps {
  page: AlbumPageData;
  theme: AlbumTheme;
  onPhotoClick: (photo: Photo) => void;
}

export const PageLayoutRenderer: React.FC<PageLayoutProps> = ({ page, theme, onPhotoClick }) => {
  const { layout, photos, notes, title, decorations } = page;

  // page-flip attaches its own mousedown/touchstart listeners directly to the book
  // container, which React's root-delegated synthetic events can't out-race via
  // e.stopPropagation() in a prop. A real listener on the photo element itself fires
  // first during native bubbling, so it can actually stop the page-turn gesture.
  const preventFlipDrag = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const stop = (e: Event) => e.stopPropagation();
    el.addEventListener('mousedown', stop);
    el.addEventListener('touchstart', stop);
  }, []);

  return (
    <div className="relative w-full h-full p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      {/* Background decorations */}
      {decorations.map(item => (
        <ScrapbookItemRenderer key={item.id} item={item} />
      ))}

      {/* Main Content Layout */}
      {layout === 'hero' && (
        <div className="relative flex-1 flex flex-col justify-center items-center my-auto">
          {title && (
            <div className="text-center mb-4 z-10">
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-wide text-stone-800"
                style={{ fontFamily: theme.headingFont }}
              >
                {title}
              </h2>
              <div className="w-16 h-0.5 bg-amber-700/30 mx-auto mt-2" />
            </div>
          )}

          {photos[0] && (
            <div
              className="group relative cursor-pointer transform -rotate-1 hover:rotate-0 transition-transform duration-300"
              onClick={() => onPhotoClick(photos[0])}
              ref={preventFlipDrag}
            >
              <WashiTape
                variant="washi-gold"
                style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(-1deg)' }}
              />
              <div className="relative p-2 bg-white shadow-md border border-stone-200/80 rounded-xs">
                <CornerBrackets styleType={theme.cornerStyle} />
                <img
                  src={photos[0].url}
                  alt={photos[0].name}
                  className="w-full max-h-[300px] sm:max-h-[360px] object-cover rounded-xs"
                />
              </div>

              {photos[0].caption && (
                <p
                  className="mt-3 text-center text-stone-700 text-lg leading-tight px-4"
                  style={{ fontFamily: theme.noteFont }}
                >
                  "{photos[0].caption}"
                </p>
              )}
            </div>
          )}

          {notes && !photos[0]?.caption && (
            <p
              className="mt-4 text-center text-stone-600 text-base max-w-xs mx-auto italic"
              style={{ fontFamily: theme.noteFont }}
            >
              {notes}
            </p>
          )}
        </div>
      )}

      {layout === 'polaroid-duo' && (
        <div className="relative flex-1 flex flex-col justify-around py-4">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className={`polaroid-frame cursor-pointer max-w-[240px] sm:max-w-[270px] ${
                i % 2 === 0
                  ? 'self-start transform -rotate-2 ml-2 sm:ml-4'
                  : 'self-end transform rotate-3 mr-2 sm:mr-4 -mt-6 sm:-mt-8'
              }`}
              onClick={() => onPhotoClick(photo)}
              ref={preventFlipDrag}
            >
              <WashiTape
                variant={i % 2 === 0 ? 'washi-floral' : 'washi-stripes'}
                style={{
                  top: '-10px',
                  [i % 2 === 0 ? 'left' : 'right']: '15px',
                  transform: i % 2 === 0 ? 'rotate(-6deg)' : 'rotate(6deg)',
                }}
              />
              <img
                src={photo.url}
                alt={photo.name}
                className="w-full h-36 sm:h-44 object-cover"
              />
              <p
                className="mt-2 text-center text-stone-800 text-base font-medium truncate"
                style={{ fontFamily: theme.noteFont }}
              >
                {photo.caption || photo.name}
              </p>
            </div>
          ))}
        </div>
      )}

      {layout === 'scrapbook-trio' && (
        <div className="relative flex-1 flex flex-col justify-between py-2">
          {photos[0] && (
            <div
              className="relative cursor-pointer self-center transform -rotate-1 hover:rotate-0 transition-transform max-w-[280px]"
              onClick={() => onPhotoClick(photos[0])}
              ref={preventFlipDrag}
            >
              <div className="p-1.5 bg-white shadow-md border border-stone-200">
                <CornerBrackets styleType={theme.cornerStyle} />
                <img src={photos[0].url} alt={photos[0].name} className="w-full h-36 sm:h-44 object-cover" />
              </div>
            </div>
          )}

          <div className="flex justify-between items-center gap-3 mt-3">
            {photos.slice(1, 3).map((photo, i) => (
              <div
                key={photo.id}
                className={`polaroid-frame cursor-pointer flex-1 max-w-[170px] ${
                  i === 0 ? 'transform rotate-2' : 'transform -rotate-2'
                }`}
                onClick={() => onPhotoClick(photo)}
                ref={preventFlipDrag}
              >
                <img src={photo.url} alt={photo.name} className="w-full h-24 sm:h-28 object-cover" />
                <p
                  className="mt-1 text-center text-stone-800 text-xs truncate"
                  style={{ fontFamily: theme.noteFont }}
                >
                  {photo.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout === 'memory-quad' && (
        <div className="relative flex-1 grid grid-cols-2 gap-3 sm:gap-4 p-2 items-center my-auto">
          {photos.map((photo, i) => {
            const rotations = ['-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2'];
            return (
              <div
                key={photo.id}
                className={`group relative cursor-pointer transform ${rotations[i % 4]} hover:rotate-0 hover:scale-105 transition-all duration-200`}
                onClick={() => onPhotoClick(photo)}
                ref={preventFlipDrag}
              >
                <div className="p-1.5 bg-white shadow-sm border border-stone-200 rounded-xs">
                  <CornerBrackets styleType={theme.cornerStyle} />
                  <img src={photo.url} alt={photo.name} className="w-full h-28 sm:h-36 object-cover" />
                </div>
                <p
                  className="mt-1 text-center text-stone-700 text-xs truncate px-1"
                  style={{ fontFamily: theme.noteFont }}
                >
                  {photo.caption || photo.name}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {layout === 'journal-story' && (
        <div className="relative flex-1 flex flex-col justify-center items-center text-center p-6 my-auto">
          <div className="w-12 h-12 text-amber-700/40 mb-4">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14h2v2h-2v-2zm0-10h2v8h-2V6z" />
            </svg>
          </div>
          {title && (
            <h3
              className="text-2xl font-serif text-stone-800 mb-4 tracking-wide"
              style={{ fontFamily: theme.headingFont }}
            >
              {title}
            </h3>
          )}
          {notes && (
            <p
              className="text-lg text-stone-600 max-w-xs leading-relaxed italic"
              style={{ fontFamily: theme.noteFont }}
            >
              "{notes}"
            </p>
          )}
        </div>
      )}

      {/* Page number at bottom */}
      <div className="mt-auto pt-2 flex justify-between items-center text-[11px] text-stone-500 font-mono tracking-wider">
        <span>{page.pageNumber % 2 === 0 ? `Page ${page.pageNumber}` : ''}</span>
        <span className="opacity-40">✦</span>
        <span>{page.pageNumber % 2 !== 0 ? `Page ${page.pageNumber}` : ''}</span>
      </div>
    </div>
  );
};
