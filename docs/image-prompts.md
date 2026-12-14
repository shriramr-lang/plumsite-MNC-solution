# Images to generate for the MNC solution page

Generate each in Midjourney with the existing Plum illustrations as the style reference (--sref). Export as .webp, save into public/img/ with the file name given, and set `ready: true` for that image in IMAGES in src/lib/content.ts. Then run npm run build and npm run check.

## Status (2026-12-14)

| Image | Status | How |
| --- | --- | --- |
| broker-late-call.webp | Done, on the page | Higgsfield, job `4cec56a8-eb4f-4d79-9301-9e601669d59d` |
| switching-handover.webp | Done, on the page | Higgsfield, job `f16c15e1-aa7e-41ca-a157-5cea13727c07` |
| hq-morning.webp | Done, on the page. The earlier stand-in (`hq-stand-in.webp`) is no longer used | Generated 2026-12-14 from the scene below, with the existing page illustrations as style references. Original: `Website/image-originals/hq-morning.jpg`. Page file: 1200×900 WebP |

How the two finished images were made, so the third can match:

- Tool: Higgsfield (`generate_image_batch`, model `auto`, which ran as GPT Image 2), 4:5, quality high, 2k. Midjourney is not connected to Claude, so `--sref` was replaced by four existing page illustrations passed as image references: `hero-team-handshake-1200.webp`, `claims-discharge-1600.webp`, `hubs-city-800.webp` and `cta-office-400.webp`.
- Prompts: each scene below, rewritten as plain sentences after this opening line: "Paint a new scene in exactly the style of the reference illustrations: the same painterly digital illustration, visible brush texture, simplified shapes and violet, lavender, magenta, coral, peach and pink palette. Do not copy the scenes or people from the references."
- Lighting: the shared style line says "warm late-afternoon light", which contradicts a late-night call and a morning office. The late-night image used "Night lighting: cool violet and magenta shadows, warm coral glow from the laptop and a coral rim light from the side". The HQ prompt asks for "soft morning daylight". The palette is unchanged.
- The late-night image is the second of two framings ("seen slightly from the side so the window and city lights fill the upper half"). The handover image is the first of two. The other variants were not generated (same daily limit).
- Full-size originals (1792x2240 PNG) are in `Website/image-originals/`. The app copies are 1000x1250 WebP at quality 82, made with sharp.
- Checked: style matches the existing illustrations, no readable text or logos, hands and faces look right.

## broker-late-call.webp (4:5)

Alt text: Illustration of an India HR lead on a late-night video call at her desk.

```
An Indian HR lead in her thirties on a late-night video call at her desk, laptop glow on her face, a dark Bengaluru window with city lights behind her, a cup of tea beside the laptop, tired but composed, painterly digital illustration, visible brush texture, warm late-afternoon light, violet lavender and magenta shadows, coral peach and pink highlights, a little teal in clothing, coral rim light from the side, background dissolving into soft violet, unposed natural expressions, no text, no logos, no readable screens --ar 4:5 --sref [existing Plum illustrations] --style raw
```

## hq-morning.webp (4:3)

Alt text: Illustration of a benefits lead at head office reviewing the India plan on a laptop in the morning.

```
A benefits lead in a bright European office in the morning, reading a laptop whose screen is turned away from the viewer, a coffee cup and a notebook on the desk, calm and unhurried, tall window with soft daylight, painterly digital illustration, visible brush texture, warm late-afternoon light, violet lavender and magenta shadows, coral peach and pink highlights, a little teal in clothing, coral rim light from the side, background dissolving into soft violet, unposed natural expressions, no text, no logos, no readable screens --ar 4:3 --sref [existing Plum illustrations] --style raw
```

## switching-handover.webp (4:5)

Alt text: Illustration of a broker handover meeting in an Indian office, with the HR lead taking notes.

```
Two professionals handing a folder across a wooden desk in a sunlit Indian office, an HR lead seated beside them taking notes, plants and a window in the background, a relaxed working moment, painterly digital illustration, visible brush texture, warm late-afternoon light, violet lavender and magenta shadows, coral peach and pink highlights, a little teal in clothing, coral rim light from the side, background dissolving into soft violet, unposed natural expressions, no text, no logos, no readable screens --ar 4:5 --sref [existing Plum illustrations] --style raw
```

