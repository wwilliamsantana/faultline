# Faultline — 14/12/2026

- Fase atual: inicialização do MVP.
- Última tarefa concluída: BH-001. Página provisória em /.
- Em andamento: nenhuma. Próximo passo: BH-002.
- Decisões: Node 24 e npm (sem lockfile anterior), Next.js App Router,
  TypeScript strict, ESLint e Vitest. Configuração local sem serviços externos.
- Verificação: npm run check passou com lint, typecheck, um teste de
  renderização no servidor e build de produção.
- Bloqueios: nenhum para BH-002.
- Pendência: ESLint 9 está fora de suporte. Rever a atualização quando
  eslint-plugin-react declarar compatibilidade com ESLint 10.
