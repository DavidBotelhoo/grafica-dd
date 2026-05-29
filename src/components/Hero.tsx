import LogoMark from './LogoMark';

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden bg-dd-orange text-white py-20 md:py-28 px-5 md:px-14">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -bottom-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-65 bg-orange-glow" />
        <div className="absolute -right-20 -top-32 w-[380px] h-[380px] rounded-full blur-3xl opacity-55 bg-orange-400" />
      </div>

      <div className="relative max-w-[1200px] mx-auto grid md:grid-cols-[1.2fr_1fr] gap-14 items-center">
        <div className="min-w-0">
          <p className="font-display italic font-bold tracking-[.14em] uppercase text-[13px] mb-4 opacity-90">
            Gráfica D&amp;D · Humaitá — AM
          </p>
          <h1 className="font-display italic font-black uppercase leading-[1.05] mb-14 [text-shadow:0_4px_24px_rgba(0,0,0,.18)]"
              style={{ fontSize: 'clamp(36px, 4.6vw, 60px)' }}>
            <span className="block">
              Tenha <span className="text-transparent" style={{ WebkitTextStroke: '2px #fff' }}>serviços</span>
            </span>
            <span className="block">gráficos</span>
            <span className="block text-[.62em] mt-1">de qualidade!</span>
          </h1>
          <p className="text-[18px] leading-[1.55] max-w-[520px] mb-7 opacity-95">
            Fotocópias, cartões, carimbos, encadernação, plastificação e muito mais — feitos com capricho, no centro de Humaitá.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#contato" className="inline-flex items-center justify-center bg-white text-magenta-brand font-bold text-[17px] px-7 py-3 rounded-pill shadow-paper hover:-translate-y-0.5 hover:shadow-cardHover transition ease-out duration-200">
              Faça seu orçamento!
            </a>
            <a href="#servicos" className="text-white font-semibold hover:underline underline-offset-4">Ver todos os serviços →</a>
          </div>
        </div>

        <div className="flex gap-3 items-stretch justify-end">
          <div className="bg-white text-ink-900 rounded-[28px] px-9 py-8 flex flex-col items-center gap-2 shadow-paper min-w-[280px]">
            <LogoMark size={120} />
            <div className="text-[32px] font-semibold mt-1.5 tracking-tight">Gráfica D&amp;D</div>
            <div className="text-[13px] text-ink-500 tracking-[.02em]">Serviços gráficos em geral</div>
          </div>
          <div className="w-[18px] rounded-md bg-dd-cmyk" />
        </div>
      </div>
    </header>
  );
}
