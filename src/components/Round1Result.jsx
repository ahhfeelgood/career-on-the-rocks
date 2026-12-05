export default function Round1Result({ keptCards, onNext }) {
  return (
    <div className="screen result-screen">
      <div className="eyebrow">Round 1 · 完成</div>
      <h2 className="screen-title">你第一輪留下了 {keptCards.length} 張。</h2>

      <div className="pill-list scroll-area">
        {keptCards.map((card) => (
          <div className="pill-item" key={card.id}>
            <span className="pill-category">{card.category}</span>
            <span className="pill-name">{card.card_name}</span>
          </div>
        ))}
      </div>

      <div className="bottom-actions">
        <button className="btn btn-primary" onClick={onNext}>進入 Top 10</button>
      </div>
    </div>
  )
}
