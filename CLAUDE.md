# Site institucional da Mundpay

Este projeto usa o template interno como base para o site público da Mundpay. O código ativo fica em `src/`. O código do template guardado em `template-interno/` serve de referência para futuras funcionalidades internas.

## Desenvolvimento

- Use Next.js com App Router, TypeScript estrito e Tailwind CSS 4.
- Leia a documentação da versão instalada em `node_modules/next/dist/docs/` antes de escrever código do Next.js.
- Rode `npm ci`, `npm run setup` e `npm run dev` para iniciar o ambiente local. O setup do site dispensa Docker e credenciais de login.
- Consulte `.claude/rules/` para os padrões de código, segurança e uso do Second Brain.
- Consulte o Second Brain antes de implementar algo que dependa da base, dos processos ou da API interna da Mundpay.
- Para recriar ou revisar seções, use o [guia de fidelidade visual e validação](docs/fidelidade-e-validacao.md).
- Rode `npm run typecheck`, `npm run lint` e `npm test` para validar mudanças no site e nos formulários.
