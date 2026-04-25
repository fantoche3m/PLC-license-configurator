import { useState } from 'react'

export default function Tooltip({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}>
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(v => !v)}
        aria-label="Mais informações"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--accent)', fontSize: '14px',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
          transition: 'color 0.15s',
        }}
      >ⓘ</button>
      {open && (
        <span style={{
          position: 'absolute', left: '28px', top: '50%', transform: 'translateY(-50%)',
          background: '#1a1e22', border: '1px solid var(--accent-border)',
          borderRadius: 8, padding: '10px 14px',
          fontSize: '13px', color: 'var(--text-secondary)',
          lineHeight: 1.55, width: 260, zIndex: 200,
          boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          pointerEvents: 'none',
          animation: 'fadeIn 0.12s ease',
        }}>{text}</span>
      )}
    </span>
  )
}
