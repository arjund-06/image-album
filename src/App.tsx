import React, { useState } from 'react';
import type { Album, AlbumTheme, Photo } from './types/album';
import { SAMPLE_ALBUMS } from './services/sampleAlbums';
import { pickAndScanDirectory, scanFilesFromInput } from './services/folderScanner';
import { BookshelfView } from './components/Bookshelf/BookshelfView';
import { FlipBookViewer } from './components/AlbumBook/FlipBookViewer';
import { PhotoLightbox } from './components/Lightbox/PhotoLightbox';
import { HeaderBar } from './components/Navigation/HeaderBar';

export const App: React.FC = () => {
  const [albums, setAlbums] = useState<Album[]>(SAMPLE_ALBUMS);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);
  const [isCustomLoaded, setIsCustomLoaded] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Folder scanning using native File System Access API
  const handleOpenFolder = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const scannedAlbums = await pickAndScanDirectory();
      if (scannedAlbums.length > 0) {
        setAlbums(scannedAlbums);
        setIsCustomLoaded(true);
        setSelectedAlbum(null); // return to bookshelf to see all books
      } else {
        setErrorMessage('No image files were found in the selected folder.');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        console.warn('Folder picker error or dismissed:', err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback file input change
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const scannedAlbums = scanFilesFromInput(e.target.files);
        if (scannedAlbums.length > 0) {
          setAlbums(scannedAlbums);
          setIsCustomLoaded(true);
          setSelectedAlbum(null);
        } else {
          setErrorMessage('No images found in the selected folder.');
        }
      } catch (err) {
        console.error('Failed to parse folder input:', err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Reset to demo sample albums
  const handleLoadSamples = () => {
    setAlbums(SAMPLE_ALBUMS);
    setIsCustomLoaded(false);
    setSelectedAlbum(null);
    setErrorMessage(null);
  };

  // Switch book cover theme dynamically
  const handleThemeChange = (newTheme: AlbumTheme) => {
    if (!selectedAlbum) return;
    const updatedAlbum = { ...selectedAlbum, theme: newTheme };
    setSelectedAlbum(updatedAlbum);
    setAlbums(prev => prev.map(a => (a.id === updatedAlbum.id ? updatedAlbum : a)));
  };

  return (
    <div className="min-h-screen bg-[#12100e] text-[#f4efe8] flex flex-col justify-between">
      {/* If an album is currently opened */}
      {selectedAlbum ? (
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <HeaderBar
            currentAlbumTitle={selectedAlbum.title}
            currentTheme={selectedAlbum.theme}
            onThemeChange={handleThemeChange}
            onBackToBookshelf={() => setSelectedAlbum(null)}
          />

          <div className="flex-1 overflow-hidden relative">
            <FlipBookViewer
              album={selectedAlbum}
              onPhotoClick={photo => setLightboxPhoto(photo)}
              onClose={() => setSelectedAlbum(null)}
              suspendControls={!!lightboxPhoto}
            />
          </div>
        </div>
      ) : (
        /* The Bookshelf Library View */
        <BookshelfView
          albums={albums}
          onSelectAlbum={album => setSelectedAlbum(album)}
          onOpenFolder={handleOpenFolder}
          onFileInputChange={handleFileInputChange}
          onLoadSamples={handleLoadSamples}
          isCustomLoaded={isCustomLoaded}
          isLoading={isLoading}
        />
      )}

      {/* Error alert toast if any */}
      {errorMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-red-950/90 border border-red-800 text-red-200 rounded-lg shadow-2xl flex items-center gap-3 max-w-md animate-in fade-in">
          <span>{errorMessage}</span>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-red-400 hover:text-white font-bold ml-auto cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Fullscreen Photo Lightbox Inspection */}
      {lightboxPhoto && selectedAlbum && (
        <PhotoLightbox
          photo={lightboxPhoto}
          allPhotos={selectedAlbum.photos}
          onClose={() => setLightboxPhoto(null)}
          onSelectPhoto={photo => setLightboxPhoto(photo)}
        />
      )}
    </div>
  );
};

export default App;
