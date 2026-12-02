export const barWidth = 380;
export const barHeight = 52;
export const rightGap = 24;

export function findBarBounds({ width }) {
  const shown = Math.max(Math.min(barWidth, width), 0);
  return {
    x: Math.max(width - shown - rightGap, 0),
    y: 0,
    width: shown,
    height: barHeight,
  };
}

export function countLabel({ active, matches }) {
  if (!Number.isInteger(matches)) return '';
  return `${matches ? active : 0}/${matches}`;
}
