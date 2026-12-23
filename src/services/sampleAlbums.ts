import type { Album, AlbumPageData, Photo } from '../types/album';
import { ALBUM_THEMES } from './themes';

export const SAMPLE_ALBUMS: Album[] = [
  {
    id: 'sample-kyoto',
    title: 'Kyoto Memories & Tea Gardens',
    description: 'An autumn wandering through bamboo groves, ancient shrines, and warm tea houses.',
    createdDate: 'October 2024',
    theme: ALBUM_THEMES['vintage-leather'],
    coverPhoto: {
      id: 'k-cover',
      name: 'Torii Gates at Dawn',
      url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
      caption: 'Fushimi Inari in the quiet early morning light.',
      date: 'Oct 12, 2024',
    },
    photos: [
      {
        id: 'k-1',
        name: 'Arashiyama Bamboo Grove',
        url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=900&auto=format&fit=crop',
        caption: 'The wind rustling through towering stalks of green.',
        date: 'Oct 12, 2024',
      },
      {
        id: 'k-2',
        name: 'Golden Pavilion',
        url: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=900&auto=format&fit=crop',
        caption: 'Kinkaku-ji shimmering against the mirror pond.',
        date: 'Oct 13, 2024',
      },
      {
        id: 'k-3',
        name: 'Matcha & Wagashi',
        url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=900&auto=format&fit=crop',
        caption: 'Freshly whisked ceremonial tea in Gion.',
        date: 'Oct 14, 2024',
      },
      {
        id: 'k-4',
        name: 'Gion Stone Lanterns',
        url: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?q=80&w=900&auto=format&fit=crop',
        caption: 'Narrow alleyways as the red paper lanterns flicker to life.',
        date: 'Oct 14, 2024',
      },
      {
        id: 'k-5',
        name: 'Kiyomizu-dera Deck',
        url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=900&auto=format&fit=crop',
        caption: 'Overlooking the autumn canopy of maples.',
        date: 'Oct 15, 2024',
      },
      {
        id: 'k-6',
        name: 'Moss Temple Pathway',
        url: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=900&auto=format&fit=crop',
        caption: 'Stepping stones through centuries-old velvet moss.',
        date: 'Oct 16, 2024',
      },
    ],
    pages: [], // Will be generated
  },
  {
    id: 'sample-coastal',
    title: 'Pacific Coast Road Trip',
    description: 'Windows down, salty ocean breeze, Big Sur cliffs and redwoods.',
    createdDate: 'July 2024',
    theme: ALBUM_THEMES['forest-linen'],
    coverPhoto: {
      id: 'c-cover',
      name: 'Bixby Canyon Bridge',
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
      caption: 'Where the mountains plunge directly into the roaring Pacific.',
      date: 'Jul 4, 2024',
    },
    photos: [
      {
        id: 'c-1',
        name: 'Highway 1 Curves',
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=900&auto=format&fit=crop',
        caption: 'Cruising south into the morning coastal fog.',
        date: 'Jul 4, 2024',
      },
      {
        id: 'c-2',
        name: 'Cypress Tree at Sunset',
        url: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=900&auto=format&fit=crop',
        caption: 'Lone cypress silhouetted in amber skies.',
        date: 'Jul 5, 2024',
      },
      {
        id: 'c-3',
        name: 'Redwood Cathedral',
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=900&auto=format&fit=crop',
        caption: 'Ancient giants filtering beams of warm morning sun.',
        date: 'Jul 6, 2024',
      },
      {
        id: 'c-4',
        name: 'Campfire by the Tide',
        url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop',
        caption: 'Roasting marshmallows with the sound of breaking waves.',
        date: 'Jul 7, 2024',
      },
    ],
    pages: [],
  },
  {
    id: 'sample-scrapbook',
    title: 'Botanical Garden Scrapbook',
    description: 'Dried petals, greenhouse ferns, and lazy Sunday strolls.',
    createdDate: 'May 2024',
    theme: ALBUM_THEMES['kraft-scrapbook'],
    coverPhoto: {
      id: 's-cover',
      name: 'Victorian Glasshouse',
      url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop',
      caption: 'The historic palm house dripping with tropical mist.',
      date: 'May 18, 2024',
    },
    photos: [
      {
        id: 's-1',
        name: 'Monstera Leaves',
        url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=900&auto=format&fit=crop',
        caption: 'Deep emerald fronds catching the afternoon skylight.',
        date: 'May 18, 2024',
      },
      {
        id: 's-2',
        name: 'Wild Dahlia Blooms',
        url: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?q=80&w=900&auto=format&fit=crop',
        caption: 'Geometric floral perfection.',
        date: 'May 18, 2024',
      },
      {
        id: 's-3',
        name: 'Water Lily Pond',
        url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=900&auto=format&fit=crop',
        caption: 'Reflections like a Monet watercolor canvas.',
        date: 'May 19, 2024',
      },
      {
        id: 's-4',
        name: 'Succulent Nursery',
        url: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?q=80&w=900&auto=format&fit=crop',
        caption: 'Tiny rosettes basking in the warm glass shelves.',
        date: 'May 19, 2024',
      },
    ],
    pages: [],
  },
];

// Helper to partition photos into scrapbook page layouts
export function generatePagesForAlbum(photos: Photo[], title: string): AlbumPageData[] {
  const pages: AlbumPageData[] = [];
  let pageIdx = 1;
  let photoIdx = 0;

  // Title / Dedication Page (Page 1 - right side of spread)
  pages.push({
    pageNumber: pageIdx++,
    layout: 'hero',
    photos: photos.slice(0, 1),
    title: title,
    notes: 'A collection of cherished moments, captured memories, and stories told in frames.',
    decorations: [
      { id: 'dec-tape-1', type: 'tape', variant: 'washi-gold', style: { top: '15px', right: '25px', transform: 'rotate(8deg)' } },
      { id: 'dec-stamp-1', type: 'stamp', variant: 'airmail', style: { top: '20px', left: '25px', transform: 'rotate(-5deg)' } },
      { id: 'dec-bot-1', type: 'botanical', variant: 'eucalyptus', style: { bottom: '25px', right: '20px' } },
    ],
  });
  photoIdx = 1;

  // Layout rotation to keep every page unique and artistic
  const layoutCycle: Array<'polaroid-duo' | 'scrapbook-trio' | 'hero' | 'memory-quad'> = [
    'polaroid-duo',
    'hero',
    'scrapbook-trio',
    'polaroid-duo',
    'memory-quad',
  ];
  let cycleIdx = 0;

  while (photoIdx < photos.length) {
    const layout = layoutCycle[cycleIdx % layoutCycle.length];
    cycleIdx++;

    let count = 1;
    if (layout === 'polaroid-duo') count = 2;
    else if (layout === 'scrapbook-trio') count = 3;
    else if (layout === 'memory-quad') count = 4;

    const pagePhotos = photos.slice(photoIdx, photoIdx + count);
    if (pagePhotos.length === 0) break;

    // Build artistic decorations tailored to the layout
    const decorations = generateDecorationsForLayout(layout, pageIdx);

    pages.push({
      pageNumber: pageIdx++,
      layout: pagePhotos.length === 1 ? 'hero' : layout,
      photos: pagePhotos,
      decorations,
      notes: pagePhotos[0]?.caption || `Memories from ${title}`,
    });

    photoIdx += pagePhotos.length;
  }

  // Ensure an even number of content pages so the back cover closes naturally
  if (pages.length % 2 !== 0) {
    pages.push({
      pageNumber: pageIdx++,
      layout: 'journal-story',
      photos: [],
      title: 'Memories End Here, Stories Continue',
      notes: 'Every photograph is a ticket back to a moment otherwise gone.',
      decorations: [
        { id: `dec-bot-end`, type: 'botanical', variant: 'pressed-flower', style: { bottom: '40px', left: '50%', transform: 'translateX(-50%)' } },
        { id: `dec-tape-end`, type: 'tape', variant: 'kraft', style: { top: '30px', left: '50%', transform: 'translateX(-50%) rotate(2deg)' } },
      ],
    });
  }

  return pages;
}

function generateDecorationsForLayout(layout: string, pageNum: number) {
  const decorations = [];

  // Corner tabs
  decorations.push({
    id: `corner-tl-${pageNum}`,
    type: 'corner' as const,
    variant: 'brass',
    style: { top: '10px', left: '10px' },
  });

  if (layout === 'hero') {
    decorations.push(
      { id: `tape-top-${pageNum}`, type: 'tape' as const, variant: 'pattern-floral', style: { top: '12px', left: '50%', transform: 'translateX(-50%) rotate(-1deg)' } },
      { id: `stamp-1-${pageNum}`, type: 'stamp' as const, variant: 'vintage-compass', style: { top: '24px', right: '28px', transform: 'rotate(12deg)' } },
      { id: `note-1-${pageNum}`, type: 'note' as const, variant: 'yellow-memo', text: 'Captured on a sunny afternoon ☀️', style: { bottom: '25px', left: '30px', transform: 'rotate(-2deg)' } }
    );
  } else if (layout === 'polaroid-duo') {
    decorations.push(
      { id: `tape-1-${pageNum}`, type: 'tape' as const, variant: 'stripes-pastel', style: { top: '18px', left: '35px', transform: 'rotate(-8deg)' } },
      { id: `tape-2-${pageNum}`, type: 'tape' as const, variant: 'stripes-pastel', style: { top: '18px', right: '35px', transform: 'rotate(6deg)' } },
      { id: `paperclip-${pageNum}`, type: 'paperclip' as const, variant: 'gold', style: { top: '10px', left: '48%', transform: 'rotate(15deg)' } }
    );
  } else if (layout === 'scrapbook-trio') {
    decorations.push(
      { id: `ticket-${pageNum}`, type: 'ticket' as const, variant: 'admit-one', style: { bottom: '20px', right: '30px', transform: 'rotate(-10deg)' } },
      { id: `bot-${pageNum}`, type: 'botanical' as const, variant: 'fern-leaf', style: { top: '25px', left: '20px' } },
      { id: `stamp-${pageNum}`, type: 'stamp' as const, variant: 'postmark', style: { top: '15px', right: '35px', transform: 'rotate(-6deg)' } }
    );
  } else {
    decorations.push(
      { id: `tape-grid-${pageNum}`, type: 'tape' as const, variant: 'washi-dots', style: { top: '15px', left: '50%', transform: 'translateX(-50%)' } }
    );
  }

  return decorations;
}

// Pre-fill pages for the sample albums
SAMPLE_ALBUMS.forEach(album => {
  album.pages = generatePagesForAlbum(album.photos, album.title);
});
