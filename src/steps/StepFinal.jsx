import * as XLSX from 'xlsx'
import { OPTIONS } from '../data/licenses'
import { PrimaryButton, SecondaryButton } from '../components/Button'

function MlfbTag({ mlfb }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '12px',
      background: 'rgba(0,153,153,0.08)', border: '1px solid rgba(0,153,153,0.22)',
      color: 'var(--text-accent)', padding: '3px 10px', borderRadius: 5,
      letterSpacing: '0.03em', whiteSpace: 'nowrap', display: 'inline-block',
    }}>{mlfb}</span>
  )
}

export default function StepFinal({ state, onBack, onReset }) {
  const opt = OPTIONS.find(o => o.id === state.optionId)
  const m = state.delivery
  const deliveryLabel = m === 'osd' ? 'OSD — Download' : 'Pen Drive'
  const qty = state.qty || 1

  const lines = [
    {
      name: opt.licenses.main.name,
      mlfb: m === 'osd' ? opt.licenses.main.osd : opt.licenses.main.pen,
      qty,
      delivery: deliveryLabel,
    },
    ...(state.safety ? [{
      name: opt.licenses.safety.name,
      mlfb: m === 'osd' ? opt.licenses.safety.osd : opt.licenses.safety.pen,
      qty,
      delivery: deliveryLabel,
    }] : []),
  ]

  function exportExcel() {
    const wb = XLSX.utils.book_new()
    const rows = [
      ['Item / Descrição', 'MLFB', 'Quantidade', 'Método de Entrega'],
      ...lines.map(l => [l.name, l.mlfb, l.qty, l.delivery]),
    ]
    const ws = XLSX.utils.aoa_to_sheet(rows)
    ws['!cols'] = [{ wch: 56 }, { wch: 24 }, { wch: 12 }, { wch: 22 }]
    XLSX.utils.book_append_sheet(wb, ws, 'Licenças SIMATIC S7')
    XLSX.writeFile(wb, 'SIMATIC_S7_Licencas.xlsx')
  }

  return (
    <div className="animate-in">
      {/* Summary header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 10, marginBottom: 24,
        padding: '16px 18px',
        background: 'rgba(0,153,153,0.05)',
        border: '1px solid var(--accent-border)',
        borderRadius: 10,
      }}>
        {[
          { label: 'Licença',   value: opt.title },
          { label: 'Entrega',   value: deliveryLabel },
          { label: 'Quantidade',value: `${qty} unidade${qty > 1 ? 's' : ''}` },
          { label: 'Safety',    value: state.safety ? 'Incluída' : 'Não incluída' },
        ].map(item => (
          <div key={item.label}>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', fontFamily: 'var(--font-display)' }}>
              {item.label.toUpperCase()}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-primary)', marginTop: 3, fontWeight: 500 }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)' }}>
          <thead>
            <tr>
              {['Item / Descrição', 'MLFB', 'Qtd', 'Entrega'].map((h, i) => (
                <th key={h} style={{
                  padding: '11px 14px', textAlign: i === 2 ? 'center' : 'left',
                  fontSize: '11px', fontWeight: 700, letterSpacing: '0.07em',
                  color: 'var(--text-muted)', background: 'rgba(255,255,255,0.02)',
                  borderBottom: '1px solid var(--border)',
                  whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <tr key={i} style={{ borderBottom: i < lines.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                <td style={{ padding: '14px', fontSize: '14px', color: 'var(--text-primary)', fontWeight: 500 }}>
                  {l.name}
                </td>
                <td style={{ padding: '14px' }}><MlfbTag mlfb={l.mlfb} /></td>
                <td style={{ padding: '14px', textAlign: 'center', fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {l.qty}
                </td>
                <td style={{ padding: '14px', fontSize: '13px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                  {l.delivery}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ textAlign: 'right', fontSize: '13px', color: 'var(--text-muted)', marginBottom: 24 }}>
        Total: <strong style={{ color: 'var(--text-primary)' }}>{lines.reduce((a, l) => a + l.qty, 0)}</strong> licenças
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SecondaryButton onClick={onBack}>← Voltar</SecondaryButton>
        <PrimaryButton onClick={exportExcel}>↓ Exportar para Excel</PrimaryButton>
        <SecondaryButton onClick={onReset}>↺ Nova configuração</SecondaryButton>
      </div>
    </div>
  )
}
