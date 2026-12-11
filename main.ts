// Sauvage at Home: one DIY recipe. Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader's /output). No network, no clock, no randomness: the same text every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Sauvage at Home - inspired-by blend, 30ml EDT at 15%.

Concentrate 4.5ml (pipette into a vial, base>heart>top):
Base: ambroxan 10% 1.20ml; vanilla absolute 10% 0.25ml; Atlas cedarwood 0.25ml; vetiver 0.10ml.
Heart: lavender 0.80ml; geranium 0.15ml; Sichuan pepper 0.15ml; elemi 0.10ml; star anise 0.05ml.
Top: Calabrian bergamot FCF 1.35ml; black pepper 0.10ml.

Balance: bergamot (30%) opens bright; lavender carries the heart, spiced by Sichuan pepper and a whisper of star anise; ambroxan, the largest base note, gives the mineral-amber drydown, vanilla only rounding it.

Method: swirl, cap, macerate 7 days in the dark, shake daily. Add 25.5ml 96% perfumer alcohol (4.5+25.5=30ml at 15%), rest 14 more days, chill 24h, filter if cloudy, bottle.

Safety: patch-test the inner elbow, wait 24h. FCF bergamot avoids phototoxicity; keep sprayed skin out of strong sun 12h. Alcohol is flammable: no flames nearby, ventilate, wear gloves. Store cool and dark, away from heat and children; label it.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
