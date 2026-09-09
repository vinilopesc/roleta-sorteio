import { useCallback, useEffect, useRef, useState } from 'react';

const INITIAL_ITEMS = ['Pizza', 'Sushi', 'Hambúrguer', 'Massa'];
const MIN_ITEMS_TO_SPIN = 2;
const FULL_CIRCLE_DEGREES = 360;
const EXTRA_SPINS_MIN = 4;
const EXTRA_SPINS_RANDOM_RANGE = 2;
const ITEMS_STORAGE_KEY = 'roleta:items';
const REMOVE_AFTER_DRAW_STORAGE_KEY = 'roleta:removeAfterDraw';

function loadStoredItems() {
  try {
    const stored = localStorage.getItem(ITEMS_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ITEMS;
  } catch {
    return INITIAL_ITEMS;
  }
}

function loadStoredRemoveAfterDraw() {
  try {
    return localStorage.getItem(REMOVE_AFTER_DRAW_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function useRoulette() {
  const [items, setItems] = useState(loadStoredItems);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [removeAfterDraw, setRemoveAfterDraw] = useState(loadStoredRemoveAfterDraw);
  const [winner, setWinner] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const pendingWinnerIndex = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // localStorage indisponível (modo privado, quota etc.) — segue sem persistir
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(REMOVE_AFTER_DRAW_STORAGE_KEY, String(removeAfterDraw));
    } catch {
      // localStorage indisponível — segue sem persistir
    }
  }, [removeAfterDraw]);

  const canSpin = items.length >= MIN_ITEMS_TO_SPIN && !isSpinning;

  const addItem = useCallback((text) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;
    setItems((prevItems) => [...prevItems, trimmedText]);
  }, []);

  const removeItem = useCallback((index) => {
    setItems((prevItems) => prevItems.filter((_, itemIndex) => itemIndex !== index));
  }, []);

  const spin = useCallback(() => {
    if (!canSpin) return;

    const winnerIndex = Math.floor(Math.random() * items.length);
    const sliceAngle = FULL_CIRCLE_DEGREES / items.length;
    const winnerMidAngle = winnerIndex * sliceAngle + sliceAngle / 2;
    const extraSpins = EXTRA_SPINS_MIN + Math.floor(Math.random() * EXTRA_SPINS_RANDOM_RANGE);

    // O ponteiro fica fixo no topo (0deg): giramos a roleta até o meio da
    // fatia sorteada chegar ali, sempre somando (nunca subtraindo) a partir
    // da rotação atual para preservar o sentido do giro.
    const targetAngle = (FULL_CIRCLE_DEGREES - winnerMidAngle + FULL_CIRCLE_DEGREES) % FULL_CIRCLE_DEGREES;
    const angleToTarget =
      ((targetAngle - (currentRotation % FULL_CIRCLE_DEGREES)) + FULL_CIRCLE_DEGREES) % FULL_CIRCLE_DEGREES;

    pendingWinnerIndex.current = winnerIndex;
    setCurrentRotation(currentRotation + extraSpins * FULL_CIRCLE_DEGREES + angleToTarget);
    setIsSpinning(true);
    setShowResult(false);
  }, [canSpin, items.length, currentRotation]);

  const onSpinEnd = useCallback(() => {
    const winnerIndex = pendingWinnerIndex.current;
    pendingWinnerIndex.current = null;
    if (winnerIndex === null) {
      setIsSpinning(false);
      return;
    }

    setWinner(items[winnerIndex]);
    setShowResult(true);
    setIsSpinning(false);

    if (removeAfterDraw) {
      setItems((prevItems) => prevItems.filter((_, itemIndex) => itemIndex !== winnerIndex));
    }
  }, [items, removeAfterDraw]);

  const toggleRemoveAfterDraw = useCallback(() => {
    setRemoveAfterDraw((prevValue) => !prevValue);
  }, []);

  return {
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
  };
}
