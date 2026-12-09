/**
 * Re-maps the colour literals inside a captured stylesheet to the site palette.
 *
 * The captured CSS files are left untouched (capture fidelity); the swap happens
 * only when the sheet is injected, so every hard-coded value follows the palette.
 * Each key is an old colour spelling ("r,g,b" triple or hex), each value its
 * blue-palette replacement. Hex keys are given in upper case; both spellings match.
 */
const PALETTE_SWAP: Record<string, string> = {
  "240,128,110": "63,169,245", // salmon accent -> azure
  "214,96,96": "30,95,216", // dusty rose accent -> deep blue
  "80,58,26": "20,45,100", // brown gold -> dark blue
  "37,27,12": "8,16,44", // deep brown -> deepest navy
  "25,25,25": "11,22,56", // near black -> navy surface
  "56,56,56": "22,41,79", // dark grey -> blue surface
  "191,191,191": "200,215,245", // light grey -> pale blue
  "255,255,255": "245,248,255", // white -> blue-tinted white
  "0,0,0": "6,11,30", // black -> deep navy
  "#F0806E": "#3FA9F5", // salmon accent -> azure
  "#D66060": "#1E5FD8", // dusty rose accent -> deep blue
  "#503A1A": "#142D64", // brown gold -> dark blue
  "#251B0C": "#08102C", // deep brown -> deepest navy
  "#191919": "#0B1638", // near black -> navy surface
  "#383838": "#16294F", // dark grey -> blue surface
  "#BFBFBF": "#C8D7F5", // light grey -> pale blue
  "#FFFFFF": "#F5F8FF", // white -> blue-tinted white
};

export function recolorCapturedCSS(css: string): string {
  let out = css;
  for (const [from, to] of Object.entries(PALETTE_SWAP)) {
    out = out.split(from).join(to);
    const lower = from.toLowerCase();
    if (lower !== from) out = out.split(lower).join(to.toLowerCase());
  }
  return out;
}
