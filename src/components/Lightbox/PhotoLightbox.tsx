import React, { useEffect, useState } from 'react';
import type { Photo } from '../../types/album';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight, Calendar, HardDrive } from 'lucide-react';

interface PhotoLightboxProps {
  photo: Photo;
  allPhotos: Photo[];
  onClose: () => void;
  onSelectPhoto: (photo: Photo) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  allPhotos,
  onClose,
  onSelectPhoto,
}) => {
  const [scale, setScale] = useState<number>(1);
  const currentIndex = allPhotos.findIndex(p => p.id === photo.id);

  // Reset zoom whenever active photo changes
  useEffect(() => {
    setScale(1);
  }, [photo]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, allPhotos, onClose]);

  const goToNext = () => {
    if (currentIndex < allPhotos.length - 1) {
      onSelectPhoto(allPhotos[currentIndex + 1]);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      onSelectPhoto(allPhotos[currentIndex - 1]);
    }
  };

  const zoomIn = () => setScale(prev => Math.min(prev + 0.3, 3));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.3, 0.7));
  const resetZoom = () => setScale(1);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 animate-in fade-in select-none">
      {/* Top Header Controls */}
      <div className="flex justify-between items-center text-stone-300 z-10">
        <div>
          <h4 className="text-base sm:text-lg font-serif text-amber-100 font-bold">
            {photo.caption || photo.name}
          </h4>
          <span className="text-xs text-stone-400 font-mono">
            {currentIndex + 1} of {allPhotos.length}
          </span>
        </div>

        {/* Zoom & Close Toolbar */}
        <div className="flex items-center gap-2">
          <button
            onClick={zoomIn}
            className="p-2 bg-stone-900/80 hover:bg-stone-850 rounded-lg border border-stone-700 text-stone-200 transition-colors cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={zoomOut}
            className="p-2 bg-stone-900/80 hover:bg-stone-850 rounded-lg border border-stone-700 text-stone-200 transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={resetZoom}
            className="p-2 bg-stone-900/80 hover:bg-stone-850 rounded-lg border border-stone-700 text-stone-200 transition-colors cursor-pointer"
            title="Reset Zoom"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-stone-700 mx-1" />
          <button
            onClick={onClose}
            className="p-2 bg-red-950/60 hover:bg-red-900/80 rounded-lg border border-red-800/50 text-red-200 transition-colors cursor-pointer"
            title="Close Lightbox (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Center Image Display with Zoom */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden my-auto">
        {/* Previous Button */}
        {currentIndex > 0 && (
          <button
            onClick={goToPrev}
            className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-stone-900/70 hover:bg-stone-800 text-stone-200 border border-stone-700 shadow-xl transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="relative max-w-full max-h-[75vh] flex items-center justify-center transition-transform duration-200">
          <img
            src={photo.url}
            alt={photo.name}
            style={{ transform: `scale(${scale})` }}
            className="max-w-full max-h-[75vh] object-contain rounded-md shadow-2xl transition-transform duration-150"
          />
        </div>

        {/* Next Button */}
        {currentIndex < allPhotos.length - 1 && (
          <button
            onClick={goToNext}
            className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-stone-900/70 hover:bg-stone-800 text-stone-200 border border-stone-700 shadow-xl transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Photo Metadata Details */}
      <div className="w-full max-w-xl mx-auto flex items-center justify-between text-xs text-stone-400 font-mono py-2 px-4 bg-stone-950/70 rounded-full border border-stone-800/80">
        <span className="truncate max-w-[200px] text-stone-300">{photo.name}</span>
        <div className="flex items-center gap-4">
          {photo.date && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              {photo.date}
            </span>
          )}
          {photo.fileSize && (
            <span className="flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5 text-stone-400" />
              {(photo.fileSize / 1024 / 1024).toFixed(2)} MB
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
