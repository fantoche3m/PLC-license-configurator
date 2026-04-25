import { PrimaryButton, SecondaryButton } from '../components/Button'

const OPTIONS = [
  {
    id: 'osd',
    icon: '📧',
    label: 'OSD — Download',
    sublabel: 'Online Software Delivery',
    desc: 'A licença é entregue digitalmente por e-mail. Disponível em minutos.',
    badge: '⚡ Entrega mais rápida',
    badgeColor: 'var(--accent)',
  },
  {
    id: 'pen',
    icon: '💾',
    label: 'Pen Drive',
    sublabel: 'Mídia física',
    desc: 'Mídia física enviada com a licença gravada. Prazo sujeito a envio.',
    badge: 'Envio físico',
    badgeColor: 'var(--text-muted)',
  },
]

export default function Step2({ state, setState, onNext, onBack }) {
  const sel = (v) => setState(s => ({ ...s, delivery: v }))

  return (
    <div className="animate-in">
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.65 }}>
        Escolha como deseja receber sua licença. Esta escolha se aplica a <strong style={{ color: 'var(--text-primary)' }}>todas</strong> as licenças do pedido.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))', gap: 14, marginBottom: '2rem' }}>
        {OPTIONS.map(opt => {
          const selected = state.delivery === opt.id
          return (
            <div
              key={opt.id}
              onClick={() => sel(opt.id)}
              style={{
                padding: '22px 20px',
                borderRadius: 12,
                border: selected ? '1.5px solid var(--border-selected)' : '1px solid var(--border)',
                background: selected ? 'rgba(0,153,153,0.07)' : 'var(--bg-card)',
                cursor: 'pointer', transition: 'all 0.18s',
                boxShadow: selected ? 'var(--shadow-accent)' : 'var(--shadow)',
                transform: selected ? 'translateY(-2px)' : 'none',
              }}
              onMouseEnter={e => { if (!selected) { e.currentTarget.style.borderColor = 'rgba(0,153,153,0.25)' } }}
              onMouseLeave={e => { if (!selected) { e.currentTarget.style.borderColor = 'var(--border)' } }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{opt.icon}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-display)', color: selected ? 'var(--text-accent)' : 'var(--text-primary)', marginBottom: 2 }}>
                {opt.label}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: 10, fontFamily: 'var(--font-mono)' }}>
                {opt.sublabel}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 12 }}>
                {opt.desc}
              </p>
              <span style={{ fontSize: '12px', fontWeight: 600, color: opt.badgeColor }}>
                {opt.badge}
              </span>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={onNext} disabled={!state.delivery}>Próximo →</PrimaryButton>
      </div>
    </div>
  )
}
