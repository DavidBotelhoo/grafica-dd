import Image from 'next/image';

const tiles = [
  '/posts/post-services-orange.jpg',
  '/posts/post-cartao-de-visita.png',
  '/posts/post-fotocopias.png',
  '/posts/post-cardapios.png',
  '/posts/post-carimbos.png',
  '/posts/post-location-orange.jpg',
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-16 md:py-24 px-5 md:px-14 bg-paper">
      <div className="max-w-[760px] mx-auto text-center mb-9">
        <span className="inline-flex items-center gap-2.5 font-display italic font-bold text-[13px] tracking-[.14em] uppercase mb-3.5 text-magenta-brand whitespace-nowrap">
          <span className="w-[22px] h-0.5 bg-magenta-brand opacity-55" />
          @graficadd no Instagram
          <span className="w-[22px] h-0.5 bg-magenta-brand opacity-55" />
        </span>
        <h2 className="text-[clamp(28px,3.4vw,40px)] font-semibold m-0">Trabalhos recentes</h2>
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {tiles.map((src, i) => (
          <a key={i} href="https://instagram.com/graficadd" target="_blank" rel="noreferrer"
             className="relative aspect-[9/16] overflow-hidden rounded-xl bg-mist shadow-card hover:shadow-cardHover hover:-translate-y-1 transition ease-out duration-200 group">
            <Image src={src} alt={`Post ${i + 1}`} fill sizes="(max-width:768px) 50vw, 16vw"
                   className="object-cover transition-transform duration-300 group-hover:scale-105" />
          </a>
        ))}
      </div>
    </section>
  );
}
