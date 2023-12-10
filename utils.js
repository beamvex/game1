export const COLS = 9;

export function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

export function getGridPoint(idx) {

  return [idx % COLS, Math.floor(idx / COLS)];

}