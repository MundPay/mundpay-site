# Regras para agentes do site da Mundpay

O site institucional usa Next.js com App Router, React, TypeScript e Tailwind CSS. Use estas regras antes de alterar, refatorar ou revisar o código. Consulte também a documentação da versão instalada do Next indicada no [AGENTS.md](../AGENTS.md).

## Referência visual e estrutura

- Use o código e o preview local do Vite como referência de conteúdo, aparência e interação. Recrie a interface com componentes React, independente do HTML, DOM e scripts do Framer. Trabalhe com os componentes e assets autorizados do projeto.
- Dê a cada seção principal um componente próprio e uma responsabilidade clara. A página deve compor as seções e o conteúdo da rota. Coloque regras de formulário, integração e persistência nos módulos responsáveis.
- Organize as páginas em `src/app/` e os componentes por página ou seção em `src/components/`. Reuse os componentes compartilhados, ícones e utilitários existentes.
- Use Server Components por padrão. Aplique `"use client"` no menor componente que precise de estado, eventos ou APIs do navegador. Mantenha os Route Handlers em `src/app/api/` e as integrações de servidor em `src/lib/`. Consulte as [regras de segurança](../.claude/rules/seguranca.md) ao trabalhar com entradas, credenciais ou dados pessoais.

## Componentes, dados e JSX

- Nomeie os componentes e arquivos pela responsabilidade, com nomes curtos e específicos. Coloque componentes reutilizáveis em arquivos próprios com o mesmo nome. Defina componentes no escopo do módulo para preservar a identidade nas renderizações.
- Use um componente para um bloco repetido, inclusive dentro de uma seção. Para listas com a mesma estrutura, separe os dados da apresentação e use mapeamento com chaves estáveis.
- Mantenha o JSX direto e legível. Considere dividir um arquivo quando reunir áreas visuais distintas, muitos efeitos, handlers ou condicionais. A faixa de 200 a 300 linhas é um sinal para revisar responsabilidades.
- Procure um equivalente antes de criar componentes, estilos ou hooks. Prefira soluções específicas. Extraia abstrações quando houver responsabilidades ou usos concretos em comum.
- Renderize a interface com JSX e dados próprios. Use `dangerouslySetInnerHTML` para casos como o JSON-LD do projeto, com conteúdo próprio serializado e escapado.

## Semântica e acessibilidade

- Use `header`, `nav`, `main`, `section`, `article`, `aside` e `footer` conforme a função do conteúdo. Estruture cada página com um `h1` e mantenha a hierarquia lógica de títulos.
- Use links para navegar e botões para ações. Associe cada campo ao seu `label` e dê nomes acessíveis aos controles.
- Use texto alternativo nas imagens informativas, `alt=""` nas decorativas e `aria-hidden` em SVGs decorativos. Preserve foco visível, ordem de tabulação e navegação por teclado. Confira também interação por toque e preferência de movimento reduzido.

## Idiomas e rotas

- Use os recursos de `src/lib/site/locales/`, com chaves agrupadas pela seção e pelo significado. Traduza títulos, descrições, botões, menus, labels, placeholders, tooltips e mensagens de estado ou erro.
- Preserve marcas, nomes próprios, nomes de produtos, endereços, e-mails e URLs como dados. Gere links internos com os utilitários de rota e localização existentes.
- Confira português e inglês nas rotas institucionais e espanhol nas rotas da Bridge. Em mudanças de navegação, confira aliases, âncoras, parâmetros de campanha, idioma do documento e posição de rolagem conforme o fluxo.
- Ao alterar rotas ou conteúdo indexável, confira canonical, metadados, sitemap e `robots.txt`. Preserve a política de `noindex` da Bridge e o redirect do Marketplace.

## Estilos, ícones e assets

- Use os estilos do projeto, tokens e utilitários do Tailwind. Reserve valores arbitrários e CSS específico para quando eles forem necessários à fidelidade visual. Prefira estilos declarativos para valores estáticos.
- Mantenha um ícone por componente, em `src/components/icons/` ou junto aos ícones da seção. Reutilize ícones existentes e use `currentColor` quando a cor vier do contexto. Use arquivos SVG como assets quando forem imagens ou ilustrações independentes.
- Importe apenas os assets usados. Dê nomes descritivos e agrupe por página ou seção. Use `src/assets/` para arquivos importados pelo código e `public/assets/` para arquivos servidos por URL. Preserve mídia, recortes, dimensões e qualidade necessários ao layout.

## Animações, hooks e desempenho

- Reproduza animações com CSS, Motion, Lottie ou Lenis conforme a implementação existente. Separe os efeitos complexos em componentes com responsabilidade clara.
- Compare a referência após o carregamento e durante a interação. Confira ordem, atraso, duração, curva, distância, disparo por scroll, repetição, pausa e comportamento em cada breakpoint. Use o [guia de fidelidade visual](../docs/fidelidade-e-validacao.md) para a revisão lado a lado.
- Calcule valores derivados durante a renderização. Use `useEffect` para sincronizar com sistemas externos, como eventos do navegador, timers e bibliotecas de animação. Faça a limpeza ao desmontar.
- Evite dependências desnecessárias, renderizações redundantes e cópias de lógica. Use imagens no tamanho apropriado e avalie o custo de animações e scripts. Para scripts de terceiros previstos no escopo, siga o padrão de carregamento e configuração do projeto.

## TypeScript e revisão

- Use TypeScript estrito. Modele props, dados da seção e contratos HTTP com tipos específicos. Use `unknown` para entradas externas até validá-las. Prefira a inferência quando o tipo local for claro e mantenha `any` fora do código.
- Organize imports e remova imports, variáveis e componentes que ficaram sem uso na alteração.
- Revise componentização, semântica, acessibilidade, i18n, responsividade, desempenho, reutilização e tipagem antes de concluir. Rode as verificações descritas na [revisão final](pre-commit-review.md) conforme a mudança.
