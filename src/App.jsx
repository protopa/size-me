import { useState, useRef } from "react";

import imgWarehouse from "./warehouse lot 1001XX.jpg";
import imgOni622 from "./Oni 622ZR.webp";
import imgOni902 from "./Oni 902ZR.webp";
import imgIH634 from "./IH-634S.webp";
import imgIH888 from "./IH-888S.webp";
import imgMomotaro0605 from "./Momotaro 0605-SP.webp";
import imgMomotaro0405 from "./momotaro 0405-V.jpg";
import imgSugarcane from "./Sugarcane SC41947.jpg";
import imgFlatHead from "./The Flat Head FN-3005.jfif";
import imgPBJ from "./Pure Blue Japan XX-019.webp";
import imgSamurai from "./Samurai S710XX.jpg";
import imgTCB from "./TCB 50s.jpg";
import imgSDA from "./studio d'artisan SD-107.webp";
import imgFullcount from "./fullcount 1101.webp";
import imgKapital from "./Kapital century denim cisco.webp";
import imgBuzzRicksons from "./Buzz Rickson BR43041.webp";
import imgBoncoura from "./Boncoura 66.jpg";

const IMG = {
  "Warehouse-Lot 1001XX": imgWarehouse,
  "Oni Denim-622ZR": imgOni622,
  "Oni Denim-902ZR": imgOni902,
  "Iron Heart-IH-634S": imgIH634,
  "Iron Heart-IH-888S": imgIH888,
  "Momotaro-0605-SP": imgMomotaro0605,
  "Momotaro-0405-V": imgMomotaro0405,
  "Sugar Cane-SC41947": imgSugarcane,
  "The Flat Head-FN-3005": imgFlatHead,
  "Pure Blue Japan-XX-019": imgPBJ,
  "Samurai Jeans-S710XX": imgSamurai,
  "TCB Jeans-50's": imgTCB,
  "Studio D'Artisan-SD-107": imgSDA,
  "Fullcount-1101": imgFullcount,
  "Kapital-Century Cisco": imgKapital,
  "Buzz Rickson's-BR43041": imgBuzzRicksons,
  "Boncoura-66": imgBoncoura,
};

// riseType: "high" = natural waist (rise 12"+), "mid" = waist (rise 10.5-12"), "low" = hip (rise <10.5")
const DENIM_DB = [
  { brand:"Warehouse", model:"Lot 1001XX", subtitle:"1947 Model", weight:"13.5oz", fit:"Regular Straight", treatment:"Unsanforized", riseType:"mid", cotton:"Memphis & Texas blend (Banner Denim)", loom:"Toyoda G3 shuttle loom", price:"$285–$340", country:"Japan (Osaka)", details:"Flagship model. Reproduces 1947 Levi's 501 with fanatical accuracy. Banner Denim is Warehouse's proprietary fabric. Rope-dyed indigo.", bodyType:"Classic build. Straight leg flatters average-to-athletic frames. High rise suits longer torsos.", shrinkage:{waist:1.75,inseam:2.75,thigh:0.5,rise:0.5}, waistStretch:1.25, sizes:[{tag:29,waist:29,rise:11,thigh:10.85,knee:8.25,inseam:31.5,hem:7.5},{tag:30,waist:29.5,rise:11.25,thigh:11.25,knee:8.4,inseam:31.5,hem:7.75},{tag:31,waist:30.75,rise:11.5,thigh:11.6,knee:8.55,inseam:31.75,hem:7.85},{tag:32,waist:32,rise:11.75,thigh:12,knee:8.75,inseam:32,hem:8},{tag:33,waist:33,rise:11.85,thigh:12.25,knee:9,inseam:32,hem:8.25},{tag:34,waist:34,rise:12,thigh:12.5,knee:9.25,inseam:32,hem:8.5},{tag:36,waist:36,rise:12.5,thigh:13,knee:9.5,inseam:32,hem:8.75}] },
  { brand:"Oni Denim", model:"622ZR", subtitle:"Secret Denim", weight:"20oz", fit:"Relaxed Tapered", treatment:"One-Wash", riseType:"low", cotton:"Proprietary blend", loom:"Vintage shuttle loom, low-tension weave", price:"$225–$295", country:"Japan (Kojima)", details:"Oni's legendary Secret Denim. Extremely loose weave creates soft, hairy, slubby fabric at 20oz that feels like 14oz.", bodyType:"Athletic/muscular builds. Relaxed top block with aggressive taper flatters large thighs.", shrinkage:{waist:1,inseam:2.25,thigh:0.75,rise:0.5}, waistStretch:1.75, sizes:[{tag:28,waist:28.5,rise:9.75,thigh:11,knee:7.75,inseam:34,hem:6.5},{tag:29,waist:29.5,rise:10,thigh:11.25,knee:8,inseam:34,hem:6.75},{tag:30,waist:30.5,rise:10.25,thigh:11.5,knee:8.25,inseam:34,hem:7},{tag:31,waist:31.5,rise:10.5,thigh:11.75,knee:8.5,inseam:34,hem:7},{tag:32,waist:32.5,rise:10.75,thigh:12,knee:8.75,inseam:34,hem:7.25},{tag:33,waist:33.5,rise:10.85,thigh:12.25,knee:9,inseam:34,hem:7.25},{tag:34,waist:34.5,rise:11,thigh:12.5,knee:9.25,inseam:34,hem:7.5},{tag:36,waist:36.5,rise:11.25,thigh:13,knee:9.5,inseam:34,hem:7.75}] },
  { brand:"Oni Denim", model:"902ZR", subtitle:"Secret Kabuki", weight:"20oz", fit:"High Tapered", treatment:"One-Wash", riseType:"mid", cotton:"Proprietary blend", loom:"Vintage shuttle loom, low-tension weave", price:"$250–$310", country:"Japan (Kojima)", details:"High-rise version of the Secret Denim platform. ~1 inch more front rise than 622ZR. Same legendary soft, slubby hand feel.", bodyType:"Longer torso or bigger waist. High rise sits at natural waist — visually lengthens shorter legs.", shrinkage:{waist:1,inseam:2.25,thigh:0.75,rise:0.5}, waistStretch:1.75, sizes:[{tag:29,waist:30,rise:11.25,thigh:11.5,knee:8.25,inseam:34,hem:7},{tag:30,waist:31,rise:11.5,thigh:11.75,knee:8.5,inseam:34,hem:7.25},{tag:31,waist:32,rise:11.75,thigh:12,knee:8.75,inseam:34,hem:7.25},{tag:32,waist:33,rise:12,thigh:12.25,knee:9,inseam:34,hem:7.5},{tag:33,waist:34,rise:12.15,thigh:12.5,knee:9.25,inseam:34,hem:7.5},{tag:34,waist:35,rise:12.25,thigh:12.75,knee:9.5,inseam:34,hem:7.75},{tag:36,waist:37,rise:12.75,thigh:13.25,knee:9.75,inseam:34,hem:8}] },
  { brand:"Iron Heart", model:"IH-634S", subtitle:"21oz Flagship", weight:"21oz", fit:"Straight", treatment:"Sanforized + OW", riseType:"low", cotton:"Proprietary (double-twisted weft)", loom:"Shuttle loom", price:"$360–$395", country:"Japan", details:"Iron Heart's flagship. 21oz double-indigo selvedge with double-twisted weft — feels soft despite extreme weight. Bombproof construction.", bodyType:"All builds. Straight leg is universally flattering. Runs large — size down.", shrinkage:{waist:0.2,inseam:0.5,thigh:0.1,rise:0.1}, waistStretch:1.5, sizes:[{tag:28,waist:29.5,rise:10,thigh:11.25,knee:8.5,inseam:36,hem:8.25},{tag:30,waist:31.5,rise:10.5,thigh:11.75,knee:8.75,inseam:36,hem:8.5},{tag:31,waist:32.5,rise:10.75,thigh:12,knee:9,inseam:36,hem:8.75},{tag:32,waist:33.5,rise:11,thigh:12.25,knee:9.25,inseam:36,hem:8.75},{tag:33,waist:34.5,rise:11.25,thigh:12.5,knee:9.5,inseam:36,hem:9},{tag:34,waist:35.5,rise:11.5,thigh:12.75,knee:9.75,inseam:36,hem:9},{tag:36,waist:37.5,rise:12,thigh:13.5,knee:10.25,inseam:36,hem:9.5},{tag:38,waist:39.5,rise:12.5,thigh:14,knee:10.75,inseam:36,hem:9.75}] },
  { brand:"Iron Heart", model:"IH-888S", subtitle:"21oz Tapered", weight:"21oz", fit:"High-Rise Tapered", treatment:"Sanforized + OW", riseType:"mid", cotton:"Proprietary (double-twisted weft)", loom:"Shuttle loom", price:"$360–$395", country:"Japan", details:"Most popular current Iron Heart model. Same 21oz fabric as 634S but with higher rise and tapered leg.", bodyType:"Athletic builds wanting a modern taper. High rise accommodates bigger waists.", shrinkage:{waist:0.2,inseam:0.5,thigh:0.1,rise:0.1}, waistStretch:1.25, sizes:[{tag:29,waist:30,rise:11,thigh:11.75,knee:8.25,inseam:36,hem:7},{tag:30,waist:31,rise:11.25,thigh:12,knee:8.5,inseam:36,hem:7.25},{tag:31,waist:32,rise:11.5,thigh:12.25,knee:8.75,inseam:36,hem:7.5},{tag:32,waist:33,rise:11.75,thigh:12.5,knee:9,inseam:36,hem:7.5},{tag:33,waist:34,rise:12,thigh:12.75,knee:9.25,inseam:36,hem:7.75},{tag:34,waist:35,rise:12.25,thigh:13,knee:9.5,inseam:36,hem:8},{tag:36,waist:37,rise:12.5,thigh:13.5,knee:10,inseam:36,hem:8.25}] },
  { brand:"Momotaro", model:"0605-SP", subtitle:"Going to Battle", weight:"15.7oz", fit:"Natural Tapered", treatment:"Sanforized", riseType:"mid", cotton:"Zimbabwe cotton", loom:"Shuttle loom (Okayama)", price:"$295–$350", country:"Japan (Kojima, Okayama)", details:"Momotaro's most versatile cut. Iconic pink selvedge ID. Zimbabwe cotton gives a dense, tight weave. Sanforized.", bodyType:"Versatile. Natural taper suits most builds. Tight weave means minimal stretch.", shrinkage:{waist:0.25,inseam:0.75,thigh:0.1,rise:0.1}, waistStretch:0.75, sizes:[{tag:28,waist:28,rise:10.25,thigh:11.75,knee:7.75,inseam:34.75,hem:6.75},{tag:30,waist:30,rise:10.63,thigh:12.38,knee:8.25,inseam:34.75,hem:7},{tag:32,waist:32,rise:11.38,thigh:13,knee:8.69,inseam:34.75,hem:7.5},{tag:33,waist:33,rise:11.5,thigh:13.25,knee:9,inseam:34.5,hem:7.75},{tag:34,waist:34,rise:11.5,thigh:13.75,knee:9.25,inseam:34.5,hem:8.13},{tag:36,waist:36,rise:12,thigh:14,knee:9.5,inseam:35.13,hem:8.25}] },
  { brand:"Momotaro", model:"0405-V", subtitle:"High Tapered", weight:"15.7oz", fit:"High Tapered", treatment:"Sanforized (OW)", riseType:"mid", cotton:"Zimbabwe cotton", loom:"Shuttle loom (Okayama)", price:"$280–$340", country:"Japan (Kojima, Okayama)", details:"Slimmer than 0605-SP with more room in the top block. One-washed. The modern denimhead's everyday jean.", bodyType:"Slim-to-athletic builds. Not ideal for very muscular thighs.", shrinkage:{waist:0.25,inseam:0.75,thigh:0.1,rise:0.1}, waistStretch:0.75, sizes:[{tag:29,waist:29.5,rise:10.75,thigh:11.25,knee:7.75,inseam:33.5,hem:6.5},{tag:30,waist:30.5,rise:11,thigh:11.5,knee:8,inseam:33.5,hem:6.75},{tag:32,waist:32.5,rise:11.5,thigh:12,knee:8.5,inseam:33.5,hem:7.25},{tag:34,waist:34.5,rise:12,thigh:12.5,knee:9,inseam:33.5,hem:7.5},{tag:36,waist:36.5,rise:12.5,thigh:13,knee:9.5,inseam:34,hem:8}] },
  { brand:"Sugar Cane", model:"SC41947", subtitle:"1947 Model", weight:"14.25oz", fit:"Regular Straight", treatment:"One-Wash", riseType:"high", cotton:"Proprietary period-accurate blend", loom:"Vintage shuttle loom", price:"$260–$310", country:"Japan (Toyo Enterprise)", details:"WWII-era reproduction with period-accurate detailing. Very high back rise — true workwear proportions.", bodyType:"Average-to-stocky builds. Very high rise sits at natural waist. Wide leg flatters larger frames.", shrinkage:{waist:0.25,inseam:0.5,thigh:0.15,rise:0.1}, waistStretch:1, sizes:[{tag:28,waist:28,rise:10.5,thigh:11.25,knee:8.5,inseam:31.75,hem:8},{tag:30,waist:29.5,rise:10.75,thigh:11.75,knee:8.75,inseam:33.5,hem:8.5},{tag:32,waist:31,rise:11.5,thigh:13,knee:9.5,inseam:33.75,hem:9.25},{tag:34,waist:33,rise:12.5,thigh:13,knee:10,inseam:34.25,hem:9.5},{tag:36,waist:34.5,rise:13,thigh:13.75,knee:10.25,inseam:34.25,hem:9.75}] },
  { brand:"The Flat Head", model:"FN-3005", subtitle:"Pioneer Denim", weight:"14.5oz", fit:"Regular Straight", treatment:"Unsanforized", riseType:"low", cotton:"Zimbabwe/US blend", loom:"Shuttle loom", price:"$320–$380", country:"Japan", details:"Rope-dyed 24 times in natural indigo — fastest vertical fading in denim. Up to 3 inches inseam shrinkage.", bodyType:"Average build. Size up — runs small and shrinks heavily in length.", shrinkage:{waist:2,inseam:2.7,thigh:0.25,rise:0.75}, waistStretch:1, sizes:[{tag:30,waist:31.5,rise:10.5,thigh:11.5,knee:8.5,inseam:35,hem:8},{tag:32,waist:33.5,rise:11,thigh:12,knee:9,inseam:35,hem:8.25},{tag:34,waist:35.5,rise:11.5,thigh:12.5,knee:9.25,inseam:35,hem:8.5},{tag:36,waist:37.5,rise:12,thigh:13,knee:9.75,inseam:35,hem:9}] },
  { brand:"Pure Blue Japan", model:"XX-019", subtitle:"Relaxed Tapered", weight:"14oz", fit:"Relaxed Tapered", treatment:"One-Wash", riseType:"low", cotton:"Proprietary (low-tension weave)", loom:"Vintage shuttle loom (Ibara)", price:"$300–$370", country:"Japan (Ibara, Okayama)", details:"PBJ's most popular modern cut. Low-tension weave creates uniquely slubby, hairy texture. Runs notoriously small.", bodyType:"Athletic/muscular thighs. Relaxed top block + taper is the best for bigger legs. Size up 1–2.", shrinkage:{waist:0.25,inseam:0.5,thigh:0.15,rise:0.1}, waistStretch:0.75, sizes:[{tag:28,waist:27,rise:9,thigh:10.25,knee:6.75,inseam:34,hem:6.1},{tag:30,waist:29,rise:9.5,thigh:10.75,knee:7.25,inseam:34,hem:6.2},{tag:32,waist:31,rise:10,thigh:11.25,knee:7.75,inseam:34,hem:6.75},{tag:33,waist:32,rise:10.25,thigh:11.5,knee:8,inseam:34,hem:7},{tag:34,waist:33,rise:10.5,thigh:11.75,knee:8.25,inseam:34,hem:7.25},{tag:36,waist:35,rise:11,thigh:12.25,knee:8.75,inseam:34,hem:7.5}] },
  { brand:"Samurai Jeans", model:"S710XX", subtitle:"Slim Straight", weight:"19oz", fit:"Slim Straight", treatment:"One-Wash", riseType:"low", cotton:"Texas cotton (Kiwami)", loom:"Vintage shuttle loom", price:"$300–$360", country:"Japan (Osaka)", details:"Dense, firm 19oz 'Kiwami' denim — fastest, most dramatic high-contrast fades. Tight button holes during break-in.", bodyType:"Slim-to-average builds. Not ideal for muscular thighs — very stiff initially.", shrinkage:{waist:0.5,inseam:0.75,thigh:0.25,rise:0.15}, waistStretch:1, sizes:[{tag:29,waist:29,rise:10,thigh:10.75,knee:8,inseam:34,hem:7.5},{tag:30,waist:30,rise:10.25,thigh:11,knee:8.25,inseam:34,hem:7.5},{tag:32,waist:32,rise:10.75,thigh:11.5,knee:8.75,inseam:34,hem:7.75},{tag:34,waist:34,rise:11.25,thigh:12,knee:9,inseam:34,hem:8},{tag:36,waist:36,rise:11.75,thigh:12.5,knee:9.5,inseam:34,hem:8.25}] },
  { brand:"TCB Jeans", model:"50's", subtitle:"1950s 501 Repro", weight:"13.5oz", fit:"Regular Straight", treatment:"One-Wash", riseType:"high", cotton:"Zimbabwe cotton", loom:"Vintage shuttle loom (Kojima)", price:"$195–$230", country:"Japan (Kojima, Okayama)", details:"Best value in Japanese selvedge. Meticulous 1950s 501 reproduction at ~30% less. Authentic leg twist. 36\" inseam.", bodyType:"Average-to-stocky builds. Generous 36\" inseam accommodates tall wearers.", shrinkage:{waist:0.25,inseam:0.5,thigh:0.1,rise:0.1}, waistStretch:0.75, sizes:[{tag:30,waist:29,rise:11,thigh:12,knee:9.5,inseam:36,hem:8.75},{tag:32,waist:30.5,rise:11.13,thigh:12.38,knee:9.75,inseam:36,hem:9},{tag:33,waist:31,rise:11.25,thigh:12.5,knee:9.75,inseam:36,hem:9},{tag:34,waist:32,rise:11.5,thigh:12.75,knee:9.75,inseam:36,hem:9},{tag:36,waist:33.25,rise:11.5,thigh:13.38,knee:10.25,inseam:36,hem:9.5},{tag:38,waist:35,rise:11.75,thigh:14,knee:11,inseam:36,hem:10}] },
  { brand:"Studio D'Artisan", model:"SD-107", subtitle:"Slim Tapered", weight:"15oz", fit:"Slim Tapered", treatment:"One-Wash", riseType:"low", cotton:"Proprietary (low-tension weave)", loom:"Vintage shuttle loom", price:"$270–$330", country:"Japan (Osaka)", details:"One of the Osaka 5 originals (est. 1979). Low-tension slubby weave. Pig logo patch. Quick fading.", bodyType:"Slim-to-average builds. Slack weave stretches 1–1.5\" more than expected.", shrinkage:{waist:0.5,inseam:0.75,thigh:0.25,rise:0.15}, waistStretch:1.25, sizes:[{tag:29,waist:29.5,rise:10,thigh:10.75,knee:8,inseam:34,hem:7.5},{tag:30,waist:30.5,rise:10.25,thigh:11,knee:8.25,inseam:34,hem:7.5},{tag:32,waist:32.5,rise:10.5,thigh:11.6,knee:8.5,inseam:34.4,hem:7.9},{tag:34,waist:34.5,rise:11,thigh:12,knee:9,inseam:34.4,hem:8.15},{tag:36,waist:36.5,rise:11.5,thigh:12.5,knee:9.5,inseam:34.4,hem:8.5}] },
  { brand:"Fullcount", model:"1101", subtitle:"Zimbabwe Cotton", weight:"13.7oz", fit:"Regular Straight", treatment:"One-Wash", riseType:"mid", cotton:"100% Zimbabwe cotton", loom:"Vintage shuttle loom", price:"$280–$340", country:"Japan (Osaka)", details:"Osaka 5 member. Pioneered Zimbabwe cotton — softest hand feel in the category. Short inseams.", bodyType:"Average builds. WARNING: very short inseams (31.25\") — not ideal over 6' / 183cm.", shrinkage:{waist:0.5,inseam:0.5,thigh:0.25,rise:0.15}, waistStretch:1.5, sizes:[{tag:29,waist:29,rise:10.75,thigh:11.75,knee:8.5,inseam:31.25,hem:7.75},{tag:31,waist:31,rise:11.25,thigh:12.25,knee:9,inseam:31.25,hem:8.25},{tag:33,waist:33,rise:11.75,thigh:12.75,knee:9.5,inseam:33,hem:9},{tag:36,waist:35.5,rise:12,thigh:13.5,knee:10,inseam:33,hem:9.25}] },
  { brand:"Kapital", model:"Century Cisco", subtitle:"Monkey Cisco", weight:"14oz", fit:"Regular Straight", treatment:"Sanforized", riseType:"low", cotton:"Proprietary multi-layer Century Denim", loom:"Custom process", price:"$350–$450", country:"Japan", details:"Multiple layers of thin indigo fabric stitched together — one-of-a-kind patching as it wears through. Very high indigo bleed.", bodyType:"Fashion-forward. Size up 1 — runs small. Expect extreme indigo transfer.", shrinkage:{waist:0.25,inseam:0.5,thigh:0.15,rise:0.1}, waistStretch:0.75, sizes:[{tag:30,waist:29.5,rise:10.5,thigh:12,knee:8.75,inseam:34,hem:7.75},{tag:32,waist:31,rise:11,thigh:12.5,knee:9,inseam:34,hem:8},{tag:34,waist:33,rise:11.25,thigh:13,knee:9.5,inseam:34,hem:8.5},{tag:36,waist:36,rise:11.5,thigh:13.5,knee:10,inseam:34.25,hem:9.25}] },
  { brand:"Buzz Rickson's", model:"BR43041", subtitle:"WWII Overalls", weight:"13.6oz", fit:"Relaxed Straight", treatment:"One-Wash", riseType:"high", cotton:"Period-accurate US cotton blend", loom:"Vintage shuttle loom", price:"$290–$340", country:"Japan (Toyo Enterprise)", details:"Military-spec WWII jeans reproduction. Very high rise. Tagged size runs 2–3\" over actual waist.", bodyType:"Stocky/average builds. Very high rise and relaxed fit suits larger frames.", shrinkage:{waist:0.25,inseam:0.5,thigh:0.1,rise:0.1}, waistStretch:0.5, sizes:[{tag:30,waist:27.7,rise:11.25,thigh:12.75,knee:9.25,inseam:34,hem:9},{tag:32,waist:30,rise:12,thigh:12.5,knee:9.25,inseam:34,hem:9},{tag:34,waist:32,rise:12.5,thigh:13,knee:9.75,inseam:35,hem:9.25},{tag:36,waist:33,rise:12.75,thigh:13.5,knee:10,inseam:34,hem:9.5},{tag:38,waist:35,rise:13,thigh:14,knee:10.25,inseam:36,hem:9.75}] },
  { brand:"Boncoura", model:"66", subtitle:"Ivy League Jean", weight:"15oz", fit:"Straight", treatment:"Lightly Rinsed", riseType:"high", cotton:"Proprietary 'Ikemen' denim", loom:"Vintage shuttle loom", price:"$380–$450", country:"Japan", details:"Obsessive craftsmanship. 'Ikemen' denim is exclusive. Minimal further shrinkage. Short inseams (~31\").", bodyType:"Average builds under 6'1\". WARNING: 31\" inseams are too short for taller wearers.", shrinkage:{waist:0.25,inseam:0.25,thigh:0.1,rise:0.1}, waistStretch:1, sizes:[{tag:30,waist:31,rise:12.25,thigh:12.75,knee:9.75,inseam:31.25,hem:9},{tag:32,waist:33,rise:12.25,thigh:13,knee:9.75,inseam:31,hem:9.25},{tag:34,waist:35,rise:12.5,thigh:13.75,knee:10.25,inseam:31.25,hem:9.5},{tag:36,waist:37,rise:13,thigh:14,knee:10.5,inseam:31.5,hem:9.75}] },
];

const inToCm = (v) => (v * 2.54).toFixed(1);

// Pick the right measurement based on where the jean sits on the body
function getEffectiveMeasurement(model, naturalWaist, hip) {
  if (model.riseType === "high") return naturalWaist;
  if (model.riseType === "low") return hip || naturalWaist;
  // mid: blend slightly toward hip if hip is provided
  if (hip) return naturalWaist * 0.7 + hip * 0.3;
  return naturalWaist;
}

function findBestSize(model, effectiveWaist) {
  const isUnsanf = model.treatment.toLowerCase().includes("unsanforized") && !model.treatment.toLowerCase().includes("ow");
  let bestSize = null, bestDiff = Infinity;
  for (const s of model.sizes) {
    const eff = isUnsanf
      ? s.waist - model.shrinkage.waist + model.waistStretch
      : s.waist + model.waistStretch;
    const diff = Math.abs(eff - effectiveWaist);
    if (diff < bestDiff || (diff === bestDiff && eff > effectiveWaist)) {
      bestDiff = diff;
      bestSize = { ...s, effectiveWaist: eff, isUnsanf };
    }
  }
  return bestSize;
}

function getBreakLength(hCm, bt) {
  const ins = hCm ? (hCm * 0.45) / 2.54 : null;
  if (!ins) return null;
  const nb = ins - 1;
  return bt === "none" ? nb : bt === "quarter" ? nb + 0.5 : bt === "half" ? nb + 1 : nb + 2;
}

function getRiseRec(h) {
  if (!h) return null;
  if (h < 170) return { rec: 'High rise (11"+)', reason: "Lengthens shorter legs" };
  if (h < 180) return { rec: 'Mid rise (9.5–11")', reason: "Balanced proportions" };
  return { rec: 'Mid-to-low rise (9–10.5")', reason: "Longer legs carry lower waistlines" };
}

const RISE_LABEL = { high: "High rise", mid: "Mid rise", low: "Low-mid rise" };
const RISE_COLOR = { high: "#8b1a1f", mid: "#C41E24", low: "#d4574b" };

function JeanSVG({ fit }) {
  const sl = fit.toLowerCase().includes("slim") || fit.toLowerCase().includes("tapered");
  const wd = fit.toLowerCase().includes("relaxed") || fit.toLowerCase().includes("wide") || fit.toLowerCase().includes("regular");
  const tW = sl ? 38 : wd ? 48 : 42;
  const bW = sl ? 22 : wd ? 36 : 30;
  const kW = sl ? 28 : wd ? 42 : 34;
  const c = "#2c3e6b";
  return (
    <svg viewBox="0 0 200 320" style={{ width: "100%", maxWidth: 160 }}>
      <rect x={100-tW-4} y={10} width={(tW+4)*2} height={16} rx={3} fill={c} stroke="#1a1a2e" strokeWidth={1.5}/>
      <path d={`M97 26L${100-tW} 26L${100-kW-5} 160L${100-bW-3} 310L97 310Z`} fill={c} stroke="#1a1a2e" strokeWidth={1}/>
      <path d={`M103 26L${100+tW} 26L${100+kW+5} 160L${100+bW+3} 310L103 310Z`} fill={c} stroke="#1a1a2e" strokeWidth={1}/>
      <line x1={100} y1={26} x2={100} y2={130} stroke="#1a1a2e" strokeWidth={1.5} opacity={0.3}/>
      <line x1={100-bW} y1={270} x2={100-bW} y2={310} stroke="#C41E24" strokeWidth={2.5}/>
      <line x1={100+bW+6} y1={270} x2={100+bW+6} y2={310} stroke="#C41E24" strokeWidth={2.5}/>
      <circle cx={100} cy={20} r={4} fill="#d4a95a" stroke="#8b6914" strokeWidth={1}/>
    </svg>
  );
}

const R = "#C41E24", D = "#1a1a1a";

export default function App() {
  const [naturalWaist, setNaturalWaist] = useState("");
  const [hip, setHip] = useState("");
  const [height, setHeight] = useState("");
  const [inseam, setInseam] = useState("");
  const [breakType, setBreakType] = useState("half");
  const [fitFilter, setFitFilter] = useState("all");
  const [results, setResults] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [unit, setUnit] = useState("in");
  const ref = useRef(null);

  const dv = (v) => unit === "cm" ? inToCm(v) : v;
  const dvU = (v) => unit === "cm" ? inToCm(v) + " cm" : v + '"';
  const uL = unit === "cm" ? "cm" : "in";
  const parseIn = (v) => { const n = parseFloat(v); return isNaN(n) ? NaN : unit === "cm" ? n / 2.54 : n; };

  const go = () => {
    const nw = parseIn(naturalWaist);
    if (!nw || nw < 24 || nw > 50) return;
    const hp = hip ? parseIn(hip) : null;
    const h = height ? parseFloat(height) : null;
    const ti = inseam ? parseIn(inseam) : (h ? getBreakLength(h, breakType) : null);

    const m = DENIM_DB.map((md) => {
      const effectiveWaist = getEffectiveMeasurement(md, nw, hp);
      const b = findBestSize(md, effectiveWaist);
      if (!b) return null;
      const ei = b.isUnsanf ? b.inseam - md.shrinkage.inseam : b.inseam - (md.shrinkage.inseam || 0);
      let iN = null;
      if (ti) {
        const d = ei - ti;
        if (d < -2) iN = { t: "w", x: `Too short by ${Math.abs(d).toFixed(1)}"` };
        else if (d < 0) iN = { t: "c", x: `Slightly short — ${Math.abs(d).toFixed(1)}" under` };
        else if (d > 0) iN = { t: "g", x: `Hem ${d.toFixed(1)}" for ${breakType} break` };
        else iN = { t: "p", x: "Perfect length" };
      }
      const wd = Math.abs(b.effectiveWaist - effectiveWaist);
      return { md, b, ei, iN, fs: wd < 0.5 ? "perfect" : wd < 1 ? "great" : wd < 1.5 ? "good" : "close", wd, effectiveWaist };
    }).filter(Boolean);
    m.sort((a, b) => a.wd - b.wd);
    setResults(m);
    setShowIntro(false);
    setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
  };

  const fr = results?.filter((r) => fitFilter === "all" || r.md.fit.toLowerCase().includes(fitFilter));
  const fsc = (s) => ({ perfect: "#8b1a1f", great: "#C41E24", good: "#d4574b", close: "#e8998f" }[s] || "#e8998f");

  return (
    <div style={{ minHeight: "100vh", background: "#fff", color: D }}>

      {/* TOP BAR */}
      <div style={{ background: R, padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="hd" style={{ color: "#fff", fontWeight: 900, fontSize: 17, fontStyle: "italic" }}>PerfectSize</div>
        <div style={{ display: "flex" }}>
          <button className="ut" style={{ background: unit==="in"?"#fff":"transparent", color: unit==="in"?R:"#fff", borderRight:"none" }} onClick={() => setUnit("in")}>Inches</button>
          <button className="ut" style={{ background: unit==="cm"?"#fff":"transparent", color: unit==="cm"?R:"#fff" }} onClick={() => setUnit("cm")}>CM</button>
        </div>
      </div>

      {/* HERO */}
      <div style={{ padding: "50px 24px 32px", textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
        <div className="hd" style={{ fontSize: "clamp(56px,13vw,100px)", fontWeight: 900, color: D, lineHeight: .88, letterSpacing: "-.02em" }}>SIZE ME</div>
        <div style={{ width: 60, height: 1.5, background: R, margin: "16px auto" }}/>
        <p className="ui" style={{ fontSize: 15, color: "#777", maxWidth: 480, margin: "0 auto", lineHeight: 1.5 }}>
          Enter your measurements. We'll tell you exactly what size to buy across 17 Japanese selvedge models — accounting for shrinkage, stretch, and break preference.
        </p>
      </div>

      {/* WHY TWO MEASUREMENTS EXPLAINER */}
      <div style={{ maxWidth: 620, margin: "0 auto", padding: "0 24px 8px" }}>
        <div style={{ borderLeft: `3px solid ${R}`, padding: "14px 18px", background: "#fef2f2" }}>
          <div className="ui" style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".1em", color: R, marginBottom: 8 }}>Why we ask for two measurements</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
            {[
              { label: "High-rise jeans", eg: "Buzz Rickson's, TCB, Boncoura", uses: "Natural waist", desc: "Sit at or above belly button" },
              { label: "Mid-rise jeans", eg: "Warehouse, Momotaro, Iron Heart 888S", uses: "Waist + hip blend", desc: "Sit between waist and hip" },
              { label: "Low-mid rise jeans", eg: "PBJ, Samurai, Flat Head", uses: "Hip", desc: "Sit at or below hip bone" },
            ].map(t => (
              <div key={t.label} style={{ background: "#fff", border: `1px solid #f0d0d0`, padding: "10px 12px" }}>
                <div className="ui" style={{ fontWeight: 700, fontSize: 11, color: R, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>{t.label}</div>
                <div className="ui" style={{ fontSize: 11, color: "#888", marginBottom: 6, lineHeight: 1.4 }}>{t.desc}</div>
                <div className="ui" style={{ fontSize: 11, color: D, fontWeight: 600 }}>Uses: {t.uses}</div>
                <div className="ui" style={{ fontSize: 10, color: "#bbb", marginTop: 3, lineHeight: 1.3 }}>{t.eg}</div>
              </div>
            ))}
          </div>
          <p className="ui" style={{ fontSize: 12, color: "#888", margin: 0, lineHeight: 1.5 }}>
            Hip is typically 2–4" larger than your natural waist. Measure your natural waist at the narrowest point (belly button level), and your hip at the fullest point across the seat.
          </p>
        </div>
      </div>

      {/* FORM */}
      <div style={{ maxWidth: 620, margin: "0 auto", padding: "20px 24px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label className="lb">Natural Waist ({uL}) *</label>
            <input type="number" value={naturalWaist} onChange={e => setNaturalWaist(e.target.value)} placeholder={unit==="cm"?"e.g. 76":"e.g. 30"} step={unit==="cm"?"1":"0.5"}/>
            <div className="ui" style={{ fontSize: 11, color: "#bbb", marginTop: 4 }}>Measure at belly button level</div>
          </div>
          <div>
            <label className="lb">Hip ({uL}) — recommended</label>
            <input type="number" value={hip} onChange={e => setHip(e.target.value)} placeholder={unit==="cm"?"e.g. 92":"e.g. 36"} step={unit==="cm"?"1":"0.5"}/>
            <div className="ui" style={{ fontSize: 11, color: "#bbb", marginTop: 4 }}>Fullest point across the seat</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label className="lb">Height (cm) — optional</label>
            <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 175" step="1"/>
          </div>
          <div>
            <label className="lb">Inseam ({uL}) — optional</label>
            <input type="number" value={inseam} onChange={e => setInseam(e.target.value)} placeholder="Auto from height" step={unit==="cm"?"1":"0.5"}/>
          </div>
        </div>
        <div style={{ marginBottom: 24 }}>
          <label className="lb">Preferred break</label>
          <select className="bb-select" value={breakType} onChange={e => setBreakType(e.target.value)}>
            <option value="none">None</option>
            <option value="quarter">Quarter Break</option>
            <option value="half">Half Break</option>
            <option value="full">Full Break</option>
          </select>
        </div>
        <button className="sb" onClick={go}>What's My Size</button>
      </div>

      {/* INTRO */}
      {showIntro && (
        <div style={{ padding: "0 24px 60px", maxWidth: 700, margin: "0 auto", textAlign: "center", borderTop: `1.5px solid ${R}`, paddingTop: 32 }}>
          <div className="ui" style={{ fontSize: 14, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".15em", color: R, marginBottom: 12 }}>17 Models · 16 Brands · Real Measurements</div>
          <p className="ui" style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6 }}>
            Warehouse · Oni · Iron Heart · Momotaro · Sugar Cane · The Flat Head · Pure Blue Japan · Samurai · TCB · Studio D'Artisan · Fullcount · Kapital · Buzz Rickson's · Boncoura
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 32, maxWidth: 520, margin: "32px auto 0" }}>
            {[{l:"Unsanforized",d:"Shrinks 5–10%. Size up.",c:R},{l:"One-Wash",d:"Pre-shrunk. Buy to chart.",c:D},{l:"Sanforized",d:"Minimal shrink. Easiest.",c:"#8b1a1f"}].map(t => (
              <div key={t.l} style={{ border: `2px solid ${t.c}`, padding: "20px 14px", textAlign: "center" }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: t.c, margin: "0 auto 10px" }}/>
                <div className="ui" style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".1em", color: t.c, marginBottom: 4 }}>{t.l}</div>
                <div className="ui" style={{ fontSize: 12, color: "#888" }}>{t.d}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESULTS */}
      {results && (
        <div ref={ref} style={{ padding: "24px 24px 60px", maxWidth: 880, margin: "0 auto" }}>
          <div style={{ borderTop: `1.5px solid ${R}`, paddingTop: 20, marginBottom: 20, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span className="lb" style={{ marginBottom: 0, marginRight: 4 }}>Filter:</span>
            {["all","straight","tapered","slim","relaxed"].map(f => (
              <button key={f} className={`ff${fitFilter===f?" a":""}`} onClick={() => setFitFilter(f)}>
                {f==="all"?"All Cuts":f}
              </button>
            ))}
            <span className="ui" style={{ marginLeft: "auto", fontSize: 13, color: "#999" }}>{fr?.length} matches</span>
          </div>

          {height && (() => {
            const rr = getRiseRec(parseFloat(height));
            return rr ? (
              <div style={{ border: `2px solid ${R}`, padding: "14px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: R, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>R</span>
                </div>
                <div>
                  <div className="lb" style={{ marginBottom: 2 }}>Rise Rec — {height}cm</div>
                  <div className="ui" style={{ fontSize: 14, color: D }}>{rr.rec} — {rr.reason}</div>
                </div>
              </div>
            ) : null;
          })()}

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {fr?.map((r, i) => {
              const ex = expanded === i;
              const m = r.md, s = r.b;
              const imgKey = `${m.brand}-${m.model}`;
              return (
                <div key={`${m.brand}-${m.model}-${i}`} className="dc rc" style={{ animationDelay: `${i*.05}s` }} onClick={() => setExpanded(ex ? null : i)}>
                  <div className="fb" style={{ background: fsc(r.fs) }}>{r.fs} fit</div>
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(130px,170px) 1fr", minHeight: 170 }}>
                    <div style={{ background: "#f5f5f5", padding: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRight: "2px solid #e0e0e0", overflow: "hidden" }}>
                      {IMG[imgKey] ? (
                        <img src={IMG[imgKey]} alt={`${m.brand} ${m.model}`} style={{ width: "100%", height: "auto", maxHeight: 200, objectFit: "contain" }}
                          onError={e => { e.target.style.display="none"; }}/>
                      ) : (
                        <JeanSVG fit={m.fit}/>
                      )}
                      <div style={{ marginTop: 6, textAlign: "center" }}>
                        <div className="dl" style={{ marginBottom: 1 }}>Price</div>
                        <div className="ui" style={{ fontWeight: 700, fontSize: 13, color: D }}>{m.price}</div>
                      </div>
                    </div>
                    <div style={{ padding: "14px 16px" }}>
                      <div style={{ marginBottom: 6 }}>
                        <div className="hd" style={{ fontSize: 24, fontWeight: 900, color: D, lineHeight: 1 }}>{m.brand}</div>
                        <div className="ui" style={{ fontSize: 14, color: "#999" }}>{m.model} — {m.subtitle}</div>
                      </div>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
                        <span className="tp" style={{ borderColor: "#ddd", color: D, background: "#f7f7f7" }}>{m.weight}</span>
                        <span className="tp" style={{ borderColor: "#ddd", color: D, background: "#f7f7f7" }}>{m.fit}</span>
                        <span className="tp" style={{ borderColor: R, color: R, background: "#fef2f2" }}>{m.treatment}</span>
                        <span className="tp" style={{ borderColor: RISE_COLOR[m.riseType], color: RISE_COLOR[m.riseType], background: "#fef2f2" }}>
                          {RISE_LABEL[m.riseType]}
                        </span>
                      </div>
                      <div style={{ background: R, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                        <div>
                          <div className="ui" style={{ fontSize: 10, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: ".12em", opacity: 0.8 }}>Buy Size</div>
                          <div className="hd" style={{ fontSize: 32, fontWeight: 900, color: "#fff", lineHeight: 1 }}>{s.tag}</div>
                        </div>
                        <div style={{ borderLeft: "1px solid rgba(255,255,255,0.3)", paddingLeft: 12, flex: 1 }}>
                          <div className="ui" style={{ fontSize: 11, color: "rgba(255,255,255,0.85)" }}>
                            Sized to: {dvU(parseFloat(r.effectiveWaist.toFixed(2)))} ({RISE_LABEL[m.riseType].toLowerCase()})
                            {s.isUnsanf && <span style={{ color: "#ffd" }}> · raw</span>}
                          </div>
                          <div className="ui" style={{ fontSize: 11, color: "rgba(255,255,255,0.85)" }}>
                            Rise {dv(s.rise)} · Thigh {dv(s.thigh)} · Hem {dv(s.hem)} · Inseam {dvU(r.ei)}
                          </div>
                        </div>
                      </div>
                      {r.iN && (
                        <div style={{ padding: "4px 10px", fontSize: 12, fontFamily: "'Playfair Display',Georgia,serif", background: "#fef2f2", color: r.iN.t==="w"?R:D, border: `1px solid ${r.iN.t==="w"?R:"#e0e0e0"}` }}>
                          ✂ {r.iN.x}
                        </div>
                      )}
                      <div className="ui" style={{ fontSize: 11, color: "#ccc", marginTop: 5 }}>Tap to expand</div>
                    </div>
                  </div>

                  {ex && (
                    <div style={{ borderTop: "2px solid #e0e0e0", padding: 20, background: "#fafafa" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                        <div>
                          {[["Cotton",m.cotton],["Loom",m.loom],["Origin",m.country],["Body Type",m.bodyType]].map(([l,v]) => (
                            <div key={l} style={{ marginBottom: 12 }}>
                              <div className="dl" style={{ marginBottom: 2 }}>{l}</div>
                              <div className="dval" style={{ lineHeight: 1.4 }}>{v}</div>
                            </div>
                          ))}
                        </div>
                        <div>
                          <div className="dl" style={{ marginBottom: 2 }}>Special Details</div>
                          <div className="dval" style={{ marginBottom: 14, lineHeight: 1.4 }}>{m.details}</div>
                          <div className="dl" style={{ marginBottom: 6 }}>Shrinkage</div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
                            {[["Waist",m.shrinkage.waist],["Inseam",m.shrinkage.inseam],["Thigh",m.shrinkage.thigh],["Rise",m.shrinkage.rise]].map(([l,v]) => (
                              <div key={l} style={{ background: D, padding: "5px 10px", display: "flex", justifyContent: "space-between" }}>
                                <span className="ui" style={{ fontSize: 12, color: "#999" }}>{l}</span>
                                <span className="ui" style={{ fontSize: 12, color: v>1?"#C41E24":"#fff", fontWeight: 700 }}>-{dvU(v)}</span>
                              </div>
                            ))}
                          </div>
                          <div style={{ marginTop: 10 }}>
                            <div className="dl" style={{ marginBottom: 2 }}>Waist Stretch</div>
                            <div className="dval" style={{ fontWeight: 700 }}>
                              +{dvU(m.waistStretch)} {m.waistStretch >= 1.5 ? "— High" : m.waistStretch >= 1 ? "— Moderate" : "— Minimal"}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style={{ marginTop: 18 }}>
                        <div className="dl" style={{ marginBottom: 8, fontSize: 12 }}>
                          Size Chart ({unit==="cm"?"cm":"inches"}) — {s.isUnsanf?"Raw (pre-soak)":"One-Wash / Sanforized"}
                        </div>
                        <div style={{ overflowX: "auto" }}>
                          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Playfair Display',Georgia,serif", fontSize: 13 }}>
                            <thead>
                              <tr style={{ background: D, color: "#fff" }}>
                                {["Tag","Waist","Rise","Thigh","Knee","Hem","Inseam"].map(h => (
                                  <th key={h} style={{ padding: "7px 8px", textAlign: "center", fontWeight: 600, fontSize: 11 }}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {m.sizes.map((sz,si) => (
                                <tr key={si} style={{ background: sz.tag===s.tag?R:si%2?"#f5f5f5":"#fff", color: sz.tag===s.tag?"#fff":D, fontWeight: sz.tag===s.tag?700:400 }}>
                                  <td style={{ padding: "5px 8px", textAlign: "center" }}>{sz.tag}</td>
                                  {[sz.waist,sz.rise,sz.thigh,sz.knee,sz.hem,sz.inseam].map((v,vi) => (
                                    <td key={vi} style={{ padding: "5px 8px", textAlign: "center" }}>{dv(v)}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="ui" style={{ fontSize: 11, color: "#bbb", marginTop: 6 }}>Highlighted = recommended. Flat-lay doubled method.</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 40, borderTop: `1.5px solid ${R}`, paddingTop: 20, textAlign: "center" }}>
            <div className="hd" style={{ fontSize: 18, fontWeight: 900, color: D, marginBottom: 6 }}>SIZE ME</div>
            <div className="ui" style={{ fontSize: 11, color: "#bbb", lineHeight: 1.5, maxWidth: 500, margin: "0 auto" }}>
              Data from Self Edge, Blue in Green, Denimio, Okayama Denim, Hinoya, Blue Owl, Withered Fig. Measurements may vary ±0.5".
            </div>
          </div>
        </div>
      )}
    </div>
  );
}