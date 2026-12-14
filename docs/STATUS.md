# Faultline — 14/12/2026

- Fase atual: validação local do MVP. Última entrega completa: BH-021.
- Seletor EN / PT-BR com preferência local. Build, lint, tipos, 27 testes
  unitários e E2E de idioma no Edge passaram, incluindo largura de 320 px.
- BH-019 bloqueada na validação remota. Workflow em .github/workflows/checks.yml.
  Não há remoto Git configurado. Próximo passo: definir destino e obter
  autorização para push antes de verificar o GitHub Actions.
- Verificações anteriores da BH-019: lint, tipos, 17 testes unitários e build aprovados.
  Quatro E2E no Edge passaram, incluindo axe em três rotas, timeout,
  cancelamento, filtros, edição, submissão, dicas e reset. Dez originais
  falharam e as referências passaram nos 40 casos do ensaio de isolamento.
- Decisões: execução limitada ao ambiente local de duas origens. Ver
  [segurança](SECURITY.md). Promises simuladas e resultados numéricos.
- Pendências: celular físico, revisão manual de acessibilidade, memória e
  classificação de falhas de runtime, isolamento de produção e autorização
  de deploy. Rever ESLint 9 quando o plugin React permitir atualização.
