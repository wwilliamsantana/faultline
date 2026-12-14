# Arquitetura do Faultline

Hoje o App Router serve uma página provisória em `/`. O teste em
`tests/unit/home.test.tsx` valida sua renderização no servidor.
As responsabilidades abaixo descrevem o projeto do MVP.

## Fronteiras do monólito modular

| Área | Responsabilidade | Verificação |
| --- | --- | --- |
| App Router | Renderizar catálogo em `/challenges` e resolver `/challenges/[slug]` no servidor. | Slug inexistente retorna 404. |
| Conteúdo e domínio | Validar dados versionados, referências de arquivos e IDs únicos sem importar React. | Fixtures válidas e inválidas em testes unitários. |
| Workspace | Coordenar edição, dicas, reset e resultados no cliente. Carregar Monaco sob demanda. | Edição e troca de incidente invalidam a execução anterior. |
| Execução | Receber uma cópia da edição e controlar canal, limites e encerramento. | Integração com cancelamento, timeout e descarte de respostas tardias. |
| Avaliação | Comparar valores recebidos com casos declarativos fora do código convidado. | Casos de sucesso, divergência e erro de infraestrutura separados. |

## Ciclo de execução proposto

1. A página entrega ao cliente o incidente validado. A solução de referência
   fica nos testes de autoria. O servidor não recebe edições para execução.
2. O cliente atribui uma revisão à edição. Cada ação cria um identificador
   próprio e captura incidente, revisão, modo e conteúdo dos arquivos.
3. O executor isolado devolve dados limitados por caso. O avaliador valida o
   formato, confere os IDs esperados e calcula o resultado. Casos ausentes ou
   duplicados invalidam a resposta. O convidado não decide a aprovação.
4. A interface aceita apenas a execução ativa da revisão atual. Editar, resetar
   ou navegar cancela a execução e retorna a `idle`. Uma nova tentativa usa
   outro identificador, mesmo sem edição.

De `running`, a suíte pode chegar a `passed` ou `failed`. Ao exceder o prazo,
usar `timeout`. Falha de inicialização ou protocolo gera `execution-error`.
Somente `passed` no modo de submissão libera a explicação.

A [decisão de execução local](adr/0001-local-execution.md) mantém o runtime
em aberto. A BH-010 avalia o isolamento e a BH-011 fixa o protocolo e as
comparações. Banco e autenticação não participam desse fluxo.
