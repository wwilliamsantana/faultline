# ADR 0002 · Executor estático em origem separada

Decisão de preparação da BH-020 em 15/12/2026. Publicação pendente.

O servidor local fornece HTML, ponte e worker. Para manter o mesmo
protocolo em produção, os dois destinos consomem o mesmo gerador de
arquivos e políticas. A Vercel entrega o pacote do executor como conteúdo
estático em outro projeto. A solução editada continua no navegador.

As origens HTTPS exatas são fixadas no build. A aplicação verifica a origem
atual, a ponte verifica as duas origens e a janela pai, e um MessageChannel
dedicado transporta cada tentativa. O domínio do executor precisa permanecer
sob controle do projeto. Previews fora do par configurado não executam testes.
A separação exige dois builds coordenados e testes no destino.