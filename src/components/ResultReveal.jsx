import './result-reveal.css';

export default function ResultReveal({ winner, show }) {
  return (
    <div className="result-reveal" aria-live="polite">
      {show && winner && (
        <div className="result-reveal__content" key={winner}>
          <span className="result-reveal__label">A roleta escolheu</span>
          <span className="result-reveal__winner">{winner}</span>
        </div>
      )}
    </div>
  );
}
