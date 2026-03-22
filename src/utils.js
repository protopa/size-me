// Pure business logic extracted from App.jsx for testability

export const inToCm = (v) => (v * 2.54).toFixed(1);

/**
 * Pick the right body measurement based on where the jean sits on the body.
 * riseType "high"  → natural waist only (jean sits at/above belly button)
 * riseType "low"   → hip preferred (jean sits at hip bone)
 * riseType "mid"   → 70/30 blend toward natural waist when hip is available
 */
export function getEffectiveMeasurement(model, naturalWaist, hip) {
  if (model.riseType === "high") return naturalWaist;
  if (model.riseType === "low") return hip || naturalWaist;
  // mid: blend slightly toward hip if hip is provided
  if (hip) return naturalWaist * 0.7 + hip * 0.3;
  return naturalWaist;
}

/**
 * Find the best-matching tagged size for a given effective waist measurement.
 * For unsanforized (raw, not pre-shrunk) denim the effective waist is:
 *   s.waist - shrinkage.waist + waistStretch
 * For sanforized / one-wash denim:
 *   s.waist + waistStretch
 * Returns the size entry with the smallest absolute difference, preferring the
 * larger effective waist when there is a tie.
 */
export function findBestSize(model, effectiveWaist) {
  const isUnsanf =
    model.treatment.toLowerCase().includes("unsanforized") &&
    !model.treatment.toLowerCase().includes("ow");
  let bestSize = null,
    bestDiff = Infinity;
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

/**
 * Estimate the desired inseam length from height (cm) and break preference.
 * Formula: 45% of height (cm) converted to inches, then adjusted for break.
 *   none    → base − 1"   (no fabric touches the shoe)
 *   quarter → base − 0.5" (slight contact)
 *   half    → base         (mid-shoe contact — most common)
 *   full    → base + 1"   (fabric stacks on shoe)
 */
export function getBreakLength(hCm, bt) {
  const ins = hCm ? (hCm * 0.45) / 2.54 : null;
  if (!ins) return null;
  const nb = ins - 1;
  return bt === "none"
    ? nb
    : bt === "quarter"
    ? nb + 0.5
    : bt === "half"
    ? nb + 1
    : nb + 2;
}

/**
 * Return a rise recommendation based on height in centimetres.
 * < 170 cm  → high rise (visually lengthens shorter legs)
 * 170–179   → mid rise  (balanced proportions)
 * ≥ 180 cm  → mid-to-low rise (longer legs carry lower waistlines)
 */
export function getRiseRec(h) {
  if (!h) return null;
  if (h < 170) return { rec: 'High rise (11"+)', reason: "Lengthens shorter legs" };
  if (h < 180) return { rec: 'Mid rise (9.5–11")', reason: "Balanced proportions" };
  return { rec: 'Mid-to-low rise (9–10.5")', reason: "Longer legs carry lower waistlines" };
}

/**
 * Classify how well a chosen size fits based on the waist delta (wd).
 * wd < 0.5"  → "perfect"
 * wd < 1"    → "great"
 * wd < 1.5"  → "good"
 * else       → "close"
 */
export function fitScore(wd) {
  if (wd < 0.5) return "perfect";
  if (wd < 1) return "great";
  if (wd < 1.5) return "good";
  return "close";
}

/**
 * Classify the inseam note type given the delta between effective inseam and
 * the user's target inseam.
 * d < -2    → "w"  (too short — warning)
 * d < 0     → "c"  (slightly close but cuttable)
 * d > 0     → "g"  (good — enough to hem)
 * d === 0   → "p"  (perfect length)
 */
export function inseamNote(effectiveInseam, targetInseam) {
  const d = effectiveInseam - targetInseam;
  if (d < -2) return { t: "w", x: `Too short by ${Math.abs(d).toFixed(1)}"` };
  if (d < 0) return { t: "c", x: `Slightly short — ${Math.abs(d).toFixed(1)}" under` };
  if (d > 0) return { t: "g", x: `Hem ${d.toFixed(1)}" for break` };
  return { t: "p", x: "Perfect length" };
}
