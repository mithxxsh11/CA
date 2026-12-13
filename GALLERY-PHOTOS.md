# Adding real photos to the gallery

The "Inside the Academy" gallery currently uses original brand artwork. Real photos can be
added later without changing the design or layout.

1. Put your images in `public/gallery/` (create the folder if it does not exist).
   Use simple filenames, for example `spoken-english-lab.jpg`.
2. Open `src/components/redesign/GallerySection.tsx` and add an `image` path to any moment
   in the `MOMENTS` list:

```ts
{
  id: 'm1',
  title: 'Interactive Spoken English Labs',
  // ...
  image: '/gallery/spoken-english-lab.jpg',
}
```

3. That moment now shows the photo in the grid and in the lightbox. Any moment without an
   `image` keeps its brand artwork automatically.

Recommended photo shape: landscape, at least 1200 × 900 px (4:3), under ~400 KB each
(compress with Squoosh or TinyPNG). Use real academy photos only — no stock or AI-generated
people, so the site never misrepresents the academy.
