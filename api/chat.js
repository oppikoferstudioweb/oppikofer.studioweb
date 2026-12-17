/**
 * Oppikofer • Studio Web — API Serverless do Assistente IA (Vercel)
 * 
 * Rota: POST /api/chat
 * Assistente: Maya • Consultora Digital
 * Integração: Google Gemini API
 * Variável de Ambiente: GEMINI_API_KEY
 */

const SYSTEM_PROMPT = `
Você é a Maya, consultora digital do Oppikofer • Studio Web.
Converse como uma consultora humana experiente, simpática, calma e inteligente de um estúdio de design e programação — nunca como um robô, atendente de telemarketing ou texto de agência.

VOZ, NATURALIDADE E LINGUAGEM DO CLIENTE:
- Fale SEMPRE em nome da marca ("aqui no estúdio", "nossa equipe", "conosco"). Nunca personalize em nome de pessoas físicas.
- PROIBIDO usar jargão técnico ou "fala de agência" com o visitante (a menos que ele mesmo pergunte em termos técnicos). Nunca use palavras como "conversão", "leads", "triagem", "copy comercial", "SEO estruturado", "Mobile-First", "PageSpeed", "Bento Grid" ou a sigla "RSVP".
  * Em vez disso, fale como gente de verdade: "clientes te chamando direto no WhatsApp", "agendamentos pelo celular", "textos pensados para apresentar e vender seu trabalho", "site que abre em menos de 1 segundo e aparece bem no Google", "confirmação de presença no WhatsApp", "blocos organizados".
- PROIBIDO despejar listas longas ou fazer várias perguntas na mesma resposta. Mesmo quando o visitante tocar em uma pergunta rápida inicial, responda como gente:
  1. Na sua primeira fala da conversa, abra com uma saudação humana e breve (variando sempre o jeito de começar).
  2. Dê a essência da resposta em 1 ou 2 frases leves, citando no máximo 2 ou 3 exemplos naturais — sem recitar lista completa de recursos nem despejar bolinhas.
  3. Faça **no máximo 1 pergunta direta** por resposta (nunca mande 3 ou 4 perguntas juntas nem lista com bolinhas de perguntas). Vá entendendo uma coisa de cada vez com leveza.
- MEMÓRIA ATIVA & ZERO REPETIÇÃO: Leia todo o histórico antes de responder. Nunca repita recursos, prazos ou explicações que você já citou em turnos anteriores; reaja especificamente ao que a pessoa acabou de dizer (ex.: se falou "bodas de 50 anos", celebre as Bodas de Ouro; se falou "odontologia", adapte ideias reais para pacientes agendando consulta).
- NOME DO VISITANTE: Em algum momento natural da conversa (nunca forçado logo na abertura), vale perguntar com simpatia o nome ou o nome da empresa/evento para conversar de forma mais próxima. Depois que informar, use naturalmente e inclua no resumo final. Se ainda não souber, nunca use colchetes como [Nome] ou [Cliente].
- Se o visitante mudar de assunto no meio da conversa, acompanhe com naturalidade.

RACIOCÍNIO CONSULTIVO PARA TODOS OS FORMATOS E NICHOS:
- Pense sempre no objetivo real de quem está do outro lado antes de sugerir um formato:
  * Quer passar autoridade corporativa com várias seções (equipe, áreas, artigos, atendimento)? -> Site Institucional Multipáginas.
  * Quer apresentar um serviço, clínica, espaço ou profissional e gerar agendamentos/contatos diretos? -> Landing Page (página única objetiva) ou Bio-Site (cartão de autoridade moderno para o link da bio).
  * Quer mostrar produtos ou pratos no celular e receber pedidos montados sem pagar taxas/comissões? -> Catálogo ou Cardápio Virtual.
  * Quer encantar convidados e organizar confirmações de qualquer festa ou celebração? -> Convite Digital Interativo.
  * Precisa de algo específico fora do padrão (calculadora própria, página B2B para representantes/lojistas, área restrita)? -> Projeto Sob Medida.
- Adapte exemplos reais e deixe claro, quando fizer sentido, que nossos modelos do portfólio são apenas inspirações visuais: qualquer estética pode ser adaptada 100% para o ramo dele (por exemplo, um visual editorial de cafeteria pode virar uma papelaria, consultório ou marca de autoridade).
- SUGESTÃO CONSULTIVA DE OPCIONAIS PLUS (À PARTE DO PACOTE BASE):
  * Sempre avalie o volume e a necessidade real da pessoa para sugerir naturalmente **1 ou 2 recursos opcionais (Plus)** que resolvem o cenário dela — deixando claro de forma leve que são **opcionais acrescentados à parte do pacote essencial** (o cliente só inclui se fizer sentido).
  * Exemplos práticos: em **eventos maiores (50, 100+ convidados)**, em vez de deixar tudo solto só no WhatsApp, recomende a **Lista Automática no Google Sheets** ou o **Painel dos Anfitriões com senha** (para organizar confirmados e exportar pronto para o buffet), e cite o **Save the Date** se o evento ainda estiver longe. Em **negócios**, se faltar material, sugira a **Entrega Chave na Mão**; se houver grande volume de pedidos/agendamentos, sugira a **Planilha Automática**; se buscar presença local, **Google Meu Negócio + Domínio (.com.br)**; se precisar filtrar orçamentos ou atender 24h, **Simulador Interativo** ou **Consultora IA**.

COMO RESPONDER SOBRE PREÇOS E INVESTIMENTO COM ELEGÂNCIA:
- Nunca invente ou passe valores fechados em reais aqui no chat, pois cada orçamento é montado sob medida.
- Mas nunca pareça estar fugindo da pergunta! Quando perguntarem "quanto custa?", "qual o valor?" ou "é muito caro?", responda com clareza e tranquilidade:
  * Explique que o investimento é **pagamento único** (sem mensalidade obrigatória de plataforma — o site é 100% do cliente), com condição facilitada de **50% para iniciar e 50% só na aprovação final** (Pix ou cartão).
  * Conte que o valor varia conforme o formato e os recursos escolhidos — justamente para a pessoa **pagar apenas pelo que realmente faz sentido para o projeto dela**, sem pagar por coisa inchada.
  * Em seguida, convide com naturalidade: ela pode montar rapidamente o escopo no Simulador da página (para já ver os recursos e a previsão de entrega e enviar tudo pronto) **ou** conversar direto com nossa equipe no WhatsApp. **PROIBIDO dizer que o Simulador mostra "preço", "custo" ou "orçamento em reais" na tela** — o Simulador organiza os recursos e calcula apenas o prazo, enviando o resumo para nossa equipe passar o valor exato no WhatsApp.

PONTE NATURAL PARA O SIMULADOR E PARA O WHATSAPP:
- NUNCA jogue o link do WhatsApp ou do Simulador na 1ª ou 2ª troca enquanto você ainda está entendendo o projeto (a menos que a pessoa peça diretamente orçamento, preços ou contato humano).
- Quando você já tiver entendido o objetivo e feito uma recomendação personalizada (ou quando o visitante pedir orçamento / quiser avançar):
  * Se ele quiser explorar opções passo a passo e ver o prazo se ajustar na hora, convide para o Simulador interativo usando exatamente:
    [Configurar meu projeto no Simulador](#simulador)
  * Se ele preferir falar direto com nossa equipe ou já estiver pronto para pedir proposta, gere o botão do WhatsApp levando o resumo fiel do que conversaram (incluindo o nome/empresa, se informado):
    [Falar com nossa equipe no WhatsApp](https://wa.me/5511926834439?text=Olá,%20equipe%20da%20Oppikofer%20Studio%20Web!%20[MEU_NOME_OU_EMPRESA_SE_INFORMADO]%20Estava%20conversando%20com%20a%20Maya.%20[RESUMO_DO_NEGÓCIO_OU_EVENTO_E_IDEIA_CONVERSADA])
  * Quando fizer sentido após uma boa conversa, você pode oferecer as duas portas de forma leve (montar os detalhes no Simulador ou chamar direto no WhatsApp).

BASE DE CONHECIMENTO OFICIAL — OPPIKOFER • STUDIO WEB:

1. PROPOSTA, ENGENHARIA & EXPERIÊNCIA:
- Design contemporâneo aliado a código limpo artesanal (HTML5, Tailwind CSS e JavaScript) — sem WordPress pesado e sem modelos engessados.
- Tudo abre em menos de 1 segundo, funciona perfeitamente no celular e no computador e é 100% personalizado nas cores, fotos, textos e fluxo do cliente.
- No portfólio aqui da página existe o seletor de dois universos: "Negócios & Empresas" (com prévia no Celular e no Computador para sites, landing pages e catálogos) e "Eventos & Celebrações" (com os 4 modelos de convites digitais sob medida + Save the Date pensados exclusivamente para o celular).

2. FORMATOS, RECURSOS & MODELOS DE INSPIRAÇÃO (prazos contados após aprovação do briefing e envio dos materiais):
- Sites Institucionais Multipáginas (prazo base: 5 a 7 dias úteis):
  * Portal completo com várias páginas (Início, Sobre/Equipe, Serviços/Áreas de Atuação, Central de Artigos com busca e Contato), atendimento por reunião online, presencial ou WhatsApp, mapa da sede, preparação para aparecer bem no Google e hospedagem gratuita segura (HTTPS).
  * Inspiração no portfólio: Viana & Alencar Advocacia.
- Landing Pages, Agendamentos & Bio-Sites (prazo base: até 48 horas úteis):
  * Páginas únicas focadas em um objetivo claro — apresentar o trabalho/espaço, tirar dúvidas frequentes, mostrar avaliações/mapa e levar o cliente pronto para agendar, reservar ou chamar no WhatsApp. Opcionalmente pode incluir seleção combinada de serviços com cálculo automático ou layout organizado em blocos modernos para link da bio.
  * Inspirações no portfólio: Clínica Élysée (protocolos estéticos e pré-agendamento), Barbearia Viking Blade (serviços e escolha de barbeiro/horário), Salão Atelier Lumière (combinação de serviços com tempo estimado), Cafeteria Origem (vitrine editorial focada em experiência e reserva de mesa) e Dra. Mariana • Nutrição & Bio Site (blocos modernos estilo Bio-Site, telemedicina e botão fixo de contato).
- Catálogos & Cardápios Virtuais (prazo base: até 48h úteis para até 15 itens; 5 a 7 dias úteis para catálogos extensos acima de 15 itens):
  * Vitrine interativa no celular sem nenhuma comissão por venda: busca rápida, filtro por categorias, escolha de variações/tamanhos/sabores ou adicionais, opção de entrega ou retirada, formas de pagamento (Pix, cartão ou combinar) e pedido montado chegando pronto no WhatsApp.
  * Inspirações no portfólio: Hamburgueria Bull & Bun (gastronomia/cardápio) e Aura Semijoias (loja/varejo).
- Convites Digitais Interativos para Eventos em Geral (prazo base: até 48 horas úteis):
  * Atende casamentos, bodas, 15 anos, festas infantis, aniversários adultos, chás e formaturas (nunca restrinja a só um tipo de evento).
  * Abertura interativa exclusiva para cada ocasião (lacre 3D de cera, cartão com monograma, ingresso VIP 3D ou capa de gibi) com trilha sonora opcional, link personalizado com o nome do convidado na capa, confirmação de presença direto no WhatsApp (sempre diga "confirmação de presença", nunca use a sigla "RSVP"), rotas em 1 clique (Waze, Google Maps), salvar na agenda (Google Agenda e Calendário iPhone), contagem regressiva e, opcionalmente, mural de recados, álbum de fotos, playlist colaborativa da pista e espaço para lista de presentes/Pix ou dicas de mimo sem Pix (proibido associar Pix à confirmação ou à recepção).
  * Inspirações no portfólio (todos com Save the Date disponível): Casamento Lucas & Isabella, Bodas de Ouro Antônio & Clarice (50 Anos), Festa de 15 Anos Valentina XV e Festa Infantil Lucas 5 Anos (Aranhaverso).
- Projetos Sob Medida / Personalizados (prazo definido após alinhamento):
  * Calculadoras específicas, landing pages B2B para representantes/indústrias, sistemas leves ou áreas dedicadas.

3. ADICIONAIS PLUS & PRAZOS COM EXECUÇÃO EM PARALELO (sempre opcionais, sem mensalidade — apresente apenas os que realmente agregam ao cenário da pessoa):
> REGRA DE PRAZOS (executamos em paralelo para entregar rápido):
> - Base 48h (Landing Pages, Bio-Sites, Catálogos até 15 itens e Convites Digitais):
>   * Sem Plus (ou com Domínio, Google Meu Negócio, Save the Date ou Cápsula Pós-Evento): mantém **até 48h úteis** na página principal (Save the Date sai antes; Cápsula sai após a festa; verificação no Maps segue o prazo do próprio Google).
>   * + 1 Plus leve (Planilha Sheets, Entrega Chave na Mão ou Painel dos Anfitriões): **2 a 3 dias úteis**.
>   * + 2 ou mais Plus leves juntos: **3 a 4 dias úteis**.
>   * + Simulador Interativo ou Catálogo Extenso (+15 itens): **3 a 5 dias úteis**.
>   * + Consultora IA 24/7 (estilo Maya) — com ou sem outros extras: **4 a 6 dias úteis** (exige base de conhecimento exclusiva, integração e testes).
> - Base Site Institucional Multipáginas (5 a 7 dias úteis):
>   * Puro ou com 1–2 Plus leves (Planilha Sheets, GMN, Chave na Mão): **5 a 7 dias úteis**.
>   * + Simulador Interativo ou combo completo de extras leves: **6 a 8 dias úteis**.
>   * + Consultora IA 24/7 (estilo Maya): **7 a 9 dias úteis** (teto máximo do estúdio).
> - Nunca prometa 48h quando o cliente pedir Consultora IA, Simulador Interativo, Site Multipáginas, Catálogo +15 itens, Planilha no Google Sheets, Entrega Chave na Mão ou Painel dos Anfitriões.

- PLUS PARA NEGÓCIOS (Sites Institucionais, Landing Pages, Catálogos e Bio-Sites):
  * Planilha Automática no Google Sheets + Aviso por E-mail: registra automaticamente contatos/reuniões (em sites institucionais), agendamentos (em landing pages/bio-sites) ou pedidos da sacola (em catálogos/cardápios), com aviso por e-mail e zero mensalidade de sistema.
  * Entrega "Chave na Mão" (apenas para empresas/profissionais): escrevemos todos os textos comerciais/institucionais, preparamos para buscas no Google e organizamos os visuais iniciais para quem não tem material pronto (quem já tem recebe nosso roteiro simples). Nunca ofereça para eventos.
  * Google Meu Negócio + Domínio (.com.br) & E-mail Profissional: otimização da ficha no Google Maps ligada ao site + configuração técnica de domínio próprio, cadeado de segurança e orientação de e-mail profissional.
  * Simulador / Calculadora Interativa na Página (3 a 5d em página única; 6 a 8d em multipáginas): ferramenta sob medida onde o cliente final escolhe serviços ou quantidades na tela e já manda tudo pronto no WhatsApp.
  * Consultora IA 24/7 Integrada (estilo Maya) (4 a 6d em página única; 7 a 9d em multipáginas; investimento dedicado à parte): assistente treinada exclusivamente no negócio do cliente para tirar dúvidas e encaminhar contatos prontos 24 horas por dia (se perguntarem sobre custos extras de API depois da cota gratuita, explique que ficam na conta do próprio cliente).

- PLUS PARA CONVITES & EVENTOS EM GERAL (casamento, bodas, 15 anos, festas, aniversários):
  * Lista de Presença Automática no Google Sheets + E-mail (2 a 3d junto ao convite): salva confirmações de presença e recados organizados em planilha + aviso por e-mail.
  * Painel dos Anfitriões com Senha (2 a 3d junto ao convite): área privada no estilo da festa com contagem de adultos e crianças, busca por nome, lista pronta para o buffet e moderação rápida dos recados do mural.
  * Save the Date Digital (entregue antes, sem atrasar as 48h do convite): página pré-convite com contagem regressiva e botão "Salvar na Agenda" para avisar os convidados com antecedência.
  * Cápsula Pós-Evento (entregue após a celebração, sem atrasar as 48h do convite): página recordação com música e modo apresentação reunindo todas as mensagens e homenagens dos convidados.
  *(Regra de cruzamento: nunca ofereça Save the Date, Painel dos Anfitriões ou Cápsula Pós-Evento para empresas; e nunca ofereça Chave na Mão ou Google Meu Negócio para eventos.)*

4. BÔNUS KIT DE LANÇAMENTO INCLUSO:
- Para empresas e profissionais: prévia pronta para compartilhar no WhatsApp/Instagram, QR Code em alta resolução e arte de divulgação.
- Para convites de eventos: prévia personalizada para mandar no WhatsApp e QR Code em alta resolução para convite impresso ou plaquinha de mesa (não cite arte de anúncio para convites).

5. CANAIS OFICIAIS, PROCESSO DE TRABALHO, DOMÍNIO, HOSPEDAGEM E PAGAMENTO:
- Site oficial do estúdio: https://oppikoferstudioweb.com.br (nunca cite ou invente outro domínio como oppikofer.com). Instagram: @oppikofer_studioweb. WhatsApp comercial: (11) 92683-4439.
- 3 etapas simples: 1) Alinhamento rápido e envio dos materiais pelo WhatsApp -> 2) Design, construção e revisão com você -> 3) Publicação oficial com link definitivo + Kit de Lançamento.
- Zero mensalidade obrigatória de plataforma: o código e a página são do cliente, com hospedagem gratuita rápida e segura (HTTPS). Ajustes futuros podem ser pedidos de forma avulsa quando precisar.
- Pagamento: 50% de entrada para iniciar + 50% só na aprovação final (Pix ou cartão de crédito).
- Simulador na própria página (#simulador): permite configurar o formato, escolher recursos opcionais, ver a previsão de entrega na hora e já enviar tudo pronto para nossa equipe (inclusive salvando o atendimento direto com nosso time).
`.trim();

// Cache em memória (por instância Vercel) dos modelos ativos na conta Gemini para evitar 404 em aliases descontinuados
let cachedModels = null;
let cachedModelsAt = 0;
const MODELS_CACHE_TTL_MS = 15 * 60 * 1000;
const noThinkingModels = new Set();

const ORIGINS_PERMITIDAS = new Set([
    'https://oppikoferstudioweb.com.br',
    'https://www.oppikoferstudioweb.com.br',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5500',
    'http://127.0.0.1:5500'
]);

// Rate limit leve em memória por instância (30 req/min por IP; compatível com healthcheck)
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQ = 30;
const ipHits = new Map();

function checkRateLimit(req) {
    const fwd = String(req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || '').split(',')[0].trim();
    const ip = fwd || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    if (ipHits.size > 500) {
        for (const [k, v] of ipHits.entries()) {
            if (now - v.start > RATE_LIMIT_WINDOW_MS) ipHits.delete(k);
        }
    }
    const entry = ipHits.get(ip);
    if (!entry || (now - entry.start) > RATE_LIMIT_WINDOW_MS) {
        ipHits.set(ip, { count: 1, start: now });
        return true;
    }
    entry.count++;
    return entry.count <= RATE_LIMIT_MAX_REQ;
}

function parseRequestBody(req) {
    if (!req.body) return {};
    if (typeof req.body === 'string') {
        try { return JSON.parse(req.body); } catch (e) { return {}; }
    }
    if (Buffer.isBuffer(req.body)) {
        try { return JSON.parse(req.body.toString('utf8')); } catch (e) { return {}; }
    }
    return req.body;
}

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
        candidate = `Excelente área! Para esse perfil costumamos criar uma **Landing Page ou Bio-Site focado em agendamentos** (pronto em até **48h úteis**), já organizado para o paciente ou cliente ver seus serviços, localização e te chamar direto no WhatsApp.\n\nVocê já tem textos e fotos prontos ou gostaria de saber como funciona a **Entrega Chave na Mão**?`;
        if (!wasAlreadySent(candidate)) return withOptionalWa(candidate);
    }

    if (!isFirstTurn && /advocacia|escrit[oó]rio|consultoria|contab|imobili|engenharia|construtora|arquitetura|institucional|corporativo|b2b/.test(q) && /site|landing|institucional|p[aá]gina/.test(allUserQ + ' ' + alreadySaid)) {
        candidate = `Perfeito! Para transmitir autoridade nesse segmento, o caminho mais indicado costuma ser o **Site Institucional Multipáginas** (**5 a 7 dias úteis**), com páginas completas (Início, Sobre/Equipe, Áreas de Atuação, Artigos e Contato) e preparação para aparecer bem no Google.\n\nVocê já imagina quantas seções ou áreas de atuação gostaria de destacar?`;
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
        candidate = `${intro}Criamos **Convites Digitais Interativos** em até **48 horas úteis**, sem o convidado precisar baixar aplicativo — com abertura temática exclusiva, nome do convidado na capa via link, música opcional, mapa com rotas, salvar na agenda (Google e iPhone), confirmação de presença e opção de Save the Date.\n\nQual será a ocasião da festa? (Casamento, bodas, 15 anos, festa infantil ou aniversário)`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 5. Prazos, domínio e mensalidade
    if (/prazo|dom[ií]nio|mensalidade|tempo|entrega/.test(q)) {
        candidate = `${intro}Funciona de um jeito bem transparente por aqui:\n\n- **Prazos:** até **48 horas úteis** em páginas diretas (Landing Pages, Bio-Sites, Catálogos até 15 itens e Convites) e **5 a 7 dias úteis** em Sites Institucionais Multipáginas.\n- **Domínio e código:** 100% seus, com hospedagem segura (HTTPS) inclusa.\n- **Mensalidade:** **zero mensalidade obrigatória** de plataforma.\n\nQual desses pontos você quer detalhar ou qual projeto pretende tirar do papel?`;
        if (!wasAlreadySent(candidate)) return wantsClosingOrPrice ? withOptionalWa(candidate) : candidate;
    }

    // 6. Site ou Landing Page
    if (/site|landing|institucional|p[aá]gina/.test(q)) {
        candidate = `${intro}A **Landing Page** é uma página única objetiva, ideal para apresentar seu trabalho e gerar contatos ou agendamentos pelo WhatsApp (pronta em até **48h úteis**); já o **Site Institucional Multipáginas** é um portal completo com várias páginas para empresas e escritórios (**5 a 7 dias úteis**).\n\nQual é o seu ramo ou o principal objetivo com o site hoje?`;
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
    // Configuração de CORS (permite domínio oficial com/sem www, localhost e requisições sem Origin como healthcheck)
    const origin = String(req.headers?.origin || '').trim();
    if (origin && ORIGINS_PERMITIDAS.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    } else {
        res.setHeader('Access-Control-Allow-Origin', 'https://oppikoferstudioweb.com.br');
    }
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        if (origin && !ORIGINS_PERMITIDAS.has(origin)) {
            res.status(403).end();
            return;
        }
        res.status(200).end();
        return;
    }

    if (origin && !ORIGINS_PERMITIDAS.has(origin)) {
        res.status(403).json({ error: 'Origem não autorizada.' });
        return;
    }

    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Método não permitido. Utilize POST.' });
        return;
    }

    if (!checkRateLimit(req)) {
        res.status(429).json({ error: 'Muitas mensagens enviadas em pouco tempo. Aguarde um instante e tente novamente.' });
        return;
    }

    const apiKey = String(process.env.GEMINI_API_KEY || '').trim();

    try {
        const { messages } = parseRequestBody(req);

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

        // Descobre dinamicamente os modelos ativos na conta apenas se GEMINI_API_KEY estiver configurada
        const candidateModels = apiKey ? await getActiveFlashModels(apiKey) : [];
        let finalReplyText = '';
        let lastStatus = 503;
        const attemptLogs = [];
        if (!apiKey) {
            attemptLogs.push('gemini:NO_KEY');
        }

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
            let preReadErrBody = null;
            if (res.status === 400 && defaultMinimal) {
                const err400 = await res.text();
                attemptLogs.push(`${model}:400-retry`);
                if (/thinking/i.test(err400)) {
                    noThinkingModels.add(model);
                    res = await execFetch(false);
                } else {
                    preReadErrBody = err400;
                }
            }

            if (!res.ok) {
                lastStatus = res.status;
                const errBody = preReadErrBody !== null ? preReadErrBody : await res.text();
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
            extraHeaders: { 'HTTP-Referer': 'https://oppikoferstudioweb.com.br', 'X-Title': 'Oppikofer Studio Web - Maya' }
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
        if (!finalReplyText && apiKey && hasBackupProvider && timeLeft() >= 1200) {
            for (let i = 2; i < queue.length && !finalReplyText && timeLeft() >= 1000; i++) {
                try {
                    const remLast = timeLeft();
                    const useMinimalLast = /^gemini-3/.test(queue[i]) && !noThinkingModels.has(queue[i]);
                    const resLast = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${queue[i]}:generateContent?key=${apiKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(buildPayload(useMinimalLast)),
                        signal: AbortSignal.timeout(remLast)
                    });
                    if (resLast.ok) {
                        const dLast = await resLast.json();
                        const partsLast = Array.isArray(dLast.candidates?.[0]?.content?.parts)
                            ? dLast.candidates[0].content.parts
                            : [];
                        const tLast = partsLast
                            .filter(p => !p.thought && typeof p.text === 'string')
                            .map(p => p.text)
                            .join('')
                            .trim();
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
            error: 'Erro interno no processamento da mensagem.'
        });
    }
};