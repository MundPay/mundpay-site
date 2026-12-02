# Padrões de código

- Use App Router e Server Components por padrão. Use `"use client"` nos componentes que precisam de estado, eventos ou APIs do navegador.
- Coloque as páginas em `src/app/`, componentes específicos ao lado da rota e componentes compartilhados em `src/components/`.
- Use Route Handlers para os contratos HTTP dos formulários e do healthcheck. Mantenha integrações de servidor separadas da UI, em `src/lib/`.
- Use TypeScript estrito e valide com Zod as entradas e variáveis de ambiente das integrações de servidor.
- Prefira assets locais com nomes descritivos. Importe apenas arquivos usados pelas páginas e componentes.
- Rode `npm run typecheck`, `npm run lint` e as verificações pertinentes depois de mudar código.
