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

A divisória vertical tem área de arraste de 24 px e destaque laranja ao
passar o mouse. O chamado ocupa de 25% a 70% da largura. Clique duplo
restaura 40%. Setas ajustam um ponto percentual, ou cinco com Shift.
Home e End selecionam os extremos. Até 760 px as abas Ticket e Code
substituem a divisória. Logs quebram linhas mantendo os valores.
O E2E cobre 320 px no Edge. Teclado virtual, toque e barras do navegador
em celular físico continuam sem verificação.

O seletor EN / PT-BR aparece no cabeçalho das três telas. Os dois botões
indicam a opção ativa com aria-pressed e aceitam ativação pelo teclado.

No workspace, o destaque passa de Executar testes para Enviar solução quando
todos os casos passam. A confirmação exibe a causa raiz e o próximo ID no
mesmo painel, com retorno ao catálogo no último incidente. A edição remove
o painel e exige uma nova execução antes do envio.
