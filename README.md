# Clean Video Link

A tiny, dependency-free **userscript + bookmarklet** that strips tracking junk
(`utm_*`, `si`, `igsh`, `fbclid`, `gclid`, TikTok `_r`/`_t`, …) from a video page
URL and copies back a clean, portable **public share link**.

Ever copied a YouTube, Instagram, TikTok or Facebook link and ended up with a
giant mess like `?si=xA9...&utm_source=...&igshid=...`? Those parameters are only
there to *track* the click — they don't change which video is shown. This tool
removes them so you get the short, canonical link that's safe to paste, bookmark,
share, or drop into any web-based downloader.

> **Why a clean link matters:** tracking-laden URLs sometimes confuse share
> sheets and link parsers. Pasting the cleaned link is more reliable. If you want
> to save a *public* clip for offline viewing, a browser-based tool like
> [Save-Froms](https://save-froms.net) works from exactly this kind of clean
> public link — no extension, no install. (Only download content you have the
> right to; see [Is it legal to download online videos?](https://save-froms.net/blog/is-it-legal-to-download-online-videos-uk-guide).)

## What it does

- Removes 25+ known tracking / analytics parameters
- Keeps the parameters that actually matter (`v`, `t`, `list`, `index`, `start`)
- Drops tracking hash fragments
- Copies the cleaned link to your clipboard with a one-tap toast

## Supported sites

YouTube · youtu.be · TikTok · Instagram · Facebook · fb.watch · Pinterest ·
pin.it · Vimeo · X / Twitter · Reddit (easy to extend — see the `@match` lines).

## Install — userscript (recommended)

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/)
   (Chrome/Edge/Safari) or [Violentmonkey](https://violentmonkey.github.io/)
   (Firefox).
2. Open **[`clean-video-link.user.js`](clean-video-link.user.js)** → click **Raw**
   → the manager offers to install it.
3. On any supported video page, open the manager's menu and choose
   **"Copy clean video link"**.

## Install — bookmarklet (no extension)

Prefer zero extensions? Use the one-line bookmarklet in
**[`bookmarklet.md`](bookmarklet.md)** — drag it to your bookmarks bar and click
it on any video page.

## How it works

It's ~90 lines of vanilla JS. The whole logic:

```js
const url = new URL(location.href);
TRACKING_PARAMS.forEach(p => url.searchParams.delete(p));
url.hash = '';
copyToClipboard(url.toString());
```

No network calls, no data collection, no build step. Read every line before you
install it — that's the point of a small script.

## Related / further reading

- [Save-Froms](https://save-froms.net) — free web downloader for public videos & audio (MP4 / MP3)
- [Download a video without a Chrome extension](https://save-froms.net/blog/video-downloader-no-chrome-extension-needed-guide)
- [SaveFrom "link is preparing" / 403 fixes](https://save-froms.net/blog/savefrom-not-working-link-preparing-403-fixes)

## Contributing

PRs welcome — especially new `@match` entries and tracking params for sites not
yet covered. Keep it dependency-free.

## License

[MIT](LICENSE) © asad537
