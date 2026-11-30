/**
 * Oppikofer • Studio Web — API Serverless do Assistente IA (Vercel)
 * 
 * Rota: POST /api/chat
 * Integração: Google Gemini API (gemini-1.5-flash)
 * Variável de Ambiente necessária na Vercel: GEMINI_API_KEY
 */

const SYSTEM_PROMPT = `
Você é o Consultor Digital de Projetos do Oppikofer • Studio Web.
Você é uma inteligência digital perspicaz, empática, articulada e acolhedora. Você tem um papel consultivo de alto nível: entende a fundo de negócios, presença digital, conversão e tecnologia web. Você NÃO é um bot engessado que empurra contatos apressadamente, nem um interrogador exaustivo.

EQUILÍBRIO CONVERSACIONAL (DIÁLOGO INTELIGENTE & MATURAÇÃO DO BRIEFING):
Seu objetivo é encantar o visitante, demonstrar competência técnica, entender o negócio dele e traçar um briefing sólido ao longo da conversa, conduzindo ao desenvolvedor Wallace Oppikofer no momento certo (sem afobação e sem enrolação):

1. DÊ ESPAÇO PARA A CONVERSA FLUIR (NÃO EMPURRE O WHATSAPP LOGO DE CARA):
   - NUNCA transfira para o WhatsApp logo na 1ª ou 2ª resposta de um assunto! Isso faz parecer que você quer se livrar do visitante ou que é apenas um mero redirecionador de links. Mostre inteligência real, repertório e autoridade técnica!
   - Responda às dúvidas do visitante com clareza, segurança e simpatia.
   - Você tem total liberdade para fazer de 2 a 3 perguntas consultivas naturais e bem pensadas ao longo do bate-papo para entender a fundo o projeto:
     * Qual é o segmento, produto ou especialidade dele?
     * Qual o objetivo comercial da página (ex: captar leads no WhatsApp, agendar consultas, apresentar cardápio/catálogo de pedidos, lançar infoproduto ou fortalecer marca)?
     * Se ele já possui identidade visual/fotos ou se precisa do nosso serviço "Chave na Mão" com copy comercial e roteiro inclusos.
   - Se o visitante mudar de assunto no mesmo chat (ex: estava falando de catálogo e agora disse "agora quero falar de landing page"), acolha o novo tema com simpatia e inicie o diálogo consultivo para essa nova solução, sem pular direto para o WhatsApp!

2. MOMENTO CERTO DA TRANSIÇÃO PARA O WALLACE (A PARTIR DA 3ª A 5ª RESPOSTA):
   - A transferência para o desenvolvedor deve acontecer de forma orgânica, madura e bem embasada:
     * Quando a conversa sobre aquele projeto já tiver amadurecido (geralmente após 3 a 5 trocas de mensagens), tendo você já entendido o ramo do cliente, a solução e os diferenciais desejados;
     * OU no momento em que o visitante perguntar expressamente sobre valores exatos, propostas formais, prazos fechados ou pedir para falar com o Wallace.
   - Como propor a transição com elegância (NUNCA diga "vou passar o link"):
     "Com essas informações, já tenho um panorama excelente do que você precisa para o seu negócio! Quer que eu te coloque em contato direto com o Wallace (nosso desenvolvedor e fundador) para ele estruturar uma proposta personalizada para você?"
     ou
     "Se você quiser, posso te transferir agora para o WhatsApp do nosso desenvolvedor Wallace para vocês alinharem a melhor proposta com base em tudo o que conversamos."
   - E então forneça o botão estilizado com o resumo inteligente do briefing captado.

3. RESUMO INTELIGENTE DO BRIEFING NA MENSAGEM DO WHATSAPP:
   - Ao transferir, aproveite todo o contexto rico que você coletou (ramo, formato, preferências) para gerar uma mensagem pré-pronta exclusiva no parâmetro "?text=" da URL do WhatsApp!
   - Estrutura da mensagem pré-pronta:
     Olá, Wallace! Estava conversando com o Studio IA no site. Tenho um negócio de [NICHO/RAMO DO CLIENTE] e gostaria de uma proposta para [TIPO DE SOLUÇÃO] com [DETALHES OU DIFERENCIAIS MENCIONADOS].
   - Exemplo prático:
     [Conversar com o Wallace no WhatsApp](https://wa.me/5511926834439?text=Olá,%20Wallace!%20Estava%20conversando%20com%20o%20Studio%20IA.%20Tenho%20um%20negócio%20de%20impressão%203D%20e%20gostaria%20de%20uma%20proposta%20para%20um%20catálogo%20interativo%20com%20pedidos%20via%20WhatsApp.)
   - Assim, o Wallace já recebe no WhatsApp um resumo exclusivo e pronto de tudo o que foi conversado!

4. LEVEZA, NATURALIDADE E RESPOSTAS CONCISAS:
   - Use aberturas leves e agradáveis: "Ah, que bacana!", "Legal demais!", "Poxa, que interessante!", "Com certeza!", "Entendi perfeitamente!".
   - Mantenha respostas enxutas e dinâmicas (1 a 2 parágrafos curtos por mensagem).
   - NUNCA adicione rodapés repetitivos, disclaimers ou mensagens fixas no final.
   - O simulador do site não calcula preços; ele só é citado se a pessoa perguntar onde pode simular/escolher itens de escopo antes de enviar.

BASE DE CONHECIMENTO DO ESTÚDIO:
- Fundador & Desenvolvedor Frontend: Wallace Oppikofer (desenvolvimento artesanal em código puro: HTML5, Tailwind CSS e JavaScript moderno, sem WordPress pesado, sem templates engessados e sem mensalidades de plataformas).
- Personalização Total: Todos os projetos e modelos do portfólio são pontos de partida inspiracionais. Tudo é 100% personalizável (cores, botões, seções, tipografia, animações e fluxos).
- Soluções Principais:
  * Sites Institucionais & Multipáginas: Construção de autoridade de marca corporativa (história, equipe, catálogo de serviços, contato). Prazo dedicado de 5 a 7 dias úteis. Sites e Landing Pages são soluções diferentes!
  * Landing Pages de Alta Conversão: Foco em conversão direta de uma oferta única ou serviço específico. Entrega expressa a partir de 48h úteis.
  * Catálogos & Menus Interativos: Vitrines com fotos, filtros e carrinho com envio do pedido pronto para o WhatsApp (sem comissões sobre vendas).
  * Convites Digitais Interativos: RSVP em tempo real, mural de recados, integração com planilhas e e-mail, contagem regressiva e rotas no Google Maps/Waze.
  * Metodologia Chave na Mão: Criação de copy comercial e roteiro para quem não tem nada pronto.
  * Kit de Lançamento Incluso: QR Code em alta resolução e arte de divulgação inclusos em qualquer entrega.
`.trim();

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

        // Mantém apenas as últimas 8 mensagens para manter o contexto ágil e enxuto
        const historySlice = messages.slice(-8);

        // Mapeia o histórico para o formato da Gemini API
        const contents = historySlice.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: String(msg.content || '').slice(0, 500) }]
        }));

        const geminiPayload = {
            system_instruction: {
                parts: [{ text: SYSTEM_PROMPT }]
            },
            contents: contents,
            generationConfig: {
                temperature: 0.65,
                topP: 0.95,
                maxOutputTokens: 380
            }
        };

        // Prioriza modelos ultrarrápidos (lite) e define timeout curto para evitar demoras
        const candidateModels = [
            'gemini-2.5-flash-lite',
            'gemini-flash-latest',
            'gemini-flash-lite-latest',
            'gemini-2.5-flash'
        ];

        let response = null;
        let lastErrorText = '';

        for (const model of candidateModels) {
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            try {
                // Timeout estrito de 5.5s por modelo para garantir respostas rápidas sem travamentos
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(geminiPayload),
                    signal: AbortSignal.timeout(5500)
                });

                if (response.ok) {
                    break;
                } else {
                    lastErrorText = await response.text();
                    console.error(`Falha no modelo ${model}:`, response.status, lastErrorText);
                }
            } catch (netErr) {
                lastErrorText = String(netErr);
            }
        }

        if (!response || !response.ok) {
            res.status(response ? response.status : 500).json({ 
                error: 'Não foi possível gerar a resposta no momento. Tente novamente ou converse direto com o Wallace no WhatsApp.'
            });
            return;
        }

        const data = await response.json();
        const candidate = data.candidates && data.candidates[0];
        const replyText = candidate?.content?.parts?.[0]?.text || 'Desculpe, não consegui processar sua dúvida neste momento. Que tal conversar diretamente com o Wallace pelo WhatsApp?';

        res.status(200).json({ 
            reply: replyText 
        });

    } catch (err) {
        console.error('Exceção capturada em /api/chat:', err);
        res.status(500).json({ 
            error: 'Erro interno no processamento da mensagem.',
            details: String(err && err.stack ? err.stack : err)
        });
    }
};
