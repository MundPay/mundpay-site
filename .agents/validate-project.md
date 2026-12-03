# Validar o projeto

Use este workflow quando o pedido for revisar ou auditar o projeto de forma geral. Leia as [regras do site](rules.md) antes da revisão.

1. Revise estrutura, composição de páginas, componentes, dados, assets, ícones, traduções, tipagem, semântica e acessibilidade.
2. Procure arquivos com responsabilidades demais, duplicações, imports ou componentes sem uso, SVGs inline fora dos componentes de ícones, `any`, efeitos desnecessários e textos que deveriam estar nas traduções. Confira estilos específicos com a referência visual.
3. Valide os fluxos pertinentes no navegador. Para a interface, compare Vite e Next conforme o [guia de fidelidade visual](../docs/fidelidade-e-validacao.md). Para formulários e integrações, use a suíte local com provedores simulados.
4. No relatório, agrupe os achados por impacto. Informe o efeito, o arquivo ou rota, como reproduzir e o que foi verificado.

Use as categorias **Problemas críticos**, **Problemas médios** e **Melhorias recomendadas** quando aplicáveis. Em pedidos de diagnóstico, entregue os achados. Em pedidos que incluem implementação ou correção, resolva o que estiver no escopo autorizado.
