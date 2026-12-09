/**
 * Mapa desenhado da referência (Motorhome.html). É só a referência de estilo:
 * rota do dia em verde, rota futura pontilhada. Na Fase 6 vira MapLibre GL + MapTiler.
 * Fica numa caixa de 390 px centralizada: em telas mais estreitas corta as bordas,
 * mais largas mostram fundo, e os rótulos continuam no lugar.
 */
export function RouteMapIllustration({ todayLabel }: { todayLabel: string }) {
  const pill = "absolute rounded-full px-[9px] py-1 text-xs font-semibold whitespace-nowrap";
  return (
    <div className="relative h-[360px] overflow-hidden bg-map-land" role="img" aria-label={`Mapa da rota. ${todayLabel}.`}>
      <div className="absolute top-0 left-1/2 h-[360px] w-[390px] -translate-x-1/2">
        <svg width="390" height="360" viewBox="0 0 390 330" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0">
          <path d="M0 195 L1 200 L40 212 L84 224 L97 237 L120 262 L139 291 L160 332 L0 332 Z" fill="#CFE6EA" />
          <path d="M142 300 L243 290 L240 302 L312 332 L160 332 Z" fill="#E1E9E4" />
          <path d="M142 300 L243 290 L240 302 L312 332" fill="none" stroke="#B5C4BD" strokeWidth="1.2" />
          <g fill="none" stroke="#BCCAC3" strokeWidth="1.3" strokeDasharray="5 4">
            <path d="M60 0 L247 172" />
            <path d="M270 0 L270 68 L390 68" />
            <path d="M270 68 L270 114 L258 140 L247 172 L250 200 L243 245 L243 290" />
          </g>
          <path d="M376 73 C365 95 360 110 351 116 C330 125 300 118 265 112" fill="none" stroke="#A9CFDA" strokeWidth="2" />
          <ellipse cx="259" cy="112" rx="9" ry="4" fill="#A9CFDA" />
          <g fontSize="9.5" fontWeight="600" letterSpacing="1.6" fill="#8A9A93">
            <text x="112" y="140">CALIFÓRNIA</text>
            <text x="160" y="40">NEVADA</text>
            <text x="338" y="44">UTAH</text>
            <text x="300" y="215">ARIZONA</text>
          </g>
          <text x="14" y="282" fontSize="10" fontStyle="italic" fill="#5F8592">
            Oceano Pacífico
          </text>
          <path d="M95 221 L146 177 L225 111" fill="none" stroke="#0E2E28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M225 111 L291 62 L314 52" fill="none" stroke="#1F9D6B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M314 52 L334 65 L344 94 L351 116 L270 162 L146 177 L95 221"
            fill="none"
            stroke="#0E2E28"
            strokeWidth="2.5"
            strokeDasharray="2 7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="95" cy="221" r="6" fill="#0E2E28" />
          <circle cx="225" cy="111" r="6" fill="#0E2E28" />
          <circle cx="314" cy="52" r="12" fill="#1F9D6B" fillOpacity="0.2" />
          <circle cx="314" cy="52" r="7" fill="#1F9D6B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="351" cy="116" r="6" fill="#FFFFFF" stroke="#0E2E28" strokeWidth="3" />
        </svg>
        <span className={`${pill} top-[256px] left-[58px] bg-surface shadow-chip`}>Los Angeles</span>
        <span className={`${pill} top-[104px] left-[140px] bg-surface shadow-chip`}>Las Vegas</span>
        <span className={`${pill} top-[22px] left-[222px] bg-primary text-white`}>{todayLabel}</span>
        <span className={`${pill} top-[146px] left-[268px] bg-surface shadow-chip`}>Grand Canyon</span>
      </div>
    </div>
  );
}
