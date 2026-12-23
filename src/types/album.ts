export type AspectRatio = 'landscape' | 'portrait' | 'square';

export interface Photo {
  id: string;
  name: string;
  url: string;
  caption?: string;
  date?: string;
  fileSize?: number;
  width?: number;
  height?: number;
  aspectRatio?: AspectRatio;
}

export type CoverMaterial = 'leather' | 'linen' | 'cloth' | 'vintage-leather' | 'kraft';
export type FoilColor = 'gold' | 'rose-gold' | 'silver' | 'embossed-dark' | 'copper';

export interface AlbumTheme {
  id: string;
  name: string;
  coverMaterial: CoverMaterial;
  coverBg: string; // CSS background or color
  spineBg: string;
  foilColor: FoilColor;
  pageBg: string; // CSS background or color
  pageTextureClass: string;
  headingFont: string;
  noteFont: string;
  cornerStyle: 'vintage-brass' | 'black-mount' | 'washi' | 'minimal' | 'photo-slit';
}

export type ScrapbookItemType =
  | 'tape'
  | 'stamp'
  | 'corner'
  | 'botanical'
  | 'sticker'
  | 'note'
  | 'paperclip'
  | 'ticket'
  | 'polaroid-frame';

export interface ScrapbookItem {
  id: string;
  type: ScrapbookItemType;
  variant: string;
  className?: string;
  style?: React.CSSProperties;
  text?: string;
}

export type PageLayoutType =
  | 'hero'           // 1 large centered/tilted photo with decorative tape & journal note
  | 'polaroid-duo'   // 2 polaroid instant photos with handwritten captions
  | 'scrapbook-trio' // 3 photos arranged collage style with washi tapes & stickers
  | 'memory-quad'    // 4 photos arranged like a memory board
  | 'journal-story'; // 1 photo with longer story journal lines

export interface AlbumPageData {
  pageNumber: number;
  layout: PageLayoutType;
  photos: Photo[];
  decorations: ScrapbookItem[];
  notes?: string;
  title?: string;
}

export interface Album {
  id: string;
  title: string;
  folderPath?: string;
  coverPhoto?: Photo;
  photos: Photo[];
  theme: AlbumTheme;
  createdDate?: string;
  description?: string;
  pages: AlbumPageData[];
}
