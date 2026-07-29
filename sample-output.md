# Sample Output

Rendering the input from `sample-input.md` produces a 5-second, 1080×1920 MP4 (150 frames at 30fps) with this structure:

**Frame 0–30 (intro):** the quote fades in from 0 → 100% opacity while scaling from 95% → 100% size — a slow, deliberate entrance rather than a snap-in.

**Static layout for the remainder of the clip:**

```
┌─────────────────────────┐
│                         │
│     GTM PRINCIPLE       │  ← Inter, champagne gold, uppercase, tracked out
│                         │
│                         │
│   "Systems compound.    │  ← Cormorant Garamond, white, centered
│    Hustle doesn't."     │
│                         │
│                         │
│      zSofisticated      │  ← Wordmark, lowercase z / uppercase S
│                         │
└─────────────────────────┘
   1080 × 1920 · midnight background
```

## Generating the actual video file

This environment can't render video (no headless browser access here), so this file is a written description rather than an attached MP4. To generate the real file yourself, once the repo is on your machine:

```bash
npm install
npx remotion render QuoteReel out/sample-output.mp4 --props='{"category":"GTM PRINCIPLE","quote":"Systems compound. Hustle does not."}'
```

The output lands in `out/sample-output.mp4`. Once you have it, you can upload it directly to this repo (GitHub renders MP4 previews inline) so visitors see the real result instead of this description.
