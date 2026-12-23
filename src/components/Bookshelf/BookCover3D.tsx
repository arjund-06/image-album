import React from 'react';
import type { Album } from '../../types/album';
import { Images, Calendar } from 'lucide-react';

interface BookCover3DProps {
  album: Album;
  onOpen: (album: Album) => void;
}

export const BookCover3D: React.FC<BookCover3DProps> = ({ album, onOpen }) => {
  const { title, coverPhoto, theme, photos, createdDate } = album;

  const foilClass =
    theme.foilColor === 'gold'
      ? 'foil-gold'
      : theme.foilColor === 'silver'
      ? 'foil-silver'
      : theme.foilColor === 'rose-gold'
      ? 'foil-rose-gold'
      : 'foil-copper';

  return (
    <div
      onClick={() => onOpen(album)}
      className="group relative cursor-pointer flex flex-col items-center book-card-3d select-none"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Realistic Hardcover Book Container */}
      <div
        className="relative w-64 sm:w-72 h-96 rounded-r-md rounded-l-sm shadow-2xl transition-all duration-300 group-hover:shadow-[0_25px_50px_rgba(0,0,0,0.85)] border-t border-b border-r border-white/10 overflow-hidden flex flex-col justify-between p-6 text-center"
        style={{
          background: theme.coverBg,
        }}
      >
        {/* Book Spine Texture and Shadow Effect on the Left */}
        <div
          className="absolute top-0 bottom-0 left-0 w-7 z-20 pointer-events-none shadow-md"
          style={{ background: theme.spineBg }}
        >
          <div className="w-full h-full spine-ridge opacity-70" />
          <div className="absolute top-0 bottom-0 right-0 w-1 bg-black/40" />
        </div>

        {/* Embossed Border Inset */}
        <div className="absolute inset-2 border border-amber-200/20 rounded-r-sm pointer-events-none" />
        <div className="absolute inset-3 border border-black/30 rounded-r-sm pointer-events-none" />

        {/* Top Header & Foil Title */}
        <div className="relative z-10 pl-6 pt-2">
          <span className="text-[10px] tracking-[0.25em] font-mono uppercase text-amber-200/70">
            MEMORIES COLLECTION
          </span>
          <h3
            className={`text-xl sm:text-2xl font-bold tracking-wide mt-2 line-clamp-2 ${foilClass}`}
            style={{ fontFamily: theme.headingFont }}
          >
            {title}
          </h3>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-300/60 to-transparent mx-auto mt-2" />
        </div>

        {/* Inset Cover Photo */}
        <div className="relative z-10 pl-6 my-auto flex justify-center">
          <div className="p-1.5 bg-black/40 rounded-sm shadow-inner border border-amber-400/30 max-w-[200px]">
            {coverPhoto ? (
              <img
                src={coverPhoto.url}
                alt={title}
                className="w-full h-32 sm:h-36 object-cover rounded-xs filter contrast-105 group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-32 sm:h-36 bg-stone-800 flex items-center justify-center text-stone-500">
                <Images className="w-8 h-8" />
              </div>
            )}
          </div>
        </div>

        {/* Footer Details */}
        <div className="relative z-10 pl-6 pb-2 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 text-[11px] text-amber-200/80 font-mono">
            <span className="flex items-center gap-1">
              <Images className="w-3 h-3 text-amber-300" />
              {photos.length} photos
            </span>
            {createdDate && (
              <>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-300" />
                  {createdDate}
                </span>
              </>
            )}
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-2 px-3 py-1 rounded-full bg-black/60 border border-amber-300/40 text-[10px] uppercase tracking-widest text-amber-300 font-mono">
            Open Album &rarr;
          </div>
        </div>
      </div>

      {/* Realistic Shadow Cast onto Shelf */}
      <div className="w-56 h-4 bg-black/70 rounded-full blur-md -mt-2 group-hover:w-64 group-hover:opacity-90 group-hover:blur-lg transition-all duration-300" />
    </div>
  );
};
