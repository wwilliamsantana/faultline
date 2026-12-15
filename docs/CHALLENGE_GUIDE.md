# Autoria de incidentes JavaScript

1. Criar um JSON em `src/content/challenges` e registrá-lo em `index.ts`.
   O catálogo valida o contrato em `src/features/challenges/schema.ts`.
   Usar um arquivo editável com uma função global nomeada por `target`.
2. Escrever ticket, logs simulados, dicas graduais e explicação em inglês.
   Traduzir o incidente, a categoria e os casos em `src/i18n/incidents.ts`.
   Incluir um caso normal, um limite e uma regressão reproduzível.
3. Cada caso passa argumentos JSON posicionais. O resultado esperado é um
   número finito, comparado por igualdade exata. Arredondar dinheiro conforme
   o enunciado. Nenhum teste depende do tempo da máquina.
4. Manter a referência em `tests/fixtures/bug-NNN.js.txt`. Executar
   `npm run test:isolation` e verificar que o original falha por divergência e
   a referência passa. O ensaio descobre os arquivos bug-NNN.json automaticamente.

## Limites atuais

Até 32 casos e 32.768 unidades UTF-16 de entradas serializadas por tentativa.
Cada caso inicia um contexto novo. Promises locais recebem até 256 tarefas
por caso, sob o orçamento da suíte. Não há temporizadores externos.
BUG-009 simula ordem de chegada sem chamadas de rede. BUG-010 mede leituras
por uma função auxiliar no arquivo editável. Ela é parte do exercício e pode
ser alterada pelo participante. O resultado não certifica complexidade.
