## Problem Statement
Customers shopping for acoustic guitars online often struggle to visualize the size differences between various guitar shapes (e.g., Folk/Dreadnought vs. Clássico vs. Jumbo) and don't know how the shape affects the sound. This lack of context creates hesitation and lowers conversion rates.

## Solution
A visual `Guitar Shape Guide` (Guia de Tamanhos/Formatos) section. This section will display different guitar shapes side-by-side (using images or silhouettes), along with a title and a short description explaining the sound profile and ideal use case for each shape.

## User Stories
1. As a customer, I want to see a side-by-side comparison of different guitar shapes so that I can choose the one that fits my body size and playing style.
2. As a customer on a mobile device, I want to swipe horizontally through the different guitar shapes so that the screen is not cluttered with a long vertical list.
3. As a merchant, I want to upload custom images for each guitar shape block so that I can feature silhouettes of my actual inventory.
4. As a merchant, I want to add a title and description for each shape (e.g., "Folk: Som encorpado com graves profundos") so that I can educate my buyers.
5. As a merchant, I want to add, remove, and reorder the shapes within the section so that I can highlight the shapes I have in stock.

## Implementation Decisions
- **File Structure**: Create `sections/guitar-shape-guide.liquid` and `assets/guitar-shape-guide.css`.
- **Schema Blocks**: 
  - `shape` (type: block) containing `image_picker`, `text` (Title), and `richtext` (Description).
- **Layout**: 
  - Desktop: A flexible CSS Grid or Flexbox layout that centers the shapes side-by-side.
  - Mobile: Native CSS Scroll Snap (horizontal carousel) to ensure smooth swiping without the need for heavy JavaScript libraries.
- **Performance Guidelines (from liquid-performance-guide)**:
  - All images must have explicit `width` and `height` or `aspect-ratio` to prevent CLS.
  - `loading="lazy"` will be applied to all shape images.
  - No JS is strictly required for the scroll snap, keeping the INP (Interaction to Next Paint) score excellent.

## Testing Decisions
- **Responsive Testing**: 
  - Mobile (320px - 768px): Verify horizontal scroll snap works smoothly.
  - Desktop (1024px+): Verify items align nicely in a grid.
- **Accessibility**: Ensure images have descriptive `alt` tags and the scroll container is keyboard navigable if interactive elements are added inside.

## Out of Scope
- Direct "Add to Cart" buttons inside the shape guide (this is an educational section, not a product grid).
- Complex 3D models or heavy interactive animations.

## Further Notes
- We will suggest using transparent PNGs or SVGs for the shapes so they blend nicely with the section's background color.
