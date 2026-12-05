export default function Round3({ top10Cards, selected, onToggle, onConfirm }) {
  const count = selected.length
  const atLimit = count >= 3

  return (
    <div className="screen select-screen">
      <div className="eyebrow">Round 3</div>
      <h2 className="screen-title">從 Top 10 中，選出 Top 3</h2>

      <div className="select-counter">
        <span className={atLimit ? 'count-hot' : ''}>{count}</span> / 3 已選
      </div>

      <div className="select-list scroll-area">
        {top10Cards.map((card) => {
          const isSelected = selected.includes(card.id)
          const disabled = !isSelected && atLimit
          return (
            <button
              key={card.id}
              className={`select-item${isSelected ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}`}
              onClick={() => !disabled && onToggle(card.id)}
              disabled={disabled}
            >
              <span className="select-check">{isSelected ? '✓' : ''}</span>
              <span className="pill-category">{card.category}</span>
              <span className="pill-name">{card.card_name}</span>
            </button>
          )
        })}
      </div>

      <div className="bottom-actions">
        <button className="btn btn-primary" onClick={onConfirm} disabled={count === 0}>
          確認 Top 3
        </button>
      </div>
    </div>
  )
}
