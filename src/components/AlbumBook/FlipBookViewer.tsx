import React, { useEffect, useRef, useState, useCallback } from 'react';
import { PageFlip } from 'page-flip';
import type { Album, Photo } from '../../types/album';
import { soundManager } from '../../services/soundEffects';
import { PageLayoutRenderer } from './PageLayouts';
import { ChevronLeft, ChevronRight, Bookmark, Maximize2 } from 'lucide-react';

interface FlipBookViewerProps {
  album: Album;
  onPhotoClick: (photo: Photo) => void;
  onClose: () => void;
  suspendControls?: boolean;
}

export const FlipBookViewer: React.FC<FlipBookViewerProps> = ({ album, onPhotoClick, onClose, suspendControls }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<PageFlip | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [showIndex, setShowIndex] = useState<boolean>(false);
  const { theme, pages, title, coverPhoto, createdDate } = album;

  const foilClass =
    theme.foilColor === 'gold'
      ? 'foil-gold'
      : theme.foilColor === 'silver'
      ? 'foil-silver'
      : theme.foilColor === 'rose-gold'
      ? 'foil-rose-gold'
      : 'foil-copper';

  const initFlipBook = useCallback(() => {
    if (!containerRef.current) return;

    if (bookRef.current) {
      bookRef.current.destroy();
      bookRef.current = null;
    }

    const bookElement = containerRef.current.querySelector('.flip-book-container') as HTMLElement;
    if (!bookElement) return;

    try {
      const pageFlip = new PageFlip(bookElement, {
        width: 480,
        height: 640,
        size: 'stretch',
        minWidth: 320,
        maxWidth: 680,
        minHeight: 460,
        maxHeight: 900,
        maxShadowOpacity: 0.5,
        showCover: true,
        mobileScrollSupport: false,
        clickEventForward: true,
        useMouseEvents: true,
      });

      const pageElements = containerRef.current.querySelectorAll('.album-single-page');
      if (pageElements.length > 0) {
        pageFlip.loadFromHTML(pageElements as unknown as HTMLElement[]);

        pageFlip.on('flip', e => {
          soundManager.playPageFlip();
          setCurrentPage(Number(e.data));
        });

        bookRef.current = pageFlip;
        setTotalPages(pageFlip.getPageCount());
      }
    } catch (err) {
      console.error('Failed to initialize PageFlip:', err);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      initFlipBook();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (bookRef.current) {
        bookRef.current.destroy();
        bookRef.current = null;
      }
    };
  }, [initFlipBook, album]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (suspendControls) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        flipNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        flipPrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, suspendControls]);

  const flipNext = () => {
    if (bookRef.current) {
      bookRef.current.flipNext();
    }
  };

  const flipPrev = () => {
    if (bookRef.current) {
      bookRef.current.flipPrev();
    }
  };

  const jumpToPage = (pageNum: number) => {
    if (bookRef.current) {
      bookRef.current.turnToPage(pageNum);
      setShowIndex(false);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-2 sm:p-6 select-none" ref={containerRef}>
      {/* Decorative Ribbon Bookmark at top right */}
      <button
        onClick={() => setShowIndex(!showIndex)}
        className="absolute top-0 right-10 sm:right-20 z-40 group focus:outline-none transition-transform duration-300 hover:translate-y-2 cursor-pointer"
        title="Open Table of Contents"
      >
        <div className="w-9 h-18 sm:w-10 sm:h-22 bg-[#942929] shadow-lg flex flex-col items-center justify-between pb-2 border-l border-r border-[#691818] clip-ribbon">
          <Bookmark className="w-5 h-5 text-amber-200 mt-2 fill-amber-200/40" />
          <span className="text-[10px] uppercase font-bold text-amber-200/90 font-mono tracking-wider rotate-90 mb-4">
            PAGES
          </span>
        </div>
      </button>

      {/* Main FlipBook Area */}
      <div className="w-full flex-1 flex items-center justify-center relative my-auto max-h-[82vh]">
        {/* Navigation Arrow Left */}
        <button
          onClick={flipPrev}
          disabled={currentPage <= 0}
          className={`absolute left-2 sm:left-6 z-30 p-3 sm:p-4 rounded-full bg-stone-900/60 hover:bg-stone-800/90 text-amber-100 backdrop-blur-md border border-amber-500/20 shadow-xl transition-all ${
            currentPage <= 0 ? 'opacity-20 cursor-not-allowed' : 'hover:scale-110 active:scale-95 cursor-pointer'
          }`}
          title="Previous Page (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        {/* The PageFlip Engine Container */}
        <div className="flip-book-container shadow-2xl rounded-sm overflow-hidden">
          {/* 1. FRONT COVER */}
          <div
            className="album-single-page page-cover page-cover-front relative overflow-hidden flex flex-col justify-between items-center p-8 sm:p-12 text-center book-outer-edge"
            style={{ background: theme.coverBg }}
            data-density="hard"
          >
            {/* Spine Highlight Shadow */}
            <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/50 via-white/10 to-transparent pointer-events-none" />
            <div className="absolute inset-0 border-8 border-black/20 pointer-events-none" />
            <div className="absolute inset-2 border border-amber-200/20 pointer-events-none" />

            {/* Vintage Corner Ornaments */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-amber-400/40" />
            <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-amber-400/40" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-amber-400/40" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-amber-400/40" />

            <div className="relative z-10 mt-6">
              <span className="text-xs uppercase tracking-[0.3em] text-amber-200/70 font-mono">
                PHOTO ALBUM &bull; VOLUME I
              </span>
              <h1
                className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-wider mt-3 ${foilClass}`}
                style={{ fontFamily: theme.headingFont }}
              >
                {title}
              </h1>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent mx-auto mt-4" />
            </div>

            {/* Inset Cover Photo */}
            {coverPhoto && (
              <div className="relative z-10 my-4 p-2 bg-stone-900/60 rounded-sm shadow-inner border border-amber-400/30 max-w-[260px] sm:max-w-[320px]">
                <img
                  src={coverPhoto.url}
                  alt={coverPhoto.name}
                  className="w-full h-44 sm:h-52 object-cover rounded-xs filter contrast-105"
                />
              </div>
            )}

            <div className="relative z-10 mb-4">
              <p className="text-amber-200/80 text-sm font-serif italic">{createdDate}</p>
              <div className="mt-4 px-4 py-1.5 rounded-full bg-black/40 border border-amber-200/20 text-[11px] uppercase tracking-widest text-amber-200/90 font-mono">
                Click or drag corner to open 📖
              </div>
            </div>
          </div>

          {/* 2. INNER CONTENT PAGES */}
          {pages.map((page, index) => {
            const isLeftPage = index % 2 === 0;
            return (
              <div
                key={page.pageNumber}
                className={`album-single-page relative overflow-hidden ${theme.pageTextureClass} ${
                  isLeftPage ? 'page-crease-left' : 'page-crease-right'
                }`}
                style={{ backgroundColor: theme.pageBg }}
              >
                <PageLayoutRenderer page={page} theme={theme} onPhotoClick={onPhotoClick} />
              </div>
            );
          })}

          {/* 3. BACK COVER */}
          <div
            className="album-single-page page-cover page-cover-back relative overflow-hidden flex flex-col justify-center items-center p-8 text-center book-outer-edge"
            style={{ background: theme.coverBg }}
            data-density="hard"
          >
            <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black/50 via-white/10 to-transparent pointer-events-none" />
            <div className="absolute inset-0 border-8 border-black/20 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-amber-400/40 flex items-center justify-center p-3 mb-4">
                <span className="text-amber-300 font-serif text-2xl font-bold">✦</span>
              </div>
              <h4
                className={`text-xl font-bold tracking-widest uppercase ${foilClass}`}
                style={{ fontFamily: theme.headingFont }}
              >
                {title}
              </h4>
              <p className="text-amber-200/60 text-xs font-mono tracking-widest uppercase mt-2">
                End of Album &bull; Treasured Keepsake
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Arrow Right */}
        <button
          onClick={flipNext}
          disabled={totalPages > 0 && currentPage >= totalPages - 1}
          className={`absolute right-2 sm:right-6 z-30 p-3 sm:p-4 rounded-full bg-stone-900/60 hover:bg-stone-800/90 text-amber-100 backdrop-blur-md border border-amber-500/20 shadow-xl transition-all ${
            totalPages > 0 && currentPage >= totalPages - 1
              ? 'opacity-20 cursor-not-allowed'
              : 'hover:scale-110 active:scale-95 cursor-pointer'
          }`}
          title="Next Page (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>
      </div>

      {/* Bottom Bar: Page Indicator & Quick Actions */}
      <div className="w-full max-w-xl mx-auto flex items-center justify-between px-4 py-2 bg-stone-900/80 backdrop-blur-md rounded-full border border-amber-900/30 text-amber-100 shadow-xl text-xs sm:text-sm mt-3">
        <span className="font-mono text-amber-200/70">
          {currentPage === 0
            ? 'Cover'
            : currentPage >= totalPages - 1
            ? 'Back Cover'
            : `Pages ${currentPage} - ${Math.min(currentPage + 1, totalPages - 2)} of ${totalPages - 2}`}
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowIndex(!showIndex)}
            className="flex items-center gap-1.5 px-3 py-1 bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/30 rounded-full transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
            <span>All Pages</span>
          </button>
        </div>
      </div>

      {/* Modal: All Pages Thumbnail Grid (Table of Contents) */}
      {showIndex && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in">
          <div className="bg-[#1c1917] border border-amber-900/40 rounded-xl p-6 max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-amber-900/30">
              <h3 className="text-xl font-bold font-serif text-amber-200">Table of Contents &bull; {title}</h3>
              <button
                onClick={() => setShowIndex(false)}
                className="text-stone-400 hover:text-white px-3 py-1 rounded bg-stone-800 text-sm cursor-pointer"
              >
                Close (ESC)
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 overflow-y-auto my-4 p-2">
              {/* Cover thumbnail */}
              <div
                onClick={() => jumpToPage(0)}
                className="group cursor-pointer p-3 rounded-lg bg-stone-900 border border-amber-800/40 hover:border-amber-400 transition-all flex flex-col items-center"
              >
                <div
                  className="w-full h-32 rounded flex items-center justify-center text-center p-2 text-xs font-serif text-amber-200"
                  style={{ background: theme.coverBg }}
                >
                  {title}
                </div>
                <span className="text-xs text-amber-300/80 font-mono mt-2">Front Cover</span>
              </div>

              {/* Pages thumbnails */}
              {pages.map((p, i) => (
                <div
                  key={p.pageNumber}
                  onClick={() => jumpToPage(i + 1)}
                  className="group cursor-pointer p-3 rounded-lg bg-stone-900 border border-stone-800 hover:border-amber-400 transition-all flex flex-col items-center"
                >
                  <div className="w-full h-32 rounded bg-[#f5ede0] flex flex-col justify-center items-center p-2 text-stone-800 overflow-hidden shadow-inner">
                    {p.photos[0] ? (
                      <img src={p.photos[0].url} alt="" className="w-full h-20 object-cover rounded-xs" />
                    ) : (
                      <span className="text-xs italic font-serif">Journal Page</span>
                    )}
                    <span className="text-[10px] text-stone-600 truncate mt-1 w-full text-center">
                      {p.title || p.photos[0]?.caption || `Spread ${p.pageNumber}`}
                    </span>
                  </div>
                  <span className="text-xs text-stone-400 font-mono mt-2">Page {p.pageNumber}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
