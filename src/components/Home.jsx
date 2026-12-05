import { Fragment } from 'react'
import { siteConfig } from '../config.js'

export default function Home({ onStart }) {
  return (
    <div className="screen home-screen">
      <div className="home-top">
        <div className="ice-glyph">🥃</div>
        <div className="eyebrow">{siteConfig.eyebrow}</div>
        <h1 className="home-title">
          {siteConfig.titleLines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
      </div>

      <p className="home-copy">
        {siteConfig.homeCopy.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>

      <div className="home-bottom">
        <button className="btn btn-primary home-go" onClick={onStart}>
          GO
        </button>
      </div>
    </div>
  )
}
