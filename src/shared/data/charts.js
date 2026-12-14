/** Axis labels, series values and geometry used by the chart components. */
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Registrations (in thousands) for the dark bar chart on /users (read off the Figma bars). */
export const REGISTRATIONS = [23, 16, 44, 16, 55, 72, 98, 72, 98, 58, 44, 72];

/** Control points of the smooth enrollment line (dashboard home). */
export const ENROLL_POINTS = [
  [62, 112], [109, 112], [156, 163], [181, 163], [199, 188], [221, 188], [264, 138], [287, 138],
  [309, 163], [334, 163], [369, 211], [394, 211], [414, 188], [439, 188], [529, 81], [574, 138],
  [599, 138], [619, 163], [649, 163], [684, 115], [719, 115], [764, 188], [799, 188], [819, 163],
  [854, 163], [874, 211], [914, 211], [949, 138], [984, 138], [1004, 163], [1079, 163],
];

/**
 * Registration bar-chart geometry taken from the Figma frame:
 * card 1090x411, bars 73px wide on an 84.3px pitch, 2.5px per 1k registrations,
 * 26px "ghost" cap above every bar.
 */
export const REG = {
  w: 1090,
  h: 411,
  left: 64,
  pitch: 84.27,
  bar: 73,
  base: 345,
  k: 2.5,
  cap: 26,
  highlight: 5,
};
