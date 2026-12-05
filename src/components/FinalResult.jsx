import { siteConfig } from '../config.js'

export default function FinalResult({ top3Cards, answers, top10Cards, categoryCounts, onReset }) {
  return (
    <div className="screen final-screen">
      <div className="eyebrow">最終結果</div>
      <h2 className="screen-title">你的 Top 3</h2>

      <div className="final-top3">
        {top3Cards.map((card, i) => (
          <div className="final-card" key={card.id}>
            <div className="final-card-rank">{i + 1}</div>
            <div className="final-card-body">
              <div className="pill-category">{card.category}</div>
              <div className="final-card-name">{card.card_name}</div>
              <div className="final-card-answer">{answers[card.id]}</div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="final-subtitle">Top 10 清單</h3>
      <div className="pill-list">
        {top10Cards.map((card) => (
          <div className="pill-item" key={card.id}>
            <span className="pill-category">{card.category}</span>
            <span className="pill-name">{card.card_name}</span>
          </div>
        ))}
      </div>

      <h3 className="final-subtitle">六大類統計</h3>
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

      <div className="final-footer">
        <div className="final-instruction">{siteConfig.finalNote}</div>
        <button className="btn btn-ghost reset-btn" onClick={onReset}>重新開始</button>
      </div>
    </div>
  )
}
