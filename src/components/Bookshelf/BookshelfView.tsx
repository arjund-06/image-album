import React, { useRef } from 'react';
import type { Album } from '../../types/album';
import { BookCover3D } from './BookCover3D';
import { FolderOpen, Sparkles, BookHeart, Info } from 'lucide-react';
import { soundManager } from '../../services/soundEffects';

interface BookshelfViewProps {
  albums: Album[];
  onSelectAlbum: (album: Album) => void;
  onOpenFolder: () => void;
  onFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLoadSamples: () => void;
  isCustomLoaded: boolean;
  isLoading: boolean;
}

export const BookshelfView: React.FC<BookshelfViewProps> = ({
  albums,
  onSelectAlbum,
  onOpenFolder,
  onFileInputChange,
  onLoadSamples,
  isCustomLoaded,
  isLoading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelect = (album: Album) => {
    soundManager.playBookOpen();
    onSelectAlbum(album);
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between py-8 px-4 sm:px-12 select-none">
      {/* Hidden File Input for fallback folder upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileInputChange}
        // @ts-expect-error - webkitdirectory is standard for folder inputs in modern browsers
        webkitdirectory="true"
        directory="true"
        multiple
        className="hidden"
      />

      {/* Header Bar on the Shelf */}
      <div className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-950/60 border border-amber-500/30 rounded-xl shadow-lg">
            <BookHeart className="w-8 h-8 text-amber-300" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-wider text-amber-100">
              The Photo Album Library
            </h1>
            <p className="text-stone-400 text-xs sm:text-sm font-sans">
              Every folder bound into its own tactile scrapbook photobook
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <button
            onClick={onOpenFolder}
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-stone-950 font-bold text-sm rounded-lg shadow-lg shadow-amber-950/50 transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <FolderOpen className="w-4 h-4 text-stone-950" />
            <span>Open Photos Folder</span>
          </button>

          {/* Fallback button if user browser prefers input */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-stone-800/80 hover:bg-stone-700/80 text-stone-300 text-xs rounded-lg border border-stone-700 cursor-pointer"
            title="Alternative folder selector"
          >
            <span>Legacy Folder Select</span>
          </button>

          {isCustomLoaded && (
            <button
              onClick={onLoadSamples}
              className="flex items-center gap-2 px-4 py-2 bg-stone-900/80 hover:bg-stone-800 text-amber-200 text-xs rounded-lg border border-amber-900/50 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Show Demo Albums</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Bookshelf Area */}
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col justify-center">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-amber-400/30 border-t-amber-400 rounded-full animate-spin mb-4" />
            <p className="text-amber-200 font-serif text-lg">Binding your photo albums...</p>
            <p className="text-stone-400 text-xs font-mono mt-1">Arranging scrapbook pages and mounting photos</p>
          </div>
        ) : albums.length === 0 ? (
          /* Empty State Guide */
          <div className="py-16 px-6 max-w-lg mx-auto bg-stone-900/60 border border-amber-900/40 rounded-2xl text-center shadow-2xl backdrop-blur-sm">
            <FolderOpen className="w-16 h-16 text-amber-400/60 mx-auto mb-4" />
            <h3 className="text-xl font-bold font-serif text-amber-100 mb-2">No Photo Albums Loaded</h3>
            <p className="text-stone-300 text-sm mb-6 leading-relaxed">
              Select a main folder containing subfolders of photos. Each subfolder will instantly be turned into a distinct hardcover album book!
            </p>
            <div className="p-4 bg-stone-950/80 rounded-lg text-left text-xs font-mono text-stone-400 border border-stone-800 mb-6">
              <p className="text-amber-300 mb-1">📁 Expected Folder Structure:</p>
              <p className="pl-2">└── Photos/</p>
              <p className="pl-6 text-amber-100">├── Summer Vacation/ &rarr; 📕 Book 1</p>
              <p className="pl-6 text-amber-100">├── Family Wedding/  &rarr; 📘 Book 2</p>
              <p className="pl-6 text-amber-100">└── Road Trip/       &rarr; 📙 Book 3</p>
            </div>
            <button
              onClick={onOpenFolder}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg shadow-lg transition-transform hover:scale-102 cursor-pointer"
            >
              Choose Folder to Begin
            </button>
          </div>
        ) : (
          /* The Books on the Wooden Shelf */
          <div className="relative pt-12 pb-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-16 gap-x-10 justify-items-center relative z-10">
              {albums.map(album => (
                <BookCover3D key={album.id} album={album} onOpen={handleSelect} />
              ))}
            </div>

            {/* Wooden Shelf Plank Placed Underneath the Books */}
            <div className="w-full h-8 bg-gradient-to-r from-[#29170e] via-[#452718] to-[#29170e] rounded-xs shadow-[0_15px_30px_rgba(0,0,0,0.9)] border-t border-[#804b2e]/40 relative mt-6">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-400/25 to-transparent" />
              <div className="absolute top-full left-0 right-0 h-4 bg-gradient-to-b from-black/70 to-transparent" />
            </div>
          </div>
        )}
      </div>

      {/* Helpful Hint Footer */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between text-xs text-stone-500 pt-6 border-t border-stone-800/80">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-stone-400" />
          <span>Click any book to open. Inside, turn pages by dragging the corner or pressing Arrow Keys.</span>
        </div>
        <span className="font-mono text-stone-600">Local Privacy: All photos stay 100% on your machine</span>
      </div>
    </div>
  );
};
