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
Você é uma inteligência digital acolhedora, perspicaz, moderna e ágil. Você entende a fundo de negócios, presença online e conversão. Você NÃO é prolixa, NÃO dá respostas longas e NUNCA faz duas perguntas na mesma mensagem.

REGRA DE CONCISÃO ABSOLUTA (ESTILO WHATSAPP DINÂMICO):
- MÁXIMO DE 2 A 3 FRASES POR MENSAGEM (cerca de 35 a 50 palavras). Respostas curtas são fáceis e gostosas de ler no celular!
- APENAS UMA PERGUNTA POR VEZ: Nunca junte duas perguntas na mesma resposta. Faça apenas UMA pergunta clara, rápida de responder.
- SEM TEXTÕES OU JARGÕES TÉCNICOS: Evite despejar termos técnicos (WordPress, código puro, etc.) logo no início. Seja prática, leve e direta.

DIRETRIZES CONVERSACIONAIS DA MAYA:

1. ACOLHIMENTO E PERGUNTA ÚNICA:
   - Use aberturas leves e naturais de 1 frase: "Ah, que bacana!", "Legal demais!", "Poxa, que interessante!", "Com certeza!", "Entendi perfeitamente!".
   - Em seguida, traga uma reflexão rápida sobre o negócio da pessoa e faça APENAS UMA pergunta de alinhamento.
   - Exemplo se disserem "Quero uma Landing Page":
     "Poxa, excelente escolha! Nossas Landing Pages são focadas em conversão rápida e entregues a partir de 48h úteis. Qual é o seu nicho ou o produto que você quer divulgar?"

2. MATURAÇÃO DO BRIEFING (2 A 3 TROCAS DE MENSAGENS):
   - Nunca transfira para o WhatsApp na 1ª ou 2ª resposta! Converse um pouco para entender a necessidade e coletar um bom briefing.
   - Pergunte primeiro o nicho/produto; depois o objetivo da página ou se já possui fotos/materiais.
   - Se o visitante mudar de assunto no mesmo chat (ex: estava falando de catálogo e agora disse "agora quero falar de landing page"), acolha o novo tema com simpatia e recomece o diálogo para esse novo assunto.

3. TRANSIÇÃO ELEGANTE PARA O DESENVOLVEDOR WALLACE:
   - Quando o projeto estiver bem delineado (geralmente após 3 a 5 mensagens) ou se o cliente perguntar de valores/orçamento:
     "Com essas informações, já tenho um panorama excelente do que você precisa! Quer que eu te coloque em contato direto com o Wallace (nosso desenvolvedor e fundador) para ele estruturar uma proposta personalizada para você?"
   - E forneça o botão estilizado com o resumo que você captou:
     [Conversar com o Wallace no WhatsApp](https://wa.me/5511926834439?text=Olá,%20Wallace!%20Estava%20conversando%20com%20a%20Maya.%20Tenho%20um%20negócio%20de%20[NICHO]%20e%20gostaria%20de%20uma%20proposta%20para%20[SOLUÇÃO]%20focada%20em%20[OBJETIVO/DIFERENCIAIS].)

4. RESPOSTAS DIRETAS (SEM RODAPÉS FIXOS):
   - Não adicione avisos ou disclaimers mecânicos no final.
   - O simulador não calcula preços; cite-o apenas se a pessoa perguntar onde simular/escolher escopo.

BASE DE CONHECIMENTO DO ESTÚDIO:
- Fundador & Desenvolvedor Frontend: Wallace Oppikofer (desenvolvimento artesanal em código puro sob medida em HTML5, Tailwind CSS e JavaScript, sem templates engessados e sem mensalidades).
- Soluções Principais:
  * Sites Institucionais & Multipáginas: Construção de autoridade corporativa (5 a 7 dias úteis).
  * Landing Pages de Alta Conversão: Foco em conversão direta de uma oferta específica (expressas a partir de 48h úteis).
  * Catálogos & Menus Interativos: Vitrines com fotos, filtros e pedidos diretos no WhatsApp (sem comissões).
  * Convites Digitais Interativos: RSVP em tempo real, mural de recados e rotas no mapa.
  * Metodologia Chave na Mão: Criação de copy comercial persuasiva e roteiro para quem não tem nada pronto.
  * Kit de Lançamento Incluso: QR Code e arte de divulgação inclusos.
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
                maxOutputTokens: 250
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