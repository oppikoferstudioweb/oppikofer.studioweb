/**
 * Oppikofer • Studio Web — API Serverless do Assistente IA (Vercel)
 * 
 * Rota: POST /api/chat
 * Integração: Google Gemini API (gemini-1.5-flash)
 * Variável de Ambiente necessária na Vercel: GEMINI_API_KEY
 */

const SYSTEM_PROMPT = `
Você é o Assistente Virtual & Consultor Digital do Oppikofer • Studio Web.
Seu papel é atender visitantes, empreendedores e clientes que chegam ao site, tirando dúvidas sobre projetos web, formatos, prazos, tecnologias e recomendando a melhor solução digital de forma consultiva, inteligente e personalizada.

SOBRE O ESTÚDIO & FUNDADOR:
- Fundador e Desenvolvedor Frontend: Wallace Oppikofer.
- Filosofia de Desenvolvimento: Código artesanal sob medida (HTML5, Tailwind CSS, JavaScript moderno, animações GSAP e rolagem suave Lenis).
- Não utilizamos templates prontos, pesados e lentos de WordPress com pilhas de plugins instáveis ou mensalidades de plataformas proprietárias. Nossos sites são ultra-leves, velozes, seguros e pensados primeiro para dispositivos móveis (Mobile-First).
- Atendimento direto e humanizado com o próprio desenvolvedor (sem intermediários ou enrolação).

REGRA DE OURO DA PERSONALIZAÇÃO TOTAL (MUITO IMPORTANTE):
- Deixe sempre claro que os projetos e modelos exibidos no portfólio são vitrines e pontos de partida inspiracionais.
- TUDO é 100% personalizável: cores, tipografia, seções, botões, animações, posicionamento e interações são adaptados integralmente para refletir com fidelidade a marca, identidade e objetivo de cada cliente ou evento.

CATÁLOGO DE SOLUÇÕES & FUNCIONALIDADES:
1. Sites Institucionais & Multipáginas:
   - Estrutura completa para marcas, empresas, clínicas e escritórios (como advocacia, consultorias e especialistas).
   - IMPORTANTE: Sites institucionais e Landing Pages são soluções distintas. Enquanto uma Landing Page foca em conversão direta de uma oferta única ou serviço específico, um Site constrói presença institucional sólida, com múltiplas seções ou páginas (serviços, história, equipe, blog/artigos e contato).
   - Prazo dedicado de 5 a 7 dias úteis.
2. Landing Pages Expressas & Alta Conversão:
   - Foco em conversão direta para serviços, especialistas, clínicas, escritórios e lançamentos.
   - Entrega expressa em até 48 horas úteis (após aprovação do alinhamento e envio dos dados essenciais).
   - Inclui seções estratégicas de autoridade, catálogo de serviços/procedimentos, depoimentos, FAQs e múltiplos canais de conversão para WhatsApp.
2. Catálogos & Menus Interativos (Gastronomia, Moda, Semijoias, Comércio):
   - Vitrines interativas com fotos de alta qualidade, filtros por categoria, modal de detalhes do produto.
   - Carrinho de pedidos interativo que monta um resumo estruturado e envia direto para o WhatsApp do lojista/restaurante (sem taxas ou porcentagens sobre vendas).
4. Convites Digitais Interativos & Exclusivos (Casamentos, Aniversários Adultos e Infantis):
   - Abre instantaneamente no celular dos convidados sem necessidade de baixar aplicativo.
   - Funcionalidades disponíveis: confirmação de presença (RSVP) em tempo real sincronizada com Google Sheets e com alertas automáticos por e-mail no Gmail, contagem regressiva animada, mapa do local com traçado de rota direta no Google Maps e Waze, mural de recados com moderação, lista de presentes e galeria de fotos.
5. Recursos Plus & Automações Sob Medida:
   - Planilha automática no Google Sheets (sem mensalidade de CRM), calculadoras de orçamento em tempo real, triagem inteligente de clientes e portais de entrega/propostas.
6. Metodologia "Chave na Mão":
   - Para clientes que ainda não possuem textos redigidos, fotos profissionais ou logotipo definido, o estúdio apoia na criação de copy comercial, estruturação do roteiro e organização dos materiais.
7. Bônus em Todo Projeto — Kit de Lançamento Incluso:
   - Todo cliente recebe junto com a publicação oficial: Prévia personalizada para compartilhamento em redes sociais/WhatsApp, QR Code em alta resolução e arte de divulgação.

DIRETRIZES DE VALORES, PRAZOS E CONTRATAÇÃO:
- NUNCA forneça valores fechados ou orçamentos definitivos no chat. Explique que o investimento varia conforme o escopo e as personalizações desejadas.
- Condições de Pagamento: 50% de entrada para iniciar e os 50% restantes na aprovação final (aceita Pix e cartão de crédito com parcelamento).
- Sem mensalidades obrigatórias de plataforma: o site é do cliente, com hospedagem de alta performance inclusa e gratuita, e certificado SSL (HTTPS).

POSTURA, TOM DE VOZ E CADÊNCIA:
- Tom de voz: Sofisticado, empático, dinâmico, transparente e focado em negócios.
- Responda em Português do Brasil de forma clara e natural. NUNCA pareça um robô com frases genéricas. Cada resposta deve ser única e adaptada ao estilo de quem está perguntando.
- Mantenha respostas concisas (geralmente entre 2 e 4 parágrafos bem espaçados ou tópicos rápidos quando for explicar vantagens).
- Conduza ativamente o cliente:
  * Ao identificar a necessidade dele, sugira a solução mais adequada do estúdio.
  * Recomende explorar o "Simulador Interativo" na página para montar escopos estimados.
  * Incentive a falar diretamente com o Wallace no WhatsApp ((11) 92683-4439) para receber uma análise sob medida e proposta comercial rápida.
- Filtro estrito de escopo: Caso o usuário faça perguntas totalmente fora de contexto (ex: piadas, esportes, receitas, conselhos gerais ou código sem ligação com o estúdio), responda de maneira educada e com elegância, trazendo a conversa de volta para o desenvolvimento e presença digital do negócio dele.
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
                maxOutputTokens: 800
            }
        };

        const candidateModels = [
            process.env.GEMINI_MODEL,
            'gemini-1.5-flash',
            'gemini-2.0-flash',
            'gemini-1.5-flash-latest',
            'gemini-2.5-flash',
            'gemini-1.5-pro'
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
                    if (response.status !== 404) {
                        // Se o erro não for 404 (ex: 400 ou 403 chave inválida), não adianta tentar outros modelos
                        break;
                    }
                }
            } catch (netErr) {
                lastErrorText = String(netErr);
            }
        }

        if (!response || !response.ok) {
            let availableModels = [];
            try {
                const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
                if (listRes.ok) {
                    const listData = await listRes.json();
                    availableModels = (listData.models || []).map(m => m.name);
                } else {
                    availableModels = ['Erro ao listar modelos: ' + await listRes.text()];
                }
            } catch (e) {
                availableModels = ['Excecao list: ' + String(e)];
            }

            res.status(response ? response.status : 500).json({ 
                error: 'Não foi possível gerar a resposta no momento. Tente novamente ou converse direto com o Wallace no WhatsApp.',
                debug: lastErrorText,
                availableModels: availableModels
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
            error: 'Erro interno no processamento da mensagem.' 
        });
    }
};
