# Gráfica D&D — Next.js + Tailwind

Versão em Next.js 14 (App Router) + Tailwind CSS + TypeScript da landing page da Gráfica D&D.

## Como rodar

```bash
cd grafica-dd
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

```
grafica-dd/
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts        ← tokens da marca: cores, fontes, sombras, gradientes
├── public/
│   ├── posts/                ← fotos dos serviços (pulled from /assets/posts)
│   └── logo/                 ← logo SVGs
└── src/
    ├── app/
    │   ├── layout.tsx        ← carrega Poppins + Barlow Condensed via next/font
    │   ├── page.tsx          ← compõe Nav + Hero + About + Services + Gallery + Contact + Footer
    │   └── globals.css       ← @tailwind base/components/utilities
    └── components/
        ├── LogoMark.tsx
        ├── Nav.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Services.tsx
        ├── Gallery.tsx
        ├── Contact.tsx
        └── Footer.tsx
```

## Tokens da marca (Tailwind)

Disponíveis como utilitárias:

- **Cores:** `cyan-brand`, `magenta-brand` / `-hover` / `-press` / `-soft`, `yellow-brand`, `key`, `orange-{400,500,600,glow}`, `ink-{100..900}`, `paper`, `mist`, `offwhite`, `success`, `danger`.
- **Fontes:** `font-sans` (Poppins, body) e `font-display` (Barlow Condensed Black Italic, headlines).
- **Sombras:** `shadow-card`, `shadow-cardHover`, `shadow-paper`, `shadow-pop`.
- **Gradientes (background-image):** `bg-dd-orange` (hero), `bg-dd-cmyk` (faixa CMYK), `bg-dd-ig` (botão Instagram).
- **Borda:** `rounded-pill` (999px).

## Próximos passos sugeridos

1. **Imagens reais dos serviços** em `public/posts/` para substituir os screenshots dos posts.
2. **Formulário de orçamento** (server action ou rota `/api/quote`) que envia para WhatsApp Business / e-mail.
3. **SEO** — `generateMetadata` por seção, sitemap, OpenGraph com a versão laranja do post.
4. **Deploy** — Vercel (`vercel deploy`) é o caminho mais direto; o projeto está pronto para isso.
