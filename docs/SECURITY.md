# Segurança · requisitos para a BH-010

O protótipo em `tests/isolation` deu origem ao executor local da BH-007.
A BH-015 acrescentou argumentos JSON e Promises locais com limites descritos
no [guia de autoria](CHALLENGE_GUIDE.md). A execução pública segue bloqueada.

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

## BH-010 · ensaio local de 14/12/2026

Executar `npm run test:isolation` com Edge no Windows ou Chromium do
Playwright em outros sistemas. Playwright 1.66 intercepta a origem fictícia
runner.test. O esbuild empacota QuickJS 0.32.0 com WASM embutido em memória.
Cada tentativa cria um worker de módulo, um contexto sem APIs injetadas
e um canal próprio. A CSP do worker nega conexões e só libera a compilação
WASM. A página de teste permite workers da própria origem.

Consideramos um participante que controla integralmente o texto de entrada,
pode provocar exaustão de recursos e pode tentar modificar o resultado.
O controlador e os casos esperados ficam fora da VM. Quem controla o próprio
navegador pode alterar a interface. Falhas no navegador, no runtime ou na
cadeia de dependências permanecem riscos residuais.

| Ensaio | Observado no Edge 159.0.4402.55 |
| --- | --- |
| Loop com interrupção após 200 ms de avaliação | Timeout em 635 ms totais. O limite externo de 3 s inclui a inicialização. |
| Cancelamento solicitado após 10 ms | Encerramento em 112 ms totais. |
| Heap QuickJS de 8 MiB e pilha de 256 KiB | Pedido de ArrayBuffer de 16 MiB falhou. |
| Entrada de 16.385 unidades UTF-16 ou 33 casos | Rejeição antes do worker. Tetos de 16.384 e 32. |
| Saída de 4.097 unidades UTF-16 | Erro explícito acima de 4.096. Marcação curta exibida como texto. |
| Globais de rede, DOM, host e importação estática | Globais sondadas ausentes, importação rejeitada, zero pedidos inesperados. |
| Nova tentativa após os erros | Resposta correta em 93 ms. |

Tempos de uma rodada por relógio de parede, incluindo criação do worker.
O limite de heap exclui o navegador, a memória linear WASM e a cópia de
saída no host. O teste verifica recuperação funcional, sem medir retenção
de memória. O instalador bloqueou o postinstall do esbuild. O binário
opcional instalado funcionou sem liberar scripts.

**Decisão técnica** · Prosseguir com QuickJS em testes locais na BH-011.
Validar então IDs, revisões e mensagens inválidas no protocolo real.
Antes de liberar a interface, validar origem separada, remetente e canal,
CSP servida por HTTP, ausência de telemetria privada, watchdog forçado,
memória sob repetições e limites antes de copiar saídas. A simulação não
comprova isolamento de produção. Promises e relógio simulado ainda exigem
ensaios próprios antes de desafios assíncronos.

## BH-011 · protocolo de BUG-001

O ensaio também empacota o controlador e o worker TypeScript. A execução
recebe uma revisão e UUID próprios, código e entradas numéricas ordenadas.
Somente o controlador conhece os valores esperados e os IDs dos casos.
Cada caso tem um contexto novo. A resposta contém um número finito por
posição ou null para exceção ou retorno inválido. Não há cópia de strings
do convidado. Uma exceção interna do QuickJS, inclusive por memória,
ainda pode aparecer como null. É necessário distingui-la antes de publicar.

O controlador valida formato e cardinalidade, ignora respostas de outras
revisões e encerra o worker ao cancelar ou atingir três segundos. O ensaio
no Edge confirmou a divergência de 149,90, o timeout e os sete acertos da
referência. Os testes unitários simulam mensagens inválidas, cancelamento,
respostas atrasadas e expiração do limite externo. Ainda não há integração
com a página do Next.js nesta etapa.

## BH-007 · integração local

O Next.js em localhost:3000 cria um iframe de 127.0.0.1:4317 por tentativa.
O servidor de loopback só entrega três recursos estáticos e rejeita outros
hosts. A ponte valida origem e janela pai e aceita um canal dedicado.
O código trafega em memória pelo canal até o worker. O servidor HTTP não
recebe o código. O sandbox permite scripts e origem própria para carregar
o worker entre recursos do executor. Manter as duas origens distintas.
O navegador deve permitir ambas as origens locais. O teste E2E confirmou a
execução inicial no Edge. Ainda falta revisar a implantação pública.

## BH-020 · preparação para hospedagem

A [decisão de hospedagem](adr/0002-static-runner.md) exige dois destinos. O teste de implantação no Edge usou HTTPS interceptado, validou a rejeição de configurações inválidas e de um iframe em origem externa, falha inicial, aprovação, timeout e recuperação. O limite de três segundos inclui a transferência dos arquivos. A simulação não comprova as políticas da CDN. Manter a liberação pública bloqueada até concluir a [validação no destino](VERCEL.md) e revisar os riscos residuais acima.
