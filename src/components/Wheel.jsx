import { useEffect, useRef } from 'react';
import { buildWheelSlices, WHEEL_LABEL_TEXT_COLOR } from '../utils/wheel-geometry.js';
import './wheel.css';

export default function Wheel({ items, currentRotation, canSpin, onSpin, onSpinEnd }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const handleTransitionEnd = (event) => {
      if (event.target !== svg || event.propertyName !== 'transform') return;
      onSpinEnd();
    };

    svg.addEventListener('transitionend', handleTransitionEnd);
    return () => svg.removeEventListener('transitionend', handleTransitionEnd);
  }, [onSpinEnd]);

  const slices = buildWheelSlices(items);

  const handleSvgClick = () => {
    if (canSpin) onSpin();
  };

  return (
    <div className="wheel-wrap">
      <div className="wheel-pointer" aria-hidden="true" />
      <svg
        ref={svgRef}
        className="wheel-svg"
        viewBox="0 0 400 400"
        style={{ transform: `rotate(${currentRotation}deg)` }}
        onClick={handleSvgClick}
        role="img"
        aria-label="Roleta de itens"
      >
        {slices.map((slice) => (
          <g key={slice.key}>
            <path d={slice.path} fill={slice.color} stroke="var(--color-bg)" strokeWidth="2" />
            <text
              transform={slice.labelTransform}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={slice.labelFontSize}
              fontFamily="var(--font-ui)"
              fill={WHEEL_LABEL_TEXT_COLOR}
            >
              {slice.label}
            </text>
          </g>
        ))}
      </svg>
      <button type="button" className="wheel-hub" onClick={onSpin} disabled={!canSpin}>
        Girar
      </button>
    </div>
  );
}
