import { useState } from 'react'
import StepIndicator from './components/StepIndicator'
import Step1 from './steps/Step1'
import Step2 from './steps/Step2'
import Step3 from './steps/Step3'
import Step4 from './steps/Step4'
import StepFinal from './steps/StepFinal'

const STEPS = ['Licença', 'Entrega', 'Safety', 'Quantidade', 'Especificação']

const INITIAL = {
  optionId: null,
  delivery: null,
  safety: null,
  qty: 1,
}

// ── HERO SIDEBAR ──────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{
      background: '#080a0b',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      padding: '48px 36px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
    }}>
      {/* Decorative */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: -80, right: -80, width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,153,153,0.07) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 60, left: -40, width: 220, height: 220, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,153,153,0.04) 0%, transparent 70%)',
        }} />
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.035 }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#009999" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ marginBottom: 44 }}>
          <svg viewBox="0 0 140 24" width="120" xmlns="http://www.w3.org/2000/svg">
            <text x="0" y="20" fontFamily="Rajdhani, sans-serif" fontWeight="700" fontSize="24" fill="#009999" letterSpacing="2">SIEMENS</text>
          </svg>
          <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg, var(--accent), transparent)', marginTop: 8 }} />
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '28px', fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: 12,
        }}>
          SIMATIC<br />
          <span style={{ color: 'var(--accent)' }}>S7</span>
        </h1>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: 220, marginBottom: 32 }}>
          Configurador inteligente de licenças de programação para CLPs SIMATIC S7.
        </p>

        {/* Features list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            'STEP 7 Basic, Professional e Combo',
            'Licença Safety integrada',
            'Exportação XLSX com MLFBs',
          ].map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)', marginTop: 7, flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          padding: '14px 16px',
          background: 'rgba(0,153,153,0.05)',
          border: '1px solid var(--accent-border)',
          borderRadius: 8,
          fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6,
        }}>
          <span style={{ color: 'var(--accent)', fontWeight: 600, display: 'block', marginBottom: 3 }}>
            License Configurator
          </span>
          Baseado na lista oficial de MLFBs SIEMENS SIMATIC STEP 7 V21
        </div>
      </div>
    </div>
  )
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState(INITIAL)
  const [step, setStep] = useState(1)

  const reset = () => { setState(INITIAL); setStep(1) }

  const TITLES = {
    1: 'Qual licença de engenharia você deseja configurar?',
    2: 'Como deseja receber sua licença?',
    3: 'Deseja adicionar a licença STEP 7 Safety?',
    4: 'Quantas licenças você deseja?',
    5: 'Especificação de licenças',
  }

  function renderStep() {
    if (step === 1) return <Step1 state={state} setState={setState} onNext={() => setStep(2)} />
    if (step === 2) return <Step2 state={state} setState={setState} onNext={() => setStep(3)} onBack={() => setStep(1)} />
    if (step === 3) return <Step3 state={state} setState={setState} onNext={() => setStep(4)} onBack={() => setStep(2)} />
    if (step === 4) return <Step4 state={state} setState={setState} onNext={() => setStep(5)} onBack={() => setStep(3)} />
    if (step === 5) return <StepFinal state={state} onBack={() => setStep(4)} onReset={reset} />
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 900

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '300px 1fr',
    }}>
      <style>{`
        @media (max-width: 900px) {
          .layout-grid { grid-template-columns: 1fr !important; }
          .hero-sidebar { display: none !important; }
        }
        @media (max-width: 500px) {
          .main-content { padding: 24px 16px 48px !important; }
        }
      `}</style>

      {/* Hero sidebar */}
      {!isMobile && (
        <div className="hero-sidebar">
          <Hero />
        </div>
      )}

      {/* Main content */}
      <div className="main-content" style={{
        padding: isMobile ? '28px 18px 48px' : '44px 52px',
        background: 'var(--bg-page)',
        minHeight: '100vh', overflowY: 'auto',
      }}>
        {/* Mobile header */}
        {isMobile && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.05em' }}>
              SIEMENS
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: 2 }}>
              SIMATIC S7 — Configurador de Licenças
            </div>
          </div>
        )}

        <StepIndicator steps={STEPS} current={step} />

        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '20px' : '22px',
            fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '-0.01em', lineHeight: 1.3,
          }}>
            {TITLES[step]}
          </h2>
        </div>

        <div key={step}>
          {renderStep()}
        </div>
      </div>
    </div>
  )
}
