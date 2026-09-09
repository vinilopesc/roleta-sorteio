import { getSliceColor } from '../styles/tokens.js';

const WHEEL_CENTER_X = 200;
const WHEEL_CENTER_Y = 200;
const WHEEL_RADIUS = 180;
const LABEL_RADIUS = 118;
const LABEL_TEXT_COLOR = '#F5EFE1';

const LABEL_SIZE_TIERS = [
  { maxItems: 6, maxChars: 14, fontSize: 18 },
  { maxItems: 10, maxChars: 10, fontSize: 14 },
  { maxItems: Infinity, maxChars: 7, fontSize: 11 },
];

export const WHEEL_LABEL_TEXT_COLOR = LABEL_TEXT_COLOR;

function polarToCartesian(angleDeg, radius) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: WHEEL_CENTER_X + radius * Math.cos(angleRad),
    y: WHEEL_CENTER_Y + radius * Math.sin(angleRad),
  };
}

function getLabelSizing(itemCount) {
  return LABEL_SIZE_TIERS.find((tier) => itemCount <= tier.maxItems);
}

function truncateLabel(text, maxChars) {
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars - 1)}…`;
}

function buildSlicePath(startAngle, endAngle) {
  const start = polarToCartesian(startAngle, WHEEL_RADIUS);
  const end = polarToCartesian(endAngle, WHEEL_RADIUS);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${WHEEL_CENTER_X},${WHEEL_CENTER_Y} L ${start.x},${start.y} A ${WHEEL_RADIUS},${WHEEL_RADIUS} 0 ${largeArcFlag} 1 ${end.x},${end.y} Z`;
}

function buildLabelTransform(midAngle) {
  const rotation = `rotate(${midAngle - 90}, ${WHEEL_CENTER_X}, ${WHEEL_CENTER_Y})`;
  const offset = `translate(${WHEEL_CENTER_X + LABEL_RADIUS}, ${WHEEL_CENTER_Y})`;
  return `${rotation} ${offset}`;
}

export function buildWheelSlices(items) {
  const sliceAngle = items.length > 0 ? 360 / items.length : 0;
  const { maxChars, fontSize } = getLabelSizing(items.length);

  return items.map((item, index) => {
    const startAngle = index * sliceAngle;
    const midAngle = startAngle + sliceAngle / 2;
    const endAngle = startAngle + sliceAngle;

    return {
      key: `${item}-${index}`,
      path: buildSlicePath(startAngle, endAngle),
      color: getSliceColor(index),
      label: truncateLabel(item, maxChars),
      labelFontSize: fontSize,
      labelTransform: buildLabelTransform(midAngle),
    };
  });
}
