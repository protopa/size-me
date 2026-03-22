import { describe, it, expect } from "vitest";
import {
  inToCm,
  getEffectiveMeasurement,
  findBestSize,
  getBreakLength,
  getRiseRec,
  fitScore,
  inseamNote,
} from "./utils";

// ---------------------------------------------------------------------------
// inToCm
// ---------------------------------------------------------------------------
describe("inToCm", () => {
  it("converts 1 inch to 2.5 cm", () => {
    expect(inToCm(1)).toBe("2.5");
  });

  it("converts 30 inches to 76.2 cm", () => {
    expect(inToCm(30)).toBe("76.2");
  });

  it("returns a string with one decimal place", () => {
    const result = inToCm(10);
    expect(typeof result).toBe("string");
    expect(result).toMatch(/^\d+\.\d$/);
  });

  it("converts 0 to '0.0'", () => {
    expect(inToCm(0)).toBe("0.0");
  });

  it("handles fractional inches (10.5 → 26.7)", () => {
    expect(inToCm(10.5)).toBe("26.7");
  });
});

// ---------------------------------------------------------------------------
// getEffectiveMeasurement
// ---------------------------------------------------------------------------
describe("getEffectiveMeasurement", () => {
  const highRise = { riseType: "high" };
  const midRise = { riseType: "mid" };
  const lowRise = { riseType: "low" };

  describe("high-rise models", () => {
    it("always returns naturalWaist, ignoring hip", () => {
      expect(getEffectiveMeasurement(highRise, 30, 36)).toBe(30);
    });

    it("returns naturalWaist when hip is absent", () => {
      expect(getEffectiveMeasurement(highRise, 30, null)).toBe(30);
    });
  });

  describe("low-rise models", () => {
    it("returns hip when hip is provided", () => {
      expect(getEffectiveMeasurement(lowRise, 30, 36)).toBe(36);
    });

    it("falls back to naturalWaist when hip is null", () => {
      expect(getEffectiveMeasurement(lowRise, 30, null)).toBe(30);
    });

    it("falls back to naturalWaist when hip is undefined", () => {
      expect(getEffectiveMeasurement(lowRise, 30, undefined)).toBe(30);
    });
  });

  describe("mid-rise models", () => {
    it("returns a 70/30 blend of naturalWaist and hip when both provided", () => {
      // 30 * 0.7 + 36 * 0.3 = 21 + 10.8 = 31.8
      expect(getEffectiveMeasurement(midRise, 30, 36)).toBeCloseTo(31.8);
    });

    it("returns naturalWaist when hip is absent", () => {
      expect(getEffectiveMeasurement(midRise, 30, null)).toBe(30);
    });

    it("blends correctly for extreme hip difference", () => {
      // 28 * 0.7 + 40 * 0.3 = 19.6 + 12 = 31.6
      expect(getEffectiveMeasurement(midRise, 28, 40)).toBeCloseTo(31.6);
    });
  });
});

// ---------------------------------------------------------------------------
// findBestSize
// ---------------------------------------------------------------------------
describe("findBestSize", () => {
  // A minimal sanforized model for testing
  const sanforizedModel = {
    treatment: "One-Wash",
    shrinkage: { waist: 0.5, inseam: 0.5, thigh: 0.1, rise: 0.1 },
    waistStretch: 1,
    sizes: [
      { tag: 30, waist: 30, rise: 11, thigh: 12, knee: 9, inseam: 34, hem: 8 },
      { tag: 32, waist: 32, rise: 11.5, thigh: 12.5, knee: 9.5, inseam: 34, hem: 8.5 },
      { tag: 34, waist: 34, rise: 12, thigh: 13, knee: 10, inseam: 34, hem: 9 },
    ],
  };

  // A minimal unsanforized model for testing
  const unsanforizedModel = {
    treatment: "Unsanforized",
    shrinkage: { waist: 2, inseam: 2.5, thigh: 0.5, rise: 0.5 },
    waistStretch: 1.25,
    sizes: [
      { tag: 32, waist: 32, rise: 11.5, thigh: 12, knee: 9, inseam: 35, hem: 8 },
      { tag: 34, waist: 34, rise: 12, thigh: 12.5, knee: 9.5, inseam: 35, hem: 8.5 },
    ],
  };

  it("returns null when sizes array is empty", () => {
    const model = { ...sanforizedModel, sizes: [] };
    expect(findBestSize(model, 31)).toBeNull();
  });

  it("sanforized: effective waist = tagged waist + stretch", () => {
    // size 30: eff = 30 + 1 = 31. Looking for 31 → exact match.
    const result = findBestSize(sanforizedModel, 31);
    expect(result.tag).toBe(30);
    expect(result.effectiveWaist).toBe(31);
    expect(result.isUnsanf).toBe(false);
  });

  it("sanforized: picks closest size for mid-range waist", () => {
    // size 30: eff=31, size 32: eff=33, size 34: eff=35
    // target 32 → closest is 31 (diff=1) vs 33 (diff=1) — tie broken by larger eff → tag 32
    const result = findBestSize(sanforizedModel, 32);
    expect(result.tag).toBe(32);
  });

  it("sanforized: picks the largest eff when tied", () => {
    // Both tag-30 (eff=31) and tag-32 (eff=33) are 1 away from 32.
    // Larger eff wins → tag-32.
    const result = findBestSize(sanforizedModel, 32);
    expect(result.effectiveWaist).toBe(33);
  });

  it("unsanforized: effective waist = tagged waist - shrinkage + stretch", () => {
    // size 32: eff = 32 - 2 + 1.25 = 31.25
    // size 34: eff = 34 - 2 + 1.25 = 33.25
    // target 31 → closest is 31.25 (diff=0.25)
    const result = findBestSize(unsanforizedModel, 31);
    expect(result.tag).toBe(32);
    expect(result.isUnsanf).toBe(true);
    expect(result.effectiveWaist).toBeCloseTo(31.25);
  });

  it("unsanforized: treatment with 'ow' suffix is treated as sanforized", () => {
    const owModel = { ...unsanforizedModel, treatment: "Unsanforized + OW" };
    // Should behave like sanforized: eff = 32 + 1.25 = 33.25
    const result = findBestSize(owModel, 33);
    expect(result.isUnsanf).toBe(false);
    expect(result.effectiveWaist).toBeCloseTo(33.25);
  });

  it("returns only one result even when all sizes are equally distant", () => {
    const result = findBestSize(sanforizedModel, 36); // beyond all sizes
    expect(result).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// getBreakLength
// ---------------------------------------------------------------------------
describe("getBreakLength", () => {
  it("returns null when height is falsy", () => {
    expect(getBreakLength(null, "half")).toBeNull();
    expect(getBreakLength(0, "half")).toBeNull();
    expect(getBreakLength(undefined, "half")).toBeNull();
  });

  // For height = 177.8 cm (5'10"):
  // ins = (177.8 * 0.45) / 2.54 ≈ 31.5"
  // nb  = ins - 1 ≈ 30.5"
  const h = 177.8;

  it("none break: returns ins - 1", () => {
    const ins = (h * 0.45) / 2.54;
    expect(getBreakLength(h, "none")).toBeCloseTo(ins - 1);
  });

  it("quarter break: returns ins - 0.5", () => {
    const ins = (h * 0.45) / 2.54;
    expect(getBreakLength(h, "quarter")).toBeCloseTo(ins - 0.5);
  });

  it("half break: returns ins exactly", () => {
    const ins = (h * 0.45) / 2.54;
    expect(getBreakLength(h, "half")).toBeCloseTo(ins);
  });

  it("full break: returns ins + 1", () => {
    const ins = (h * 0.45) / 2.54;
    expect(getBreakLength(h, "full")).toBeCloseTo(ins + 1);
  });

  it("full break is always 2 inches longer than no break", () => {
    const none = getBreakLength(170, "none");
    const full = getBreakLength(170, "full");
    expect(full - none).toBeCloseTo(2);
  });

  it("break values are monotonically increasing: none < quarter < half < full", () => {
    const none = getBreakLength(175, "none");
    const quarter = getBreakLength(175, "quarter");
    const half = getBreakLength(175, "half");
    const full = getBreakLength(175, "full");
    expect(none).toBeLessThan(quarter);
    expect(quarter).toBeLessThan(half);
    expect(half).toBeLessThan(full);
  });
});

// ---------------------------------------------------------------------------
// getRiseRec
// ---------------------------------------------------------------------------
describe("getRiseRec", () => {
  it("returns null for falsy height", () => {
    expect(getRiseRec(null)).toBeNull();
    expect(getRiseRec(0)).toBeNull();
    expect(getRiseRec(undefined)).toBeNull();
  });

  it("recommends high rise for height < 170 cm", () => {
    const rec = getRiseRec(165);
    expect(rec.rec).toContain("High rise");
    expect(rec.reason).toBeTruthy();
  });

  it("recommends mid rise for height in [170, 179]", () => {
    expect(getRiseRec(170).rec).toContain("Mid rise");
    expect(getRiseRec(175).rec).toContain("Mid rise");
    expect(getRiseRec(179).rec).toContain("Mid rise");
  });

  it("recommends mid-to-low rise for height ≥ 180 cm", () => {
    expect(getRiseRec(180).rec).toContain("Mid-to-low rise");
    expect(getRiseRec(190).rec).toContain("Mid-to-low rise");
  });

  it("boundary: 169 → high rise", () => {
    expect(getRiseRec(169).rec).toContain("High rise");
  });

  it("boundary: 170 → mid rise (not high)", () => {
    expect(getRiseRec(170).rec).not.toContain("High rise");
  });

  it("boundary: 179 → mid rise (not mid-to-low)", () => {
    expect(getRiseRec(179).rec).not.toContain("Mid-to-low");
  });

  it("boundary: 180 → mid-to-low (not mid)", () => {
    const rec = getRiseRec(180).rec;
    expect(rec).toContain("Mid-to-low");
    expect(rec).not.toBe('Mid rise (9.5–11")');
  });
});

// ---------------------------------------------------------------------------
// fitScore
// ---------------------------------------------------------------------------
describe("fitScore", () => {
  it("returns 'perfect' when wd < 0.5", () => {
    expect(fitScore(0)).toBe("perfect");
    expect(fitScore(0.49)).toBe("perfect");
  });

  it("returns 'great' when 0.5 ≤ wd < 1", () => {
    expect(fitScore(0.5)).toBe("great");
    expect(fitScore(0.99)).toBe("great");
  });

  it("returns 'good' when 1 ≤ wd < 1.5", () => {
    expect(fitScore(1)).toBe("good");
    expect(fitScore(1.49)).toBe("good");
  });

  it("returns 'close' when wd ≥ 1.5", () => {
    expect(fitScore(1.5)).toBe("close");
    expect(fitScore(3)).toBe("close");
  });
});

// ---------------------------------------------------------------------------
// inseamNote
// ---------------------------------------------------------------------------
describe("inseamNote", () => {
  it("returns 'w' (warning) when inseam is more than 2\" too short", () => {
    const note = inseamNote(28, 31); // d = 28 - 31 = -3
    expect(note.t).toBe("w");
    expect(note.x).toContain('3.0"');
  });

  it("returns 'c' (close) when inseam is 0–2\" short", () => {
    const note = inseamNote(30, 31); // d = -1
    expect(note.t).toBe("c");
    expect(note.x).toContain('1.0"');
  });

  it("returns 'g' (good, hemmable) when inseam is longer than needed", () => {
    const note = inseamNote(34, 31); // d = 3
    expect(note.t).toBe("g");
    expect(note.x).toContain('3.0"');
  });

  it("returns 'p' (perfect) when inseam matches exactly", () => {
    const note = inseamNote(32, 32); // d = 0
    expect(note.t).toBe("p");
    expect(note.x).toBe("Perfect length");
  });

  it("boundary: exactly -2 returns 'c', not 'w'", () => {
    const note = inseamNote(29, 31); // d = -2
    expect(note.t).toBe("c");
  });
});
