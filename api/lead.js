/**
 * Oppikofer • Studio Web — Captura Silenciosa de Leads do Simulador (Vercel)
 *
 * Rota: POST /api/lead
 * Fluxo:
 *   1. Valida Nome + WhatsApp (anti-lixo e honeypot)
 *   2. Calcula estimativa interna de investimento e prazo (uso exclusivo do Studio)
 *   3. Grava o lead na tabela `crm_clientes` (Supabase)
 *   4. Envia alerta completo por e-mail via Resend
 */

const ORIGINS_PERMITIDAS = new Set([
    'https://oppikoferstudioweb.com.br',
    'https://www.oppikoferstudioweb.com.br',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5500',
    'http://127.0.0.1:5500'
]);

const PLUS_PRECIFICACAO = [
    {
        match: 'Consultora IA',
        nome: 'Consultora IA 24/7 (estilo Maya)',
        preco: 490,
        tier: 'avancado'
    },
    {
        match: 'Simulador / Calculadora',
        nome: 'Simulador / Calculadora Interativa na Página',
        preco: 250,
        tier: 'medio'
    },
    {
        match: 'Chave na Mão',
        nome: 'Entrega "Chave na Mão" (Copy, SEO e Visuais)',
        preco: 200,
        tier: 'leve'
    },
    {
        match: ['Planilha Automática', 'Registro Automático'],
        nome: 'Planilha Automática (Google Sheets + E-mail)',
        preco: 150,
        tier: 'leve'
    },
    {
        match: 'Lista de Presença Automática',
        nome: 'Lista de Presença no Google Sheets + E-mail',
        preco: 100,
        tier: 'leve'
    },
    {
        match: 'Google Meu Negócio + Domínio',
        nome: 'Google Meu Negócio (R$ 180) + Domínio/E-mail (R$ 120)',
        preco: 300,
        tier: 'nenhum',
        obsPacote: 'Combo GMN + Domínio costuma fechar bem entre R$ 250 e R$ 300'
    },
    {
        match: 'Painel dos Anfitriões',
        nome: 'Painel dos Anfitriões (com senha)',
        preco: 180,
        tier: 'leve'
    },
    {
        match: 'Save the Date',
        nome: 'Save the Date Digital',
        preco: 120,
        tier: 'nenhum'
    },
    {
        match: 'Cápsula Pós-Evento',
        nome: 'Cápsula Pós-Evento com Música',
        preco: 150,
        tier: 'nenhum'
    }
];

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatBRL(num) {
    return 'R$ ' + Number(num || 0).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getDataHojeBRISO() {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date());
    const map = {};
    parts.forEach(p => { map[p.type] = p.value; });
    return `${map.year}-${map.month}-${map.day}`;
}

function normalizarWhatsAppBR(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
        digits = digits.slice(2);
    }
    if (digits.length !== 10 && digits.length !== 11) {
        return { valid: false, reason: 'Informe um DDD + número válido (10 ou 11 dígitos).' };
    }

    const ddd = parseInt(digits.slice(0, 2), 10);
    const assinante = digits.slice(2);
    if (ddd < 11 || ddd > 99) {
        return { valid: false, reason: 'DDD inválido.' };
    }
    if (/^(\d)\1+$/.test(digits) || /^(\d)\1+$/.test(assinante)) {
        return { valid: false, reason: 'Número de WhatsApp inválido.' };
    }
    if (['123456789', '987654321', '12345678', '87654321'].includes(assinante) || assinante === '912345678') {
        return { valid: false, reason: 'Informe um número real para contato.' };
    }
    if (digits.length === 11 && assinante[0] !== '9') {
        return { valid: false, reason: 'Celular com 11 dígitos deve iniciar com 9 após o DDD.' };
    }

    const formatted = digits.length === 11
        ? `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
        : `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;

    return {
        valid: true,
        localDigits: digits,
        waDigits: '55' + digits,
        formatted
    };
}

function parseRequestBody(req) {
    if (!req.body) return {};
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch (e) {
            return {};
        }
    }
    if (Buffer.isBuffer(req.body)) {
        try {
            return JSON.parse(req.body.toString('utf8'));
        } catch (e) {
            return {};
        }
    }
    return req.body;
}

function calcularPrazoEstimado(solucaoKey, plusIdentificados) {
    if (solucaoKey === 'outro') {
        return 'A definir após alinhamento de briefing';
    }

    let levesEscopo = 0;
    let temMedio = false;
    let temIA = false;

    plusIdentificados.forEach(item => {
        if (item.tier === 'avancado') temIA = true;
        else if (item.tier === 'medio') temMedio = true;
        else if (item.tier === 'leve') levesEscopo++;
    });

    if (solucaoKey === 'institucional') {
        if (temIA) return '7 a 9 dias úteis';
        if (temMedio || levesEscopo >= 3) return '6 a 8 dias úteis';
        return '5 a 7 dias úteis';
    }

    if (temIA) return '4 a 6 dias úteis';
    if (temMedio) return '3 a 5 dias úteis';
    if (levesEscopo >= 2) return '3 a 4 dias úteis';
    if (levesEscopo === 1) return '2 a 3 dias úteis';
    return '48 horas úteis';
}

function calcularEstimativaInterna({ solucaoKey, modeloReferencia, adicionais, plus }) {
    const refLower = String(modeloReferencia || '').toLowerCase();
    const listaAdicionais = Array.isArray(adicionais) ? adicionais.map(String) : [];
    const listaPlus = Array.isArray(plus) ? plus.map(String) : [];

    let solucaoNome = 'Projeto Web Sob Medida';
    let baseSugerida = null;
    let baseFaixa = 'Sob consulta';
    const notasContexto = [];

    if (solucaoKey === 'institucional') {
        solucaoNome = 'Site Institucional Multipáginas';
        baseSugerida = 1100;
        baseFaixa = 'R$ 950 – R$ 1.600';
    } else if (solucaoKey === 'landing') {
        const marcouBio = listaAdicionais.some(a => /bio-site|bento/i.test(a)) || /mariana|bio/i.test(refLower);
        const marcouMultiServico = listaAdicionais.some(a => /multi-servi[cç]os|c[aá]lculo/i.test(a));

        if (marcouBio && !marcouMultiServico) {
            solucaoNome = 'Bio-Site / Landing Modular';
            baseSugerida = 250;
            baseFaixa = 'R$ 220 – R$ 350 (Bio-Site) ou R$ 490 (LP Essencial)';
            notasContexto.push('Referência estilo Bio-Site / Bento (se evoluir para LP completa de vendas, R$ 490 a R$ 650).');
        } else {
            solucaoNome = 'Landing Page & Agendamento';
            baseSugerida = 650;
            baseFaixa = 'R$ 490 (LP Essencial) a R$ 650–850 (LP Completa)';
            if (marcouMultiServico) {
                notasContexto.push('Marcou Combinação Multi-Serviços (estilo Atelier Lumière) — avaliar faixa R$ 650–850+.');
            }
        }
    } else if (solucaoKey === 'catalogo') {
        solucaoNome = 'Catálogo / Cardápio Virtual';
        baseSugerida = 750;
        baseFaixa = 'R$ 600 – R$ 950 (até 15 itens)';
    } else if (solucaoKey === 'convite') {
        if (/5 anos|festa|15/i.test(refLower)) {
            solucaoNome = 'Convite Digital (Festa / 15 Anos)';
            baseSugerida = 290;
            baseFaixa = 'R$ 250 – R$ 400';
        } else if (/isabella|casamento/i.test(refLower)) {
            solucaoNome = 'Convite Casamento Completo';
            baseSugerida = 420;
            baseFaixa = 'R$ 350 – R$ 550';
        } else {
            solucaoNome = 'Convite Digital Interativo';
            baseSugerida = 350;
            baseFaixa = 'R$ 290 (Festa) a R$ 420–550 (Casamento)';
        }
    } else {
        solucaoNome = 'Projeto Sob Medida / Outro';
    }

    const plusIdentificados = [];
    const chavesVistas = new Set();
    listaPlus.forEach(txt => {
        const found = PLUS_PRECIFICACAO.find(p =>
            Array.isArray(p.match) ? p.match.some(m => txt.includes(m)) : txt.includes(p.match)
        );
        const chaveUnica = found ? (Array.isArray(found.match) ? found.match[0] : found.match) : '';
        if (found && !chavesVistas.has(chaveUnica)) {
            chavesVistas.add(chaveUnica);
            plusIdentificados.push(found);
            if (found.obsPacote) notasContexto.push(found.obsPacote);
        }
    });

    const totalExtras = plusIdentificados.reduce((acc, item) => acc + item.preco, 0);
    const prazoEstimado = calcularPrazoEstimado(solucaoKey, plusIdentificados);

    if (baseSugerida === null) {
        return {
            solucaoNome,
            baseSugerida: null,
            baseFaixa,
            plusIdentificados,
            totalExtras,
            totalTabela: null,
            faixaPacoteSugerida: 'Sob consulta após alinhamento',
            sinalMetade: null,
            prazoEstimado,
            notasContexto
        };
    }

    const totalTabela = baseSugerida + totalExtras;
    let faixaPacoteSugerida = `${formatBRL(totalTabela)} (referência tabela)`;

    // Quando há 2+ adicionais juntos, sugerir âncora de pacote comercial para não espantar na soma seca
    if (plusIdentificados.length >= 2) {
        const arredondar50 = (n) => Math.round(n / 50) * 50;
        const minimoCombo = Math.max(baseSugerida, arredondar50(totalTabela * 0.85));
        const tetoCombo = arredondar50(totalTabela * 0.95);
        faixaPacoteSugerida = minimoCombo < tetoCombo
            ? `${formatBRL(minimoCombo)} a ${formatBRL(tetoCombo)} (combo c/ ~5–15% margem vs. ${formatBRL(totalTabela)} avulso)`
            : `${formatBRL(minimoCombo)} (combo sugerido vs. ${formatBRL(totalTabela)} avulso)`;
    }

    return {
        solucaoNome,
        baseSugerida,
        baseFaixa,
        plusIdentificados,
        totalExtras,
        totalTabela,
        faixaPacoteSugerida,
        sinalMetade: totalTabela / 2,
        prazoEstimado,
        notasContexto
    };
}

function resolverOrigemCRM(utms) {
    const src = String(utms?.utm_source || '').trim();
    const hasFbclid = Boolean(String(utms?.fbclid || '').trim());
    if (hasFbclid || /^(fb|facebook|ig|instagram|meta|meta_ads|meta-ads)$/i.test(src)) {
        return 'Simulador • Meta Ads';
    }
    if (src) {
        return `Simulador • ${src.slice(0, 32)}`;
    }
    return 'Simulador';
}

function montarObservacoesCRM({
    estimativa,
    modeloReferencia,
    adicionais,
    plus,
    outroTexto,
    utms
}) {
    const linhas = [];

    if (estimativa.totalTabela !== null) {
        linhas.push(
            `💰 Estimativa interna: Base ${formatBRL(estimativa.baseSugerida)} (${estimativa.baseFaixa}) + Extras ${formatBRL(estimativa.totalExtras)} = ${formatBRL(estimativa.totalTabela)} | Sugestão comercial: ${estimativa.faixaPacoteSugerida} | Prazo: ${estimativa.prazoEstimado}`
        );
    } else {
        linhas.push(`💰 Estimativa interna: ${estimativa.baseFaixa} | Prazo: ${estimativa.prazoEstimado}`);
    }

    if (modeloReferencia) {
        linhas.push(`🎯 Modelo de referência: ${modeloReferencia}`);
    }

    if (Array.isArray(adicionais) && adicionais.length > 0) {
        linhas.push(`✅ Recursos base (${adicionais.length}): ${adicionais.join(' · ')}`);
    }

    if (Array.isArray(plus) && plus.length > 0) {
        linhas.push(`➕ Adicionais Plus: ${plus.join(' · ')}`);
    }

    if (outroTexto) {
        linhas.push(`📝 Detalhes / Mensagem do lead: "${outroTexto}"`);
    }

    if (estimativa.notasContexto.length > 0) {
        linhas.push(`💡 Obs. precificação: ${estimativa.notasContexto.join(' ')}`);
    }

    const utmParts = [];
    if (utms?.utm_source) utmParts.push(`source=${utms.utm_source}`);
    if (utms?.utm_medium) utmParts.push(`medium=${utms.utm_medium}`);
    if (utms?.utm_campaign) utmParts.push(`campaign=${utms.utm_campaign}`);
    if (utms?.utm_content) utmParts.push(`content=${utms.utm_content}`);
    if (utms?.fbclid) utmParts.push(`fbclid=sim`);
    if (utmParts.length > 0) {
        linhas.push(`📣 Tráfego: ${utmParts.join(' | ')}`);
    }

    return linhas.join('\n').slice(0, 3800);
}

function montarHtmlEmail({
    nome,
    whatsappInfo,
    origemCRM,
    estimativa,
    modeloReferencia,
    adicionais,
    plus,
    outroTexto,
    utms
}) {
    const primeiroNome = nome.split(/\s+/)[0] || nome;
    const msgAbordagem = encodeURIComponent(
        `Olá, ${primeiroNome}! Tudo bem? Aqui é o Wallace, da Oppikofer • Studio Web. Acabei de receber sua simulação de ${estimativa.solucaoNome} aqui — posso tirar alguma dúvida ou preparar uma ideia inicial para você?`
    );
    const waCtaUrl = `https://wa.me/${whatsappInfo.waDigits}?text=${msgAbordagem}`;

    const extrasHtml = estimativa.plusIdentificados.length > 0
        ? estimativa.plusIdentificados
            .map(p => `<li><strong>${escapeHtml(p.nome)}</strong> — + ${formatBRL(p.preco)}</li>`)
            .join('')
        : '<li style="color:#64748b;">Nenhum adicional Plus selecionado</li>';

    const baseListHtml = Array.isArray(adicionais) && adicionais.length > 0
        ? adicionais.map(a => `<span style="display:inline-block;margin:2px 4px 2px 0;padding:3px 8px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;font-size:12px;color:#334155;">${escapeHtml(a)}</span>`).join('')
        : '<span style="color:#64748b;font-size:13px;">Escopo personalizado</span>';

    const utmLinhas = [
        utms?.utm_source ? `Source: <strong>${escapeHtml(utms.utm_source)}</strong>` : '',
        utms?.utm_medium ? `Medium: <strong>${escapeHtml(utms.utm_medium)}</strong>` : '',
        utms?.utm_campaign ? `Campaign: <strong>${escapeHtml(utms.utm_campaign)}</strong>` : '',
        utms?.utm_content ? `Content: <strong>${escapeHtml(utms.utm_content)}</strong>` : '',
        utms?.fbclid ? 'fbclid: <strong>Presente (Meta Ads)</strong>' : ''
    ].filter(Boolean);

    const blocoValorHtml = estimativa.totalTabela !== null
        ? `
            <p style="margin:0 0 6px;font-size:14px;color:#0f172a;">
                <strong>Base (${escapeHtml(estimativa.solucaoNome)}):</strong> ${formatBRL(estimativa.baseSugerida)}
                <span style="color:#64748b;font-size:12px;">(${escapeHtml(estimativa.baseFaixa)})</span>
            </p>
            <p style="margin:0 0 6px;font-size:14px;color:#0f172a;">
                <strong>Extras selecionados:</strong> ${formatBRL(estimativa.totalExtras)}
            </p>
            <p style="margin:0 0 6px;font-size:16px;color:#0369a1;">
                <strong>Total Tabela:</strong> ${formatBRL(estimativa.totalTabela)}
                <span style="font-size:12px;color:#475569;">(ou 50/50 de ${formatBRL(estimativa.sinalMetade)})</span>
            </p>
            <p style="margin:0 0 6px;font-size:13px;color:#047857;">
                <strong>Sugestão comercial:</strong> ${escapeHtml(estimativa.faixaPacoteSugerida)}
            </p>
            <p style="margin:0;font-size:13px;color:#334155;">
                <strong>Prazo estimado:</strong> ${escapeHtml(estimativa.prazoEstimado)}
            </p>
        `
        : `
            <p style="margin:0 0 6px;font-size:14px;color:#0f172a;"><strong>Investimento:</strong> Sob consulta (alinhamento de briefing)</p>
            <p style="margin:0;font-size:13px;color:#334155;"><strong>Prazo estimado:</strong> ${escapeHtml(estimativa.prazoEstimado)}</p>
        `;

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(15,23,42,0.06);">
    <div style="background:#0a0f1c;padding:22px 24px;color:#ffffff;">
      <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#38bdf8;font-weight:700;">Oppikofer • Studio Web</div>
      <h1 style="margin:6px 0 4px;font-size:20px;font-weight:600;">Novo Lead pelo Simulador</h1>
      <p style="margin:0;font-size:13px;color:#94a3b8;">Salvo automaticamente no CRM como <strong>Lead</strong> · Origem: ${escapeHtml(origemCRM)}</p>
    </div>

    <div style="padding:24px;">
      <div style="background:#f1f5f9;border-radius:12px;padding:16px;margin-bottom:20px;">
        <p style="margin:0 0 6px;font-size:14px;"><strong>Nome / Empresa:</strong> ${escapeHtml(nome)}</p>
        <p style="margin:0 0 6px;font-size:14px;"><strong>WhatsApp:</strong> ${escapeHtml(whatsappInfo.formatted)}</p>
        ${modeloReferencia ? `<p style="margin:0 0 6px;font-size:14px;"><strong>Modelo de referência:</strong> ${escapeHtml(modeloReferencia)}</p>` : ''}
        <p style="margin:0;font-size:14px;"><strong>Solução principal:</strong> ${escapeHtml(estimativa.solucaoNome)}</p>
        <div style="margin-top:14px;">
          <a href="${waCtaUrl}" style="display:inline-block;background:#10b981;color:#052e16;text-decoration:none;font-weight:700;font-size:13px;padding:11px 18px;border-radius:999px;">
            Chamar ${escapeHtml(primeiroNome)} no WhatsApp →
          </a>
        </div>
      </div>

      <div style="border:1px solid #bae6fd;background:#f0f9ff;border-radius:12px;padding:16px;margin-bottom:20px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#0369a1;font-weight:700;margin-bottom:8px;">
          Estimativa Interna (Invisível ao Cliente)
        </div>
        ${blocoValorHtml}
        ${estimativa.notasContexto.length > 0 ? `<p style="margin:8px 0 0;font-size:12px;color:#475569;"><em>${escapeHtml(estimativa.notasContexto.join(' '))}</em></p>` : ''}
      </div>

      <h3 style="margin:0 0 8px;font-size:14px;color:#0f172a;">Adicionais Plus Selecionados</h3>
      <ul style="margin:0 0 18px;padding-left:18px;font-size:13px;line-height:1.6;">
        ${extrasHtml}
      </ul>

      <h3 style="margin:0 0 8px;font-size:14px;color:#0f172a;">Recursos Base Marcados</h3>
      <div style="margin-bottom:18px;">${baseListHtml}</div>

      ${outroTexto ? `
        <h3 style="margin:0 0 6px;font-size:14px;color:#0f172a;">Mensagem Livre ("Outro")</h3>
        <p style="margin:0 0 18px;padding:12px;background:#f8fafc;border-left:3px solid #38bdf8;font-size:13px;color:#334155;">${escapeHtml(outroTexto)}</p>
      ` : ''}

      ${utmLinhas.length > 0 ? `
        <div style="border-top:1px solid #e2e8f0;padding-top:12px;font-size:12px;color:#64748b;">
          <strong>Rastreamento de Campanha:</strong> ${utmLinhas.join(' · ')}
        </div>
      ` : ''}
    </div>
  </div>
</body>
</html>`.trim();
}

async function gravarLeadSupabase(supabaseUrl, serviceKey, row) {
    const base = String(supabaseUrl || '').replace(/\/+$/, '');
    const res = await fetch(`${base}/rest/v1/crm_clientes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'apikey': serviceKey,
            'Authorization': `Bearer ${serviceKey}`,
            'Prefer': 'return=representation'
        },
        body: JSON.stringify(row),
        signal: AbortSignal.timeout(6500)
    });

    if (!res.ok) {
        const errText = await res.text().catch(() => '');
        throw new Error(`Supabase HTTP ${res.status}: ${errText.slice(0, 250)}`);
    }
    return res.json().catch(() => null);
}

async function enviarEmailResend(resendKey, toEmail, subject, html) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendKey}`
        },
        body: JSON.stringify({
            from: 'Oppikofer Studio Web <onboarding@resend.dev>',
            to: [toEmail],
            subject,
            html
        }),
        signal: AbortSignal.timeout(6500)
    });

    if (!res.ok) {
        const errText = await res.text().catch(() => '');
        throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 250)}`);
    }
    return res.json().catch(() => null);
}

async function handler(req, res) {
    const origin = req.headers?.origin || '';
    if (ORIGINS_PERMITIDAS.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    } else {
        res.setHeader('Access-Control-Allow-Origin', 'https://oppikoferstudioweb.com.br');
    }
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Método não permitido. Utilize POST.' });
        return;
    }

    const body = parseRequestBody(req);

    // Honeypot anti-spam: bots preenchem campo oculto `website`
    if (body.website && String(body.website).trim() !== '') {
        res.status(200).json({ ok: true, ignored: true });
        return;
    }

    const nome = String(body.nome || '').trim().slice(0, 120);
    if (nome.length < 2) {
        res.status(400).json({ error: 'Informe seu nome ou empresa.' });
        return;
    }

    const whatsappInfo = normalizarWhatsAppBR(body.whatsapp);
    if (!whatsappInfo.valid) {
        res.status(400).json({ error: whatsappInfo.reason });
        return;
    }

    const solucaoKey = String(body.solucaoKey || 'outro').trim().toLowerCase();
    const modeloReferencia = String(body.modeloReferencia || '').trim().slice(0, 80);
    const adicionais = Array.isArray(body.adicionais) ? body.adicionais.slice(0, 15).map(s => String(s).trim()).filter(Boolean) : [];
    const plus = Array.isArray(body.plus) ? body.plus.slice(0, 15).map(s => String(s).trim()).filter(Boolean) : [];
    const outroTexto = String(body.outroTexto || '').trim().slice(0, 800);
    const utms = (body.utms && typeof body.utms === 'object') ? body.utms : {};

    const estimativa = calcularEstimativaInterna({
        solucaoKey,
        modeloReferencia,
        adicionais,
        plus
    });

    const origemCRM = resolverOrigemCRM(utms);
    const observacoes = montarObservacoesCRM({
        estimativa,
        modeloReferencia,
        adicionais,
        plus,
        outroTexto,
        utms
    });

    const supabaseUrl = String(process.env.SUPABASE_URL || '').trim();
    const supabaseKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    const crmUserId = String(process.env.CRM_USER_ID || '').trim();
    const resendKey = String(process.env.RESEND_API_KEY || '').trim();
    const notifyEmail = String(process.env.LEAD_NOTIFY_EMAIL || '').trim();

    const tasks = [];

    if (supabaseUrl && supabaseKey && crmUserId) {
        const crmRow = {
            user_id: crmUserId,
            nome,
            empresa: null,
            whatsapp: whatsappInfo.formatted,
            origem: origemCRM,
            solucao: estimativa.solucaoNome,
            status: 'Lead',
            valor_fechado: 0,
            forma_pagamento: '50/50',
            data_proposta: getDataHojeBRISO(),
            data_entrega: null,
            link_proposta: null,
            motivo_perda: null,
            observacoes,
            updated_at: new Date().toISOString()
        };
        tasks.push(
            gravarLeadSupabase(supabaseUrl, supabaseKey, crmRow)
                .then(() => ({ target: 'crm', ok: true }))
                .catch(err => ({ target: 'crm', ok: false, error: err.message }))
        );
    } else {
        tasks.push(Promise.resolve({ target: 'crm', ok: false, error: 'Variáveis do Supabase ausentes.' }));
    }

    if (resendKey && notifyEmail) {
        const subject = `Novo Lead (Simulador): ${nome} — ${estimativa.solucaoNome}`;
        const html = montarHtmlEmail({
            nome,
            whatsappInfo,
            origemCRM,
            estimativa,
            modeloReferencia,
            adicionais,
            plus,
            outroTexto,
            utms
        });
        tasks.push(
            enviarEmailResend(resendKey, notifyEmail, subject, html)
                .then(() => ({ target: 'email', ok: true }))
                .catch(err => ({ target: 'email', ok: false, error: err.message }))
        );
    } else {
        tasks.push(Promise.resolve({ target: 'email', ok: false, error: 'Variáveis do Resend ausentes.' }));
    }

    const results = await Promise.all(tasks);
    const crmRes = results.find(r => r.target === 'crm') || { ok: false };
    const emailRes = results.find(r => r.target === 'email') || { ok: false };

    if (!crmRes.ok) console.error('[/api/lead] Falha CRM:', crmRes.error);
    if (!emailRes.ok) console.error('[/api/lead] Falha E-mail:', emailRes.error);

    if (!crmRes.ok && !emailRes.ok) {
        res.status(502).json({
            ok: false,
            error: 'Não foi possível registrar o lead no momento.'
        });
        return;
    }

    res.status(200).json({
        ok: true,
        crmSaved: crmRes.ok,
        emailSent: emailRes.ok
    });
}

module.exports = handler;
module.exports._internals = {
    normalizarWhatsAppBR,
    calcularEstimativaInterna,
    resolverOrigemCRM,
    montarObservacoesCRM,
    montarHtmlEmail
};
