# Site brief

## Overview
One scrolling page (`index.html`) with four sections in this order:
Home → Work → About → Contact. A small header at the top links to each section.

The visitor is a busy client, studio, or producer, often on a phone. They will
judge the work in the first few seconds. Everything should help them
(1) see the work fast and (2) get in touch easily.

## Header
- Animator's name on the left (links to top of page).
- Links on the right: Work, About, Contact. These jump to each section.
- Stays fixed at the top while scrolling ("sticky"), and stays small on phones.
- Smooth scrolling between sections using CSS (`scroll-behavior: smooth`).
  Respect visitors who prefer reduced motion (`prefers-reduced-motion`).

## 1. Home (showreel)
- Name and a one-line description (from CONTENT.md).
- The showreel embed, large, near the top. It should be visible without scrolling on most phones.
- One clear button below: "Get in touch", which jumps to Contact.
- If no showreel link exists yet, show a plain placeholder box with "Showreel coming soon".

## 2. Work (project gallery)
- A grid of project cards. 1 column on phones, 2 on tablets, 3 on wide screens.
- Must look good with any number of projects (1 to 12+).
- Each card: thumbnail with play button (click-to-load video), project title,
  one short line (client / role / year, from CONTENT.md).
- The video plays inside the card when clicked. No pop-ups or separate pages.

## 3. About
- Portrait photo and a short bio (from CONTENT.md).
- Optional short list of clients or skills, only if filled in CONTENT.md.
- Stacked on phones (photo above text), side by side on wider screens.

## 4. Contact
- A short line inviting people to get in touch (from CONTENT.md).
- The email address shown as a large, easy-to-tap link (`mailto:`).
- A small "Copy email" button next to it (some visitors don't have a mail app set
  up). Show "Copied!" briefly after clicking. This is the only JavaScript besides video embeds.
- Optional location/availability line, if filled in.

## Footer
- Copyright line with the animator's name and the current year.

## Behind the scenes
- Page title and description meta tags from CONTENT.md (for search engines).
- Open Graph tags, which control the preview image and text when the link is
  shared on social media or in messages. Use `images/share.jpg`.
- Favicon (the small icon in the browser tab).
- Colours: a simple neutral palette that lets the animation stand out. Define
  colours as CSS variables at the top of `style.css` so they're easy to change later.

## Targets
- Total page weight on first load under 1 MB (videos excluded, since they load on click).
- Loads and is usable within ~2 seconds on a phone.
