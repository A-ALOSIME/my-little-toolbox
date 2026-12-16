# My Little Toolbox

A bilingual, static directory of useful software. No build step or server is required; the site is suitable for GitHub Pages.

Open `index.html`, or serve the folder locally with `python -m http.server 8000`. Edit `data.js` to update the directory and `artcraft.js` for the ArtCraft collection. Download links lead to official product or download pages; availability, releases, and platform support can change.

The site uses locally installed Thmanyah Serif Text and Display fonts when available and falls back to system serif fonts. The font files are not distributed with the site.
7-Zip offers a graphical Windows application and official command-line versions for macOS and Linux.

The LibreWolf icon is from [dashboard-icons](https://github.com/homarr-labs/dashboard-icons/blob/main/svg/librewolf.svg), based on the [LibreWolf branding](https://gitlab.com/librewolf-community/branding/-/blob/master/icon/icon.svg), and is available under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

## Windows 11 guide

Open [windows.html](windows.html) directly or choose **Windows settings** in the header. The screenshots show Windows 11 24H2 in English. The paths and recommendations follow the selected site language. Recommendations vary by hardware and by who will use the PC.

### Edit a step

Open [windows-data.js](windows-data.js) and search for the step title or its URL fragment. For example, the entry for [Game Mode](windows.html#game) uses this format (shortened here).

```js
step('game', 85, 'Gaming › Game Mode', 'الألعاب › وضع الألعاب', 'Enable Game Mode', 'وضع الألعاب',
  'Leave **Game Mode on** for gaming.',
  'أبقِ **وضع الألعاب مفعّلًا** عند اللعب.'),
```

- The first value is the link fragment and image name. Replace `assets/windows/game.png` to change the image. Keep the ID stable so saved positions and direct links still work.
- The second value is the screenshot height at 672 pixels wide. If the replacement has different proportions, use `round(672 × height / width)`. This reserves space while images load. Crop to the controls and check for account names, addresses, file paths and device identifiers.
- Edit the paths, titles and descriptions in English and Arabic pairs. Wrap important actions in `**`. For a list of choices, use an array of strings for each language as in the background step.
- To add a step, duplicate a nearby entry, choose a unique lowercase ID and add its PNG. Arrange chapters and steps in reading order. The contents, totals and search update automatically. Refresh the page to check both languages.

[windows.js](windows.js) handles navigation, zoom, search and the reading bar. The last step is saved in the browser under `toolbox-windows-position`. [windows.css](windows.css) extends the shared site styles. No build step is needed.
