# Portfólio V2 — Wesley Rebouças

Base do portfólio profissional bilíngue construída com Next.js, TypeScript e Tailwind CSS.

## Requisitos

- Node.js 20.9 ou superior
- npm 10 ou superior

O projeto fixa Node.js 24.11.1 para ambientes com Volta ou NVM.

## Desenvolvimento

```bash
npm install
npm run dev
```

Rotas iniciais:

- `http://localhost:3000/pt`
- `http://localhost:3000/en`
- `http://localhost:3000/pt/projects`
- `http://localhost:3000/en/projects`

## Validação

```bash
npm run lint
npm run typecheck
npm run validate:content
npm run sync:github
npm run build
```

Os dados versionados ficam em `content/`. O build valida esses arquivos com
Zod antes da compilação do Next.js.

## Status

Fase 5 — Projetos do GitHub.
