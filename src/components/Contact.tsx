function IconCircle({ kind, char }: { kind: 'wa' | 'ig' | 'pin' | 'clock' | 'phone'; char: string }) {
  const cls: Record<string, string> = {
    wa:    'bg-success text-white',
    ig:    'bg-dd-ig text-white',
    pin:   'bg-danger text-white',
    clock: 'bg-cyan-brand text-[#042]',
    phone: 'bg-success text-white',
  };
  return (
    <span className={`w-8 h-8 rounded-full inline-flex items-center justify-center text-[14px] flex-shrink-0 ${cls[kind]}`}>
      {char}
    </span>
  );
}

export default function Contact() {
  return (
    <section id="contato" className="relative bg-key text-white py-20 md:py-28 px-5 md:px-14">
      <div aria-hidden className="absolute top-0 left-0 right-0 h-1.5 bg-dd-cmyk" />
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-[1.2fr_1fr] gap-14 items-start">
        <div>
          <span className="inline-flex items-center gap-2.5 font-display italic font-bold text-[13px] tracking-[.14em] uppercase mb-3.5 text-yellow-brand whitespace-nowrap">
            <span className="w-[22px] h-0.5 bg-yellow-brand opacity-55" />
            Contate-nos
            <span className="w-[22px] h-0.5 bg-yellow-brand opacity-55" />
          </span>
          <h2 className="text-[clamp(34px,4.4vw,56px)] font-semibold leading-[1.1] tracking-tight mb-4">
            Faça seu orçamento.<br />
            Em geral, respondemos no mesmo dia.
          </h2>
          <p className="text-[17px] leading-[1.6] opacity-80 max-w-[480px] mb-8">
            Mande o que precisa pelo WhatsApp ou direct do Instagram, ou venha
            até a loja no centro. A gente cuida do resto.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="https://wa.me/5597981138854" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-3 bg-success text-white pl-3.5 pr-5 py-3 rounded-pill font-bold text-[15px] hover:-translate-y-px transition ease-out duration-200">
              <IconCircle kind="wa" char="✆" />
              WhatsApp · 97 98113-8854
            </a>
            <a href="https://instagram.com/graficadd" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-3 bg-dd-ig text-white pl-3.5 pr-5 py-3 rounded-pill font-bold text-[15px] hover:-translate-y-px transition ease-out duration-200">
              <IconCircle kind="ig" char="◉" />
              @graficadd
            </a>
          </div>
        </div>

        <aside className="bg-white/5 border border-white/10 rounded-[28px] px-7 py-6 grid gap-5">
          {[
            { k: 'Endereço', v: <>Rua Marechal Deodoro 2386<br />Centro · Humaitá, Amazonas</>, kind: 'pin', char: '◆' },
            { k: 'Horário de atendimento', v: <>Seg. à Sex. · 8h às 12h e 14h às 18h<br />Sábados · 8h às 12h</>, kind: 'clock', char: '◷' },
            { k: 'Telefone', v: '+55 97 98113-8854', kind: 'phone', char: '✆' },
          ].map((row, i) => (
            <div key={i} className="flex gap-3.5 items-start">
              <IconCircle kind={row.kind as any} char={row.char} />
              <div>
                <div className="font-display font-bold italic uppercase tracking-[.12em] text-[11px] text-yellow-brand mb-1">{row.k}</div>
                <div className="text-[15px] leading-[1.5] text-white/90">{row.v}</div>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
