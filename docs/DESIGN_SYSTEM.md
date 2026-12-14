# Interface · BH-003

A fonte dos tokens é [globals.css](../src/app/globals.css). Fundo escuro,
superfície elevada e bordas sutis separam conteúdo. Usar a borda control para
identificar controles, reservando border para decoração. Laranja destaca a
ação principal com texto escuro. Sucesso e erro exigem rótulos explícitos.

Geist e JetBrains Mono são preferências locais com alternativas do sistema.
Não há downloads de fontes. O corpo usa 16 px e as etiquetas técnicas 13 px.
O componente Button aceita atributos nativos e usa type button por padrão.
O foco tem contorno externo de 3 px. Pressão usa borda interna instantânea,
hover depende de ponteiro preciso e o estado desabilitado mantém texto legível.
Não há movimento nesta etapa.

Executar `node tests/design.mjs` para verificar os pares de cores e uma
amostra dos estilos dos controles no Edge ou Chromium. Em 320 e 1440 px,
testar Tab, salto de botão desabilitado e texto longo. O menor contraste de
texto medido nos dois fundos é 5,16:1. A verificação não cobre todas as telas
ou tecnologias assistivas.
