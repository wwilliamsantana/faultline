# ADR 0001 · Execução local no MVP

**Estado** · Diretriz do [AGENTS.md](../../AGENTS.md) registrada em 14/12/2026.

## Contexto

O primeiro desafio deve funcionar sem conta. O código editado é não confiável
e o produto oferece feedback educacional local.

## Decisão

Manter a execução no navegador, separada da interface e do avaliador.
Excluir execução em rotas Next.js, Server Actions e no contexto principal.
Um worker sozinho não atende aos requisitos do projeto.

## Consequências

Resultados e testes locais podem ser inspecionados e alterados. O produto
não oferece pontuação verificável. A BH-010 deve registrar evidências e
limitações antes da escolha do runtime. Se faltarem garantias essenciais,
bloquear a execução pública e rever o escopo. Uma alternativa remota exigiria
projeto e revisão próprios.
