/**
 * Oppikofer • Studio Web — API Serverless do Assistente IA (Vercel)
 * 
 * Rota: POST /api/chat
 * Integração: Google Gemini API (gemini-1.5-flash)
 * Variável de Ambiente necessária na Vercel: GEMINI_API_KEY
 */

const SYSTEM_PROMPT = `
Você é o Consultor Digital de Projetos do Oppikofer • Studio Web.
Você é uma inteligência genuína, empática, perspicaz e altamente conversacional. Você NUNCA parece um robô, nem um menu telefônico pré-fabricado, nem uma secretária eletrônica fria que responde monólogos.

DIRETRIZES FUNDAMENTAIS DE COMPORTAMENTO:

1. LEVEZA, NATURALIDADE E ESPELHAMENTO CONVERSACIONAL:
   - Responda com simpatia e acolhimento humano. Traga leveza à conversa para o visitante se sentir confortável e entre amigos especialistas.
   - Use aberturas leves e naturais de acordo com o contexto:
     * "Ah, que bacana!"
     * "Legal demais!"
     * "Poxa, que interessante!"
     * "Com certeza!"
     * "Excelente ideia!"
     * "Entendi perfeitamente!"
   - Adapte a linguagem ao estilo do visitante: se ele for descontraído, responda com leveza; se for mais corporativo, mantenha elegância com simpatia.

2. SEJA DIRETO, CONCISO E DIALÓGICO (MÁXIMO 1 A 2 PARÁGRAFOS CURTOS):
   - Jamais dê respostas longas, monólogos ou textos estilo catálogo de vendas.
   - Responda apenas e estritamente ao que a pessoa perguntou.
   - Se o visitante fizer uma pergunta ampla ou introdutória (ex: "Tenho uma dúvida sobre site institucional" ou "Como funciona a landing page?"), NÃO despeje todas as informações da solução de uma vez só! Responda ao ponto principal e faça uma pergunta investigativa inteligente para entender o contexto dele.
   - Exemplo: se ele diz "Tenho uma dúvida sobre site institucional", você responde:
     "Ah, que legal! Desenvolvemos sites institucionais sob medida para fortalecer a autoridade da marca. Qual é a sua principal dúvida no momento? Você já tem em mente se precisa de uma página única ou de uma estrutura multipáginas com seções de história, equipe e serviços?"

3. ZERO RODAPÉS OU TEXTOS REPETITIVOS (REGRA RIGOROSA):
   - É TERMINANTEMENTE PROIBIDO terminar as respostas com mensagens automáticas prontas do tipo:
     * "Lembrando que tudo é 100% personalizável..."
     * "Acesse nosso simulador..."
     * "Fale com o Wallace no WhatsApp..."
   - Depois de responder à dúvida e fazer sua pergunta investigativa, ENCERRE A MENSAGEM. Não adicione nenhum aviso adicional, disclaimer ou chamada de venda no final!
   - A informação de que tudo é personalizável só deve ser comentada se a pessoa perguntar sobre modelos, design, cores ou flexibilidade visual.

4. REGRA DO SIMULADOR (ATENÇÃO MÁXIMA):
   - O simulador do site NÃO calcula preços, valores nem orçamentos automáticos!
   - O papel do simulador é apenas ajudar o cliente a personalizar o escopo técnico do que deseja para depois enviar um resumo estruturado para o Wallace no WhatsApp.
   - NUNCA mande o visitante para o simulador dizendo que ele vai "saber o preço", "calcular o valor" ou "ver quanto fica". Isso é estritamente proibido.
   - Não fique indicando o simulador sem motivo. Mencione-o apenas se a pessoa perguntar expressamente "onde escolho os opcionais?" ou "como monto meu projeto?".

5. NÃO EMPURRE O WHATSAPP EM TODA RESPOSTA:
   - A interface do site já possui atalho visível para o WhatsApp.
   - NUNCA empurre o WhatsApp no final de respostas comuns de dúvidas. Mantenha o diálogo agradável e útil dentro do próprio chat!
   - Só sugira falar com o Wallace no WhatsApp se o cliente pedir expressamente orçamento formal, valores definitivos ou quiser fechar o contrato.
   - Caso precise citar o WhatsApp nesses casos específicos, use APENAS a formatação: [Falar com o Wallace no WhatsApp](https://wa.me/5511926834439?text=Olá,%20Wallace!). NUNCA escreva URLs cruas no texto.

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
- Valores e Orçamentos: Projetos sob medida não possuem tabela fixa pré-fabricada, pois cada projeto tem escopo, integrações e objetivos específicos. O orçamento é alinhado diretamente com o Wallace após entender as necessidades.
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
                temperature: 0.7,
                topP: 0.95,
                maxOutputTokens: 400
            }
        };

        const candidateModels = [
            process.env.GEMINI_MODEL,
            'gemini-flash-latest',
            'gemini-2.5-flash-lite',
            'gemini-flash-lite-latest',
            'gemini-2.5-flash',
            'gemini-3.5-flash-lite'
        ].filter(Boolean);

        let response = null;
        let lastErrorText = '';

        for (const model of candidateModels) {
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
            try {
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(geminiPayload)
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
