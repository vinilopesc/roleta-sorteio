import { useState } from 'react';
import { getSliceColor } from '../styles/tokens.js';
import './control-panel.css';

export default function ControlPanel({
  items,
  onAdd,
  onRemove,
  removeAfterDraw,
  onToggleRemove,
  onSpin,
  canSpin,
}) {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue('');
  };

  return (
    <div className="control-panel">
      <h1 className="control-panel__title">Roleta</h1>

      <form className="control-panel__form" onSubmit={handleSubmit}>
        <label htmlFor="item-input" className="control-panel__label">
          O que vai entrar na roleta?
        </label>
        <div className="control-panel__input-row">
          <input
            id="item-input"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Digite um item"
          />
          <button type="submit" aria-label="Adicionar item">
            +
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="control-panel__empty">
          Nenhum item ainda. Adicione o primeiro acima.
        </p>
      ) : (
        <ul className="control-panel__list">
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="control-panel__item">
              <span
                className="control-panel__dot"
                style={{ backgroundColor: getSliceColor(index) }}
                aria-hidden="true"
              />
              <span className="control-panel__item-name">{item}</span>
              <button
                type="button"
                className="control-panel__remove"
                onClick={() => onRemove(index)}
                aria-label={`Remover ${item}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <label className="control-panel__checkbox">
        <input
          type="checkbox"
          checked={removeAfterDraw}
          onChange={onToggleRemove}
        />
        Remover item sorteado da roleta
      </label>

      <button
        type="button"
        className="control-panel__spin"
        onClick={onSpin}
        disabled={!canSpin}
      >
        Girar roleta
      </button>

      {items.length < 2 && (
        <p className="control-panel__hint">Adicione pelo menos 2 itens para girar</p>
      )}
    </div>
  );
}
