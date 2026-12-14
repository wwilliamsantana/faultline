# AGENTS.md — Faultline

## 1. Missão e contexto permanente

Faultline é uma plataforma EdTech/DevTools para aprender programação corrigindo bugs realistas. Diferentemente de plataformas de algoritmos, o usuário recebe um incidente de uma empresa fictícia, investiga código e evidências, corrige a causa raiz e executa testes de regressão.

- Slogan principal: **Every bug has a root cause.**
- Proposta: **Investigate. Debug. Resolve.**
- Mensagem de apoio: **Learn to debug, not just to code.**
- Público: estudantes, desenvolvedores e engenheiros de software.
- Objetivo do fundador: construir um produto utilizável, demonstrar engenharia de software e divulgar sua evolução no LinkedIn e em comunidades internacionais.
- Referências conceituais: SadServers, CodeCrafters, LeetCode, Codewars e Frontend Mentor. Não copiar código, identidade ou conteúdo sem licença compatível.
- **Faultline** é o nome de trabalho aprovado para o produto. Ainda verificar disponibilidade de marca e domínio antes da publicação comercial. Inglês como idioma inicial, gratuidade e intenção open source são propostas de trabalho. Não publicar sob uma licença nem contratar serviços sem aprovação do responsável.

## 2. Como o agente deve trabalhar

Antes de qualquer alteração:
1. Ler este arquivo e as instruções AGENTS.md mais específicas aplicáveis ao diretório.
2. Inspecionar o repositório real, `git status`, scripts, dependências e documentação existente. Não presumir que uma funcionalidade está pronta.
3. Consultar `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `docs/BACKLOG.md` e `docs/STATUS.md`, quando existirem.
4. Identificar a tarefa solicitada, dependências, riscos e critérios de aceitação. Se houver ambiguidade material, perguntar antes de decidir.
5. Implementar uma tarefa por vez, com mudanças pequenas e verificáveis. Preservar alterações do usuário e padrões existentes.
6. Executar as verificações relevantes e corrigir regressões introduzidas. Nunca afirmar que testes passaram sem executá-los.
7. Atualizar documentação, backlog e status quando a tarefa alterar o comportamento ou progresso do produto. Registrar decisões arquiteturais relevantes em `docs/adr/`.
8. Entregar um resumo em português: o que mudou, arquivos, decisões, testes efetivamente executados, limitações e próximo passo sugerido.

Ao concluir cada etapa ou evolução do projeto, executar as verificações pertinentes, revisar as alterações e criar um commit local com os arquivos da entrega. Incluir o ID da tarefa na mensagem quando houver. Não é necessário pedir nova autorização para esses commits.

Não iniciar a próxima tarefa automaticamente. Não fazer push, deploy, migrações destrutivas, mudanças de licença ou contratação de serviços sem autorização. Não apagar alterações preexistentes. Não inventar resultados, métricas ou funcionalidades.

O responsável pelo projeto decide produto e prioridades. O agente auxilia como engenheiro de software. Explicar decisões de forma didática, sem ocultar complexidade importante. Manter o código em inglês e a comunicação com o responsável em português. Oferecer os textos da interface e dos desafios em inglês e português do Brasil pelo seletor EN / PT-BR.

## 3. Escopo do MVP v0.1.0

### Obrigatório (P0)
- Landing page com proposta clara e acesso ao primeiro desafio sem cadastro.
- Catálogo de incidentes com filtros por dificuldade e categoria.
- Workspace desktop-first, responsivo, com descrição, comportamento esperado/observado, logs simulados, editor Monaco, dicas progressivas e painel de testes.
- Editar código JavaScript, executar testes, visualizar resultados e resetar código mediante confirmação se houver alterações.
- Submeter solução educacional, mostrar causa raiz após sucesso e preservar testes de regressão.
- Dez desafios autorais, versionados no repositório.
- Isolamento de execução, limites de recursos, testes da aplicação, acessibilidade e deploy validado.

### Desejável (P1, somente após fluxo principal funcional)
- Persistência local de progresso e rascunhos; autenticação GitHub opcional e sincronização em banco, se aprovadas.
- Histórico, perfil público opt-in e cartão de compartilhamento sem dados privados.
- Filtros adicionais por severidade e status.

### Fora do MVP
IA, pagamentos, multiplayer, ranking competitivo, execução remota arbitrária, terminal Linux completo, múltiplas linguagens, criação de desafios pela comunidade via UI, aplicativo nativo e microsserviços. Não introduzir essas funcionalidades por conveniência.

## 4. Experiência do usuário

Fluxo: landing → catálogo → incidente → investigação → edição → Run tests → Submit solution → resultado e explicação → próximo desafio ou compartilhamento.

Cada incidente deve parecer um ticket profissional: ID, empresa fictícia, contexto, severidade, dificuldade, tempo estimado, comportamento esperado, comportamento observado, código e evidências coerentes.

Run tests fornece feedback educacional; Submit solution executa a suíte completa novamente sobre o código atual. Não reutilizar resultado obsoleto após edição. Estados explícitos: idle, running, passed, failed, timeout, execution-error. Erros de infraestrutura não equivalem a falha da solução.

Dicas devem evoluir de orientação geral para pistas específicas. Não revelar a solução automaticamente. Logs são dados fictícios, nunca informações reais de clientes.

## 5. Stack e arquitetura

Proposta inicial: Next.js App Router, React, TypeScript strict, Tailwind CSS, shadcn/ui quando útil, Monaco Editor, React Resizable Panels, Zustand apenas para estado compartilhado do workspace, Zod para validação, Vitest e Playwright. GitHub Actions para CI; Vercel como opção de hospedagem.

P1: Auth.js + GitHub OAuth, PostgreSQL (Neon como opção), Prisma. Não tornar banco ou login pré-requisito para o primeiro desafio. Confirmar versões compatíveis e custos antes de instalar ou provisionar. Usar o gerenciador de pacotes identificado pelo lockfile; não misturar gerenciadores.

Monólito modular. Server Components por padrão; Client Components onde interação, Monaco e APIs do navegador exigirem. Carregar editor sob demanda sem SSR quando necessário. Separar UI, domínio de desafios, execução, avaliação e persistência. Não acoplar o motor ao React.

Fluxo lógico: workspace → contrato de execução → ambiente isolado → test runner → resultado estruturado → interface. API e banco opcionais não recebem código para execução no MVP.

Estrutura sugerida (adaptar ao repositório existente):

```text
src/
  app/
    page.tsx
    challenges/page.tsx
    challenges/[slug]/page.tsx
  components/{ui,layout,shared}/
  features/{challenges,workspace,editor,execution,testing,progress}/
  content/challenges/
  lib/
  types/
  stores/
  workers/
tests/
  unit/
  e2e/
public/
docs/
.github/workflows/
AGENTS.md
README.md
```

Criar diretórios apenas quando necessários. Evitar abstrações prematuras, duplicação e dependências sem justificativa.

## 6. Segurança — requisito inegociável

Todo código escrito pelo usuário é não confiável. Um Web Worker sozinho NÃO é uma fronteira de segurança.

- Nunca executar código do usuário no processo Next.js, API Routes, Server Actions, contexto principal da página ou ambiente com credenciais. Não usar `eval`, `new Function`, `node:vm` ou subprocessos como solução de isolamento nesses contextos.
- Antes de liberar execução pública, documentar e validar um modelo de ameaças e uma estratégia de isolamento. Avaliar runtime JavaScript restrito (por exemplo, QuickJS/WASM com limites explícitos) em worker dedicado, dentro de ambiente de origem isolada/sandbox quando aplicável. A escolha depende de prova de conceito e revisão; não assumir que WASM ou iframe por si só resolve segurança.
- Não expor APIs de rede, DOM, armazenamento, cookies, credenciais ou bridges privilegiadas ao código convidado. Aplicar CSP restritiva no executor, sem relaxar a política da aplicação principal. Bloquear acesso externo e importações arbitrárias.
- Validar schemas de mensagens, origem quando verificável, janela remetente/canal dedicado, identificador da execução e tipos de resultados. Não confiar em mensagens de origem opaca apenas por `origin` ser `null`.
- Limitar tempo, memória quando suportada pelo runtime, tamanho de código, quantidade de testes e saída. Encerrar worker em timeout/cancelamento, limpar recursos e descartar resultados atrasados. Se limites essenciais não puderem ser garantidos, reduzir escopo ou bloquear lançamento.
- Renderizar logs como texto, nunca HTML arbitrário. Não registrar código privado ou segredos em telemetria. Não expor variáveis secretas com prefixo público.
- Testar loops infinitos, alocação excessiva, saída excessiva, tentativa de acesso a rede/host, mensagens inválidas e cancelamento. Registrar limitações reais do isolamento.
- Testes e resultados locais são inspecionáveis e manipuláveis pelo usuário. Não prometer testes secretos, certificação confiável ou ranking antifraude no MVP. Cartões devem representar resultados de prática, não credenciais verificadas.
- Execução remota futura exige projeto separado, isolamento forte, limites, rede bloqueada, filas e revisão de segurança. Não implementar como atalho.

## 7. Contrato dos desafios

Manter desafios como conteúdo TypeScript/JSON versionado, validado por schema. Campos mínimos:

```ts
type Difficulty = 'easy' | 'medium' | 'hard';
type Severity = 'low' | 'medium' | 'high' | 'critical';
interface Challenge {
  id: string;
  slug: string;
  title: string;
  company: string;
  difficulty: Difficulty;
  severity: Severity;
  category: string;
  language: 'javascript';
  description: string;
  expectedBehavior: string;
  actualBehavior: string;
  estimatedMinutes: number;
  files: { path: string; content: string; editable: boolean }[];
  entrypoint: string;
  logs: string[];
  hints: string[];
  tests: { id: string; title: string; /* runner-specific fixture */ }[];
  explanation: string;
}
```

O contrato acima é conceitual: definir fixtures, assertions e protocolo do runner durante a prova de conceito. Preferir testes declarativos e funções exportadas com assinatura explícita; não permitir que código do usuário altere o avaliador. Começar com um arquivo editável por desafio se necessário; não prometer suporte a módulos/importações antes de validá-lo.

Cada desafio precisa de solução de referência para testes internos de autoria, ao menos um teste que falhe no código inicial, testes de comportamento normal, casos de borda e regressões. A solução de referência deve passar todos. Testes determinísticos; simular relógio, concorrência e dependências externas quando necessário. Não usar benchmarks frágeis baseados apenas em tempo de máquina.

Exemplo BUG-001: pedidos acima de $100 recebem desconto de 10%; pedidos iguais ou inferiores a $100 permanecem inalterados. Código inicial subtrai 0.10 em vez de aplicar percentual. Testar 150 → 135, 80 → 80, 100 → 100 e outros casos definidos no contrato.

| ID | Incidente | Conceito | Nível |
|---|---|---|---|
| BUG-001 | The Missing Discount | Cálculo percentual | Easy |
| BUG-002 | The Invisible User | Filtro de array | Easy |
| BUG-003 | The Last Page | Paginação | Easy |
| BUG-004 | The Broken Date | Datas | Easy |
| BUG-005 | The Empty Response | Promise/await | Medium |
| BUG-006 | The Duplicate Payment | Idempotência simulada | Medium |
| BUG-007 | The Stale Cache | Invalidação de cache | Medium |
| BUG-008 | The Shared Reference | Mutação de objetos | Medium |
| BUG-009 | The Race Condition | Concorrência assíncrona | Hard |
| BUG-010 | The Slow Search | Complexidade computacional | Hard |

Adaptar desafios ao runtime comprovado. Pagamentos, APIs e infraestrutura são simulados; não conectar serviços reais para executar exercícios.

## 8. Design system

Estética developer-first, inspirada em IDEs, Linear e Sentry, sem aparência de dashboard administrativo genérico. Dark mode inicial.

| Token | Valor inicial |
|---|---|
| Background | #0D1117 |
| Surface | #161B22 |
| Border | #30363D |
| Text | #E6EDF3 |
| Accent | #F97316 |
| Success | #3FB950 |
| Error | #F85149 |

Fontes propostas: Geist para interface e JetBrains Mono para código. Centralizar tokens, verificar contraste WCAG AA, foco visível, navegação por teclado e estados não dependentes exclusivamente de cor. Respeitar prefers-reduced-motion. Não sacrificar legibilidade por animações.

Landing: headline “Stop solving puzzles. Start fixing real bugs.”, demonstração, proposta, exemplos e CTA. Catálogo: lista de tickets com ID, título, severidade e dificuldade. Workspace: cabeçalho do incidente; painel esquerdo com contexto/logs/dicas; editor à direita; painel inferior com testes e saída; ações Run tests, Submit solution e Reset code. Painéis redimensionáveis no desktop e abas empilhadas em telas estreitas.

## 8.1 Design Engineering Skills — Emil Kowalski

Fonte oficial: https://github.com/emilkowalski/skills  
Guia de referência: https://aiforui.dev/skills

### Instalação no projeto (Codex)

As skills são **dependências de instruções do agente**, não bibliotecas de UI nem dependências de runtime do Next.js. O instalador precisa ser executado **uma vez pelo responsável, ou pelo agente com autorização explícita**, no terminal aberto na raiz de Faultline:

```bash
npx skills@latest add emilkowalski/skills -a codex
```

O README oficial também documenta a forma interativa `npx skills@latest add emilkowalski/skills`. Priorizar instalação **local ao projeto**, sem flag global `-g`, para que o repositório registre as skills usadas. Seguir as instruções exibidas pelo instalador e inspecionar os arquivos criados; não sobrescrever skills existentes sem revisão. Não adicionar o pacote `skills` às dependências de produção da aplicação.

**Importante:** a presença desta seção no `AGENTS.md` **não significa que as skills já estejam instaladas**. Antes de afirmar disponibilidade, verificar os diretórios e arquivos `SKILL.md` realmente criados pelo instalador (tipicamente em `.agents/skills/`, conforme a versão e as opções escolhidas). Se ausentes, comunicar o comando de instalação e solicitar autorização antes de executá-lo. Nunca executar scripts remotos ou instalar dependências silenciosamente.

### Quando usar

- **`emil-design-eng`**: direção de UI, refinamento visual e consistência da experiência.
- **`animate`**: criação de animações e microinterações intencionais.
- **`review-animations`**: revisão de animações antes de encerrar tarefas que introduzam movimento.
- **`animation-performance`**: diagnosticar e corrigir transições com perda de frames.
- **`find-animation-opportunities` / `remove-animations`**: identificar onde movimento ajuda e onde prejudica.
- **`pick-ui-library`**: fundamentar escolhas de bibliotecas de interface.
- **`mobile-native`**: melhorar interações em telas touch e responsividade.
- **`break-ui`**: testar layouts com conteúdos extremos, vazios ou inesperados.
- **`learn-taste`**: transformar feedback visual aprovado em regras documentadas para sessões futuras.

Consultar o catálogo efetivamente instalado: não assumir que toda skill acima foi selecionada.

### Regras obrigatórias

1. Ler integralmente o `SKILL.md` aplicável **antes** de trabalho de UI, UX, animação, qualidade visual ou interação. Ler referências adicionais que ele exigir; não invocar skills apenas por nome sem observar suas instruções.
2. Seguir primeiro os requisitos do produto e o design system de **Faultline**, principalmente `docs/DESIGN_SYSTEM.md` (quando existir), tokens da seção 8 e regras de acessibilidade. Skills complementam, mas não substituem, a documentação do projeto.
3. Preferir movimento funcional (feedback, transição de estado, orientação espacial) a animação decorativa. Evitar animação de entrada em todas as seções, delays excessivos e efeitos constantes no workspace.
4. Respeitar `prefers-reduced-motion`, navegação por teclado, foco visível, contraste e leitores de tela. Nunca tornar informação ou ação dependente exclusivamente de animação.
5. Priorizar performance, responsividade, clareza de informação e baixa latência — especialmente no Monaco Editor, painéis redimensionáveis, logs e testes.
6. Evitar estética genérica de dashboard, sombras excessivas, efeitos gratuitos e bibliotecas usadas apenas para ornamentação. Manter identidade developer-first de Faultline.
7. Sempre que uma tarefa alterar animações, aplicar uma revisão equivalente à skill `review-animations` antes de considerá-la concluída, verificando interrupção, desempenho e redução de movimento. Se a skill não estiver instalada, fazer revisão manual e registrar essa limitação.
8. Não ultrapassar escopo do MVP, modificar arquitetura nem contrariar decisões já aprovadas em nome de melhorias visuais.
9. Documentar decisões e correções visuais aprovadas em `docs/DESIGN_SYSTEM.md` ou `docs/DESIGN.md`, conforme a convenção existente; preservar preferências do responsável entre sessões.
10. Não instalar bibliotecas ou frameworks adicionais sem necessidade demonstrada e aprovação quando exigida. Não executar o instalador repetidamente em cada sessão.

### Critérios de aceitação para tarefas de design

- Aparência consistente com os tokens e componentes existentes.
- Estados de loading, vazio, erro, sucesso, hover, foco e disabled quando pertinentes.
- Verificação em desktop e mobile, inclusive conteúdos longos e painéis estreitos.
- Sem regressões perceptíveis de layout shift, navegação por teclado ou performance.
- Respeito a movimento reduzido e revisão de animação quando aplicável.
- Documentação atualizada ao alterar padrões de design.

---

## 9. Qualidade e critérios de conclusão

- TypeScript strict; evitar `any` sem justificativa. Validar entradas nas fronteiras. Nomes claros, funções pequenas, comentários explicando motivos e invariantes.
- Tratar loading, empty, error, timeout e sucesso. Não deixar botões decorativos fingindo funcionalidade.
- Testes unitários para schemas, domínio, avaliação, estado e desafios; integração para protocolo do executor; E2E para catálogo → edição → falha → correção → sucesso → reset.
- Testar que edição invalida resultado anterior e que timeout não congela a UI. Verificar persistência quando implementada.
- Rodar lint, typecheck, testes e build pelos scripts reais do projeto; adicionar scripts ausentes quando fizer parte da tarefa. CI deve reproduzir verificações sem segredos.
- Uma tarefa só está concluída quando critérios de aceitação forem atendidos, verificações pertinentes passarem e documentação estiver coerente. Se não for possível verificar, registrar pendência, não marcar como concluída.

## 10. Backlog e ordem de implementação

IDs são propostas iniciais, não evidência de trabalho realizado. Priorizar risco técnico antes de polimento visual.

| ID | Entrega | Prioridade |
|---|---|---|
| BH-001 | Inicializar/inspecionar projeto e scripts | P0 |
| BH-002 | Arquitetura, documentação e critérios | P0 |
| BH-005 | Schema e fixture BUG-001 | P0 |
| BH-010 | Prova de conceito do executor isolado e threat model | P0 |
| BH-011 | Motor de testes e protocolo de resultados | P0 |
| BH-003 | Tokens e componentes essenciais | P0 |
| BH-007 | Workspace funcional | P0 |
| BH-008 | Monaco Editor | P0 |
| BH-009 | Estado de arquivos/rascunho | P0 |
| BH-012 | Resultados, submissão e explicação | P0 |
| BH-013 | Dicas progressivas | P0 |
| BH-014 | Reset de código | P0 |
| BH-006 | Catálogo e filtros | P0 |
| BH-004 | Landing page | P0 |
| BH-015 | Completar dez desafios validados | P0 |
| BH-019 | Testes E2E, segurança e CI | P0 |
| BH-020 | Preparar e validar deploy autorizado | P0 |
| BH-016 | GitHub OAuth opcional | P1 |
| BH-017 | Progresso persistente | P1 |
| BH-018 | Cartão compartilhável | P1 |

Primeiro marco: BUG-001 completo, do ticket ao resultado, com execução segura comprovada. Segundo: catálogo e dez incidentes. Terceiro: beta pública. Estimativa preliminar de 4–6 semanas, não compromisso; revisar após prova de conceito.

## 11. Continuidade entre sessões

O repositório é a fonte de verdade, não a memória da conversa. Este AGENTS.md define regras estáveis; não transformá-lo em diário de tarefas.

Manter `docs/STATUS.md` atualizado com: data, fase atual, última tarefa concluída, tarefa em andamento, próximo passo, decisões, bloqueios, verificações executadas e pendências. Manter `docs/BACKLOG.md` com ID, status (TODO/IN_PROGRESS/BLOCKED/DONE), dependências e critérios de aceitação. Não marcar tarefas antigas como prontas sem evidência.

Documentação esperada conforme evolução: `README.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/SECURITY.md`, `docs/DESIGN_SYSTEM.md`, `docs/CHALLENGE_GUIDE.md`, `docs/ROADMAP.md`, `docs/STATUS.md`, `docs/BACKLOG.md` e `CONTRIBUTING.md` quando houver contribuição pública. Criar os documentos ausentes em tarefa autorizada; não presumir que existem.

Se documentos divergirem do código, identificar a divergência e propor correção. Se uma decisão aprovada mudar escopo ou arquitetura, atualizar este arquivo e os documentos afetados na mesma tarefa. Não alterar regras permanentes silenciosamente.

## 12. Divulgação e evolução

Priorizar funcionalidades demonstráveis em vídeos curtos: investigação de um incidente, editor, testes falhando e passando, causa raiz e arquitetura segura. Compartilhamento deve ser voluntário. Não inventar números de usuários, resultados ou alegações de segurança. Futuro: React, SQL, Python, Java, ambientes remotos e contribuições da comunidade, somente após validação do MVP.
