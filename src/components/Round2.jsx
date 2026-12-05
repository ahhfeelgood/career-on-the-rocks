export default function Round2({ candidateCards, selected, onToggle, onConfirm }) {
  const count = selected.length
  const atLimit = count >= 10

  return (
    <div className="screen select-screen">
      <div className="eyebrow">Round 2</div>
      <h2 className="screen-title">從留下的卡牌中，選出 Top 10</h2>

      <div className="select-counter">
        <span className={atLimit ? 'count-hot' : ''}>{count}</span> / 10 已選
      </div>

      {count < 10 && (
        <div className="hint-banner">未滿 10 張也可以繼續，但建議再想想有沒有漏掉的。</div>
      )}

      <div className="select-list scroll-area">
        {candidateCards.map((card) => {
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
          確認 Top 10
        </button>
      </div>
    </div>
  )
}
