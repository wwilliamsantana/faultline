# Faultline — 14/12/2026

- Fase atual: definição do MVP. A aplicação ainda exibe a página provisória.
- Última tarefa concluída: BH-002. [Escopo](PRD.md), [arquitetura](ARCHITECTURE.md),
  [segurança](SECURITY.md) e [backlog](BACKLOG.md) documentados.
- Em andamento: nenhuma. Próximo passo: BH-005, schema e fixture BUG-001.
- Decisões: Node 24 e npm (sem lockfile anterior), Next.js App Router,
  TypeScript strict, ESLint e Vitest. Configuração local sem serviços externos.
- Verificação: npm run check passou com lint, typecheck, um teste de
  renderização no servidor e build de produção.
- Bloqueios: nenhum para BH-005. Execução pública depende de isolamento
  comprovado. A escolha do runtime segue aberta até a BH-010.
- Pendência: ESLint 9 está fora de suporte. Rever a atualização quando
  eslint-plugin-react declarar compatibilidade com ESLint 10.
