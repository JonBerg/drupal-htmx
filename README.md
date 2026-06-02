# Drupal 11 + HTMX Theme

A clean, Drupal 11 theme with HTMX-powered page transitions, delivering fast, app-like navigation through a clean, component-driven architecture inspired by the base  theme.

## Project Overview

This project combines:
- **Drupal 11.3+** — for content management and backend architecture
- **HTMX 2.x** — for partial page updates and enhanced interactions
- **Component-Based Theme** — Atomic design structure (atoms, molecules, organisms)
- **SDC (Single Directory Components)** — for maintainable, reusable UI patterns
- **Vite + Sass** — for lightning-fast frontend development

**Result:** Clicking menu links updates page content smoothly without a full reload. Header and footer stay in place. Browser history works naturally.

---

## Quick Start

### Before You Begin
- Docker & Docker Compose
- [DDEV](https://ddev.readthedocs.io/) (`brew install ddev` on macOS)
- Node.js 18+ (for theme development)

### Setup (quick)

1) Clone & start DDEV
```bash
git clone git@github.com:JonBerg/drupal-htmx.git
cd drupal-htmx
ddev start
```

2) Install PHP deps & install site
```bash
ddev composer install
ddev drush site:install --db-url=mariadb://db:db@db:3306/db -y
ddev drush cr
```

3) Install theme tooling and build assets
```bash
cd web/themes/custom/base
npm install
# compile components and global bundle
npm run build:sdc && npm run build
```

4) Open the site
```
http://drupal-htmx.ddev.site
```

---

## Development (short)
1) Start watchers while developing base theme (run both):

Components (Sass watch):
```bash
cd web/themes/custom/base
npm run dev:sdc
```

Global styles & JS (Vite):
```bash
cd web/themes/custom/base
npm run dev
```

2) Useful commands:
- Clear Drupal cache: ddev drush cr
- Rebuild components once: cd web/themes/custom/base && npm run build:sdc
- Import config: ddev drush cim -y

---

## Architecture

### Directory Structure

```
drupal-htmx/
├── web/
│   ├── core/                              # Drupal core
│   ├── modules/
│   │   ├── contrib/                       # 3rd-party modules (htmx, gin, etc.)
│   │   └── custom/                        # Custom modules (if any)
│   ├── themes/
│   │   ├── contrib/                       # Admin themes (gin, claro, olivero)
│   │   └── custom/
│   │       └── base/                      # Custom "base" theme
│   │           ├── components/            # SDC components (atomic design)
│   │           │   ├── 00-base/           # Defaults, primitives, utilities
│   │           │   ├── 01-atoms/          # Link, icon, button
│   │           │   ├── 02-molecules/      # Menu, branding, navigation
│   │           │   └── 03-organisms/      # Header, layout, page
│   │           ├── templates/             # Drupal theme templates
│   │           │   ├── layout/            # page.html.twig, html.html.twig
│   │           │   ├── navigation/        # menu.html.twig, breadcrumb.html.twig
│   │           │   ├── block/             # Block overrides
│   │           │   └── misc/              # SVG defs, etc.
│   │           ├── assets/                # Fonts, icons, images
│   │           ├── js/                    # Theme JS (htmx-drupal.js, color-scheme.js)
│   │           ├── dist/                  # Built CSS/JS (Vite output)
│   │           ├── base.info.yml          # Theme metadata
│   │           ├── base.libraries.yml     # Asset declarations
│   │           ├── base.theme             # PHP hooks
│   │           ├── package.json
│   │           ├── vite.config.js
│   │           ├── vite.lit.config.js
│   │           └── lit-entry.js
│   └── sites/
│       └── default/
│           ├── settings.php               # Main settings
│           ├── settings.local.php         # Local dev overrides
│           └── development.services.yml   # Dev container config
├── config/sync/                           # Exported Drupal configuration
├── composer.json
├── composer.lock
└── .ddev/                                 # DDEV config
```

### Theming Approach

The **base** theme is component-driven and inspired by the [base  theme](https://github.com/wunderio/base ). The base  repository contains the full conventions and component patterns used here — refer to it for detailed component anatomy and SCSS structure.

Key points:
- Components live under `components/` and compile per-component CSS (SDC).
- Global styles and JS are built with Vite.
- Use the provided SDC structure as an example; see base  for full patterns.


---

## HTMX Integration

### How It Works

1. **`html.html.twig`** adds to `<body>`:
   ```html
   <body hx-boost="true" 
         hx-target="#main-content" 
         hx-select="#main-content" 
         hx-swap="innerHTML show:window:top">
   ```

2. **HTMX intercepts link clicks** and replaces `#main-content` with the new page's content

3. **`js/htmx-drupal.js`** re-attaches Drupal.behaviors after each swap (keeps JS features working)

4. **`admin/*` paths excluded** — admin pages fall back to normal navigation

5. **CSS transitions** — fade effect during swap + animated loading bar

### Behavior

- **Menu clicks** → content updates smoothly
- **Back button** → works naturally (HTMX handles history)
- **Page title** → updated automatically
- **Admin pages** → unaffected (full reload)

---

## Custom Theme Development

### Adding a New Component

1. **Create the folder structure:**
   ```bash
   web/themes/custom/base/components/02-molecules/my-component/
   ```

2. **Create files:**
   ```bash
   my-component.component.yml     # SDC metadata
   my-component.twig             # Template
   my-component.scss             # Styles
   my-component.js               # Behavior (optional)
   README.md                      # Documentation
   ```

3. **Example `my-component.component.yml`:**
   ```yaml
   $schema: 'https://git.drupalcode.org/project/drupal/-/raw/HEAD/core/assets/schemas/v1/metadata.schema.json'
   
   name: My Component
   status: experimental
   group: Molecules
   
   props:
     type: object
     properties:
       title:
         type: string
         title: Title
       items:
         type: array
   ```

4. **Compile Sass:**
   ```bash
   npm run build:sdc
   # Or watch mode:
   npm run dev:sdc
   ```

5. **Use in Twig:**
   ```twig
   {% embed 'base:my-component' with {
     title: 'My Title',
     items: page.content
   } %}
   {% endembed %}
   ```

### Styling Components

- Component styles go in `.scss` files alongside the `.twig`
- **Do not** import component `.scss` into `style.scss` — Drupal's SDC system loads them individually
- Two pipelines:
  - `npm run dev:sdc` → compiles `**/**.scss` → `**/**.css` (SDC components)
  - `npm run dev` → watches `style.scss` + Vite bundles (global)

---

## Drupal Configuration

### Enabled Modules
- `core` modules: system, node, block, menu, taxonomy, etc.
- `drupal/htmx` — HTMX integration (2.0.0-rc1)
- `drupal/gin` — Admin theme
- `gin_toolbar` — Horizontal admin toolbar

### Themes
- **Default (front-end):** `base` (custom)
- **Admin:** `gin` (with horizontal toolbar)

### Blocks
- `page_title` — Page title
- `site_branding` — Branding block
- `main_menu` — Main navigation
- `content` — Main content
- `messages` — System messages

### Development Settings

**`web/sites/default/settings.local.php`** disables caches:
```php
$settings['cache']['bins']['page'] = 'cache.backend.null';
$settings['cache']['bins']['dynamic_page_cache'] = 'cache.backend.null';
```

**`web/sites/development.services.yml`** enables Twig debugging:
```yaml
parameters:
  twig.config:
    debug: true
    auto_reload: true
    cache: false
```

Result: Edit `.twig` files → refresh browser → see changes instantly (no `drush cr` needed).

---

## Build & Deployment

### Development Build
```bash
cd web/themes/custom/base
npm run dev:sdc     # Watch component styles
npm run dev         # Watch global styles + JS
```

### Production Build
```bash
cd web/themes/custom/base
npm run build:sdc   # Compile all component SCSS → CSS
npm run build       # Vite build (minified dist/)
```

---

## Inspiration & Reference

This project adapts patterns from [Wunderio/base ](https://github.com/wunderio/base ):
- Atomic design component structure
- Sass utilities & mixins
- SDC component .yml metadata
- Theme as a showcase of modern Drupal development

---

## Troubleshooting

### HTMX not working / page not changing
- Check browser DevTools → Network → verify HTMX requests are firing
- Ensure `#main-content` ID exists in page HTML (`<main id="main-content">`)
- Confirm `hx-boost="true"` is on `<body>` tag

### Component styles not showing
- Run `npm run build:sdc` to compile `.scss` → `.css`
- Ensure `.scss` file is alongside `.twig` file with same name
- Don't import component `.scss` into global `style.scss`

### Twig changes not reflecting
- Make sure `settings.local.php` is loaded (check `settings.php` includes it)
- Confirm `development.services.yml` has `twig.config.cache: false`
- Clear Drupal cache: `ddev drush cr`

### Missing branding or header elements
- Check block placement: `ddev drush config:get core.entity_view_mode.block.default`
- Re-import config: `ddev drush cim -y`
- Verify blocks are enabled in Drupal UI: `/admin/structure/block`

---

## Resources

- [Drupal 11 Docs](https://www.drupal.org/docs/drupal-apis/drupal-11)
- [Drupal HTMX Module](https://www.drupal.org/project/htmx)
- [HTMX Docs](https://htmx.org/)
- [base  Theme](https://github.com/wunderio/base ) — Reference implementation
- [DDEV Documentation](https://ddev.readthedocs.io/)

---

## License

This project structure is inspired by Wunderio's base  theme and uses Drupal (GPL-2.0+).
