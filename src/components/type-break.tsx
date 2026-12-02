'use client'

import { useState, type CSSProperties } from 'react'

const words = ['Design', 'Build', 'Tinker', 'Refine', 'Ship', 'Repeat'] as const

function fragmentStyle(index: number, length: number): CSSProperties {
  const position = index - (length - 1) / 2
  return {
    '--dx': `${position * 27 + Math.sin(index * 2.3) * 20}px`,
    '--dy': `${-38 - ((index * 31) % 65)}px`,
    '--rotation': `${position * 15 + (index % 2 ? 24 : -24)}deg`,
    '--delay': `${index * 14}ms`,
  } as CSSProperties
}

export function TypeBreak() {
  const [hits, setHits] = useState<ReadonlySet<string>>(new Set())
  const complete = hits.size === words.length

  function shoot(word: string) {
    setHits((previous) => {
      if (previous.has(word)) return previous
      return new Set([...previous, word])
    })
  }

  return (
    <div className="type-break">
      <div className="lab-caption">
        <div>
          <h3>Type break</h3>
          <p>Tap or focus a word and press Enter to scatter its letters.</p>
        </div>
        <span className="mono-label">02 / 02</span>
      </div>
      <div className="type-break-arena">
        <div className="game-hud">
          <output aria-live="polite" className="game-score">
            {complete ? 'All clear!' : `${hits.size} / ${words.length} hit`}
          </output>
          <button className="game-reset" onClick={() => setHits(new Set())} type="button">
            <span aria-hidden="true">↺</span> Reset
          </button>
        </div>
        <div className="word-targets">
          {words.map((word) => {
            const hit = hits.has(word)
            return (
              <button
                key={word}
                type="button"
                className={`word-target${hit ? ' is-hit' : ''}`}
                aria-label={hit ? `${word}, cleared` : `Shoot ${word}`}
                aria-disabled={hit}
                onClick={() => shoot(word)}
              >
                <span className="word-letters" aria-hidden="true">
                  {Array.from(word).map((letter, index) => (
                    <span
                      key={index}
                      className="word-letter"
                      style={fragmentStyle(index, word.length)}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        <span className="arena-crosshair" aria-hidden="true">
          +
        </span>
        <span className="game-instruction" aria-hidden="true">
          {complete ? 'Nice. Go again?' : 'Click to shoot'}
        </span>
      </div>
    </div>
  )
}
