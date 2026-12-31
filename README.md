# Sri Rama Vadhuhu Studio — v0.3

Open index.html in Chrome after extracting the entire ZIP. No build or installation needed. Internet is needed for the third-party reference photographs; original local concept SVGs appear if those fail. The original logo is local. Reference images were not downloadable in the authoring environment; no claim of permission or ownership is made. Replace with studio-owned/licensed photos before publishing.

## Structure
- index.html: page sections and maternity closure demo
- css/style.css: visual theme, responsive layout, transitions
- js/catalog.js: editable collections, design names, image paths, sources, photo and rotation frame lists
- js/app.js: sliders, viewer, animation, innovation demo and enquiry
- assets/images/brand, hero, bridal, kids, mom-daughter, maternity: independent asset folders

## Add your real photos
Put images in the relevant assets/images folder. Edit the matching product in js/catalog.js: set `photos` to an ordered array of relative paths (front, back, detail, etc.). The gallery uses these ahead of reference URLs. For true photographed 360-degree rotation, add 24–36 consistently photographed angles in clockwise order to `frames`. Empty frames use a clearly marked simulated illustration, not a garment scan. For the hero, change hero.reference to the relative local image path. Add new product objects by copying an existing one and changing its unique ID, category, name and paths. Keep the local fallback paths valid. The source URLs are recorded in catalog.js. 

## Next versions
Replace reference imagery with authorized photographs, confirm the maternity zipper and independent button construction, then photograph both operating modes. Add a real enquiry backend/WhatsApp destination only after business contact details are provided. This version does not send or store enquiries. No real 3D mesh is included; the image-sequence viewer is ready for multi-angle photographs. Proposed collection names and illustrative closure placement are editable design choices, not verified stock or construction specifications.

## Version 0.4 — Instagram integration scaffold
Official profile: https://www.instagram.com/sri.rama_vadhuhu_studio/
Add individual public post/Reel links to `studioPosts` in `js/instagram.js` and select a category matching `socialCategories`. Embeds load only on click; availability depends on Instagram and public embed permissions. No posts have been verified or imported yet. Original media can be placed in the existing `assets/images/` folders and the new `assets/videos/` folders. Update `js/catalog.js` for product photos. Profile link works independently of embeds. No backend or credentials needed for this static version.
