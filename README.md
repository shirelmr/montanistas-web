# Montañistas de Washington

Website for **Montañistas de Washington**, a hiking and mountaineering community in Washington State. Built with React and Vite, in Spanish and English, and responsive from small phones to wide screens.

## Running it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Pages

| Path                     | Page                                              |
| ------------------------ | ------------------------------------------------- |
| `/`                      | Home: featured video, activities, news, sponsors  |
| `/alta-montana`          | Alta Montaña: our summits on a chart and timeline |
| `/alta-montana/<peak>`   | One page per summit (`rainier`, `shasta`…)        |
| `/senderismo`            | Senderismo (day hikes, easy to intermediate)      |
| `/excursiones`           | Excursiones (trips to national parks)             |
| `/escalada`              | Escalada (ice climbing, Edgeworks, belay courses) |
| `/esqui-y-snowboard`     | Esquí y snowboard (The Summit at Snoqualmie)      |
| `/pequenos-senderistas`  | Pequeños Senderistas                              |
| `/comunidad`             | Comunidad (cleanups, tree planting, trail days)   |
| `/en-los-medios`         | Fox report, interviews and events                 |
| `/patrocinadores`        | Sponsors: logos and the events we shared          |
| `/contacto`              | Contact form and emails                           |

## Hosting

The site is hosted on Netlify at **montanistasdewashington.org**, connected to this repo: every
push to `main` publishes it. [`netlify.toml`](netlify.toml) holds the build settings, sends
visitors of the Netlify address (`montanistas-de-washington.netlify.app`) to the domain, and makes
every address serve `index.html`, so links like `/escalada` work when opened directly.

The domain is registered at Namecheap, which also hosts the group's email. Its DNS stays at
Namecheap: an `A` record for `@` points to Netlify (`75.2.60.5`) and a `CNAME` for `www` points to
`montanistas-de-washington.netlify.app`. Don't switch the nameservers to Netlify, or the email
stops working.

## Project structure

```
public/                     files served as-is (favicon, form list for Netlify)
scripts/
  optimize_images.py        prepares photos for the web (see "Adding photos")
  find_repeats.py           finds photos that are already on the site
  requirements.txt          what the scripts need
src/
  assets/images/
    brand/                  logo
    sponsors/               sponsor logos, white on transparent
    hero/                   background of the home banner
    intro/                  extra group photos
    galleries/<name>/       one folder per photo gallery, + thumbs/ previews
  components/
    layout/                 on every page: Header (menu), Footer…
    sections/               building blocks of the pages (Hero, galleries, videos…)
    ui/                     small reusable pieces (Photo, VideoEmbed, Logo…)
  data/
    activities.js           one entry per activity page (text, photos, videos)
    home.js                 home page: featured video, latest videos, about
    media.js                "En los medios" page
    common.js               shared text: labels, contact details, footer
    videos.js               every video and its YouTube ID, in one place
    navigation.js           main menu
    images.js               loads the images from src/assets/images
  hooks/                    small shared behaviours (page title, scroll state, forms)
  i18n/                     language switching (Spanish / English)
  pages/                    one component per page
  router.jsx                which page shows at which path
  styles/global.css         colors, fonts and shared styles
```

## Editing content

All text lives in [`src/data/`](src/data/), one file per page. You don't need to
touch the components to update the site.

- **Add an activity:** add an entry to `activities.js`. It gets its own page, a
  menu link and a card on the home page automatically.
- **Change what's new on the home page:** edit `recent` in `home.js`.
- **Add a summit:** add an entry to `peaks.js` (name, height, photos), newest first: the
  timeline follows that order. It appears on the Montaña chart and timeline and gets its own
  page at `/alta-montana/<slug>`, which lays its photos out in several ways (a magazine
  spread, a photo with a card, a mosaic). Until it has photos, it's drawn as a snowy mountain.
- **Add a sponsor:** put its logo in `src/assets/images/sponsors/` as a white logo on a
  transparent background (`.webp`), then add it to `sponsors` in `home.js` with its name and
  website.

### Languages

The site is in Spanish and English, switched with the ES / EN toggle in the top-right corner
(Spanish is the default, and the visitor's choice is remembered). In `content.js`, any text can be:

- a plain string, shown the same in both languages: `title: 'VT Radio'`
- a pair, shown per language: `title: { es: 'Entrevistas', en: 'Interviews' }`

### Adding photos

Galleries show every image in their folder under `src/assets/images/galleries/`, ordered by
file name:

| Folder               | Gallery                                    |
| -------------------- | ------------------------------------------ |
| `outdoors`           | Nuestros momentos favoritos (home)         |
| `trips`              | Banners and cards (Montaña, Senderismo…)   |
| `hiking`             | Fotos de nuestras caminatas (Senderismo)   |
| `peak-<slug>`        | That summit's page, e.g. `peak-rainier`    |
| `ice-climbing`       | Escalada en hielo en Ouray (Escalada)      |
| `edgeworks-seattle`  | Edgeworks, Seattle tab (Escalada)          |
| `edgeworks-tacoma`   | Edgeworks, Tacoma tab (Escalada)           |
| `edgeworks-bellevue` | Edgeworks, Bellevue tab (Escalada)         |
| `belay-courses`      | Cursos de belay (Escalada)                 |
| `little-hikers`      | Pequeños Senderistas, photos with the flag |
| `little-hikers-<outing>` | Nuestras salidas tabs (Pequeños Senderistas): `aquarium`, `tree-planting`, `trails`, `ballard-locks`, `seattle`, `beach-lake`, `celebrations`, `snow` |

A folder with no photos shows placeholders. Phone photos are large and carry the location where
they were taken, so always add them through the script, which resizes them, converts them to
WebP, strips that metadata, and makes the thumbnail:

```bash
pip install -r scripts/requirements.txt   # once
python3 scripts/optimize_images.py ~/Desktop/media/IMG_1234.HEIC \
    src/assets/images/galleries/little-hikers/01-trail-day.webp --thumb
```

Name files `NN-short-description.webp` (lowercase, dashes), or `NN-` plus the phone's photo number
for big batches, so the order is easy to control.
HEIC photos from an iPhone work too. Original photos are not kept in the repo.

Before adding a batch, check for repeats. This lists the new photos that look like one on the site
or like each other, and the ones taken seconds apart, so you can decide which to leave out:

```bash
python3 scripts/find_repeats.py ~/Desktop/media
```

Banner and card photos are picked in the data files with `image('galleries/trips/16-summit-team')`
(the path inside `src/assets/images`, without `.webp`). For the home banner, use `--max-size 2400`.

### Videos

All videos are listed once in [`src/data/videos.js`](src/data/videos.js). Paste the ID from
the link, e.g. `https://www.youtube.com/watch?v=abc123XYZ` → `youtubeId: 'abc123XYZ'`, and the
video works on every page that shows it.
Videos only load the player once they're clicked, so the page stays fast.

A short clip that isn't on YouTube can be hosted with the site: put the `.mp4` in
`src/assets/videos`, a still frame for its cover in `src/assets/images/videos` (made with
`optimize_images.py`), and add it to `videos.js` with `clip(title, file, poster)`. Keep these
clips short: every file is part of each deploy.

### Forms

The contact and subscribe forms are sent to **Netlify Forms** by
[`src/hooks/useNetlifyForm.js`](src/hooks/useNetlifyForm.js). Netlify only finds forms written in
plain HTML, so [`public/netlify-forms.html`](public/netlify-forms.html) lists both forms and their
fields. When adding or renaming a field, change it there too.

In the Netlify dashboard:

- **Forms** shows every message and sign-up, and can download them as CSV.
- **Project configuration → Notifications → Emails and webhooks** chooses who gets an email for
  each new message.

Forms only work on the published site; running locally, sending shows an error.
