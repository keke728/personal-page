// Hand-drawn letters as single brush strokes. Baseline at y=58, x-height at about y=30.
const glyphs: Record<string, { d: string; w: number }> = {
  H: { w: 47, d: 'M8 12Q7 35 8 58M43 8Q41 34 42 58M3 39Q24 33 48 33' },
  I: { w: 3, d: 'M2 11Q0 34 2 58' },
  K: { w: 34, d: 'M2 10Q0 34 2 58M33 11Q18 32 3 37M12 33Q22 48 36 57' },
  a: { w: 28, d: 'M21 35C15 24 0 30 0 45C0 61 17 60 21 44M22 30L22 50Q23 58 29 56' },
  d: { w: 24, d: 'M20 37C13 26 0 32 0 46C0 61 16 60 21 46M23 7Q21 34 23 58' },
  e: { w: 25, d: 'M1 45C17 45 24 38 20 32C14 24 0 30 0 44C0 60 16 61 26 51' },
  h: { w: 21, d: 'M1 8Q-1 34 1 58M1 45C5 29 21 26 21 41L21 58' },
  k: { w: 24, d: 'M1 7Q-1 34 1 58M21 29Q12 42 2 43M9 41Q15 51 25 57' },
  l: { w: 12, d: 'M2 7Q0 32 2 48Q4 59 13 55' },
  m: { w: 38, d: 'M1 31L1 58M1 44C5 29 19 26 19 40L19 58M19 44C23 29 37 26 37 41L38 58' },
  n: { w: 21, d: 'M1 31L1 58M1 45C5 29 21 26 21 41L21 58' },
  o: { w: 24, d: 'M14 29C4 27 0 36 0 45C0 62 24 61 24 43C24 32 18 28 10 31' },
  s: { w: 19, d: 'M18 33C11 26 0 30 3 38C6 44 20 44 18 52C16 60 4 60 -1 54' },
  t: { w: 18, d: 'M8 14L8 49Q9 59 19 55M-1 30L18 28' },
  u: { w: 23, d: 'M0 30L0 47C1 61 17 60 21 46M22 30L23 58' },
  w: { w: 36, d: 'M0 30C0 48 4 58 9 57C15 56 18 46 18 36C18 50 22 58 28 57C35 55 38 42 35 30' },
  y: { w: 22, d: 'M0 30C0 46 6 53 12 50C18 48 21 40 22 30C22 56 21 75 9 75Q3 75 0 69' },
  '!': { w: 5, d: 'M5 11L2 41M1 57L1 58' },
  '’': { w: 4, d: 'M4 8Q5 15 0 20' },
  ' ': { w: 10, d: '' },
};

// Small tilts keep repeated letters from looking typed.
const tilts = [-2, 1.5, -1, 2.5, -2.5, 1, 0];

export function letter(text: string, gap = 12) {
  let x = 0;
  const strokes = [...text].map((character, i) => {
    const { d, w } = glyphs[character];
    const stroke = { d, transform: `translate(${x} ${i % 2 ? 1 : -1}) rotate(${tilts[i % tilts.length]} ${w / 2} 44)` };
    x += w + gap;
    return stroke;
  }).filter(stroke => stroke.d);
  return { strokes, width: x - gap };
}
