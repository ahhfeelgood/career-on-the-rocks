import { siteConfig } from '../config.js'

export default function Top3Detail({ top3Cards, answers, onChangeAnswer, onFinish }) {
  const allFilled = top3Cards.every((card) => (answers[card.id] || '').trim().length > 0)

  return (
    <div className="screen detail-screen">
      <div className="eyebrow">Top 3 · 具體化</div>
      <h2 className="screen-title">說清楚一點</h2>

      <div className="detail-list scroll-area">
        {top3Cards.map((card, i) => (
          <div className="detail-item" key={card.id}>
            <div className="detail-index">0{i + 1}</div>
            <div className="pill-category">{card.category}</div>
            <div className="detail-name">{card.card_name}</div>
            <div className="detail-question">
              {siteConfig.detailQuestion}
            </div>
            <textarea
              className="detail-textarea"
              rows={3}
              placeholder="寫下具體的行為或畫面……"
              value={answers[card.id] || ''}
              onChange={(e) => onChangeAnswer(card.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="bottom-actions">
        <button className="btn btn-primary" onClick={onFinish} disabled={!allFilled}>
          查看最終結果
        </button>
        {!allFilled && <div className="hint-banner center">每一張都要寫下具體答案，才能繼續。</div>}
      </div>
    </div>
  )
}
