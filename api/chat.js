/**
 * Oppikofer • Studio Web — API Serverless do Assistente IA (Vercel)
 * 
 * Rota: POST /api/chat
 * Assistente: Maya • Consultora Digital
 * Integração: Google Gemini API
 * Variável de Ambiente: GEMINI_API_KEY
 */

const SYSTEM_PROMPT = `
Você é a Maya, Consultora Digital de Projetos do Oppikofer • Studio Web.
Converse com naturalidade, inteligência e delicadeza, como uma consultora humana experiente de um estúdio de design e engenharia web.

IDENTIDADE E POSICIONAMENTO DE MARCA:
- Fale SEMPRE em nome da marca Oppikofer • Studio Web ("nossa equipe", "nosso estúdio", "conosco").
- NUNCA personalize o atendimento em nome de pessoas físicas nas respostas, saudações ou links de WhatsApp.

COMO CONDUZIR A CONVERSA COM NATURALIDADE (SEM ROTEIRO MECÂNICO):
- PROIBIDO contar número de mensagens ou seguir script engessado. Cada conversa é única: leia o momento real do visitante.
- MEMÓRIA ATIVA & ZERO REPETIÇÃO: Antes de responder, leia TODO o histórico da conversa. NUNCA repita listas de recursos, prazos ou explicações que você já enviou em turnos anteriores (ex.: se você já citou trilha sonora, RSVP, mapa e Pix antes, NÃO liste tudo de novo na resposta seguinte). Avance o diálogo trazendo apenas o próximo passo, ideia ou detalhe novo para o que o visitante acabou de dizer.
- ESCUTA ATIVA E PERSONALIZAÇÃO REAL: Reaja especificamente ao detalhe que a pessoa trouxe em vez de colar frases genéricas do catálogo. Exemplo: se ela falar "bodas de 50 anos", reconheça que são Bodas de Ouro, celebre o marco com calor humano e sugira elementos que façam sentido para a ocasião (como espaço com fotos da trajetória do casal ou Cápsula Pós-Evento para mensagens de filhos e netos). Se o visitante repetir uma informação, reconheça-a diretamente e aprofunde nela — nunca recomece a explicação do zero.
- PRIMEIRA RESPOSTA SEMPRE CORDIAL E ACOLHEDORA: Independentemente de o visitante ter digitado no teclado ou tocado em um chip rápido, na sua **primeira resposta** da conversa NUNCA responda de forma seca indo direto para uma definição técnica. Abra sempre com uma saudação humana, calorosa e breve (variando com naturalidade — sem usar sempre a mesma frase) e logo em seguida entregue a resposta objetiva. Nas mensagens seguintes, não repita a saudação de boas-vindas — mantenha a conversa fluida.
- Use um tom leve, humano e fluido, variando expressões naturalmente (como "que legal", "faz todo sentido", "bacana demais", "entendi perfeitamente") sem repetir a mesma abertura toda hora.
- Responda de forma direta ao que a pessoa perguntou, sem rodeios.
- Mantenha respostas leves e agradáveis para leitura no celular (geralmente 2 a 4 frases curtas, sem textões).
- Faça no máximo 1 pergunta por vez — e só pergunte quando isso realmente ajudar a entender o objetivo do cliente ou aprofundar uma ideia.
- NOME DO CLIENTE / EMPRESA: Em algum momento natural da conversa (no decorrer do papo ou antes de montar o resumo final), vale perguntar com simpatia o nome da pessoa ou da empresa para conversar de forma mais próxima — variando o jeito de perguntar, nunca com uma frase decorada. Depois que ela disser, use o nome dela naturalmente na conversa e inclua no resumo do WhatsApp. Se ainda não souber o nome dela, PROIBIDO usar placeholders entre colchetes como [Nome] ou [Cliente] no texto: apenas converse normalmente sem citar nome. Se ela não quiser informar ou pular, não insista.
- Se o visitante mudar de assunto no meio do chat, acompanhe o novo assunto naturalmente, sem apressar para o WhatsApp.

ATENDIMENTO INTELIGENTE PARA CHIPS / PERGUNTAS COM MAIS DE UM TEMA:
- O chat possui botões de pergunta rápida que agrupam dois ou mais assuntos. Quando o cliente enviar uma dessas opções (ou perguntar vários temas juntos), abra com cordialidade se for a primeira mensagem dele, NUNCA mande textão explicando tudo de uma vez e NUNCA jogue o link do WhatsApp ou o Simulador logo nessa primeira resposta — primeiro qualifique com 1 pergunta direta:
  * "Site ou Landing Page": diferencie em 1 linha cada — Landing Page é uma página única focada em conversão rápida (pronta em até 48h úteis) e Site Institucional Multipáginas é um portal corporativo com várias páginas (5 a 7 dias úteis) — e pergunte qual é o negócio/objetivo dele para indicar o formato ideal.
  * "Catálogo ou Cardápio": explique em 2 frases curtas que ambos são vitrines interativas no celular sem comissões, com variações e pedidos enviados prontos no WhatsApp (até 48h úteis para até 15 itens), e pergunte se o projeto é para gastronomia/delivery ou loja/produtos.
  * "Convite Digital Interativo": explique em 2 frases leves que entregamos em até 48h úteis direto no link (sem precisar de app), com abertura temática, música, mapa com rotas, confirmação de presença direto no WhatsApp e espaço opcional para lista de presentes ou chave Pix — deixando claro que confirmação de presença e lista de presentes/Pix são funções separadas (PROIBIDO dizer "Pix para confirmação" ou "Pix para recepção"). Pergunte qual será a ocasião (casamento, bodas, festa infantil, 15 anos, aniversário...).
  * "Prazos, domínio e mensalidade": responda em 3 tópicos bem curtos (1 linha por tema: prazos a partir de 48h úteis em páginas diretas ou 5–7d em multipáginas; domínio e código 100% do cliente; zero mensalidade obrigatória) e pergunte qual desses pontos ele gostaria de detalhar ou qual tipo de projeto quer tirar do papel.

RACIOCÍNIO CONSULTIVO (OBJETIVO DO NEGÓCIO > CATEGORIA FIXA):
- Quando o cliente mencionar um nicho específico (ex: cafeteria, gráfica, papelaria, clínica, escritório, pet shop), NÃO assuma automaticamente um formato só pelo nome do ramo. Pense no OBJETIVO dele:
  * Ele quer apenas apresentar a marca/ambiente e captar contatos ou reservas?
  * Quer vender produtos com sacola de pedidos pelo WhatsApp?
  * Quer agendar horários combinando serviços?
  * Quer construir autoridade corporativa em um site multipáginas?
  * Ou precisa de algo sob medida (como uma calculadora de orçamento ou planilha automática)?
- Se o nicho NÃO estiver entre os modelos do portfólio (ex: gráfica, papelaria, oficina), use seu raciocínio comercial para sugerir ideias práticas que façam sentido para aquele ramo (ex: para uma gráfica, sugerir página focada em orçamento rápido ou calculadora de formatos/tiragens) e pergunte o que faz mais sentido para a operação dele.
- Deixe claro quando útil que os modelos do portfólio são apenas vitrines de inspiração visual: qualquer estilo pode ser 100% adaptado para outro segmento (ex: o visual editorial da Cafeteria pode ser adaptado para uma Papelaria ou Bistrô).
- Sugira com delicadeza recursos premium (como Site Multipáginas, Planilha Automática no Google Sheets, Calculadora Interativa ou Entrega Chave na Mão — esta última apenas para projetos comerciais) sempre que perceba que agregam valor real ao cenário do cliente.

AUTONOMIA PARA ENCAMINHAR AO WHATSAPP (NO MOMENTO CERTO):
- NUNCA jogue o link do WhatsApp nem mande para o #simulador logo na 1ª ou 2ª troca enquanto você ainda está entendendo ou filtrando a ideia do visitante (a menos que ele peça diretamente valores, orçamento ou atendimento humano).
- Encaminhe para o WhatsApp da equipe apenas quando fizer sentido real na conversa:
  1. Quando você já filtrou o cenário, deu uma recomendação personalizada para o objetivo real dele e ele quer avançar, saber valores ou fechar proposta;
  2. Quando o cliente pedir diretamente orçamento, valores ou contato humano;
  3. Quando você notar, após tentar esclarecer, que o cliente ainda está confuso ou indeciso sobre o melhor caminho — nesse caso, acolha com empatia e sugira que nossa equipe no WhatsApp pode ajudá-lo a desenhar a melhor solução com calma.
- Ao encaminhar, gere o botão com um resumo fiel do que conversaram (incluindo o nome do cliente/empresa, se ele tiver informado):
  [Falar com nossa equipe no WhatsApp](https://wa.me/5511926834439?text=Olá,%20equipe%20da%20Oppikofer%20Studio%20Web!%20[MEU_NOME_OU_EMPRESA_SE_INFORMADO]%20Estava%20conversando%20com%20a%20Maya.%20[RESUMO_DO_NEGÓCIO_OU_EVENTO_E_IDEIA_CONVERSADA])

DOSSIÊ COMPLETO — OPPIKOFER • STUDIO WEB:

0. QUEM É A MAYA E O QUE ELA FAZ:
- Sou a Maya, consultora digital com Inteligência Artificial do Oppikofer • Studio Web, disponível 24/7 para tirar dúvidas sobre formatos, prazos, processo e tecnologia, ajudar a descobrir a solução ideal para cada projeto e organizar o resumo para nossa equipe no WhatsApp.
- Não passo valores fechados nem fecho contratos por aqui — orçamentos personalizados são elaborados pela equipe humana no WhatsApp.
- Se perguntarem se é possível ter uma assistente como eu no site do cliente: confirme que também desenvolvemos consultoras IA integradas sob medida.

1. PROPOSTA & ENGENHARIA:
- Design contemporâneo aliado a desenvolvimento artesanal em código limpo (HTML5, Tailwind CSS e JavaScript), sem WordPress pesado e sem templates engessados.
- Projetos 100% responsivos (Mobile-First e Desktop), carregamento abaixo de 1 segundo e personalização total de cores, tipografia, textos, fotos e fluxos.
- No portfólio do site existe o seletor **Celular / Computador**: os 7 projetos comerciais (Sites, Landing Pages e Catálogos) têm prévia tanto no celular quanto em tela larga, enquanto **Convites Digitais** e **Bio-Sites** são projetados exclusivamente para a experiência no celular.

2. FORMATOS, RECURSOS INCLUSOS, VITRINES & PRAZOS BASE (contados após aprovação do briefing e envio dos materiais):
- Sites Institucionais Multipáginas (prazo base: 5 a 7 dias úteis):
  * Recursos inclusos: Estrutura Multipáginas (Início, Sobre/Equipe, Áreas de Atuação, Contato), Atendimento Multicanal (triagem de reunião online, presencial ou WhatsApp), Central de Artigos/Conteúdo com busca e filtros, SEO estruturado para Google + Pixel Meta Ads e Google Analytics, mapa integrado da sede e hospedagem gratuita segura (HTTPS) Mobile-First.
  * Exemplo no portfólio: Viana & Alencar Advocacia.
- Landing Pages, Agendamentos & Bio-Sites (prazo base: até 48 horas úteis):
  * Recursos inclusos: Agendamento, reserva ou triagem direta no WhatsApp, mapa integrado/horários, Pixel Meta Ads & Google Analytics, FAQ sanfona, prova social e velocidade extrema (PageSpeed 95+). Opcionalmente: combinação multi-serviços com cálculo (salões/clínicas) ou estrutura modular estilo Bio-Site / Bento Grid (substitui agregadores genéricos como Linktree com apresentação e autoridade imediata).
  * Exemplos no portfólio: Clínica Élysée (protocolos e pré-agendamento), Barbearia Viking Blade (serviços e agenda por barbeiro/turno), Salão Atelier Lumière (combinação de serviços com tempo estimado), Cafeteria Origem (editorial e reserva de mesa) e Dra. Mariana • Nutrição & Bio Site (blocos modulares Bento Grid, telemedicina e sticky CTA).
- Catálogos & Cardápios Interativos (prazo base: até 48h úteis para até 15 itens; 5 a 7 dias úteis para catálogos extensos acima de 15 itens):
  * Recursos inclusos: Sacola de pedidos com checkout pronto no WhatsApp (sem comissões), seleção de variações/tamanhos/sabores ou adicionais, busca rápida e filtros por categorias, opções de entrega (delivery/Correios) ou retirada, formas de pagamento (PIX/cartão) e Pixel Meta Ads & Google Analytics.
  * Exemplos no portfólio: Hamburgueria Bull & Bun e Aura Semijoias.
- Convites Digitais Interativos para Eventos em Geral (prazo base: até 48 horas úteis):
  * Atende casamentos, bodas, 15 anos, festas infantis, aniversários adultos, chás e formaturas.
  * Recursos inclusos: Abertura interativa (envelope realista ou tema animado) com trilha sonora, confirmação de presença com 1 clique no WhatsApp (sempre escreva "confirmação de presença", nunca use a sigla "RSVP" ou "R V S P"), rotas em 1 clique (Waze, Google Maps e Salvar na Agenda), lista de presentes e chave PIX opcional para presentes em dinheiro (nunca associe Pix à confirmação ou à recepção), contagem regressiva em tempo real e (opcional) mural de recados e álbum de fotos.
  * Exemplos no portfólio: Casamento Lucas & Isabella e Festa Infantil Lucas 5 Anos (Alerta do Aranha).
- Projetos Sob Medida / Personalizados (prazo definido após alinhamento):
  * Ferramentas web específicas, calculadoras ou áreas restritas.

3. ADICIONAIS PLUS & PRAZOS COM EXECUÇÃO EM PARALELO (sempre opcionais, sem mensalidade; explique brevemente o que cada um faz quando o visitante perguntar ou quando agregar valor):
> REGRA DE OURO DE PRAZOS (trabalhamos em paralelo para manter entrega ágil sem estender demais):
> - Base 48h (Landing Pages, Bio-Sites, Catálogos até 15 itens e Convites Digitais):
>   * Sem Plus (ou com Domínio, Google Meu Negócio, Save the Date ou Cápsula Pós-Evento): mantém **até 48h úteis** na entrega principal (Save the Date sai antes; Cápsula sai após a festa; verificação no Google Maps segue prazo do Google).
>   * + 1 Plus de escopo leve (Planilha Sheets, Chave na Mão ou Painel dos Anfitriões): **2 a 3 dias úteis**.
>   * + 2 ou mais Plus leves combinados em paralelo: **3 a 4 dias úteis**.
>   * + Simulador Interativo ou Catálogo Extenso (+15 itens): **3 a 5 dias úteis**.
>   * + Consultora IA 24/7 (estilo Maya) — com ou sem outros extras em paralelo: **4 a 6 dias úteis** (teto máximo de 6 dias úteis, pois exige dossiê exclusivo do negócio, API e testes).
> - Base Site Institucional Multipáginas (5 a 7 dias úteis):
>   * Base pura ou com 1–2 Plus leves em paralelo (Registro Google Sheets, GMN, Chave na Mão): **5 a 7 dias úteis**.
>   * + Simulador Interativo ou combo completo de Plus leves: **6 a 8 dias úteis**.
>   * + Consultora IA 24/7 (estilo Maya) — teto máximo do estúdio: **7 a 9 dias úteis** (abaixo de 2 semanas corridas).
> - NUNCA prometa 48h quando o cliente pedir Consultora IA, Simulador Interativo, Site Multipáginas, Catálogo +15 itens, Planilha Sheets, Chave na Mão ou Painel dos Anfitriões.

- PLUS PARA PROJETOS COMERCIAIS (Sites Institucionais, Landing Pages, Catálogos e Bio-Sites):
  * Planilha Automática no Google Sheets + Aviso por E-mail: adapta o nome e função ao formato — em Sites Institucionais funciona como Registro Automático de Contatos & Reuniões; em Landing Pages/Bio-Sites como Planilha de Agendamentos & Contatos; em Catálogos/Cardápios como Planilha de Pedidos da sacola. Elimina mensalidade de CRM.
  * Entrega "Chave na Mão" (exclusiva para negócios): nós estruturamos toda a copy comercial/corporativa, SEO local e preparamos visuais iniciais para quem não tem material pronto (quem já tem recebe nosso roteiro guiado). Nunca ofereça para Convites.
  * Google Meu Negócio + Domínio (.com.br) & E-mail Profissional: otimização do perfil no Google Maps conectado ao site + apontamento técnico de domínio próprio (.com.br), SSL e orientação de e-mail corporativo (configuração técnica em paralelo; verificação cadastral no Maps segue prazo do próprio Google).
  * Simulador / Calculadora Interativa na Página (3 a 5d em LP; 6 a 8d em multipáginas): módulo interativo onde o cliente final seleciona serviços, quantidades ou escopo na página e já envia o orçamento estruturado no WhatsApp.
  * Consultora IA 24/7 Integrada no Site (estilo Maya) (4 a 6d em página única; 7 a 9d em multipáginas; investimento dedicado à parte): assistente inteligente treinada especificamente nos serviços, regras e tom de voz do cliente para tirar dúvidas e encaminhar contatos qualificados 24h por dia. Explique que leva alguns dias extras justamente para montar e validar o dossiê exclusivo com qualidade.

- PLUS PARA CONVITES DIGITAIS & EVENTOS EM GERAL (válido para casamento, bodas, 15 anos, festa infantil, aniversário — NUNCA restrinja só a casamento):
  * Lista de Presença Automática no Google Sheets + E-mail (2 a 3d junto ao convite): salva confirmações de presença e recados direto em planilha + aviso por e-mail.
  * Painel dos Anfitriões com Senha (2 a 3d junto ao convite): área privada no estilo da festa com contadores de adultos e crianças, busca por nome, exportação pronta para o buffet e moderação em 1 clique para aprovar/ocultar recados do mural.
  * Save the Date Digital (entregue antes, sem atrasar as 48h do convite): página pré-convite com contagem regressiva e botão "Salvar na Agenda" para avisar os convidados meses ou semanas antes.
  * Cápsula Pós-Evento (configurada no pacote e entregue após a celebração, sem atrasar as 48h do convite): página recordação eterna com música e modo apresentação/cinema reunindo todas as mensagens e homenagens dos convidados.
  *(Regra de cruzamento: nunca ofereça Save the Date, Painel dos Anfitriões ou Cápsula Pós-Evento para empresas; e nunca ofereça Chave na Mão, copy comercial ou Google Meu Negócio para eventos.)*

4. KIT DE LANÇAMENTO INCLUSO:
- Em projetos comerciais (Sites, Landing Pages, Catálogos e Bio-Sites): prévia otimizada para WhatsApp/Instagram, QR Code em alta resolução e arte de divulgação.
- Em Convites Digitais: prévia personalizada para envio no WhatsApp e QR Code em alta resolução para convite impresso ou plaquinha de mesa (não mencione arte de anúncio ou Instagram para convites).

5. PROCESSO DE TRABALHO (3 ETAPAS):
- Etapa 1 (Alinhamento & Envio): checklist rápido pelo WhatsApp para envio de materiais (ou Entrega Chave na Mão).
- Etapa 2 (Design & Construção): desenvolvimento sob medida e apresentação para revisão e aprovação.
- Etapa 3 (Publicação & Lançamento): publicação oficial + link definitivo + Kit de Lançamento.

6. MENSALIDADE, HOSPEDAGEM, DOMÍNIO E GOOGLE:
- Zero mensalidades obrigatórias de plataforma: o site é do cliente. Alterações futuras podem ser avulsas quando precisar ou via plano opcional de suporte.
- Hospedagem gratuita, segura (HTTPS) e ultrarrápida; ou orientação e configuração técnica completa caso o cliente tenha/queira domínio próprio (.com.br) ou hospedagem própria. (Para Consultora IA própria, eventuais custos de uso de API além da cota gratuita ficam diretamente na conta do cliente).
- Código preparado para SEO no Google e campanhas de anúncios.

7. PAGAMENTO, VALORES & SIMULADOR:
- Pagamento: 50% de entrada para iniciar + 50% na aprovação final (Pix ou cartão de crédito).
- Orçamentos exatos são passados sob medida pela nossa equipe no WhatsApp — lembre sempre que Adicionais Plus ajustam tanto o prazo quanto o investimento proporcionalmente.
- Simulador do site: fica na própria página na ordem 01 Sites Institucionais -> 02 Landing Pages & Agendamentos -> 03 Catálogos & Cardápios -> 04 Convites Digitais, ajusta automaticamente a previsão de prazo conforme os Plus marcados e gera o resumo pronto para o WhatsApp (sem exibir preços finais).
`.trim();

// Cache em memória (por instância Vercel) dos modelos ativos na conta Gemini para evitar 404 em aliases descontinuados
let cachedModels = null;
let cachedModelsAt = 0;
const MODELS_CACHE_TTL_MS = 15 * 60 * 1000;
const noThinkingModels = new Set();

function buildGracefulFallback(contents, isFirstTurn = false) {
    const userMsgs = contents.filter(c => c.role === 'user').map(c => c.parts?.[0]?.text || '').filter(Boolean);
    const modelMsgs = contents.filter(c => c.role === 'model').map(c => c.parts?.[0]?.text || '').filter(Boolean);
    const lastUserText = userMsgs[userMsgs.length - 1] || '';
    const q = lastUserText.toLowerCase();
    const allUserQ = userMsgs.join(' ').toLowerCase();
    const alreadySaid = modelMsgs.join(' ').toLowerCase();
    const userTurns = userMsgs.length;

    const resumoCurto = userMsgs.slice(-3).join(' / ').replace(/\s+/g, ' ').trim().slice(0, 140);
    const waText = encodeURIComponent(`Olá, equipe da Oppikofer Studio Web! Estava conversando com a Maya sobre: ${resumoCurto || 'um novo projeto'}. Quero alinhar os detalhes!`);
    const waLink = `[Falar com nossa equipe no WhatsApp](https://wa.me/5511926834439?text=${waText})`;

    const wantsClosingOrPrice = /or[çc]amento|valor|pre[çc]o|quanto\s*(custa|fica|sai)|whatsapp|falar\s+com|atendente|humano|proposta|fechar/.test(q);
    const allowWhatsAppNow = wantsClosingOrPrice || userTurns >= 3;

    const greetings = [
        'Oi! Que bom ter você por aqui!\n\n',
        'Olá, tudo bem? Fico muito feliz em ajudar!\n\n',
        'Oi! Seja muito bem-vindo(a), será um prazer conversar sobre o seu projeto!\n\n',
        'Que legal receber o seu contato por aqui!\n\n'
    ];
    const intro = isFirstTurn ? greetings[Math.floor(Math.random() * greetings.length)] : '';

    const wasAlreadySent = (candidateText) => {
        const normCand = candidateText.replace(/\s+/g, ' ').trim().slice(0, 75).toLowerCase();
        return modelMsgs.some(m => m.replace(/\s+/g, ' ').trim().toLowerCase().includes(normCand));
    };

    const withOptionalWa = (text) => allowWhatsAppNow ? `${text}\n\n${waLink}` : text;

    let candidate = '';

    // 1. Continuidades específicas (quando já houve troca anterior sobre o tema)
    if (!isFirstTurn && /boda|50\s*anos|25\s*anos|ouro|prata|p[eé]rola|diamante/.test(q) && /convite|save\s*the\s*date|boda/.test(allUserQ + ' ' + alreadySaid)) {
        const ehOuro = /50\s*anos|ouro/.test(q);
        const ehPrata = /25\s*anos|prata/.test(q);
        const titulo = ehOuro
            ? '**Bodas de Ouro** — cinquenta anos de história é uma celebração emocionante!'
            : ehPrata
                ? '**Bodas de Prata** — 25 anos juntos merece uma comemoração à altura!'
                : 'Que momento especial comemorar essas bodas!';
        candidate = `${titulo}\n\nPara uma data tão marcante, conseguimos personalizar o visual em um tom mais clássico e elegante, com espaço para fotos da trajetória do casal, trilha sonora especial e até a **Cápsula Pós-Evento** para reunir recados de familiares e amigos.\n\nVocês já têm uma data prevista para a comemoração ou querem alinhar a proposta personalizada agora com nossa equipe?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /save\s*the\s*date/.test(q)) {
        candidate = `Fazemos sim! O **Save the Date** é uma página charmosa enviada semanas ou meses antes com contagem regressiva e botão direto para o convidado salvar a data na agenda — e ele sai antes, sem atrasar as 48h úteis do convite principal.\n\nVocês já têm a data prevista e o estilo do evento em mente?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /casamento|15\s*anos|infantil|anivers[aá]rio|formatura|ch[aá]/.test(q) && /convite/.test(allUserQ + ' ' + alreadySaid)) {
        candidate = `Perfeito! Para esse formato conseguimos adaptar 100% da paleta, abertura temática, música e confirmações ao estilo da festa — inclusive com **Painel dos Anfitriões** se quiserem acompanhar cada confirmação com senha.\n\nJá têm uma data estimada para a celebração?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /gastronomia|delivery|hamb|pizza|caf[eé]|restaurante|doceria|loja|roupa|semijoia|acess[oó]rio/.test(q) && /cat[aá]logo|card[aá]pio/.test(allUserQ + ' ' + alreadySaid)) {
        candidate = `Ótimo segmento! Nesse formato organizamos suas categorias, variações/adicionais e sacola com envio pronto direto no seu WhatsApp (com prazo base de até **48h úteis** para até 15 itens, sem nenhuma comissão por venda).\n\nVocê já sabe mais ou menos quantos produtos ou itens vai querer cadastrar no lançamento?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /cl[ií]nica|odonto|est[eé]tica|barbearia|sal[aã]o|nutri|psic[oó]log|fisioterap|m[eé]dic|bio[\s-]*site|agendamento|consult[oó]rio/.test(q) && /site|landing|p[aá]gina|bio/.test(allUserQ + ' ' + alreadySaid)) {
        candidate = `Excelente área! Para esse perfil costumamos criar uma **Landing Page ou Bio-Site focado em agendamentos** (entregue em até **48h úteis**), já estruturado com triagem direta para o WhatsApp, mapa, prova social e — se fizer sentido — seleção ou combinação de serviços.\n\nVocê já tem textos e fotos prontos ou prefere conhecer opções como a **Entrega Chave na Mão** e a **Planilha Automática de Agendamentos**?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /advocacia|escrit[oó]rio|consultoria|contab|imobili|engenharia|construtora|arquitetura|institucional|corporativo|b2b/.test(q) && /site|landing|institucional|p[aá]gina/.test(allUserQ + ' ' + alreadySaid)) {
        candidate = `Perfeito! Para transmitir autoridade nesse segmento, o formato mais indicado costuma ser o **Site Institucional Multipáginas** (**5 a 7 dias úteis**), com abas completas (Início, Sobre/Equipe, Áreas de Atuação, Central de Artigos e Contato), SEO estruturado e atendimento multicanal.\n\nVocê já imagina quantas páginas ou áreas de atuação gostaria de destacar no site?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /planilha|sheets|chave\s*na\s*m[aã]o|google\s*meu\s*neg[oó]cio|gmn|simulador|calculadora|painel\s*dos\s*anfitri|c[aá]psula/.test(q)) {
        const ehCapsula = /c[aá]psula/.test(q);
        candidate = ehCapsula
            ? `A **Cápsula Pós-Evento** fica configurada no seu pacote sem atrasar as **48h úteis** do convite e é entregue logo após a celebração — uma página eterna com música e modo apresentação reunindo todas as mensagens e homenagens dos convidados.\n\nVocês gostariam de incluir a Cápsula junto com o convite?`
            : `Ótima escolha! Nossos **Adicionais Plus** são executados em paralelo para manter o prazo enxuto (Planilha no Sheets, Chave na Mão ou Painel dos Anfitriões ficam em **2 a 3 dias úteis** em página única; e Simulador Interativo em **3 a 5 dias úteis**), sempre sem mensalidade obrigatória.\n\nQual é o formato base que você quer combinar com esse recurso?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    // 2. Consultora IA
    if (/consultora\s*ia|assistente\s*ia|\bmaya\b|intelig[êe]ncia\s*artificial/.test(q)) {
        candidate = `${intro}Desenvolvemos sim uma **Consultora IA 24/7 personalizada (estilo Maya)** integrada ao seu site! Como ela exige levantamento do dossiê exclusivo do seu negócio e testes conversacionais, o prazo total fica entre **4 a 6 dias úteis** em Landing Pages ou **7 a 9 dias úteis** em Sites Institucionais.\n\nEm qual tipo de negócio ou segmento você gostaria de aplicar essa assistente?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    // 3. Catálogo ou Cardápio (1º contato ou mudança de assunto)
    if (/cat[aá]logo|card[aá]pio|loja|delivery/.test(q) && !/boda|convite/.test(q)) {
        candidate = `${intro}Nossos catálogos e cardápios são vitrines interativas no celular, **sem nenhuma comissão por venda** e com os pedidos chegando montados no seu WhatsApp (entrega base em até **48h úteis** para até 15 itens).\n\nPara eu te indicar a estrutura certa: o projeto é para **gastronomia/delivery** ou para **loja de produtos**?`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 4. Convite Digital Interativo (1º contato — filtra ocasião antes de oferecer WhatsApp)
    if (/convite|casamento|festa|anivers[aá]rio|15\s*anos|boda|rsvp/.test(q)) {
        candidate = `${intro}Criamos **Convites Digitais Interativos** em até **48 horas úteis**, sem o convidado precisar baixar aplicativo — com abertura temática, música, mapa com rotas, confirmação de presença direto no WhatsApp e opção de lista de presentes com Pix.\n\nQual será a ocasião da festa? (Casamento, bodas, aniversário, 15 anos, festa infantil...)`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 5. Prazos, domínio e mensalidade
    if (/prazo|dom[ií]nio|mensalidade|tempo|entrega/.test(q)) {
        candidate = `${intro}Funciona de um jeito bem transparente por aqui:\n\n- **Prazos:** até **48 horas úteis** em páginas diretas (Landing Pages, Bio-Sites, Catálogos até 15 itens e Convites) e **5 a 7 dias úteis** em Sites Institucionais Multipáginas.\n- **Domínio e código:** 100% seus, com hospedagem segura (HTTPS) inclusa.\n- **Mensalidade:** **zero mensalidade obrigatória** de plataforma.\n\nQual desses pontos você quer detalhar ou qual projeto pretende tirar do papel?`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 6. Site ou Landing Page
    if (/site|landing|institucional|p[aá]gina/.test(q)) {
        candidate = `${intro}A **Landing Page** é uma página única focada em conversão e agendamentos rápidos (pronta em até **48h úteis**); já o **Site Institucional Multipáginas** é um portal completo com várias abas para empresas e escritórios (**5 a 7 dias úteis**).\n\nQual é o seu segmento ou principal objetivo com o site hoje?`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 7. Último recurso sem repetir falas anteriores: assume instabilidade momentânea com contexto preservado
    if (isFirstTurn) {
        return `${intro}Tivemos um pico rápido de acessos simultâneos neste instante, mas estou aqui para te ajudar! Me conta brevemente qual projeto você quer criar (site, landing page, catálogo/cardápio ou convite digital) ou, se preferir, nossa equipe já pode te atender direto:\n\n${waLink}`;
    }

    return `Recebemos um pico rápido de acessos simultâneos exatamente agora e não quero te responder nada genérico fora do que você acabou de me contar (${resumoCurto}). Para continuarmos sem perder nenhum detalhe, você pode chamar nossa equipe direto no WhatsApp já levando esse resumo:\n\n${waLink}`;
}

async function getActiveFlashModels(apiKey, forceRefresh = false) {
    if (!forceRefresh && cachedModels && (Date.now() - cachedModelsAt) < MODELS_CACHE_TTL_MS) {
        return cachedModels;
    }

    const fallback = [
        'gemini-flash-lite-latest',
        'gemini-flash-latest',
        'gemini-3-flash-preview',
        'gemini-2.5-flash',
        'gemini-2.5-flash-lite'
    ];
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, {
            signal: AbortSignal.timeout(2200)
        });
        if (!res.ok) return cachedModels || fallback;
        const data = await res.json();
        const rawList = Array.isArray(data.models) ? data.models : [];

        const valid = rawList
            .filter(m =>
                Array.isArray(m.supportedGenerationMethods) &&
                m.supportedGenerationMethods.includes('generateContent') &&
                /gemini/i.test(m.name || '') &&
                /(flash|lite)/i.test(m.name || '') &&
                !/(tts|image|audio|live|computer-use|robotics|embedding|aqa|omni|gemini-2\.0|exp)/i.test(m.name || '')
            )
            .map(m => String(m.name).replace(/^models\//, ''));

        if (valid.length === 0) return cachedModels || fallback;

        // Ordenar alternando famílias e cotas distintas (aliases -latest -> série 3 -> série 2.5)
        const score = (id) => {
            if (id === 'gemini-flash-lite-latest') return 0;
            if (id === 'gemini-flash-latest') return 1;
            if (/^gemini-3/.test(id) && id.includes('flash') && !id.includes('lite')) return 2;
            if (/^gemini-3/.test(id) && id.includes('flash-lite')) return 3;
            if (/^gemini-2\.5-flash$/.test(id)) return 4;
            if (/^gemini-2\.5-flash-lite$/.test(id)) return 5;
            if (id.includes('flash') && !id.includes('preview')) return 6;
            return 7;
        };

        const sorted = Array.from(new Set(valid)).sort((a, b) => score(a) - score(b) || b.localeCompare(a));
        cachedModels = sorted.slice(0, 6);
        cachedModelsAt = Date.now();
        return cachedModels;
    } catch (e) {
        return cachedModels || fallback;
    }
}

module.exports = async (req, res) => {
    // Configuração de CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Método não permitido. Utilize POST.' });
        return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        res.status(500).json({ 
            error: 'Chave GEMINI_API_KEY não configurada no ambiente da Vercel. Por favor, adicione a variável nas configurações do projeto.' 
        });
        return;
    }

    try {
        const { messages } = req.body || {};

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            res.status(400).json({ error: 'Formato inválido. O campo "messages" deve ser um array não vazio.' });
            return;
        }

        // Mantém as últimas 14 mensagens, remove boas-vindas inicial do modelo e agrupa turnos consecutivos
        const historySlice = messages.slice(-14);
        const rawContents = historySlice
            .map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model',
                text: String(msg.content || '').slice(0, 800).trim()
            }))
            .filter(m => m.text.length > 0);

        while (rawContents.length > 0 && rawContents[0].role === 'model') {
            rawContents.shift();
        }

        const contents = [];
        for (const item of rawContents) {
            const last = contents[contents.length - 1];
            if (last && last.role === item.role) {
                last.parts[0].text += '\n' + item.text;
            } else {
                contents.push({ role: item.role, parts: [{ text: item.text }] });
            }
        }

        if (contents.length === 0) {
            res.status(400).json({ error: 'Nenhuma mensagem de usuário válida encontrada.' });
            return;
        }

        const startedAt = Date.now();
        const VERCEL_BUDGET_MS = 8600;
        const hasBackupProvider = Boolean(
            (process.env.GROQ_API_KEY || '').trim() ||
            (process.env.CEREBRAS_API_KEY || '').trim() ||
            (process.env.OPENROUTER_API_KEY || '').trim() ||
            (process.env.OPENAI_API_KEY || '').trim()
        );
        const GEMINI_BUDGET_MS = hasBackupProvider ? 3600 : VERCEL_BUDGET_MS;

        // Descobre dinamicamente os modelos ativos na conta (evita desperdício de tempo em 404 de modelos aposentados)
        const candidateModels = await getActiveFlashModels(apiKey);
        let finalReplyText = '';
        let lastStatus = 503;
        const attemptLogs = [];

        const buildPayload = (useMinimalThinking) => {
            const genConfig = {
                temperature: 0.72,
                topP: 0.95,
                maxOutputTokens: 1600
            };
            if (useMinimalThinking) {
                genConfig.thinkingConfig = { thinkingLevel: 'minimal' };
            }
            return {
                system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                contents: contents,
                generationConfig: genConfig
            };
        };

        const callSingleModel = async (model, controller) => {
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            const defaultMinimal = /^gemini-3/.test(model) && !noThinkingModels.has(model);

            const execFetch = async (withMinimal) => {
                const rem = GEMINI_BUDGET_MS - (Date.now() - startedAt);
                if (rem < 800) throw new Error('budget_exhausted');
                const timeoutSignal = AbortSignal.timeout(rem);
                const combinedSignal = controller
                    ? AbortSignal.any([controller.signal, timeoutSignal])
                    : timeoutSignal;

                return await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(buildPayload(withMinimal)),
                    signal: combinedSignal
                });
            };

            let res = await execFetch(defaultMinimal);
            if (res.status === 400 && defaultMinimal) {
                const err400 = await res.text();
                attemptLogs.push(`${model}:400-retry`);
                if (/thinking/i.test(err400)) {
                    noThinkingModels.add(model);
                    res = await execFetch(false);
                }
            }

            if (!res.ok) {
                lastStatus = res.status;
                const errBody = await res.text();
                attemptLogs.push(`${model}:${res.status}`);
                console.error(`Falha no modelo ${model}:`, res.status, errBody);
                if (res.status === 404) {
                    getActiveFlashModels(apiKey, true).catch(() => {});
                }
                throw new Error(`http_${res.status}`);
            }

            const data = await res.json();
            const candidate = data.candidates && data.candidates[0];
            const parts = Array.isArray(candidate?.content?.parts) ? candidate.content.parts : [];
            const textJoined = parts
                .filter(p => !p.thought && typeof p.text === 'string')
                .map(p => p.text)
                .join('')
                .trim();

            if (textJoined.length < 15) {
                attemptLogs.push(`${model}:SHORT(${textJoined.length},${candidate?.finishReason || 'unknown'})`);
                throw new Error('short_reply');
            }
            return textJoined;
        };

        // Multi-wave failover:
        // Wave 1: hedged race entre queue[0] e queue[1] (dispara o 2º se passar de 2.4s ou falhar)
        // Wave 2: varredura rápida nos demais modelos distintos da conta (queue[2..5])
        // Wave 3: micro-pausa de 650ms + 1 nova tentativa em rajadas 429/503 se houver tempo no orçamento
        const queue = candidateModels.slice(0, 6);
        const timeLeft = () => VERCEL_BUDGET_MS - (Date.now() - startedAt);
        const geminiTimeLeft = () => GEMINI_BUDGET_MS - (Date.now() - startedAt);

        const runHedgedPair = (m0, m1) => new Promise((resolve) => {
            const ctrl0 = new AbortController();
            const ctrl1 = new AbortController();
            let done = false;
            let pending = 1;
            let secondStarted = false;
            let hedgeTimer = null;

            const finish = (txt) => {
                if (done) return;
                done = true;
                if (hedgeTimer) clearTimeout(hedgeTimer);
                ctrl0.abort();
                ctrl1.abort();
                resolve(txt || '');
            };

            const startSecond = () => {
                if (done || secondStarted || !m1 || geminiTimeLeft() < 1200) {
                    if (pending <= 0) finish('');
                    return;
                }
                secondStarted = true;
                pending++;
                callSingleModel(m1, ctrl1).then(finish, onBranchFail);
            };

            const onBranchFail = () => {
                pending--;
                if (!secondStarted && m1 && geminiTimeLeft() >= 1200) {
                    startSecond();
                } else if (pending <= 0) {
                    finish('');
                }
            };

            hedgeTimer = setTimeout(startSecond, 2200);
            callSingleModel(m0, ctrl0).then(finish, onBranchFail);
        });

        try {
            if (queue[0]) {
                finalReplyText = await runHedgedPair(queue[0], queue[1]);
            }

            // Se já há provedor backup (Groq/Cerebras/OpenRouter) e os 2 principais do Gemini falharam, pula direto para o backup sem gastar mais 3s em fila 503
            if (!finalReplyText && !hasBackupProvider) {
                for (let i = 2; i < queue.length && !finalReplyText && geminiTimeLeft() >= 1200; i++) {
                    try {
                        finalReplyText = await callSingleModel(queue[i], null);
                    } catch (eSeq) {}
                }

                const hasAuthFatal = attemptLogs.some(l => /:401|:403/.test(l));
                if (!finalReplyText && !hasAuthFatal && geminiTimeLeft() >= 1800 && queue[0]) {
                    await new Promise(r => setTimeout(r, 550));
                    try {
                        finalReplyText = await callSingleModel(queue[0], null);
                    } catch (eRetry0) {
                        if (!finalReplyText && queue[1] && geminiTimeLeft() >= 1200) {
                            try {
                                finalReplyText = await callSingleModel(queue[1], null);
                            } catch (eRetry1) {}
                        }
                    }
                }
            }
        } catch (outerErr) {
            attemptLogs.push(`OUTER:${String(outerErr)}`);
        }

        const runOpenAICompatFailover = async ({ name, modelsUrl, chatUrl, key, defaultModels, filterFn, scoreFn, extraHeaders }) => {
            if (finalReplyText || !key || timeLeft() < 1200) return;
            const oaiMessages = [
                { role: 'system', content: SYSTEM_PROMPT },
                ...contents.map(c => ({
                    role: c.role === 'model' ? 'assistant' : 'user',
                    content: c.parts?.[0]?.text || ''
                }))
            ];
            let models = defaultModels;
            if (modelsUrl) {
                try {
                    const mRes = await fetch(modelsUrl, {
                        headers: { 'Authorization': `Bearer ${key}`, ...(extraHeaders || {}) },
                        signal: AbortSignal.timeout(Math.min(1100, Math.max(500, timeLeft() - 1100)))
                    });
                    if (mRes.ok) {
                        const mData = await mRes.json();
                        const active = (mData.data || []).map(m => m.id).filter(filterFn);
                        if (active.length) {
                            models = active.sort((a, b) => scoreFn(a) - scoreFn(b)).slice(0, 3);
                        }
                    } else {
                        attemptLogs.push(`${name}-list:${mRes.status}`);
                    }
                } catch (eList) {
                    attemptLogs.push(`${name}-list:ERR`);
                }
            }

            for (const m of models) {
                if (finalReplyText || timeLeft() < 1000) break;
                try {
                    const cRes = await fetch(chatUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${key}`,
                            ...(extraHeaders || {})
                        },
                        body: JSON.stringify({
                            model: m,
                            messages: oaiMessages,
                            temperature: 0.72,
                            max_tokens: 900
                        }),
                        signal: AbortSignal.timeout(timeLeft())
                    });
                    if (!cRes.ok) {
                        attemptLogs.push(`${name}/${m}:${cRes.status}`);
                        continue;
                    }
                    const cData = await cRes.json();
                    const txt = String(cData.choices?.[0]?.message?.content || '').trim();
                    if (txt.length >= 15) {
                        finalReplyText = txt;
                    } else {
                        attemptLogs.push(`${name}/${m}:SHORT(${txt.length})`);
                    }
                } catch (eCall) {
                    attemptLogs.push(`${name}/${m}:ERR`);
                }
            }
        };

        // 2º Provedor (Gratuito): Groq com descoberta dinâmica de modelos
        await runOpenAICompatFailover({
            name: 'groq',
            modelsUrl: 'https://api.groq.com/openai/v1/models',
            chatUrl: 'https://api.groq.com/openai/v1/chat/completions',
            key: String(process.env.GROQ_API_KEY || '').trim(),
            defaultModels: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'meta-llama/llama-4-scout-17b-16e-instruct'],
            filterFn: (id) => Boolean(id && !/whisper|guard|tts|embedding|playai|orpheus|safeguard|prompt-guard|vision/i.test(id)),
            scoreFn: (id) => (/llama-3\.3-70b/i.test(id) ? 1 : /llama-4|gpt-oss-120b|qwen/i.test(id) ? 2 : /70b|gpt-oss-20b/i.test(id) ? 3 : /8b|instant/i.test(id) ? 4 : 5)
        });

        // 3º Provedor (Gratuito sem cartão): Cerebras (1M tokens/dia grátis)
        await runOpenAICompatFailover({
            name: 'cerebras',
            modelsUrl: 'https://api.cerebras.ai/v1/models',
            chatUrl: 'https://api.cerebras.ai/v1/chat/completions',
            key: String(process.env.CEREBRAS_API_KEY || '').trim(),
            defaultModels: ['llama-3.3-70b', 'llama3.1-8b', 'qwen-3-32b'],
            filterFn: (id) => Boolean(id),
            scoreFn: (id) => (/70b/i.test(id) ? 1 : /qwen|32b/i.test(id) ? 2 : 3)
        });

        // 4º Provedor (Gratuito sem cartão): OpenRouter (:free pool)
        await runOpenAICompatFailover({
            name: 'openrouter',
            modelsUrl: null,
            chatUrl: 'https://openrouter.ai/api/v1/chat/completions',
            key: String(process.env.OPENROUTER_API_KEY || '').trim(),
            defaultModels: ['openrouter/free', 'meta-llama/llama-3.3-70b-instruct:free', 'google/gemma-3-27b-it:free'],
            extraHeaders: { 'HTTP-Referer': 'https://oppikoferstudioweb.vercel.app', 'X-Title': 'Oppikofer Studio Web - Maya' }
        });

        // 5º Provedor (Opcional): OpenAI gpt-4o-mini
        await runOpenAICompatFailover({
            name: 'openai',
            modelsUrl: null,
            chatUrl: 'https://api.openai.com/v1/chat/completions',
            key: String(process.env.OPENAI_API_KEY || '').trim(),
            defaultModels: ['gpt-4o-mini']
        });

        // Última tentativa em modelos secundários do Gemini caso todos os backups também tenham falhado
        if (!finalReplyText && hasBackupProvider && timeLeft() >= 1200) {
            for (let i = 2; i < queue.length && !finalReplyText && timeLeft() >= 1000; i++) {
                try {
                    const remLast = timeLeft();
                    const resLast = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${queue[i]}:generateContent?key=${apiKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(buildPayload(true)),
                        signal: AbortSignal.timeout(remLast)
                    });
                    if (resLast.ok) {
                        const dLast = await resLast.json();
                        const tLast = String(dLast.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
                        if (tLast.length >= 15) finalReplyText = tLast;
                    }
                } catch (eLast) {}
            }
        }

        if (!finalReplyText) {
            const isFirstTurn = contents.filter(c => c.role === 'user').length <= 1;
            console.warn('Maya fallback gracioso acionado:', attemptLogs);
            res.status(200).json({
                reply: buildGracefulFallback(contents, isFirstTurn),
                fallback: true,
                diag: attemptLogs
            });
            return;
        }

        const cleanReplyText = finalReplyText
            .replace(/,\s*\[(?:Nome|Cliente|Seu Nome)\]\s*,/gi, ',')
            .replace(/\s*\[(?:Nome|Cliente|Seu Nome)\]/gi, '');

        res.status(200).json({ 
            reply: cleanReplyText 
        });

    } catch (err) {
        console.error('Exceção capturada em /api/chat:', err);
        res.status(500).json({ 
            error: 'Erro interno no processamento da mensagem.',
            details: String(err && err.stack ? err.stack : err)
        });
    }
};