import { useRoulette } from './hooks/useRoulette.js';
import Header from './components/Header.jsx';
import Wheel from './components/Wheel.jsx';
import ResultReveal from './components/ResultReveal.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import Footer from './components/Footer.jsx';
import './app.css';

export default function App() {
  const {
    items,
    currentRotation,
    canSpin,
    removeAfterDraw,
    winner,
    showResult,
    addItem,
    removeItem,
    spin,
    onSpinEnd,
    toggleRemoveAfterDraw,
  } = useRoulette();

  return (
    <>
      <Header />
      <div className="app-layout">
        <main className="wheel-area">
          <Wheel
            items={items}
            currentRotation={currentRotation}
            canSpin={canSpin}
            onSpin={spin}
            onSpinEnd={onSpinEnd}
          />
          <ResultReveal winner={winner} show={showResult} />
        </main>
        <aside className="control-area">
          <ControlPanel
            items={items}
            onAdd={addItem}
            onRemove={removeItem}
            removeAfterDraw={removeAfterDraw}
            onToggleRemove={toggleRemoveAfterDraw}
            onSpin={spin}
            canSpin={canSpin}
          />
        </aside>
      </div>
      <Footer />
    </>
  );
}
