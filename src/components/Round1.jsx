export default function Round1({ card, index, total, onKeep, onDrop }) {
  if (!card) return null
  const pct = Math.round((index / total) * 100)

  return (
    <div className="screen round1-screen">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-label">{index + 1} / {total}</div>

      <div className="card-stage">
        <div className="value-card" key={card.id}>
          <div className="value-card-category">{card.category}</div>
          <div className="value-card-name">{card.card_name}</div>
        </div>
      </div>

      <div className="round1-actions">
        <button className="btn btn-drop" onClick={onDrop}>放掉</button>
        <button className="btn btn-keep" onClick={onKeep}>留下</button>
      </div>
    </div>
  )
}
