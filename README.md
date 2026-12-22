# Aurora Blinds Website

Static website for [Aurora Blinds Inc](https://www.aurorablinds.ca/), built with HTML, CSS and JavaScript only.

## Folders

| Path | What it holds |
| --- | --- |
| `assets/css/global.css` | Fonts, colors, sizes, main tag styles, buttons |
| `assets/css/blocks.css` | Reusable blocks (header, footer, banner, cards, sliders) |
| `assets/js/site.js` | Menu, search, back to top, fade in, counters |
| `assets/js/sliders.js` | Home photo slider and testimonials |
| `assets/js/gallery.js` | Gallery photo popup |
| `assets/images/` | WebP images |
| `assets/icons/icons.svg` | All icons in one file |

Each page is an `index.html` inside a folder with the same path as the original site.

## Change the look

Edit the values under **Colors, sizes and spacing** in `assets/css/global.css`. Every block uses them.

Animation speeds are in the same place. The blocks that fade in while scrolling are listed at the top of `assets/js/site.js`.

Page sections stop at 1920px. Add the class `full-width` to a section to use the full screen.

## Good to know

- The header and footer are repeated in each page. When you change one, use find and replace in all files.
- When you add a page, also add it to `sitemap.xml` and to the page list in `assets/js/site.js`.
- Sections marked "This section comes from the BlinQ iWidget" are placeholders for the plugin.

## Run on your computer

```
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000`. Only your own computer can open this address.

## Credits

Fonts: Poppins, Italiana, Lato and Arizonia (SIL Open Font License). Some icons: Font Awesome Free (CC BY 4.0).
