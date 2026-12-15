# Faultline na Vercel

## Antes de publicar

A preparação local não cria projetos nem atribui domínios. Confira se a
branch importada contém `scripts/build-runner.mjs`. Faça a primeira validação
em ambiente de homologação com origens fixas sob seu controle. Mantenha o
acesso à aplicação restrito até concluir a revisão de [segurança](SECURITY.md).
Verifique plano, cotas e custos antes de contratar qualquer serviço.

## Dois projetos do mesmo repositório

Use a raiz do repositório nos dois projetos, Node.js 24.x e `npm ci`
com as dependências de desenvolvimento. Para a aplicação use o preset
Next.js. Para o executor selecione explicitamente Other, mesmo que o painel
detecte Next.js.

| Configuração | Aplicação | Executor |
| --- | --- | --- |
| Nome sugerido | faultline | faultline-runner |
| Framework Preset | Next.js | Other |
| Root Directory | raiz | raiz |
| Build Command | npm run build | npm run build:runner |
| Output Directory | automático | automático, sem override |

O executor usa a [Build Output API v3](https://vercel.com/docs/build-output-api/configuration).
O comando gera `.vercel/output/config.json` e três arquivos em
`.vercel/output/static`. A configuração inclui os cabeçalhos obrigatórios.
Não publique apenas a pasta static. Não inicie o servidor de desenvolvimento
nem o processo `npm run runner` na Vercel.

## Variáveis de build

Defina o mesmo par de variáveis nos dois projetos, no ambiente de destino.
Substitua os exemplos pelos endereços reais e estáveis atribuídos a você.

| Nome | Exemplo |
| --- | --- |
| NEXT_PUBLIC_APP_ORIGIN | https://faultline.vercel.app |
| NEXT_PUBLIC_RUNNER_ORIGIN | https://faultline-runner.vercel.app |

Use HTTPS com hosts distintos, sem barra final, caminho, curingas ou credenciais.
São valores públicos. Nunca coloque tokens, cookies ou segredos nessas variáveis.
Não confie em um domínio de exemplo sem antes comprovar que é seu.
O executor deve ter uma origem própria sem autenticação da aplicação,
cookies compartilhados ou dados sensíveis.

1. Reserve ou confirme os dois endereços. Se precisar criar a aplicação
   primeiro, deixe as variáveis ausentes até conhecer o destino. Nesse
   estado a execução fica indisponível fora de localhost.
2. Configure o par no executor e gere o deploy estático. O build falha sem
   as duas origens válidas. Confira os cabeçalhos antes de integrar.
3. Configure o mesmo par na aplicação e refaça o build. Mudanças nas URLs
   exigem novos builds dos dois projetos. Previews com URLs aleatórias
   ficam bloqueados. Para testar previews, configure um par estável separado.
4. Verifique se a proteção de acesso permite carregar o iframe e o worker
   sem redirecionamento a uma página de login. Não desative proteções
   gerais para contornar um erro de configuração.

## Validação

Antes do deploy, execute `npm run check`, `npm run test:isolation` e
`npm run test:deployment`. O último usa domínios .test interceptados
no navegador. Não valida a CDN, os certificados ou a configuração do painel.

Após o deploy autorizado, confira no navegador:

- Na origem do executor, / entrega HTML e /bridge.js e /worker.js entregam
  JavaScript. As respostas devem ter nosniff e no-store. A CSP do HTML
  deve limitar frame-ancestors à aplicação. A do worker deve negar conexões
  e permitir a compilação WASM. Confira os valores em scripts/runner-assets.mjs.
- Nenhuma requisição leva o código editado ao servidor. A execução não
  deve tentar acessar localhost, serviços de terceiros ou URLs de preview.
- No BUG-001, confirme 3/7 no original, 7/7 na referência, envio, causa
  raiz, próximo bug e reset. Repita com cache frio. O prazo de três
  segundos inclui download e inicialização.
- Repita os ensaios de isolamento, cancelamento e recuperação. Confira
  memória sob repetição e bloqueio de incorporações externas. Registre
  versão, URLs, resultados e limitações antes da liberação pública.

Se houver falhas, mantenha o acesso restrito e reverta os dois projetos
para versões compatíveis. Remover as variáveis da aplicação e refazer o
build desabilita novas execuções nessa versão fora de localhost.