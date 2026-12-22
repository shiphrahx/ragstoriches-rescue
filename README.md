# Rags to Riches Cat Rescue website

Prototypes of the new website. Each version has its own folder.
They are plain web pages, with no backend and nothing to install.

- `index.html` lists the versions.
- `version-1` is the first version. Open `version-1/index.html` to see it.

The cats' ages, places and stories are made up, and the photos repeat.

## Changing version 1

| To change | Open |
| --- | --- |
| The cats | `version-1/js/cats.js` |
| Cat photos | `version-1/images/cats` |
| Homepage words | `version-1/index.html` |
| Colours and layout | `version-1/css/style.css` |

## Before a version becomes the real site

- Replace the made-up details with real ones, checked by the rescue.
- Remove the prototype line from the bottom of each page.
- Remove the `noindex` line from each page, so that Google can find the site.

## If a change does not show up

Browsers keep old copies of the style and script files. After changing one, raise the
number in `?v=3` in every `.html` file, so that visitors get the new copy.
