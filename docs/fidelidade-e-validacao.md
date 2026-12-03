# Fidelidade visual e validação

Use este guia ao recriar seções, comparar com o legado ou revisar uma mudança no site.

## Antes de implementar

1. Identifique a rota, a seção e os estados que precisam ser reproduzidos. Use o código do Vite e o preview local como referência de conteúdo e comportamento.
2. Compare desktop e mobile. Registre hierarquia, tipografia, espaçamentos, breakpoints, hover, foco, âncoras, scroll e animações. Inclua tablet quando houver uma mudança de layout nessa faixa.
3. Leia os guias da versão instalada do Next em `node_modules/next/dist/docs/`. Reutilize os componentes, as traduções e os estilos existentes. Mantenha as páginas e o SEO no servidor e use componentes cliente para a interação.
4. Traga somente os assets usados. Use nomes descritivos e agrupe por página ou seção. Guarde em `src/assets/` o que for importado pelo código e em `public/assets/` o que for servido por URL.

## Implementação

- Monte a seção com componentes React e HTML semântico. Use os ícones e utilitários compartilhados quando corresponderem à referência.
- Mantenha o conteúdo que muda por idioma em `src/lib/site/locales/`. Confira todos os idiomas da rota.
- Reproduza os efeitos com CSS, Motion, Lottie ou Lenis conforme a implementação existente. Confira tempos, distâncias, curvas de transição, disparo durante o scroll, pausa e movimento reduzido.
- Preserve navegação por teclado, foco visível, nomes acessíveis e interação por toque.

## Validação

1. Abra Vite e Next na mesma largura e no mesmo idioma. Compare a primeira dobra após o carregamento e percorra as seções. Teste as interações que mudam de estado, incluindo scroll, âncoras, menus, abas, modais e troca de idioma conforme a página.
2. Confira o console, a largura do conteúdo, os assets e os estados de erro. Capture telas ou descreva como reproduzir as diferenças que importam.
3. Rode `npm run lint`, `npm run typecheck` e `npm test`. Os testes sobem o Next em portas temporárias e simulam Data Crazy, Turnstile e Resend em loopback. Os previews podem continuar nas portas usuais.
4. Na revisão final, registre as diferenças encontradas, as verificações realizadas e o que ficou para validação com credenciais ou infraestrutura reais.
