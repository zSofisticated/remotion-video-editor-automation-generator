// Reads data/quotes-sample.csv and renders one MP4 per row.
// Run with: npx tsx scripts/render-batch.ts
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

interface QuoteRow {
  category: string;
  quote: string;
}

const run = async () => {
  const csvPath = path.resolve('data/quotes-sample.csv');
  const rows: QuoteRow[] = parse(fs.readFileSync(csvPath), {
    columns: true,
    skip_empty_lines: true,
  });

  const bundleLocation = await bundle(path.resolve('src/index.ts'));

  for (const row of rows) {
    const composition = await selectComposition({
      bundleLocation,
      id: 'QuoteReel',
      inputProps: row,
    });

    const outputLocation = `out/${row.category.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.mp4`;

    await renderMedia({
      composition,
      bundleLocation,
      inputProps: row,
      codec: 'h264',
      outputLocation,
    });

    console.log(`Rendered: ${outputLocation}`);
  }
};

run();
