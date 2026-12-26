# Soren'in Seyahatnamesi - TenerisWiki

A D&D campaign wiki styled as Soren's travel notebook. It is a static site: no build step, no server code.

## Folders

| Path | What it holds |
|---|---|
| `index.html` | The page itself |
| `assets/css/style.css` | Look and layout |
| `assets/js/app.js` | Page turning, search, seals |
| `assets/js/data.js` | All wiki pages, generated from the Obsidian vault |
| `assets/img/`, `assets/fonts/` | Pictures and fonts |
| `defter/` | New diary entries you add by hand |

## Add a new diary entry

1. In `defter/`, add a text file, for example `session-2.txt`:

```
# Kapının ardı
tarih: 315 ZGS, sonbahar

Buraya Soren'in yazdıkları. [[Yağız]] gibi adlar bağlantıya döner.
```

2. Add its file name on its own line in `defter/liste.txt`.
3. Commit. The site updates within a few minutes.

You can also write the entry on the site's "Sıradaki sayfa" page and use "Sayfayı indir" to get the file.

Supported formatting: blank line between paragraphs, `- ` lists, `> ` quotes, `## ` headings, `**bold**`, `~~struck~~`, `[[links]]`.

## Note

The broken wax seals only hide text on screen. Everything in this repository can be read by anyone who opens it.
