# Faultline · MVP v0.1.0

Estudantes e desenvolvedores praticam a investigação de incidentes fictícios.
O objetivo é explicar a causa de um erro e demonstrar, com testes de regressão,
que a correção preserva o comportamento esperado.

## Primeiro marco · The Missing Discount

Uma loja promete 10% de desconto em pedidos acima de US$ 100. Um pedido de
US$ 150 aparece no log com total de US$ 149,90. O ticket informa a regra e
mostra a divergência. A explicação do erro fica reservada à conclusão.

1. Sem cadastro, abrir BUG-001, comparar o ticket com os logs e editar JavaScript.
2. Usar **Run tests** no código inicial. O caso 150 deve mostrar 135 como
   esperado e 149,90 como obtido. Os casos 80 e 100 devem permanecer inalterados.
3. Pedir dicas uma por vez. Editar o código invalida o resultado anterior.
4. Após todos os testes passarem, usar **Submit solution**. A suíte completa
   roda novamente sobre a edição atual. Só a aprovação dessa execução libera
   a causa raiz e o avanço para o próximo incidente na ordem do catálogo.
5. Ler a explicação e selecionar **Next bug** ou, no último incidente,
   voltar ao catálogo. O avanço é opcional e não registra progresso permanente.
6. Usar **Reset code** para recomeçar. Com alterações, cancelar preserva a edição e confirmar
   restaura o original e limpa o resultado.

O marco exige o fluxo acima e as evidências de isolamento do
[plano de segurança](SECURITY.md). A BH-005 prepara os dados do incidente.
A execução será validada nas BH-010 e BH-011.

## Entrega pública

A página inicial oferece acesso direto ao primeiro incidente e ao catálogo.
O catálogo reúne vinte incidentes autorais com filtros por dificuldade e categoria.
Cada ticket tem empresa fictícia, severidade, estimativa, evidências, dicas,
testes e explicação. A interface em inglês e português do Brasil oferece Monaco, painéis ajustáveis
no desktop e abas em telas estreitas, com foco visível e navegação por teclado.

O seletor EN / PT-BR usa inglês por padrão e salva a escolha neste navegador.
A troca preserva os filtros, o rascunho, as dicas abertas e o resultado atual.
Código, identificadores e logs técnicos mantêm a forma original.

A publicação depende de testes E2E, revisão de acessibilidade e segurança,
autorização de deploy e validação do ambiente publicado. Ver [backlog](BACKLOG.md).

## Limites

Progresso persistente, login GitHub, perfil e compartilhamento são opcionais
após o fluxo principal. O MVP não inclui IA, pagamentos reais, ranking,
multiplayer, execução remota, terminal, outras linguagens ou autoria pública.
Os resultados locais servem para prática e não certificam competência.
