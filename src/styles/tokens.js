export const SLICE_COLORS = [
  '#2F6F6E',
  '#D9A544',
  '#6B4A73',
  '#B4552F',
  '#3F6B4A',
  '#2A3E5C',
];

export function getSliceColor(index) {
  return SLICE_COLORS[index % SLICE_COLORS.length];
}
