# Rags to Riches Cat Rescue website

Prototypes of the new website. Each version has its own folder.
They are plain web pages, with no backend and nothing to install.

- `index.html` lists the versions, with the idea behind each one. The pictures are in `previews`.
- `switcher.js` is the small bar at the top of every version. Add new versions to it.
- `version-1` is the first version. Open `version-1/index.html` to see it.
- `version-2` is the second version. Open `version-2/index.html` to see it.
- `version-3` is the third version. Open `version-3/index.html` to see it.
- `version-4` is the fourth version. Open `version-4/index.html` to see it.

The cats' ages, places and stories are made up, and the photos repeat.

## Changing version 1

| To change | Open |
| --- | --- |
| The cats | `version-1/js/cats.js` |
| Cat photos | `version-1/images/cats` |
| Homepage words | `version-1/index.html` |
| Colours and layout | `version-1/css/style.css` |

## Changing version 2

| To change | Open |
| --- | --- |
| The cats | `version-2/cats.js` |
| Cat photos | `version-2/img` |
| Words, colours and layout | `version-2/index.html` |

## Changing version 3

| To change | Open |
| --- | --- |
| The cats | `version-3/cats.js` |
| Cat photos | `version-3/img` |
| Words, colours and layout | `version-3/index.html` |

## Changing version 4

| To change | Open |
| --- | --- |
| The cats, or to add a cat | `version-4/cats.js` |
| What the cats say | `version-4/chat.js` |
| Cat photos | `version-4/img` |
| Words, colours and layout | `version-4/index.html` |

The chat is made from each cat's details, so a new cat does not need its own dialogue.

## Before a version becomes the real site

- Replace the made-up details with real ones, checked by the rescue.
- Remove the `switcher.js` line from each page.
- Remove the prototype line from the bottom of each page.
- Remove the `noindex` line from each page, so that Google can find the site.

## If a change does not show up

Browsers keep old copies of the style and script files. After changing one, raise the
number in `?v=5` in every `.html` file, so that visitors get the new copy.
