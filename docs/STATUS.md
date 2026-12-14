# Faultline — 14/12/2026

- Fase atual: validação local do MVP. Última entrega completa: BH-015.
- BH-019 bloqueada na validação remota. Workflow em .github/workflows/checks.yml.
  Não há remoto Git configurado. Próximo passo: definir destino e obter
  autorização para push antes de verificar o GitHub Actions.
- Verificações locais: lint, tipos, 17 testes unitários e build aprovados.
  Quatro E2E no Edge passaram, incluindo axe em três rotas, timeout,
  cancelamento, filtros, edição, submissão, dicas e reset. Dez originais
  falharam e as referências passaram nos 40 casos do ensaio de isolamento.
- Decisões: execução limitada ao ambiente local de duas origens. Ver
  [segurança](SECURITY.md). Promises simuladas e resultados numéricos.
- Pendências: celular físico, revisão manual de acessibilidade, memória e
  classificação de falhas de runtime, isolamento de produção e autorização
  de deploy. Rever ESLint 9 quando o plugin React permitir atualização.