import LogoMark from './LogoMark';

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-white/70 px-5 md:px-14 pt-9 pb-7">
      <div aria-hidden className="absolute top-0 left-0 right-0 h-1 bg-dd-cmyk" />
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <LogoMark size={40} />
          <div>
            <strong className="block text-white font-semibold text-[17px]">Gráfica D&amp;D</strong>
            <span className="block text-[12px] opacity-65">Serviços gráficos em geral</span>
          </div>
        </div>
        <div className="flex gap-5 text-[13px]">
          <span>© {new Date().getFullYear()} Gráfica D&amp;D</span>
          <span>Humaitá · Amazonas · Brasil</span>
        </div>
      </div>
    </footer>
  );
}
