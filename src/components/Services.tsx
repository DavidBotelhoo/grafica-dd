import Image from 'next/image';

const services = [
  { id: 'fotocopias', name: 'Fotocópias & Impressões',        tag: 'Coloridas e P&B',     img: '/posts/post-fotocopias.png',       desc: 'Fotocópias rápidas e impressões coloridas em alta resolução.' },
  { id: 'cartao',     name: 'Cartão de Visita',               tag: 'Frente e verso',      img: '/posts/post-cartao-de-visita.png', desc: 'Cartões em couché 300g, laminação fosca ou brilhante.' },
  { id: 'carimbos',   name: 'Carimbos Personalizados',        tag: 'Auto-entintados',     img: '/posts/post-carimbos.png',         desc: 'Carimbos automáticos e de madeira, com sua arte.' },
  { id: 'plastif',    name: 'Plastificação & Encadernação',   tag: 'A4 · A3 · Carteira',  img: '/posts/post-plastificacao.png',    desc: 'Plastificação a quente e encadernação em espiral.' },
  { id: 'cardapios',  name: 'Cardápios Personalizados',       tag: 'Para o seu negócio',  img: '/posts/post-cardapios.png',        desc: 'Cardápios em folha única, dobrados ou em livreto.' },
  { id: 'blocos',     name: 'Blocos de Notas',                tag: 'Pedido / orçamento',  img: '/posts/post-bloco-de-notas.png',   desc: 'Blocos numerados, frente, verso, em 1 ou 2 vias.' },
];

const list = ['Blocos','Carimbos','Cartão de visita','Convites','Digitação de texto','Encadernação','Fotocópias','Impressão e xerox','Plastificação','Panfletos'];

export default function Services() {
  return (
    <section id="servicos" className="py-20 md:py-28 px-5 md:px-14 bg-offwhite">
      <div className="max-w-[760px] mx-auto text-center mb-9">
        <span className="inline-flex items-center gap-2.5 font-display italic font-bold text-[13px] tracking-[.14em] uppercase mb-3.5 text-magenta-brand whitespace-nowrap">
          <span className="w-[22px] h-0.5 bg-magenta-brand opacity-55" />
          Trabalhos realizados
          <span className="w-[22px] h-0.5 bg-magenta-brand opacity-55" />
        </span>
        <h2 className="text-[clamp(34px,4.4vw,56px)] font-semibold leading-[1.1] tracking-tight m-0">
          O que a <em className="not-italic text-magenta-brand">D&amp;D</em> faz por você
        </h2>
        <p className="text-[17px] leading-[1.6] text-ink-500 mt-3.5">
          Tudo o que sai da gráfica, do bloco de pedidos ao cartão de visita.
          Entre em contato e faça um orçamento para o seu trabalho.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(s => (
          <article key={s.id} className="bg-white rounded-[20px] p-4.5 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition ease-out duration-200 flex flex-col gap-2.5 p-[18px]">
            <div className="rounded-xl overflow-hidden aspect-[4/3] bg-mist relative">
              <Image src={s.img} alt={s.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
            </div>
            <span className="self-start bg-magenta-soft text-magenta-brand font-display font-extrabold italic uppercase tracking-[.08em] text-[11px] px-3 py-[5px] rounded-pill">{s.tag}</span>
            <h3 className="text-[20px] font-semibold mt-0.5">{s.name}</h3>
            <p className="text-[14px] leading-[1.5] text-ink-500 m-0">{s.desc}</p>
          </article>
        ))}
      </div>

      <div className="max-w-[1200px] mx-auto mt-9 bg-white rounded-[20px] px-6 py-5 flex flex-wrap gap-3.5 items-center shadow-card">
        <span className="font-display font-extrabold italic uppercase text-magenta-brand tracking-[.08em] text-[13px]">E também:</span>
        <ul className="list-none p-0 m-0 flex flex-wrap gap-x-3.5 gap-y-2">
          {list.map(s => (
            <li key={s} className="text-[15px] text-ink-900 font-medium">{s}<span className="text-magenta-brand ml-0.5">;</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
