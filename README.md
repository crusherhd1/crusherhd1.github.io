# Teneris Wiki

A D&D campaign site with a two-sided landing page and two versions. The menu on the name at the top left switches between them. Static files only: no build step, no server code.

| Page | What it is |
|---|---|
| `index.html` | Landing page: tablet (wiki) on the left, journal (notebook) on the right |
| `wiki.html` | **Teneris Wiki**: every article, written as an encyclopedia |
| `seyahatname.html` | **Soren'in Seyahatnamesi**: only what Soren knows, in his own notes |

Old links of the form `/#/Article` are forwarded to the wiki. `assets/img/ekran.jpg` is the picture on the tablet screen. The paintings in `assets/img/*.webp` are crops of the campaign artwork; the `k-` files are pencil-style versions used in the notebook. In `defter/` entries, `{resim:k-altar|s-altar|caption}` tapes a drawing into the page.

## Folders

| Path | What it holds |
|---|---|
| `assets/js/wiki-data.js` | Wiki articles |
| `assets/js/data.js` | Notebook pages |
| `assets/js/`, `assets/css/` | Behaviour and looks (`switch.*` is the version menu, `fx.*` the animations; delete the two `fx` lines in the HTML to turn them off) |
| `assets/img/`, `assets/fonts/` | Pictures and fonts |
| `defter/` | New notebook entries you add by hand |

## Add a new diary entry (notebook only)

1. In `defter/`, add a text file, for example `session-2.txt`:

```
# Kapının ardı
tarih: 315 ZGS, sonbahar

Buraya Soren'in yazdıkları. [[Yağız]] gibi adlar bağlantıya döner.
```

2. Add its file name on its own line in `defter/liste.txt`.
3. Commit. The site updates within a few minutes.

You can also write it on the notebook's "Sıradaki sayfa" page and use "Sayfayı indir".

Formatting: blank line between paragraphs, `- ` lists, `> ` quotes, `^ ` margin note, `## ` heading, `**bold**`, `__underline__`, `~~struck~~`, `[[links]]`.

## Note

Everything in this repository can be read by anyone, including all wiki articles.
