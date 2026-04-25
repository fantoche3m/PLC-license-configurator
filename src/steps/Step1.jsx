import { useState } from 'react'
import Tooltip from '../components/Tooltip'
import { PrimaryButton } from '../components/Button'
import { OPTIONS } from '../data/licenses'
import { S7_1200, S7_1500, S7_300 } from '../assets/plcImages'


const IMAGES = { S7_1200, S7_1500, S7_300 }

export default function Step1({ state, setState, onNext }) {
  const sel = state.optionId

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Selecione a licença de engenharia de acordo com os CLPs que você precisa programar.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
        marginBottom: '2rem',
      }}>
        {OPTIONS.map(opt => {
          const selected = sel === opt.id
          const img = IMAGES[opt.imageName]
          return (
            <div
              key={opt.id}
              onClick={() => setState(s => ({ ...s, optionId: opt.id }))}
              style={{
                position: 'relative',
                borderRadius: 14,
                border: selected ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
                background: selected ? 'rgba(0,153,153,0.06)' : 'var(--bg-card)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                overflow: 'hidden',
                boxShadow: selected ? 'var(--shadow-accent)' : 'var(--shadow)',
                transform: selected ? 'translateY(-2px)' : 'none',
              }}
              onMouseEnter={e => { if (!selected) { e.currentTarget.style.borderColor = 'rgba(0,153,153,0.25)'; e.currentTarget.style.background = 'var(--bg-card-hover)' } }}
              onMouseLeave={e => { if (!selected) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-card)' } }}
            >
              {/* Accent top bar */}
              <div style={{
                height: 3,
                background: `linear-gradient(90deg, ${opt.tagColor}, transparent)`,
                opacity: selected ? 1 : 0.4,
                transition: 'opacity 0.2s',
              }} />

              {/* Selected checkmark */}
              {selected && (
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  width: 22, height: 22, borderRadius: '50%',
                  background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, color: '#fff', fontWeight: 700,
                  animation: 'fadeIn 0.15s ease',
                }}>✓</div>
              )}

              {/* Image area */}
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '24px 20px', minHeight: 160,
                borderBottom: '1px solid var(--border)',
              }}>
                <img
                  src={img}
                  alt={opt.title}
                  style={{
                    maxHeight: 130, maxWidth: '100%',
                    objectFit: 'contain',
                    filter: selected ? 'none' : 'grayscale(20%) brightness(0.9)',
                    transition: 'filter 0.2s',
                    borderRadius: 4,
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '18px 20px 20px' }}>
                {/* Tag + badge row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-display)',
                    color: opt.tagColor, letterSpacing: '0.1em',
                    background: `${opt.tagColor}18`,
                    border: `1px solid ${opt.tagColor}33`,
                    padding: '2px 8px', borderRadius: 20,
                  }}>{opt.tag}</span>
                  {opt.badge && (
                    <span style={{
                      fontSize: 10, fontWeight: 600,
                      color: opt.badgeColor, letterSpacing: '0.04em',
                      background: `${opt.badgeColor}12`,
                      border: `1px solid ${opt.badgeColor}30`,
                      padding: '2px 8px', borderRadius: 20,
                    }}>{opt.badge}</span>
                  )}
                </div>

                {/* Title */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginBottom: 6 }}>
                  <h3 style={{
                    fontSize: '16px', fontWeight: 700,
                    color: selected ? 'var(--text-accent)' : 'var(--text-primary)',
                    fontFamily: 'var(--font-display)', letterSpacing: '0.01em',
                    lineHeight: 1.25, flex: 1, transition: 'color 0.2s',
                  }}>{opt.title}</h3>
                  <Tooltip text={opt.tooltip} />
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 14 }}>
                  {opt.description}
                </p>

                {/* Programs list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', fontFamily: 'var(--font-display)' }}>
                    PROGRAMA:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {opt.programs.map(p => (
                      <span key={p} style={{
                        fontSize: '12px', fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        color: selected ? 'var(--text-accent)' : 'var(--text-secondary)',
                        background: selected ? 'rgba(0,153,153,0.1)' : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${selected ? 'rgba(0,153,153,0.25)' : 'var(--border)'}`,
                        padding: '3px 10px', borderRadius: 5,
                        transition: 'all 0.2s',
                      }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <PrimaryButton onClick={onNext} disabled={!sel}>
        Próximo →
      </PrimaryButton>
    </div>
  )
}
