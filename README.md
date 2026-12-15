# Faultline

**Aprenda a depurar JavaScript investigando incidentes.**

Uma cliente fez uma compra de US$ 150,00 durante uma promoção de 10% de desconto. O comprovante chegou com uma cobrança de US$ 149,90. Você abre os logs e encontra outro pedido, desta vez de US$ 250,00. O desconto foi de apenas dez centavos em cada pedido.

Por onde você começaria a investigar?

[**Abrir o primeiro incidente**](https://faultline-run.vercel.app/challenges/the-missing-discount) · [Explorar os 20 desafios](https://faultline-run.vercel.app/challenges) · [Rodar localmente](#como-rodar-localmente)

[![Página inicial do Faultline em português, com o comprovante do pedido 815 e a diferença entre o total esperado e o valor cobrado](docs/images/inicio.png)](https://faultline-run.vercel.app/)

O [Faultline](https://faultline-run.vercel.app/) é um laboratório de depuração que funciona no navegador. Cada desafio começa com um chamado de uma empresa fictícia. Você recebe o relato, os registros do incidente e um trecho de código que já está em uso naquela história. Sua tarefa é descobrir o que aconteceu e garantir que a correção preserve os comportamentos que já funcionavam.

Dá para começar sem cadastro e alternar entre **inglês e português do Brasil** durante a investigação.

## Seu primeiro incidente

Abra **BUG-001 · O desconto que sumiu** e clique em **Executar testes** antes de editar qualquer linha. Três dos sete casos já passam. Eles dão uma pista importante sobre o que você precisa preservar.

![Editor do BUG-001 com o chamado e os logs à esquerda, o código de checkout à direita e os primeiros resultados dos sete testes abaixo](docs/images/investigacao.png)

1. **Leia a regra da promoção.** O que deve acontecer com uma compra de exatamente US$ 100,00? Compare o pedido 814 com os dois seguintes.
2. **Investigue a primeira falha.** Abra o resultado e compare a entrada, o valor esperado e o valor obtido. Tente explicar a diferença antes de mexer no código.
3. **Teste sua hipótese.** Edite o arquivo no Monaco e execute os testes novamente. Se ficar sem ideias, peça uma dica por vez. Para voltar ao início, use **Restaurar código**.
4. **Envie a solução.** Quando todos os casos passarem, **Enviar solução** fica disponível. O Faultline roda a suíte completa de novo sobre o código atual. Qualquer edição invalida o resultado anterior.
5. **Confira a causa raiz.** Depois da aprovação, compare sua hipótese com a explicação. Use **Próximo bug** para continuar. Ao terminar o último incidente, você pode voltar ao catálogo.

No computador, arraste a divisória vertical para dar mais espaço aos logs ou ao código. Em telas menores, use as abas para alternar entre o chamado e o editor.

## Escolha o que praticar

O catálogo reúne **7 desafios fáceis, 8 médios e 5 difíceis**. Use os filtros de dificuldade e categoria para encontrar um tema.

![Catálogo em português com filtros, contagem de 20 incidentes e linhas com empresa, categoria, gravidade, dificuldade e tempo estimado](docs/images/catalogo.png)

**Dificuldade** indica o esforço técnico para investigar e corrigir o problema. **Gravidade** descreve o impacto na empresa fictícia. O desconto do primeiro chamado é um bom exemplo de bug fácil com gravidade alta, já que a loja pode cobrar o valor errado em todos os pedidos elegíveis.

| Se você quer praticar… | Experimente | A pista inicial |
| --- | --- | --- |
| Condições e cálculos | [BUG-001 · O desconto que sumiu](https://faultline-run.vercel.app/challenges/the-missing-discount) | Duas compras de valores diferentes têm a mesma economia. |
| Leitura de dados | [BUG-014 · O endereço dividido](https://faultline-run.vercel.app/challenges/the-split-address) | Uma vírgula no endereço desloca as colunas da importação. |
| Travessia de grafos | [BUG-019 · O ônibus fantasma](https://faultline-run.vercel.app/challenges/the-phantom-shuttle) | Duas rotas chegam à mesma parada e o relatório conta as duas chegadas. |

Outros incidentes exploram paginação, datas, promessas, pagamentos duplicados, cache, Unicode e programação dinâmica. As empresas, transações e evidências são simuladas.

## Como rodar localmente

Use **Node.js 24**, npm e Git. Para desenvolver localmente, você pode deixar as variáveis de ambiente da Vercel sem configuração. Não é preciso criar banco de dados nem fornecer credenciais.

No primeiro terminal, clone o repositório, instale as dependências e inicie a aplicação.

```bash
git clone https://github.com/wwilliamsantana/faultline.git
cd faultline
npm ci
npm run dev
```

Abra um segundo terminal na mesma pasta `faultline` e inicie o executor.

```bash
npm run runner
```

Acesse **[http://localhost:3000](http://localhost:3000)**. Mantenha os dois terminais abertos. A aplicação e o executor usam origens diferentes de propósito.

| Sintoma | O que conferir |
| --- | --- |
| O editor abre, mas os testes não iniciam | Confirme que o segundo terminal está ativo em `http://127.0.0.1:4317` e que você abriu a aplicação pelo endereço exato `http://localhost:3000`. |
| Uma mudança no worker não aparece | Reinicie `npm run runner` e recarregue a página. |
| Os testes de navegador avisam que a porta está ocupada | Encerre os dois servidores locais antes de rodar `npm run test:e2e`. O Playwright inicia os próprios processos. |

## Como o código é executado

A interface usa **Next.js, React e TypeScript**. Os incidentes ficam em [arquivos JSON](src/content/challenges), validados com [Zod](src/features/challenges/schema.ts). O [Monaco Editor](src/features/editor) permite editar o código diretamente na página.

Quando você executa os testes, a aplicação envia uma cópia da edição por um canal dedicado a um iframe de outra origem. Um Web Worker executa o JavaScript em **QuickJS compilado para WebAssembly**. O avaliador compara os resultados com os valores esperados fora da máquina virtual. O servidor Next.js não executa o código digitado.

O executor aplica limites de tempo e tamanho. Como os testes rodam no navegador, os resultados são inspecionáveis e servem para prática. Consulte a [arquitetura](docs/ARCHITECTURE.md) e o [modelo de ameaças](docs/SECURITY.md) para entender os limites do isolamento e as verificações pendentes.

## Como verificar uma alteração

Na raiz do projeto, rode `npm run check` para executar ESLint, checagem de tipos, testes unitários com Vitest e build de produção. Depois do build, `npm start` serve a aplicação localmente. Para resolver incidentes nesse modo, mantenha também o executor ativo.

Para reproduzir as verificações do [GitHub Actions](.github/workflows), pare os servidores locais. No Windows, os testes usam o Microsoft Edge. Em Linux e macOS, instale o Chromium com `npx playwright install chromium`.

| Comando | O que verifica |
| --- | --- |
| `npm run check` | Qualidade do código, tipos, testes unitários e build. |
| `node tests/design.mjs` | Contraste, foco por teclado e largura da página em telas pequenas. |
| `npm run test:isolation` | Falhas dos códigos iniciais, soluções de referência e comportamento do executor sob limites. |
| `npm run test:deployment` | Comunicação entre origens HTTPS simuladas no navegador. A configuração real da Vercel exige validação separada. |
| `npm run test:e2e` | Fluxos no navegador, incluindo filtros, idioma, edição, envio, navegação e acessibilidade. Requer o build. |

## Como criar um incidente

Comece por um sintoma que alguém conseguiria descrever em um chamado. Escreva um caso que reproduza o problema, um caso comum que já funcione e um caso de limite. Isso ajuda a distinguir uma correção da causa raiz de um ajuste que resolve apenas o exemplo.

1. Crie o JSON em [src/content/challenges](src/content/challenges) e registre-o no [catálogo](src/content/challenges/index.ts).
2. Adicione as traduções do chamado, da categoria, das dicas e dos testes em [src/i18n/incidents.ts](src/i18n/incidents.ts).
3. Salve a solução de referência em [tests/fixtures](tests/fixtures). O contrato atual aceita argumentos JSON e espera um número finito como resultado.
4. Rode `npm run check` e `npm run test:isolation`. O código inicial deve falhar em pelo menos um caso e a referência deve passar em todos.

O [guia de autoria](docs/CHALLENGE_GUIDE.md) detalha o formato dos arquivos e os limites de cada tentativa.

## Publicação na Vercel

A aplicação está em [faultline-run.vercel.app](https://faultline-run.vercel.app/). Para hospedar outra instância, configure dois projetos a partir da mesma raiz do repositório.

| Projeto | Preset | Build |
| --- | --- | --- |
| Aplicação | Next.js | `npm run build` |
| Executor | Other | `npm run build:runner` |

Configure `NEXT_PUBLIC_APP_ORIGIN` e `NEXT_PUBLIC_RUNNER_ORIGIN` nos dois projetos com o mesmo par de origens HTTPS distintas, sem barra final. São valores públicos. Consulte o [guia da Vercel](docs/VERCEL.md) para configurar os endereços e verificar os cabeçalhos e a execução no ambiente publicado.

## Documentação do projeto

- [Visão do produto](docs/PRD.md) e [sistema de design](docs/DESIGN_SYSTEM.md)
- [Arquitetura](docs/ARCHITECTURE.md) e [segurança da execução](docs/SECURITY.md)
- [Estado atual](docs/STATUS.md) e [backlog](docs/BACKLOG.md)
