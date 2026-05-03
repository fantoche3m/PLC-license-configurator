import { OPTIONS } from '../data/licenses'
import { PrimaryButton, SecondaryButton } from '../components/Button'

export default function Step3({ state, setState, onNext, onBack }) {
  const opt = OPTIONS.find(o => o.id === state.optionId)
  const isBasic = opt?.showG2Alert
  const sel = (v) => setState(s => ({ ...s, safety: v }))

  const handleNext = () => {
    if (isBasic) setState(s => ({ ...s, safety: false }))
    onNext()
  }

  return (
    <div className="animate-in">
      {/* Safety explanation */}
      <div style={{
        padding: '16px 18px',
        background: 'rgba(0,153,153,0.05)',
        border: '1px solid var(--accent-border)',
        borderRadius: 10,
        marginBottom: 20,
      }}>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          A licença <strong style={{ color: 'var(--text-primary)' }}>STEP 7 Safety</strong> é necessária para programar lógicas de segurança funcional (SIL/PLe) em CPUs do tipo Safety — identificadas pela letra <strong style={{ color: 'var(--text-accent)', fontFamily: 'var(--font-mono)' }}>F</strong> no modelo (ex: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-accent)', fontSize: 13 }}>CPU 1515F</span>, <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-accent)', fontSize: 13 }}>CPU 1212FC</span>). Sem esta licença, não é possível criar ou editar blocos de programa de segurança no TIA Portal.
        </p>
      </div>

      {/* Info — only for Basic */}
      {isBasic && (
        <div style={{
          padding: '14px 18px',
          background: 'rgba(0,153,153,0.05)',
          border: '1px solid var(--accent-border)',
          borderRadius: 10,
          marginBottom: 32,
          display: 'flex', gap: 12, alignItems: 'flex-start',
          animation: 'fadeIn 0.2s ease',
        }}>
          <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>ℹ️</span>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Licença safety já é inclusa no STEP 7 Basic, sendo assim não é necessário especificar uma licença safety separada.
          </p>
        </div>
      )}

      {/* Yes / No — hidden for Basic */}
      {!isBasic && (
        <>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.65 }}>
            Deseja adicionar a licença <strong style={{ color: 'var(--text-primary)' }}>STEP 7 Safety</strong>?
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: '2rem', maxWidth: 400 }}>
            {[
              { v: true,  label: 'Sim', desc: 'Adicionar licença Safety', icon: '🛡️' },
              { v: false, label: 'Não', desc: 'Continuar sem Safety',     icon: '✗' },
            ].map(opt => {
              const selected = state.safety === opt.v
              return (
                <div key={String(opt.v)} onClick={() => sel(opt.v)} style={{
                  padding: '18px 16px', borderRadius: 10, cursor: 'pointer',
                  border: selected ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
                  background: selected ? 'rgba(0,153,153,0.07)' : 'var(--bg-card)',
                  transition: 'all 0.18s', textAlign: 'center',
                  boxShadow: selected ? 'var(--shadow-accent)' : 'var(--shadow)',
                }}
                onMouseEnter={e => { if (!selected) e.currentTarget.style.borderColor = 'rgba(0,153,153,0.25)' }}
                onMouseLeave={e => { if (!selected) e.currentTarget.style.borderColor = 'var(--border)' }}
                >
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{opt.icon}</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-display)', color: selected ? 'var(--text-accent)' : 'var(--text-primary)', marginBottom: 4 }}>
                    {opt.label}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{opt.desc}</div>
                </div>
              )
            })}
          </div>
        </>
      )}

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={handleNext} disabled={!isBasic && (state.safety === null || state.safety === undefined)}>
          Próximo →
        </PrimaryButton>
      </div>
    </div>
  )
}
