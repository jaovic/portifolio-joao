# Portfolio — João Victor Martins

Portfólio pessoal focado em posicionamento de **engenheiro back-end de sistemas de alta escala** (pagamentos, plataformas financeiras, arquiteturas multi-tenant).

Single-page, bilíngue (PT/EN), dark-first, com CV em PDF para download.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- `lucide-react` (ícones)
- i18n e tema próprios (Context + `localStorage`), sem dependências extras

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Estrutura

```
src/
  app/          # layout, page, providers, globals; /cv e /cv/en (CV para impressão)
  components/   # Nav, Hero, About, Expertise, Work, Experience, Stack, Credentials, Repos, Contact, Footer, CvDocument
  data/         # content.ts — todo o conteúdo bilíngue em um só lugar
  lib/          # i18n e theme (providers + hooks)
public/         # cv-joao-victor-martins.pdf / -en.pdf
```

## Atualizando o CV em PDF

O CV é gerado a partir de `src/data/content.ts`. Depois de editar o conteúdo, com `npm run dev` rodando:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\cv-joao-victor-martins.pdf" http://localhost:3000/cv
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\public\cv-joao-victor-martins-en.pdf" http://localhost:3000/cv/en
```
