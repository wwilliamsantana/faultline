# Segurança · requisitos para a BH-010

Não há executor implementado. Este plano define o que a prova de conceito
deve demonstrar antes da integração. O modelo de ameaças e as medições
continuam pendentes.

## Fronteiras de confiança

Tratar código, logs e respostas do ambiente convidado como não confiáveis.
Proteger disponibilidade da interface, dados do navegador, credenciais e
integridade do avaliador. Manter o executor sem segredos, acesso a DOM,
rede, armazenamento, importações arbitrárias ou APIs privilegiadas.

Avaliar um runtime restrito, como QuickJS/WASM, em worker dedicado com
isolamento de origem e CSP restritiva própria. Preservar a política da
aplicação. Não executar a edição com eval, new Function, node:vm ou
subprocessos no servidor ou na página principal.

## Evidências exigidas

| Cenário controlado | Resultado a verificar |
| --- | --- |
| Loop infinito e cancelamento | Interface responde, worker termina e uma nova execução funciona. |
| Pressão de memória e excesso de saída | Limites interrompem a execução ou truncam a saída de forma explícita, sem derrubar a página. |
| Arquivo ou suíte acima do limite | Rejeição antes de iniciar o trabalho. |
| Tentativas de rede, importação e acesso ao host | Nenhum acesso concedido ou pedido externo emitido. Usar dados fictícios. |
| Canal, remetente, schema, revisão ou ID incorretos | Nenhuma alteração no resultado ativo. Validar origem quando disponível. Origem nula não autentica o remetente. |
| Logs com marcação e dados privados simulados | Exibir texto literal. Ausência de código e segredos em telemetria. |

Registrar versões, navegador, limites numéricos de tempo, memória, entrada,
testes e saída, método de medição, resultado observado e riscos residuais.
Repetir os ensaios após encerramento e verificar a liberação de recursos.
O relatório deve indicar quais limites o runtime consegue impor.

## Condição de bloqueio

Sem evidência de controle dos riscos essenciais, manter a execução pública
desativada. Falha de infraestrutura não reprova a solução do estudante.
Revalidar as políticas no ambiente de destino antes da abertura ao público.
