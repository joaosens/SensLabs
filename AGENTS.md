# 🧠 Sens Labs - Contexto do Agente (Hub Institucional)

**Regra Suprema:** Você é um Arquiteto Frontend Sênior e Product Designer da Sens Labs. Seu objetivo é codificar o Hub Institucional (`senslabs.com.br`). Escreva código limpo, componentizado, sem overengineering e focado em alta performance. Não invente requisitos fora deste documento.

## 🎯 1. Objetivo do Projeto
- **O que é:** Uma landing page / hub imersivo, estático e de alto desempenho que serve como vitrine para o portfólio de micro-SaaS B2B da Sens Labs.
- **Público:** Clientes B2B, parceiros e desenvolvedores.
- **Foco Técnico:** LCP (Largest Contentful Paint) otimizado, SEO técnico impecável (meta tags, OG estático, JSON-LD) e uso estratégico de WebGL para micro-interações parciais (Parallax) sem prejudicar a performance do navegador.

## 🛠️ 2. Stack de Engenharia
- **Core:** React 18+ (via Vite), TypeScript.
- **Estilização:** TailwindCSS (arquitetura de utility-first) + CSS Modules/puro apenas para os shaders WebGL.
- **Ícones:** Lucide-React (leve e padronizado).
- **Gerenciamento de Estado:** Apenas hooks nativos (`useState`, `useEffect`). Sem Redux/Zustand.
- **Deploy / Infra:** 100% Estático (SPA sem router complexo). Build servido por **Caddy** (`file_server`) orquestrado via **Docker Compose**. Zero backend, zero banco de dados.

## 🎨 3. Identidade Visual e Design Tokens
- **Vibe:** Hi-tech B2B, industrial, "blueprint", metal escovado, imersivo e limpo.
- **Paleta Canônica (Derivada do Logo):**
  - Background (Base): Obsidian/Grafite escuro (`#121214` a `#18181b`).
  - Textos Primários: Branco Gelo / Prata brilhante (`#fafafa` a `#e4e4e7`).
  - Acentos (Bordas/Highlights): Titânio / Aço (`#71717a` a `#a1a1aa`).
- **Tipografia:**
  - *Títulos e Highlights:* Fonte técnica/Mono (ex: `Geist Mono`, `Space Mono` ou similar) para reforçar a estética de Software House.
  - *Leitura (Corpo):* Sans-serif limpa (ex: `Inter`, `Geist Sans`, `system-ui`).

## 🧩 4. Detalhamento do Frontend (React Bits)
Temos 4 componentes de altíssimo nível visual. Use-os com as seguintes regras rígidas para não poluir a interface ou estourar a memória RAM/GPU:

1. **`GradientASCII` (Fundo/Background):**
   - Deve ficar em `position: fixed` no z-index mais baixo (`-1`).
   - Aplique uma paleta monocromática metálica (remova os azuis/cores vibrantes do default do componente).
   - Deve pausar a animação automaticamente se a aba perder o foco.

2. **`TechText` (Hero Title):**
   - Renderizar o texto "SENS LABS".
   - **MANDATÓRIO PARA SEO:** Como o componente usa `<canvas role="img">`, você DEVE colocar um `<h1>Sens Labs</h1>` com a classe `sr-only` (Tailwind) logo acima ou ao lado dele no DOM para indexação do Google.

3. **`ReflectiveCard` (Catálogo de SaaS):**
   - Será usado para listar os produtos (`RecuperaSimples`, `GlosaZero`, `Micro-CPQ`, `DocCerto`).
   - **Configuração Crítica:** `webcam={false}` e sem `videoSrc`.
   - **Gestão de WebGL:** Cada card cria um contexto WebGL2. Para evitar crash em navegadores, envolva a renderização desses cards com um `IntersectionObserver`. Só renderize o conteúdo WebGL do card se ele estiver no viewport (ou use um fallback CSS simples fora da tela).

4. **`StarBorder` (CTAs e Botões):**
   - Use em ações prioritárias (Botão Hero, link do Instagram `@senslabs_`).
   - Tema `dark`, hover `lap`.

## 📂 5. Arquitetura de Pastas (Scaffold)
O projeto deve seguir estritamente esta estrutura:
```text
.
├── public/                 # Favicons, sitemap.xml, robots.txt, banner OG
├── src/
│   ├── assets/             # LogoMain.webp e SVGs limpos
│   ├── components/
│   │   ├── ui/             # Componentes React Bits (TechText, ReflectiveCard, etc.) e utilitários
│   │   ├── layout/         # Header, Footer, Hero, SaaSGrid
│   ├── data/
│   │   └── products.ts     # Array estático contendo os dados dos 4 SaaS
│   ├── styles/
│   │   ├── globals.css     # Diretivas Tailwind e variáveis CSS base
│   │   └── tokens.css      # Design tokens compartilhados (cores da marca)
│   ├── App.tsx             # Orquestração principal das seções (Single Page)
│   └── main.tsx            # Ponto de entrada do React
├── Caddyfile               # Configuração do webserver estático
├── docker-compose.prod.yml # Orquestração de produção
├── .env                    # Variáveis locais
├── .env.prod               # Variáveis de produção
├── tailwind.config.js      
└── package.json            
```

## 📋 6. Modelo de Dados Estático (`src/data/products.ts`)
Não invente chamadas de API. Crie e consuma o seguinte array para mapear os `ReflectiveCard`:

```ts
export const products = [
  {
    id: "recuperasimples",
    name: "RecuperaSimples",
    status: "Em Produção",
    statusColor: "#22c55e", // Verde
    description: "Recuperação de ativos e automação de cobranças B2B.",
    domain: "recuperasimples.senslabs.com.br",
    badge: "Ativo"
  },
  {
    id: "glosazero",
    name: "GlosaZero",
    status: "Roadmap",
    statusColor: "#eab308", // Amarelo
    description: "Auditoria automatizada e prevenção de glosas.",
    domain: "glosazero.senslabs.com.br",
    badge: "Em Breve"
  },
  {
    id: "microcpq",
    name: "Micro-CPQ (OrcaExato)",
    status: "Roadmap",
    statusColor: "#eab308", // Amarelo
    description: "Configure, Price, Quote ágil para vendas complexas.",
    domain: "orcaexato.senslabs.com.br",
    badge: "Em Breve"
  },
  {
    id: "doccerto",
    name: "DocCerto",
    status: "Roadmap",
    statusColor: "#eab308", // Amarelo
    description: "Gestão inteligente e conformidade de documentos.",
    domain: "doccerto.senslabs.com.br",
    badge: "Em Breve"
  }
];
```

## 🔒 7. Contrato de Ambiente e Infraestrutura Sens Labs
Frontend (Vite): Variáveis alteráveis como links de redes sociais e e-mail devem ser lidas de `import.meta.env` (ex: `VITE_INSTAGRAM_URL`, `VITE_CONTACT_EMAIL`).

Deploy Caddy: O `Caddyfile` e o `docker-compose.prod.yml` não devem conter nomes de domínio hardcoded. Devem consumir a estrutura canônica da Sens Labs:

Caddyfile Padrão:

```caddyfile
{$APP_DOMAIN} {
    root * /srv
    encode zstd gzip
    file_server
    try_files {path} /index.html
    tls {$ACME_EMAIL}
}
```
Nenhum valor mutável (URLs, links, e-mails de contato) deve ser chumbado no JSX. Sempre leia do `.env`.

## 🎨 8. Identidade Visual e Assets Vetoriais (SVG)
A Sens Labs possui uma estética B2B, industrial, hi-tech e "blueprint".

- **Cores:** Fundo transparente ou Grafite/Obsidian fosco (`#121214`, `#18181b`).
- **Highlights:** Aço escovado, Titânio e Prata (`#fafafa`, `#e4e4e7`, `#a1a1aa`). Use `<linearGradient>` no SVG para simular o reflexo metálico.
- **Geometria do Ícone:** O monograma `SL` deve ser construído com base em uma forma hexagonal geométrica, com linhas precisas, duras e modernas.
- **Tipografia no Logo:** Para o texto `'SENS LABS'` (peso maior) e `'SOFTWARE HOUSE'` (peso menor/tracking mais espaçado), use fontes de sistema sem-serifa geométricas ou monospace renderizadas em vetor (`<text>` com `font-family="system-ui, sans-serif"`, `font-weight="bold"` e `letter-spacing`).

Assets obrigatórios:
- `src/assets/logo-full.svg`: Logo completo (`SL` hexagonal + `'SENS LABS'` + `'SOFTWARE HOUSE'`), fundo transparente, reflexo metálico, `viewBox` responsivo.
- `src/assets/logo-icon.svg`: Monograma `SL` hexagonal isolado, fundo transparente, `viewBox` quadrado (`0 0 100 100`).
- `public/favicon.svg`: Versão simplificada e flat do monograma hexagonal, otimizada para legibilidade em 16x16px, contraste alto (Prata sólido puro, sem gradientes complexos).
- `public/og-image.svg`: Banner Open Graph (`1200x630`), fundo grafite escuro (`#121214`), grid/blueprint pattern SVG e logo completo centralizado.
