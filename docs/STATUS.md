# Faultline — 15/12/2026

- Fase atual: validação local do MVP. Última entrega completa: BH-023.
- Divisória ajustável no workspace. Sete testes E2E passaram no Edge,
  incluindo arraste, teclado, clique duplo e abas a 320 px.
- Envio após aprovação dos testes e avanço opcional na ordem do catálogo.
  Sete E2E passaram no Edge, incluindo avanço, edição, último bug e axe.
- Seletor EN / PT-BR com preferência local. Build, lint, tipos, 27 testes
  unitários e E2E de idioma no Edge passaram, incluindo largura de 320 px.
- BH-019 aguarda validação remota. O primeiro push para origin/main foi
  realizado. Próximo passo: conferir a execução do GitHub Actions.
- Verificações anteriores da BH-019: lint, tipos, 17 testes unitários e build aprovados.
  Quatro E2E no Edge passaram, incluindo axe em três rotas, timeout,
  cancelamento, filtros, edição, submissão, dicas e reset. Dez originais
  falharam e as referências passaram nos 40 casos do ensaio de isolamento.
- Decisões: execução limitada ao ambiente local de duas origens. Ver
  [segurança](SECURITY.md). Promises simuladas e resultados numéricos.
- Pendências: celular físico, revisão manual de acessibilidade, memória e
  classificação de falhas de runtime, isolamento de produção e autorização
  de deploy. Rever ESLint 9 quando o plugin React permitir atualização.
