import type { Album, Photo } from '../types/album';
import { generatePagesForAlbum } from './sampleAlbums';
import { ALBUM_THEMES } from './themes';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.bmp'];

function isImageFile(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return IMAGE_EXTENSIONS.some(ext => lower.endsWith(ext));
}

// Format clean album title from folder name
function formatTitle(name: string): string {
  return name
    .replace(/[_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, char => char.toUpperCase());
}

const themeKeys = Object.keys(ALBUM_THEMES);

/**
 * Scan a user-selected root folder using HTML5 File System Access API
 */
export async function pickAndScanDirectory(): Promise<Album[]> {
  if (!('showDirectoryPicker' in window)) {
    throw new Error('FileSystemAccessAPINotSupported');
  }

  // User selects folder
  const rootDirHandle = await (window as unknown as { showDirectoryPicker: () => Promise<FileSystemDirectoryHandle> }).showDirectoryPicker();
  const albums: Album[] = [];
  const rootPhotos: Photo[] = [];

  let themeIndex = 0;

  // Iterate top-level entries in the chosen folder
  for await (const entry of (rootDirHandle as unknown as { values(): AsyncIterable<FileSystemHandle> }).values()) {
    if (entry.kind === 'directory') {
      const subDirHandle = entry as unknown as FileSystemDirectoryHandle;
      const subPhotos: Photo[] = [];

      // Scan photos inside this subfolder
      for await (const subEntry of (subDirHandle as unknown as { values(): AsyncIterable<FileSystemHandle> }).values()) {
        if (subEntry.kind === 'file' && isImageFile(subEntry.name)) {
          const fileHandle = subEntry as unknown as FileSystemFileHandle;
          const file = await fileHandle.getFile();
          const url = URL.createObjectURL(file);

          subPhotos.push({
            id: `${entry.name}-${file.name}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name.replace(/\.[^/.]+$/, ''),
            url,
            fileSize: file.size,
            date: new Date(file.lastModified).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            }),
            caption: formatTitle(file.name.replace(/\.[^/.]+$/, '')),
          });
        }
      }

      if (subPhotos.length > 0) {
        // Natural sort by file name
        subPhotos.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

        const albumTitle = formatTitle(entry.name);
        const assignedTheme = ALBUM_THEMES[themeKeys[themeIndex % themeKeys.length]];
        themeIndex++;

        // Pick cover photo (prefer 'cover.*' if present, otherwise first photo)
        const cover = subPhotos.find(p => p.name.toLowerCase().includes('cover')) || subPhotos[0];

        albums.push({
          id: `album-${entry.name}-${Date.now()}`,
          title: albumTitle,
          folderPath: `${rootDirHandle.name}/${entry.name}`,
          photos: subPhotos,
          coverPhoto: cover,
          theme: assignedTheme,
          createdDate: new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
          description: `${subPhotos.length} photographs from folder "${entry.name}"`,
          pages: generatePagesForAlbum(subPhotos, albumTitle),
        });
      }
    } else if (entry.kind === 'file' && isImageFile(entry.name)) {
      // Photos placed directly in root
      const fileHandle = entry as unknown as FileSystemFileHandle;
      const file = await fileHandle.getFile();
      const url = URL.createObjectURL(file);

      rootPhotos.push({
        id: `root-${file.name}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name.replace(/\.[^/.]+$/, ''),
        url,
        fileSize: file.size,
        date: new Date(file.lastModified).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        caption: formatTitle(file.name.replace(/\.[^/.]+$/, '')),
      });
    }
  }

  // If there were photos directly in the root folder, create a "Main Album" for them
  if (rootPhotos.length > 0) {
    rootPhotos.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    const rootTitle = formatTitle(rootDirHandle.name) || 'Main Photo Album';
    const assignedTheme = ALBUM_THEMES[themeKeys[themeIndex % themeKeys.length]];

    const cover = rootPhotos.find(p => p.name.toLowerCase().includes('cover')) || rootPhotos[0];

    albums.unshift({
      id: `album-root-${Date.now()}`,
      title: rootTitle,
      folderPath: rootDirHandle.name,
      photos: rootPhotos,
      coverPhoto: cover,
      theme: assignedTheme,
      createdDate: new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
      description: `${rootPhotos.length} photos in ${rootDirHandle.name}`,
      pages: generatePagesForAlbum(rootPhotos, rootTitle),
    });
  }

  return albums;
}

/**
 * Fallback scanner for standard `<input type="file" webkitdirectory>`
 */
export function scanFilesFromInput(fileList: FileList): Album[] {
  const folderMap = new Map<string, Photo[]>();
  const files = Array.from(fileList);

  for (const file of files) {
    if (!isImageFile(file.name)) continue;

    // e.g. "MyPhotos/SummerTrip/img1.jpg"
    const relPath = file.webkitRelativePath || file.name;
    const parts = relPath.split('/');

    let folderName = 'Main Album';
    if (parts.length > 2) {
      folderName = parts[1]; // Subfolder name
    } else if (parts.length === 2) {
      folderName = parts[0]; // Root folder
    }

    const photo: Photo = {
      id: `photo-${file.name}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name.replace(/\.[^/.]+$/, ''),
      url: URL.createObjectURL(file),
      fileSize: file.size,
      date: new Date(file.lastModified).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      caption: formatTitle(file.name.replace(/\.[^/.]+$/, '')),
    };

    if (!folderMap.has(folderName)) {
      folderMap.set(folderName, []);
    }
    folderMap.get(folderName)!.push(photo);
  }

  const albums: Album[] = [];
  let themeIndex = 0;

  for (const [folderName, photos] of folderMap.entries()) {
    photos.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

    const title = formatTitle(folderName);
    const assignedTheme = ALBUM_THEMES[themeKeys[themeIndex % themeKeys.length]];
    themeIndex++;

    const cover = photos.find(p => p.name.toLowerCase().includes('cover')) || photos[0];

    albums.push({
      id: `album-${folderName}-${Date.now()}`,
      title,
      folderPath: folderName,
      photos,
      coverPhoto: cover,
      theme: assignedTheme,
      createdDate: new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
      description: `${photos.length} photos`,
      pages: generatePagesForAlbum(photos, title),
    });
  }

  return albums;
}
