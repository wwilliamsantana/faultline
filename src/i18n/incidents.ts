export const terms: Record<string, string> = {
  easy: "Fácil", medium: "Média", hard: "Difícil",

  Arithmetic: "Aritmética", Filtering: "Filtragem", Pagination: "Paginação",
  Dates: "Datas", Async: "Assincronismo", Idempotency: "Idempotência",
  Caching: "Cache", Mutation: "Mutação", Complexity: "Complexidade",
};

export const incidents: Record<string, {
  title: string; description: string; expectedBehavior: string; actualBehavior: string;
  hints: string[]; explanation: string; cases: string[];
}> = {
  "BUG-001": {
    title: "O desconto que sumiu",
    description: "O suporte recebeu um comprovante de US$ 149,90 para uma compra de US$ 150,00 durante a promoção de primavera. Investigue o cálculo no checkout.",
    expectedBehavior: "applyDiscount recebe um valor não negativo em dólares com até duas casas decimais. Pedidos acima de US$ 100,00 têm 10% de desconto. Arredonde o total para o centavo mais próximo, com meio centavo para cima. Mantenha os demais valores, inclusive US$ 100,00.",
    actualBehavior: "A promoção é aplicada, mas os dois clientes economizam apenas dez centavos cada.",
    hints: ["Compare a economia nos pedidos #815 e #816.", "Qual parte do cálculo depende do valor da compra?", "Trabalhe com centavos inteiros. Calcule 90% do subtotal elegível e arredonde uma vez antes de converter para dólares."],
    explanation: "O checkout subtraía US$ 0,10 em vez de calcular uma porcentagem do subtotal. Preserve o limite estrito e arredonde em centavos. Testar duas compras elegíveis de valores diferentes ajuda a detectar o desconto fixo.",
    cases: ["Aplica a taxa anunciada", "Mantém compras menores", "Exclui o valor limite", "Inclui o primeiro centavo acima do limite", "Arredonda meio centavo para cima", "Varia o desconto conforme o subtotal", "Aceita um pedido vazio"],
  },
  "BUG-002": {
    title: "O usuário invisível",
    description: "O suporte encontrou contas suspensas na contagem de licenças ativas.",
    expectedBehavior: "Conte apenas usuários com active igual a true. Se o campo estiver ausente, considere a conta inativa.",
    actualBehavior: "Uma conta suspensa aumenta a cobrança.",
    hints: ["Compare um campo ausente com um campo de valor false.", "Verificar só a presença do campo aceita tanto true quanto false."],
    explanation: "O filtro verificava se a propriedade existia. Exija o valor true explicitamente.",
    cases: ["Contas de tipos diferentes", "Equipe vazia", "Campo ausente", "Conta suspensa"],
  },
  "BUG-003": {
    title: "A última página",
    description: "Os leitores não conseguem abrir a última página da busca.",
    expectedBehavior: "Retorne o total de páginas para uma quantidade não negativa de itens e um tamanho de página positivo. Uma busca vazia tem zero páginas.",
    actualBehavior: "A paginação oculta a última página quando ela está incompleta.",
    hints: ["Compare totais próximos de um múltiplo do tamanho da página.", "Em que direção arredondar para incluir os itens restantes?"],
    explanation: "Arredondar para baixo excluía os itens restantes. Arredonde o quociente para cima.",
    cases: ["Página parcial", "Múltiplo exato", "Nenhum resultado", "Item único"],
  },
  "BUG-004": {
    title: "A data incorreta",
    description: "A exportação mensal agrupa reservas no mês anterior.",
    expectedBehavior: "Retorne o mês de uma data ISO válida em UTC como um número de 1 a 12.",
    actualBehavior: "Janeiro aparece como mês zero.",
    hints: ["Confira os dois extremos do calendário.", "Compare o índice usado pela API com a convenção do relatório."],
    explanation: "Os índices dos meses em UTC começam em zero. Some um ao gerar o relatório.",
    cases: ["Ano-novo", "Dia bissexto", "Fim do ano"],
  },
  "BUG-005": {
    title: "A resposta vazia",
    description: "A sincronização simulada da caixa de entrada sempre zera o contador de mensagens não lidas.",
    expectedBehavior: "Obtenha a contagem de mensagens não lidas da resposta simulada. Use zero se o campo estiver ausente.",
    actualBehavior: "O contador permanece em zero mesmo com mensagens não lidas.",
    hints: ["Confira o tipo retornado pela requisição simulada.", "Espere a resolução da promessa antes de ler a propriedade."],
    explanation: "O código lia a propriedade diretamente na promessa. Aguarde a resposta antes de aplicar o valor padrão.",
    cases: ["Mensagens não lidas", "Contagem ausente", "Caixa vazia"],
  },
  "BUG-006": {
    title: "O pagamento duplicado",
    description: "O registro de pagamentos simulado trata novas tentativas como cobranças adicionais.",
    expectedBehavior: "Some os centavos inteiros uma vez por ID de transação. Vale o primeiro evento, mesmo que outra tentativa tenha valor diferente.",
    actualBehavior: "Uma nova tentativa duplica o valor da transação no total.",
    hints: ["Identifique quais IDs já entraram na soma.", "Guarde os IDs vistos durante todo o lote."],
    explanation: "Todos os eventos entravam na soma. Registre cada ID na primeira vez que o valor for contabilizado.",
    cases: ["Tentativas intercaladas", "Lote vazio", "Prevalece o primeiro evento", "Valores iguais com IDs diferentes"],
  },
  "BUG-007": {
    title: "O cache desatualizado",
    description: "Uma estação meteorológica mostra leituras vencidas no instante da atualização.",
    expectedBehavior: "Use a leitura em cache apenas se a idade em segundos for menor que o TTL. Caso contrário, retorne a leitura nova.",
    actualBehavior: "Ao atingir o TTL, a leitura anterior continua visível.",
    hints: ["Identifique o primeiro segundo após a validade.", "Compare a igualdade com a desigualdade estrita."],
    explanation: "A comparação inclusiva prolongava o cache por um segundo. A leitura vence ao atingir o limite.",
    cases: ["Instante do vencimento", "Ainda válido", "Expirado", "Cache desativado"],
  },
  "BUG-008": {
    title: "A referência compartilhada",
    description: "A prévia de um preço altera o orçamento publicado.",
    expectedBehavior: "Atualize um rascunho separado e retorne o preço original publicado em centavos.",
    actualBehavior: "Editar um campo aninhado no rascunho modifica o original.",
    hints: ["Compare a identidade dos dois objetos internos.", "O operador de espalhamento no nível superior preserva referências internas."],
    explanation: "O rascunho compartilhava o objeto de preço. Copie também esse nível antes de editar.",
    cases: ["Aumento de preço", "Prévia gratuita", "Rascunho sem alteração"],
  },
  "BUG-009": {
    title: "A condição de corrida",
    description: "Sugestões antigas às vezes substituem o resultado da busca mais recente.",
    expectedBehavior: "Cada requisição tem um ID único e crescente. As respostas chegam na ordem fornecida por meio de promessas simuladas. Retorne o valor do maior ID ou zero se não houver respostas.",
    actualBehavior: "A última resposta a chegar sempre prevalece.",
    hints: ["Separe a ordem das requisições da ordem de conclusão.", "Guarde o maior ID de requisição recebido até agora."],
    explanation: "As respostas podem chegar fora de ordem. Ignore IDs antigos ao atualizar o resultado visível.",
    cases: ["Resposta antiga atrasada", "Nenhuma requisição", "Respostas em ordem", "Valor mais recente igual a zero"],
  },
  "BUG-010": {
    title: "A busca lenta",
    description: "O serviço de índices percorre todos os itens quando a busca falha, mesmo com inteiros únicos e ordenados.",
    expectedBehavior: "Encontre o índice do alvo ou retorne -1 usando a função read fornecida. Acima de ceil(log2(length + 1)) leituras, a busca falha. Preserve a função de medição.",
    actualBehavior: "Uma ocorrência perto do fim excede o limite de leituras.",
    hints: ["Os valores já estão ordenados.", "Após ler o ponto médio, descarte metade do intervalo restante."],
    explanation: "A busca linear desperdiça a ordenação. A busca binária reduz o intervalo a cada passo. O contador mede leituras de forma determinística.",
    cases: ["Último elemento", "Índice vazio", "Chave ausente", "Primeiro elemento"],
  },
};

export const severity = {
  low: "Gravidade baixa", medium: "Gravidade média", high: "Gravidade alta", critical: "Gravidade crítica",
};
