import { OPTIONS } from '../data/licenses'
import { PrimaryButton, SecondaryButton } from '../components/Button'

const btnStyle = {
  width: 46, height: 46, borderRadius: 8,
  border: '1px solid var(--border)', background: 'var(--bg-card)',
  color: 'var(--text-primary)', fontSize: '22px', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.15s', fontFamily: 'var(--font-body)',
}

export default function Step4({ state, setState, onNext, onBack }) {
  const opt = OPTIONS.find(o => o.id === state.optionId)
  const qty = state.qty || 1
  const setQty = v => setState(s => ({ ...s, qty: Math.max(1, parseInt(v) || 1) }))
  const delivery = state.delivery === 'osd' ? 'OSD' : 'Pen Drive'
  const m = state.delivery

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Informe quantas licenças você precisa. A quantidade será aplicada a todas as licenças do pedido.
      </p>

      {/* Quantity input */}
      <div style={{
        padding: '24px 22px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12, marginBottom: 24,
      }}>
        <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.08em', marginBottom: 16, fontFamily: 'var(--font-display)' }}>
          QUANTIDADE DE LICENÇAS
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button style={btnStyle} onClick={() => setQty(qty - 1)}>−</button>
          <input
            type="number" value={qty} min={1}
            onChange={e => setQty(e.target.value)}
            style={{
              width: 80, height: 46, textAlign: 'center',
              background: 'var(--bg-input)', border: '1px solid var(--accent-border)',
              borderRadius: 8, color: 'var(--text-primary)',
              fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-body)', outline: 'none',
            }}
          />
          <button style={btnStyle} onClick={() => setQty(qty + 1)}>+</button>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            {qty === 1 ? 'unidade' : 'unidades'}
          </span>
        </div>
      </div>

      {/* Live preview */}
      <div style={{
        padding: '18px 20px',
        background: 'rgba(0,153,153,0.05)',
        border: '1px solid var(--accent-border)',
        borderRadius: 10, marginBottom: 28,
      }}>
        <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-accent)', letterSpacing: '0.1em', marginBottom: 12, fontFamily: 'var(--font-display)' }}>
          RESUMO DO PEDIDO
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Main license */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-display)', minWidth: 28 }}>{qty}x</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{opt?.licenses.main.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{delivery}</div>
              </div>
            </div>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '12px',
              background: 'rgba(0,153,153,0.1)', border: '1px solid var(--accent-border)',
              color: 'var(--text-accent)', padding: '3px 10px', borderRadius: 5,
              whiteSpace: 'nowrap',
            }}>
              {m === 'osd' ? opt?.licenses.main.osd : opt?.licenses.main.pen}
            </span>
          </div>

          {/* Safety if selected */}
          {state.safety && (
            <>
              <div style={{ height: 1, background: 'rgba(0,153,153,0.15)' }} />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, animation: 'fadeIn 0.2s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-display)', minWidth: 28 }}>{qty}x</span>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{opt?.licenses.safety.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{delivery}</div>
                  </div>
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '12px',
                  background: 'rgba(0,153,153,0.1)', border: '1px solid var(--accent-border)',
                  color: 'var(--text-accent)', padding: '3px 10px', borderRadius: 5,
                  whiteSpace: 'nowrap',
                }}>
                  {m === 'osd' ? opt?.licenses.safety.osd : opt?.licenses.safety.pen}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext}>Ver especificação →</PrimaryButton>
      </div>
    </div>
  )
}
