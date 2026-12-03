<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Site institucional da Mundpay

Para recriar seções e validar fidelidade visual e comportamento, siga o [guia do projeto](docs/fidelidade-e-validacao.md).

### Instruções de manutenção

- Leia as [regras do site](.agents/rules.md) antes de alterar ou revisar código. Elas cobrem componentização, semântica, acessibilidade, traduções, Tailwind, hooks, imagens e ícones, animações e TypeScript. Use essas regras e os componentes existentes como referência para criar novos componentes.
- Use nomes em inglês para arquivos, pastas, assets e identificadores do código. Preserve nomes próprios e os slugs públicos definidos para cada rota.
- Use o workflow [Recriar uma seção](.agents/recreate-section.md) quando a tarefa envolver reconstruir uma seção com referência visual.
- Use o workflow [Validar o projeto](.agents/validate-project.md) quando a tarefa envolver uma revisão geral ou auditoria.
- Confira o checklist de [Revisão final](.agents/pre-commit-review.md) antes de concluir alterações no site.
