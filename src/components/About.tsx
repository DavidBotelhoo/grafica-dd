function EyebrowLine({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  const color = onDark ? 'bg-yellow-brand text-yellow-brand' : 'bg-magenta-brand text-magenta-brand';
  return (
    <span className={`inline-flex items-center gap-2.5 font-display italic font-bold text-[13px] tracking-[.14em] uppercase mb-3.5 whitespace-nowrap ${onDark ? 'text-yellow-brand' : 'text-magenta-brand'}`}>
      <span className={`w-[22px] h-0.5 opacity-55 ${onDark ? 'bg-yellow-brand' : 'bg-magenta-brand'}`} />
      {children}
      <span className={`w-[22px] h-0.5 opacity-55 ${onDark ? 'bg-yellow-brand' : 'bg-magenta-brand'}`} />
    </span>
  );
}

const facts = [
  { k: 'Localização', v: 'Rua Marechal Deodoro 2386, Centro — Humaitá, AM' },
  { k: 'Atendimento', v: 'Seg. à Sex. 8h–12h · 14h–18h · Sáb. 8h–12h' },
  { k: 'Telefone',    v: '+55 97 98113-8854' },
  { k: 'Instagram',   v: '@graficadd' },
];

export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-28 px-5 md:px-14 bg-paper">
      <div className="max-w-[760px] mx-auto text-center mb-9">
        <EyebrowLine>Sobre a gráfica</EyebrowLine>
        <h2 className="text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.15] tracking-tight m-0">
          Uma gráfica de bairro,<br />com acabamento de gente grande.
        </h2>
      </div>
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-[1.1fr_1fr] gap-14 items-start">
        <p className="text-[18px] leading-[1.7] text-ink-700 m-0">
          A Gráfica D&amp;D atende Humaitá com serviços gráficos em geral —
          fotocópias, impressões coloridas, cartões de visita, carimbos, blocos
          de notas, encadernação, plastificação, cardápios e panfletos. Cada
          trabalho sai conferido peça por peça, do orçamento à entrega.
        </p>
        <dl className="grid gap-4 m-0">
          {facts.map(f => (
            <div key={f.k} className="grid grid-cols-[130px_1fr] gap-4 pb-3.5 border-b border-dashed border-ink-100">
              <dt className="font-display font-bold italic uppercase tracking-[.08em] text-[12px] text-magenta-brand pt-[3px]">{f.k}</dt>
              <dd className="m-0 text-[15px] text-ink-900 font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
