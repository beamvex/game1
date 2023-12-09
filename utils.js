export const COLS = 10;

export function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

export function getGridPoint(idx) {

  return [idx % COLS, Math.floor(idx / COLS)];

}