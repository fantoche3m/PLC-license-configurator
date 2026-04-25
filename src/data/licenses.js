// ─── SIMATIC S7 LICENSE CONFIGURATOR — MLFB SOURCE OF TRUTH ─────────────────

export const OPTIONS = [
  {
    id: 'basic',
    title: 'SIMATIC STEP 7 Basic V21',
    subtitle: 'Licença de Engenharia — S7-1200',
    tag: 'ENTRADA',
    tagColor: '#009999',
    description: 'Licença de entrada para programação de CLPs compactos da linha S7-1200.',
    programs: ['S7-1200 G1', 'S7-1200 G2'],
    badge: null,
    tooltip: 'O STEP 7 Basic é o software de programação para a linha S7-1200. Permite criar lógicas de automação, configurar entradas/saídas e comunicação para os CLPs compactos da família S7-1200.',
    imageName: 'S7_1200',
    showG2Alert: true,
    licenses: {
      main: {
        name: 'SIMATIC STEP 7 Basic V21 Floating License',
        osd: '6ES7822-0AE25-0YA5',
        pen: '6ES7822-0AA25-0YA5',
      },
      safety: {
        name: 'STEP 7 Safety Advanced V21',
        osd: '6ES7833-1FA25-0YH5',
        pen: '6ES7833-1FA25-0YA5',
      },
    },
  },
  {
    id: 'professional',
    title: 'SIMATIC STEP 7 Professional V21',
    subtitle: 'Licença de Engenharia — S7-1500 + S7-1200',
    tag: 'COMPLETO',
    tagColor: '#1a6fad',
    description: 'Licença completa para programação de CLPs de médio e grande porte.',
    programs: ['S7-1500', 'S7-1200'],
    badge: 'Inclui todas as funcionalidades do Basic',
    badgeColor: '#1a6fad',
    tooltip: 'O STEP 7 Professional é o software completo do TIA Portal para programação de CLPs S7-1500 e S7-1200. Oferece recursos avançados de diagnóstico, simulação e programação estruturada.',
    imageName: 'S7_1500',
    showG2Alert: false,
    licenses: {
      main: {
        name: 'SIMATIC STEP 7 Professional V21 Floating License',
        osd: '6ES7822-1AE25-0YA5',
        pen: '6ES7822-1AA25-0YA5',
      },
      safety: {
        name: 'STEP 7 Safety Advanced V21',
        osd: '6ES7833-1FA25-0YH5',
        pen: '6ES7833-1FA25-0YA5',
      },
    },
  },
  {
    id: 'combo',
    title: 'STEP 7 Professional V21/2021 Combo',
    subtitle: 'TIA Portal + STEP 7 Classic — S7-1500/1200/300/400',
    tag: 'LEGADO + MODERNO',
    tagColor: '#7c5fcf',
    description: 'Licença combinada TIA Portal + STEP 7 Classic para hardware legado e moderno.',
    programs: ['S7-1500', 'S7-1200', 'S7-300', 'S7-400'],
    badge: 'Hardware legado incluso',
    badgeColor: '#7c5fcf',
    tooltip: 'A licença Combo combina o TIA Portal (para S7-1500 e S7-1200) com o STEP 7 Classic (para S7-300 e S7-400), sendo ideal para empresas com instalações mistas de hardware antigo e moderno da Siemens.',
    imageName: 'S7_300',
    showG2Alert: false,
    licenses: {
      main: {
        name: 'SIMATIC STEP 7 Professional V21/2021 SR4 Combo Floating License',
        osd: '6ES7810-5CE18-0YB5',
        pen: '6ES7810-5CC18-0YA5',
      },
      safety: {
        name: 'STEP 7 Safety Advanced V21 Combo',
        osd: '6ES7833-1FC25-0YH5',
        pen: '6ES7833-1FC25-0YA5',
      },
    },
  },
]
