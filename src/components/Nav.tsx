import LogoMark from './LogoMark';

const links = [
  { label: 'Sobre',    href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria',  href: '#galeria' },
  { label: 'Contato',  href: '#contato' },
];

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-5 md:px-14 py-3.5 bg-white/90 backdrop-blur border-b border-ink-100">
      <a href="#top" className="flex items-center gap-3 text-ink-900">
        <LogoMark size={36} />
        <span className="flex flex-col leading-[1.05]">
          <strong className="font-semibold text-[18px]">Gráfica D&amp;D</strong>
          <span className="text-[11px] text-ink-500 tracking-[.02em]">Serviços gráficos em geral</span>
        </span>
      </a>
      <div className="hidden md:flex gap-7">
        {links.map(l => (
          <a key={l.href} href={l.href} className="text-ink-900 text-[15px] font-medium hover:text-magenta-brand">{l.label}</a>
        ))}
      </div>
      <a
        href="#contato"
        className="bg-magenta-brand text-white px-5 py-2.5 rounded-pill font-bold text-sm shadow-pop hover:bg-magenta-hover hover:-translate-y-px transition ease-out duration-200"
      >
        Faça seu orçamento
      </a>
    </nav>
  );
}
