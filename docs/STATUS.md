# Faultline — 15/12/2026

- BH-024 concluída. O catálogo agora contém 20 incidentes em EN e PT-BR.
  Os 20 originais falharam e as referências passaram nos 89 casos, 49 novos.
  Lint, tipos, build, 37 testes unitários e 8 E2E no Edge passaram,
  incluindo avanço do BUG-010 ao BUG-011 e retorno ao catálogo no BUG-020.
- Fase atual: validação local do MVP. BH-019 confirmada. BH-020 em andamento.
- Divisória ajustável no workspace. Sete testes E2E passaram no Edge,
  incluindo arraste, teclado, clique duplo e abas a 320 px.
- Envio após aprovação dos testes e avanço opcional na ordem do catálogo.
  Sete E2E passaram no Edge, incluindo avanço, edição, último bug e axe.
- Seletor EN / PT-BR com preferência local. Build, lint, tipos, 27 testes
  unitários e E2E de idioma no Edge passaram, incluindo largura de 320 px.
- BH-019 validada no GitHub Actions para o push d9b3884.
- Verificações anteriores da BH-019: lint, tipos, 17 testes unitários e build aprovados.
  Quatro E2E no Edge passaram, incluindo axe em três rotas, timeout,
  cancelamento, filtros, edição, submissão, dicas e reset. Dez originais
  falharam e as referências passaram nos 40 casos do ensaio de isolamento.
- Decisões: execução no navegador em duas origens. Ver
  [segurança](SECURITY.md). Promises simuladas e resultados numéricos.
- Pendências: celular físico, revisão manual de acessibilidade, memória e
  classificação de falhas de runtime, isolamento de produção e autorização
  de deploy. Rever ESLint 9 quando o plugin React permitir atualização.
- BH-020: [guia Vercel](VERCEL.md) e executor estático preparados. Build, lint, tipos, 27 testes unitários, 7 E2E, isolamento e simulação HTTPS passaram localmente. Próximo passo: autorizar push e validar ambos os projetos na Vercel. A nova etapa de CI ainda não foi executada no GitHub.
