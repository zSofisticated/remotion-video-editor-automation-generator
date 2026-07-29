# Sample Input

This is a representative example — a GTM/marketing-education style quote, illustrating the kind of prop set the system takes. It is not pulled from any specific existing script; it demonstrates the input shape only.

```json
{
  "category": "GTM PRINCIPLE",
  "quote": "Systems compound. Hustle doesn't."
}
```

## How this gets used

This object is passed as `inputProps` to `QuoteComposition` — either:

**One-off, via CLI:**
```bash
npx remotion render QuoteReel out/gtm-principle.mp4 --props='{"category":"GTM PRINCIPLE","quote":"Systems compound. Hustle doesn'\''t."}'
```

**Or as one row in a batch CSV** (see `data/quotes-sample.csv`), rendered automatically by `scripts/render-batch.ts`.

## Constraints applied automatically

Because `CLAUDE.md` and `branding.ts` are loaded for every render:
- `category` renders in `Inter`, uppercase, in the single permitted accent color (champagne gold).
- `quote` renders in `Cormorant Garamond`, large, centered, white.
- The wordmark always appears with correct `z`/`S` casing in the footer.

No manual re-styling is needed per video — the input is just the two variables.
