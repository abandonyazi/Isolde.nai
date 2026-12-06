# Isolde NAI

A lightweight mobile-first NovelAI image workbench.

## Features

- Prompt presets and negative prompts, including one-click migration from 智绘姬 / st-chatu8 inside SillyTavern
- Local character anchors with `[character name]` placeholder expansion
- Quality-tag positioning and protected `TEXT:` blocks
- NovelAI-style Prompt Randomizer (`||A|B|C||`), Actual Prompt preview, and reusable Prompt Chunks with nested `!macro:Name!`
- One-click model-aware NovelAI Standard / Light quality-tag presets while keeping custom quality tags editable
- NovelAI Undesired Content presets and V5 transparent-background helper, both opt-in and compatible with custom prompt fields
- Dataset mode helpers (`fur dataset` / `background dataset`), V5 Complexity controls, Medium-effort UI constraints, and `TEXT:` length/no-text safeguards
- Seed regeneration and multiple canvas presets
- Local gallery stored in the browser
- Original-image and watermarked-image export
- NovelAI and OpenAI-compatible endpoint modes
- PWA support

## Local data

Settings, character anchors, prompt presets, API tokens, and gallery data are stored in the user's own browser. They are not bundled into this repository.

## Hosting

This repository is a static web app hosted on GitHub Pages. Direct NovelAI access is proxied through the included Cloudflare Worker at `cloudflare-worker/`.

No API token is included in the source code.


## Cloudflare Worker

The public GitHub Pages build uses a small Cloudflare Worker as its NovelAI CORS proxy. The bundled proxy also accepts common local/LAN/Tailscale SillyTavern origins; remote custom-domain SillyTavern deployments should use their own proxy or custom endpoint.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/abandonyazi/Isolde.nai/tree/main/cloudflare-worker)

Worker source lives in `cloudflare-worker/`.


## SillyTavern version

The same repository can also be installed directly as a SillyTavern third-party extension.

1. Open **Extensions → Install Extension** in SillyTavern.
2. Paste: `https://github.com/abandonyazi/Isolde.nai`
3. Reload SillyTavern after installation.

The extension adds a small floating Isolde.nai orb beside the chat. Tap it to choose:

- **Smart**: check each new character reply and place an inline candidate only when the current scene is worth drawing.
- **Fixed**: use the same human-triggered candidate flow, but fill the configured candidate quota by the end of each round cycle.
- **Rounds / images**: for example, 5 rounds + 2 images means up to 2 candidate points may appear during that 5-reply cycle. The user still decides whether to tap **生成**.
- **Image size**: Smart mode lets the user choose NovelAI's Small / Normal / Large / Wallpaper tier, then the director chooses portrait / square / landscape for each scene. Wallpaper supports portrait or landscape only. Fixed mode exposes all 11 concrete NovelAI presets directly.
- **Full workbench**: opens the complete Isolde.nai web workbench inside SillyTavern, including presets, character anchors, Reference, Vibe, seeds, gallery, watermark export, download metadata settings, and connection settings.

Automatic scene selection is immersive but human-triggered: the director checks each new character reply and, when a scene is worth illustrating, immediately inserts a small inline candidate card into the relevant paragraph of that same reply. NovelAI is called only when the user taps **生成**. The round count is only a quota window for how many candidate image points may appear.

For scene planning, the extension can read recent chat context, the current/recent character cards, the user's persona, activated World Info, and the local Isolde.nai character-anchor library. When a named principal or recurring character has no saved anchor, the director separates stable appearance from scene-only tags and automatically adds that appearance to the local character library. One-off, unnamed, background, and generic-role NPCs remain temporary.

Generated images are attached to the SillyTavern message that triggered them and saved through SillyTavern's image storage. NovelAI 4.5/V5 scenes use native per-character prompts so multi-character appearance tags stay separated.

The hosted web app remains available independently; installing the extension does not replace it.


### SillyTavern image controls

Images created by the extension keep their scene prompt and seed in message media metadata.

- **重Roll** regenerates only that image with a new seed.
- **同seed** regenerates only that image with its saved seed.
- Other images in the same message stay untouched.

The web workbench also supports portable configuration export/import for presets, anchors, settings, Reference, Vibe presets, and watermark assets. Tokens and gallery images are intentionally excluded.


### Paragraph-aware placement

The SillyTavern extension can place each generated image directly after the paragraph whose scene it illustrates. The director stores both a paragraph number and a short text anchor so images return to the same narrative position after chat rerenders.

Each Isolde.nai chat image provides **重Roll**, **同seed**, **下载**, **水印版**, and **删除** controls. Rerolls keep the original image and add another variant at the same scene position. **下载** follows the web workbench download setting for keeping or removing NovelAI metadata, while **水印版** uses the watermark configured in the full workbench. On iOS, downloads prefer the native file share flow so PNG files do not open in Safari's preview page.
