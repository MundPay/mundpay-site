# Revisão final

Use este checklist antes de concluir mudanças no site.

- [ ] Componentes com responsabilidade clara, reutilização adequada e imports usados.
- [ ] Semântica, títulos, acessibilidade por teclado e foco conferidos.
- [ ] Textos traduzidos nos idiomas da rota e links localizados.
- [ ] Layout, assets, efeitos e interações conferidos nas larguras relevantes.
- [ ] TypeScript estrito, efeitos necessários e ícones no lugar previsto pelas regras.
- [ ] `npm run typecheck` e `npm run lint` passaram para alterações de código.
- [ ] `npm test` passou nas mudanças que afetam comportamento, formulários ou metadados. Esse comando executa o build e os testes com provedores simulados em portas temporárias.

No fechamento, informe as verificações que você executou, as diferenças visuais relevantes e as validações que ainda dependem de credenciais, infraestrutura ou revisão manual. Finalize as correções previstas no pedido e registre os achados fora do escopo.
