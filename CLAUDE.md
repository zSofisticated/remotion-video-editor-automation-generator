# zSofisticated — Code & Voice Alignment Profile

This file governs how Claude Code should write, edit, and extend this project. It is loaded automatically by Claude Code when working in this repository.

## Voice

- Write short, direct, declarative sentences.
- Never use inflated marketing language: no "revolutionize," "disrupt," "game-changer," "unlock," "elevate."
- Lead with concrete specifics — exact values, exact commands, exact component names — not abstractions.
- No exclamation marks. No conversational filler.

## Design constraints (non-negotiable)

- **Palette limit:** never more than 3 colors in a single composition.
- **Accent rule:** `BRAND_COLORS.champagneGold` is used exactly once per rendered asset — never as a background, never repeated.
- **Typography matrix:** `Cormorant Garamond` for display/headline text only. `Inter` for every label, caption, and metadata string. Never mix these roles.
- **Wordmark protection:** always render the brand name as lowercase `z` + uppercase `S` + lowercase remainder — `zSofisticated`. Never auto-capitalize or auto-correct this.

## What Claude should refuse to do in this repo

- Do not introduce a 4th brand color "just for this one asset."
- Do not change the composition's aspect ratio away from 1080×1920 without being asked — this is built for Reels/Shorts/TikTok, not landscape.
- Do not add stock-photo-style imagery. This system is typography and motion only.

## Working pattern

When asked to change a video's content, treat `category` and `quote` as the only two variables that should normally change. Structural changes (fonts, spacing, colors, layout) require explicit instruction.
