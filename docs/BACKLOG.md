# Backlog do Faultline

Ordem proposta na seção 10 do [AGENTS.md](../AGENTS.md). Dependências
indicam pré-requisitos técnicos. Critérios detalhados no [PRD](PRD.md).

| ID | Status | Dependências | Critérios de aceitação |
| --- | --- | --- | --- |
| BH-001 | DONE | Node 24 e npm | App Router inicializado, lockfile e instruções locais disponíveis, lint, tipos, teste e build aprovados. |
| BH-021 | DONE | BH-015 | Alternar entre EN e PT-BR nas três telas, salvar a preferência e preservar filtros, edição, dicas e resultados. |
| BH-002 | DONE | BH-001 | Escopo, arquitetura, requisitos de segurança, decisão de execução e critérios das próximas entregas documentados e interligados. |
| BH-005 | DONE | BH-002 | Validar o contrato da seção 7, rejeitar IDs duplicados e entrada inexistente. BUG-001 inclui ticket, logs, dicas e casos declarativos 150→135, 80→80, 100→100 e um caso logo acima do limite. |
| BH-010 | DONE | BH-005 | Documentar ameaças e executar os [ensaios de isolamento](SECURITY.md). Registrar limites medidos, riscos e decisão sobre viabilidade. |
| BH-011 | DONE | BH-010 aprovada | Validar mensagens e casos. Código inicial falha no desconto, referência passa em todos. Testar timeout, cancelamento e resposta tardia. |
| BH-003 | DONE | BH-002 | Centralizar tokens, verificar contraste AA, foco, teclado e estados dos controles. |
| BH-007 | DONE | BH-003, BH-011 | Abrir BUG-001 por slug, consultar ticket e logs e executar a versão inicial. Verificar painéis ajustáveis e abas em tela estreita. |
| BH-008 | DONE | BH-007 | Carregar Monaco no cliente, editar JavaScript e tratar erro de carregamento. |
| BH-009 | DONE | BH-008 | Manter rascunho em memória por arquivo e invalidar resultado ao editar, inclusive durante execução. |
| BH-012 | DONE | BH-009, BH-011 | Mostrar resultados por caso e distinguir timeout de falha. Submissão reexecuta a suíte e só revela a explicação após sucesso atual. |
| BH-022 | DONE | BH-012, BH-015 | Habilitar envio após todos os testes passarem. Após revalidação, oferecer o próximo bug ou o catálogo no último incidente. Invalidar avanço ao editar. |
| BH-023 | DONE | BH-007 | Ajustar a largura pelo divisor vertical com mouse ou teclado, restaurar por clique duplo e preservar abas em telas estreitas. |
| BH-013 | DONE | BH-007 | Revelar uma dica por ação e sinalizar o fim da sequência. |
| BH-014 | DONE | BH-009, BH-012 | Cancelar preserva alterações. Confirmar restaura arquivos e descarta resultados pendentes. |
| BH-006 | DONE | BH-005, BH-007 | Combinar filtros de dificuldade e categoria, limpar filtros, tratar lista vazia e abrir o incidente correto. |
| BH-004 | DONE | BH-006 | Acessar catálogo e BUG-001 pela página inicial sem cadastro. |
| BH-015 | DONE | BH-011, BH-006 | Validar dez incidentes autorais. Para cada um, comprovar falha inicial e sucesso da referência em casos normais, limites e regressões. |
| BH-019 | DONE | BH-004, BH-012, BH-013, BH-014, BH-015 | CI executa verificações sem segredos. Cobrir fluxo do PRD em E2E, acessibilidade e regressões de isolamento. |
| BH-024 | DONE | BH-015, BH-021, BH-022 | Adicionar BUG-011 a BUG-020 em dois idiomas. Validar originais, referências, avanço e retorno ao catálogo. |
| BH-020 | IN_PROGRESS | BH-019, autorização | Validar deploy, políticas de isolamento e fluxo principal no destino. Registrar limitações. |

## P1 · após validação do fluxo principal

| ID | Status | Dependências | Critérios de aceitação |
| --- | --- | --- | --- |
| BH-016 | TODO | BH-019, aprovação | Entrar e sair com GitHub mantendo o primeiro desafio acessível sem login. |
| BH-017 | TODO | BH-019 | Restaurar progresso e rascunhos após recarga. Sincronização requer BH-016 e aprovação. |
| BH-018 | TODO | BH-012, BH-019 | Gerar cartão voluntário sem dados privados ou alegação de certificação. |
