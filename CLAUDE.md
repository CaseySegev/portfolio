# CLAUDE.md — Instructions for Claude Code

## What this project is
A portfolio website for a stop motion animator, hosted free on GitHub Pages.
The site exists to get the animator hired. A client or studio should be able to
see the work within seconds and get in touch easily.

Before doing any work, read these two files:
- `SITE-BRIEF.md`: what the site should contain and how it should behave
- `CONTENT.md`: the actual text, links, and details to use

If something in CONTENT.md is still a placeholder (in [square brackets]),
use the placeholder text as-is and tell me which ones are still unfilled.

## Who you're working with
The owner is a beginner with web code and GitHub.
- Use plain language. If a technical term can't be avoided, explain it in one short sentence.
- Put the answer or result first, then briefly explain why it works.
- For anything done on GitHub's website, give numbered steps saying exactly what to click or type.
- Be friendly and patient. Don't assume knowledge that hasn't been mentioned.
- Only ask questions when you truly need missing information. Otherwise make a
  sensible choice, state it in one line, and carry on.
- Don't offer copywriting or design suggestions unless asked.

## Technical rules (always follow)
- Plain HTML, CSS, and a small amount of vanilla JavaScript only.
- No frameworks, libraries, build tools, site generators, package managers, or paid services.
- No video files in the repository. Videos are embedded from Vimeo or YouTube.
- Use CSS instead of JavaScript wherever possible.
- Design phone-first (start with small-screen styles, then add larger-screen
  styles with min-width media queries).
- Keep pages fast: compress images, no heavy effects, no web fonts unless asked
  (use a system font stack).
- All file paths must be relative (e.g. `css/style.css`, not `/css/style.css`),
  because GitHub Pages project sites live in a subfolder.

## Video embeds
- Never load a video player when the page first opens. Show a thumbnail image
  with a play button. Only when the visitor clicks it, swap in the Vimeo or YouTube
  iframe with autoplay. (This is called a "click-to-load" or "facade" embed and it
  keeps the page fast.)
- Embeds must keep a 16:9 shape and resize to fit any screen (use CSS `aspect-ratio`).
- The embed code must work for both Vimeo and YouTube, chosen by a
  `data-platform` attribute, so either can be used per video.
- Use YouTube's privacy-friendly domain `youtube-nocookie.com`.
- Thumbnails live in `images/thumbs/` and use `loading="lazy"` except the showreel's.

## File structure
```
/
├── index.html          (the whole site: one scrolling page)
├── css/style.css
├── js/main.js
├── images/
│   ├── thumbs/         (video thumbnails, ~1280×720, JPG or WebP, under 150 KB each)
│   ├── portrait.jpg    (for the About section)
│   └── share.jpg       (preview image for links shared on social media, 1200×630)
├── favicon.png
├── CLAUDE.md
├── SITE-BRIEF.md
└── CONTENT.md
```
Don't add new folders or files outside this structure without saying why.

## How to deliver changes
- When you change a file, show me what changed and why, in 1–3 sentences,
  plus how to check it worked.
- Never commit or push to GitHub without asking me first. When I say yes, use a
  short, clear commit message describing the change.
- After changes, remind me how to preview: open `index.html` in a browser, and
  check it on a phone-sized window too.

## Quality checks before saying a task is done
- Works on a 360px-wide phone screen and on a wide desktop screen.
- No horizontal scrolling on phones.
- All images have `alt` text. All buttons and links can be reached with the keyboard.
- Text has enough contrast against its background.
- No errors in the browser console.
