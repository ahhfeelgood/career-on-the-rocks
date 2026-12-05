export default function Top10Result({ top10Cards, categoryCounts, onNext }) {
  return (
    <div className="screen result-screen">
      <div className="eyebrow">Top 10 · 觀照</div>
      <h2 className="screen-title">你選出的 Top 10</h2>

      <div className="pill-list scroll-area">
        {top10Cards.map((card) => (
          <div className="pill-item" key={card.id}>
            <span className="pill-category">{card.category}</span>
            <span className="pill-name">{card.card_name}</span>
          </div>
        ))}
      </div>

      <div className="stat-block">
        {Object.entries(categoryCounts).map(([category, count]) => (
          <div className="stat-row" key={category}>
            <span className="stat-label">{category}</span>
            <span className="stat-bar-track">
              <span
                className="stat-bar-fill"
                style={{ width: `${Math.min(count, 10) * 10}%` }}
              />
            </span>
            <span className="stat-count">{count}</span>
          </div>
        ))}
      </div>

      <div className="bottom-actions">
        <button className="btn btn-primary" onClick={onNext}>進入 Top 3</button>
      </div>
    </div>
  )
}
