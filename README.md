# 📖 Tactile Photo Album Books & Scrapbook Viewer

A local desktop web application that displays your photo folders as physical, tactile hardcover **Album Books** arranged on a wooden library shelf. Every subfolder becomes its own interactive photobook with realistic dual-page flipping physics, scrapbook art (washi tape, postage stamps, botanical leaves, sticky notes, photo corner mounts), and dynamic layout templates.

---

## ✨ Features

- 📚 **The Bookshelf Gallery**: 
  - Subfolders in your chosen root directory are parsed into realistic 3D hardcover books standing on a wooden shelf.
  - Hardcover spine ridges, embossed gold/silver foil titles, cover photo preview, and photo count badges.
  - Hover depth perspective with smooth 3D tilt.

- 📖 **Realistic Page-Flip Engine**:
  - Interactive page-turning powered by dual-page spread physics.
  - **Drag-to-peel**: Click and pull any page corner to turn the page naturally.
  - Keyboard navigation (Left/Right arrow keys, Spacebar, Page Up/Down).
  - Center spine creasing shadows and aged paper textures.

- 🎨 **Artisan Scrapbook Art & Decorations**:
  - **Washi Tape**: Semi-transparent patterned tapes (gold foil, botanical floral, pastel stripes, dots).
  - **Vintage Photo Mounts**: Brass corner brackets and classic black photo tabs.
  - **Postage Stamps & Postmarks**: Airmail stamps, travel compass insignias, ticket stubs.
  - **Pressed Botanicals**: Pressed eucalyptus branches and fern leaves.
  - **Sticky Notes**: Handwritten cursive memos and journal lines.

- 🏷️ **Dynamic Page Layouts**:
  - *Single Hero*: 1 large photo with gold tape, corner brackets, and caption.
  - *Polaroid Duo*: 2 offset instant film prints with tape and handwritten notes.
  - *Scrapbook Collage Trio*: 3 artistic collage photos with ticket stubs and stamps.
  - *Memory Quad*: 4 tilted memory-board snapshot photos.
  - *Dedication / Story Journal*: Title and story spread.

- 🎨 **5 Customizable Cover Themes**:
  - **Vintage Leather**: Rich deep brown leather, gold foil, aged parchment.
  - **Botanical Linen**: Forest green cloth, gold foil, pressed botanical leaves.
  - **Royal Navy Hardcover**: Midnight blue binding, silver foil, fine art matte paper.
  - **Artisan Scrapbook**: Warm kraft paper, copper foil, polaroids & washi tape.
  - **Romantic Velvet**: Dusty mauve cloth, rose-gold foil, cotton paper.

- 🔍 **High-Res Photo Lightbox**:
  - Click any photo in the book to zoom in, pan, inspect full resolution, file size, date, and captions.

- 🔊 **Synthesized Audio Effects**:
  - Built-in Web Audio paper rustle & flutter when flipping pages.
  - Deep satisfying hardcover book opening & closing thuds (with mute toggle).

- 🔒 **100% Local & Private**:
  - All files are loaded directly from your machine via the HTML5 File System Access API without uploading anywhere.

---

## 🚀 How to Run

1. Open your terminal in this project's directory.
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Open the provided local URL (typically `http://localhost:5173`) in your web browser.

---

## 📁 Organizing Your Folders

Place your photos in a main folder with subfolders for each album:

```
MyPhotos/
  ├── Tokyo Trip 2024/
  │     ├── 01_shrine.jpg
  │     ├── 02_bamboo.jpg
  │     └── ...
  ├── Family Wedding/
  │     ├── ceremony.jpg
  │     └── ...
  └── Road Trip/
        ├── sunset.jpg
        └── ...
```

Click **"Open Photos Folder"** in the app and select `MyPhotos`. Each subfolder will instantly be bound into its own book!
