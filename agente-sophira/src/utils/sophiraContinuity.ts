import type {
  ChatMessage,
  MarchaType,
  RegimeLDC,
  SophiraContinuityPackage,
  SophiraEphemeralDocSummary,
} from '../types';

export function createInitialSophiraMessages(): ChatMessage[] {
  return [
    {
      id: 'init',
      sender: 'sophira',
      text: `Oi! Eu sou a **Sophira**, a assistente do **N.O.V.A.**

Você pode falar comigo do seu jeito — não precisa conhecer nenhuma teoria nem termo técnico. Te ajudo a colocar as ideias no lugar, pensar em próximos passos com calma ou **conhecer e aprofundar no ecossistema N.O.V.A.** (documentos públicos, termos, conceitos e instrumentos acessíveis).

• **Como podemos conversar:** conte uma situação, mande um arquivo, tire dúvidas sobre o ecossistema e seus documentos públicos, ou pergunte sobre os serviços, valores e prazos.
• **Limites claros:** eu não decido por você, não substituo ajuda humana ou profissional, e o N.O.V.A. **não é ciência comprovada**.
• **Privacidade e sessão:** a conversa fica só nesta aba e some quando você fecha (clique em **Exportar** se quiser salvar). Suas mensagens são processadas pelo Google Gemini para gerar as respostas, então evite enviar dados sensíveis.
• **Para começar:** escolha um dos botões abaixo ou escreva o que trouxe você aqui.

*N.O.V.A. · Agente Assistido / Sophira · Circulação*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      marcha: 'M2',
      regime: 'LDC-II',
      mode: 'standard',
    },
  ];
}

const FRIENDLY_TOOL_LABELS: Record<string, string> = {
  query_atlas: 'Atlas N.O.V.A.',
  get_atlas_index: 'Índice do Atlas N.O.V.A.',
  calculate_nar_cac: 'Calculadora CAC',
  get_marchas_catalog: 'Catálogo das 8 Marchas',
  get_12_points: 'Malha dos 12 Pontos',
  get_pati_protocol: 'Protocolo PATI',
  get_lenses_catalog: 'Catálogo de Lentes e Instrumentos',
  check_ecosystem_doi: 'Verificação do DOI OSF',
  get_faci_catalog: 'Catálogo Oficial de Serviços',
  sophira_chat: 'Motor Reflexivo Sophira',
};

export function formatFriendlyToolLabel(toolName: string): string {
  return FRIENDLY_TOOL_LABELS[toolName] || toolName;
}

export function generateEphemeralSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `sess_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function buildContinuityPackage(params: {
  messages: ChatMessage[];
  mode: 'standard' | 'mpw' | 'pati';
  marcha: MarchaType;
  regime: RegimeLDC;
  docs: SophiraEphemeralDocSummary[];
  overrides?: Partial<
    Pick<
      SophiraContinuityPackage,
      | 'objetivo'
      | 'contexto'
      | 'fontesUtilizadas'
      | 'registrosConfirmados'
      | 'analises'
      | 'decisoes'
      | 'hipoteses'
      | 'limitacoesLacunas'
      | 'pendencias'
      | 'proximosPassos'
      | 'preferencias'
    >
  >;
}): SophiraContinuityPackage {
  const { messages, mode, marcha, regime, docs, overrides = {} } = params;
  const userMsgs = messages.filter((m) => m.sender === 'user');
  const sophiraMsgs = messages.filter((m) => m.sender === 'sophira' && m.id !== 'init' && !m.isError);

  const firstUserText = userMsgs[0]?.text?.trim() || '';
  const lastSophiraText = sophiraMsgs[sophiraMsgs.length - 1]?.text?.trim() || '';

  const consultedTools = Array.from(
    new Set(messages.flatMap((m) => m.consultedTools || []))
  );
  const consultedDocs = Array.from(
    new Set([
      ...docs.map((d) => `${d.fileName} (${d.charCount} chars)`),
      ...messages.flatMap((m) => (m.consultedDocuments || []).map((cd) => cd.fileName)),
    ])
  );

  const defaultFontes = [
    ...consultedDocs.map((d) => `Documento efêmero de sessão: ${d}`),
    ...consultedTools.map((t) => `Recurso consultado: ${formatFriendlyToolLabel(t)}`),
  ];

  const defaultLacunas = docs
    .filter((d) => d.extractStatus === 'partial_or_empty' || Boolean(d.warning))
    .map((d) => `${d.fileName}: ${d.warning || 'extração parcial ou vazia'}`);

  if (messages.some((m) => m.isFallback)) {
    defaultLacunas.push('Parte da sessão utilizou resposta local por indisponibilidade temporária do modelo externo.');
  }

  return {
    schemaVersion: 'sophira-continuity-v1',
    exportedAt: new Date().toISOString(),
    ecossistema: 'N.O.V.A. · Agente Sophira (SophiRa Beta)',
    avisoVolatilidade:
      'Pacote voluntário gerado localmente a partir da aba aberta. A conversa desaparece ao fechar a aba; o texto enviado para obter respostas é processado por um provedor de IA (Google Gemini). Não inclua dados sensíveis que você não enviaria a um serviço de IA.',
    modoAtivo: mode,
    marchaReferencia: marcha,
    regimeReferencia: regime,
    objetivo:
      overrides.objetivo ??
      (firstUserText
        ? firstUserText.slice(0, 240) + (firstUserText.length > 240 ? '...' : '')
        : 'Exploração reflexiva em sessão efêmera'),
    contexto:
      overrides.contexto ??
      (userMsgs.length > 1
        ? userMsgs
            .slice(-3)
            .map((m) => m.text.trim().slice(0, 180))
            .join(' | ')
        : firstUserText || 'Sessão iniciada sem contexto adicional registrado.'),
    fontesUtilizadas: overrides.fontesUtilizadas ?? defaultFontes,
    registrosConfirmados:
      overrides.registrosConfirmados ??
      userMsgs.map((m) => m.text.trim().slice(0, 220)).slice(-5),
    analises:
      overrides.analises ??
      (lastSophiraText
        ? [lastSophiraText.slice(0, 320) + (lastSophiraText.length > 320 ? '...' : '')]
        : []),
    decisoes: overrides.decisoes ?? [],
    hipoteses: overrides.hipoteses ?? [],
    limitacoesLacunas: overrides.limitacoesLacunas ?? defaultLacunas,
    pendencias: overrides.pendencias ?? [],
    proximosPassos: overrides.proximosPassos ?? [],
    preferencias: overrides.preferencias ?? {
      linguagem: 'Português (Brasil)',
      profundidade: mode === 'mpw' ? 'Síntese profunda (MPW)' : mode === 'pati' ? 'Topologia PATI' : 'Proporcional ao pedido',
      observacoes: '',
    },
    documentosAnexadosMeta: docs.map((d) => ({
      fileName: d.fileName,
      charCount: d.charCount,
      chunkCount: d.chunkCount,
      extractStatus: d.extractStatus,
    })),
    historicoConversa: messages
      .filter((m) => m.id !== 'init')
      .map((m) => ({
        sender: m.sender,
        text: m.text,
        timestamp: m.timestamp,
        mode: m.mode,
      })),
  };
}

export function serializeContinuityToMarkdown(pkg: SophiraContinuityPackage): string {
  const listOrNone = (items: string[]) =>
    items.length > 0 ? items.map((i) => `- ${i}`).join('\n') : '- (Nenhum registro)';

  const transcript =
    pkg.historicoConversa.length > 0
      ? pkg.historicoConversa
          .map((h) => `### [${h.timestamp}] ${h.sender === 'user' ? 'Operador' : 'Sophira'}\n${h.text}`)
          .join('\n\n')
      : '(Sem turnos registrados além da abertura)';

  const docMeta =
    pkg.documentosAnexadosMeta.length > 0
      ? pkg.documentosAnexadosMeta
          .map((d) => `- ${d.fileName} (${d.charCount} chars, ${d.chunkCount} blocos, status=${d.extractStatus})`)
          .join('\n')
      : '- (Nenhum documento anexado — reanexe arquivos localmente ao retomar se precisar reler trechos completos)';

  return `# Pacote de Continuidade Voluntária — Agente Sophira (SophiRa Beta)
- **Schema:** ${pkg.schemaVersion}
- **Exportado em:** ${pkg.exportedAt}
- **Modo / Marcha / Regime:** ${pkg.modoAtivo} / ${pkg.marchaReferencia} / ${pkg.regimeReferencia}
- **Aviso:** ${pkg.avisoVolatilidade}

## Objetivo
${pkg.objetivo || '(Não informado)'}

## Contexto
${pkg.contexto || '(Não informado)'}

## Fontes Utilizadas
${listOrNone(pkg.fontesUtilizadas)}

## Registros Confirmados (Dados)
${listOrNone(pkg.registrosConfirmados)}

## Análises
${listOrNone(pkg.analises)}

## Decisões Humanas (λ > 0)
${listOrNone(pkg.decisoes)}

## Hipóteses em Aberto
${listOrNone(pkg.hipoteses)}

## Limitações e Lacunas
${listOrNone(pkg.limitacoesLacunas)}

## Pendências
${listOrNone(pkg.pendencias)}

## Próximos Passos
${listOrNone(pkg.proximosPassos)}

## Preferências
- Linguagem: ${pkg.preferencias.linguagem || 'Português (Brasil)'}
- Profundidade: ${pkg.preferencias.profundidade || 'Proporcional'}
- Observações: ${pkg.preferencias.observacoes || '(Nenhuma)'}

## Metadados de Documentos Anexados na Sessão Anterior
${docMeta}

## Histórico da Conversa
${transcript}
`;
}

function splitSectionBullets(sectionText: string): string[] {
  return sectionText
    .split('\n')
    .map((line) => line.replace(/^\s*[-•*]\s*/, '').trim())
    .filter((line) => line.length > 0 && !/^\(nenhum/i.test(line));
}

export function parseContinuityFileText(rawText: string): SophiraContinuityPackage {
  const trimmed = (rawText || '').trim();
  if (!trimmed) {
    throw new Error('O conteúdo de continuidade está vazio.');
  }

  // 1. Tentar JSON estruturado
  if (trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('JSON de continuidade inválido.');
    }
    const toList = (val: unknown): string[] =>
      Array.isArray(val) ? val.map((x) => String(x || '').trim()).filter(Boolean) : [];
    const rawHist = Array.isArray(parsed.historicoConversa) ? parsed.historicoConversa : [];
    const historicoConversa: SophiraContinuityPackage['historicoConversa'] = rawHist
      .filter((h: any) => h && typeof h.text === 'string' && h.text.trim())
      .slice(-40)
      .map((h: any) => ({
        sender: h.sender === 'user' ? 'user' : 'sophira',
        text: h.text.trim(),
        timestamp: typeof h.timestamp === 'string' ? h.timestamp : 'retomado',
        mode: h.mode === 'mpw' || h.mode === 'pati' ? h.mode : 'standard',
      }));

    return {
      schemaVersion: 'sophira-continuity-v1',
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      ecossistema:
        typeof parsed.ecossistema === 'string' && parsed.ecossistema.trim()
          ? parsed.ecossistema.trim()
          : 'N.O.V.A. · Agente Sophira (SophiRa Beta)',
      avisoVolatilidade:
        typeof parsed.avisoVolatilidade === 'string'
          ? parsed.avisoVolatilidade
          : 'Sessão retomada voluntariamente pelo usuário na aba aberta; mensagens enviadas para resposta são processadas por provedor de IA (Google Gemini).',
      modoAtivo:
        parsed.modoAtivo === 'mpw' || parsed.modoAtivo === 'pati' ? parsed.modoAtivo : 'standard',
      marchaReferencia: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'].includes(parsed.marchaReferencia)
        ? parsed.marchaReferencia
        : 'M2',
      regimeReferencia: ['LDC-I', 'LDC-II', 'LDC-III'].includes(parsed.regimeReferencia)
        ? parsed.regimeReferencia
        : 'LDC-II',
      objetivo: typeof parsed.objetivo === 'string' ? parsed.objetivo : '',
      contexto: typeof parsed.contexto === 'string' ? parsed.contexto : '',
      fontesUtilizadas: toList(parsed.fontesUtilizadas),
      registrosConfirmados: toList(parsed.registrosConfirmados),
      analises: toList(parsed.analises),
      decisoes: toList(parsed.decisoes),
      hipoteses: toList(parsed.hipoteses),
      limitacoesLacunas: toList(parsed.limitacoesLacunas),
      pendencias: toList(parsed.pendencias),
      proximosPassos: toList(parsed.proximosPassos),
      preferencias:
        parsed.preferencias && typeof parsed.preferencias === 'object'
          ? parsed.preferencias
          : { linguagem: 'Português (Brasil)', profundidade: 'Proporcional' },
      documentosAnexadosMeta: Array.isArray(parsed.documentosAnexadosMeta)
        ? parsed.documentosAnexadosMeta
        : [],
      historicoConversa,
    };
  }

  // 2. Tentar Markdown estruturado ou notas livres
  const extractSection = (headingPattern: RegExp): string => {
    const lines = trimmed.split('\n');
    let capturing = false;
    const collected: string[] = [];
    for (const line of lines) {
      if (/^##\s+/.test(line)) {
        if (capturing) break;
        const headingText = line.replace(/^##\s+/, '').trim();
        if (headingPattern.test(headingText)) {
          capturing = true;
        }
        continue;
      }
      if (capturing) collected.push(line);
    }
    return collected.join('\n').trim();
  };

  const objetivoSec = extractSection(/^objetivo/i);
  const contextoSec = extractSection(/^contexto/i);
  const fontesSec = extractSection(/^fontes/i);
  const registrosSec = extractSection(/^registros/i);
  const analisesSec = extractSection(/^an[aá]lises/i);
  const decisoesSec = extractSection(/^decis[oõ]es/i);
  const hipotesesSec = extractSection(/^hip[oó]teses/i);
  const lacunasSec = extractSection(/^limita[cç][oõ]es|lacunas/i);
  const pendenciasSec = extractSection(/^pend[eê]ncias/i);
  const passosSec = extractSection(/^pr[oó]ximos passos/i);
  const histSec = extractSection(/^hist[oó]rico/i);

  const historicoConversa: SophiraContinuityPackage['historicoConversa'] = [];
  if (histSec) {
    const turnBlocks = histSec.split(/^###\s+/m).filter((b) => b.trim());
    for (const block of turnBlocks) {
      const nlIdx = block.indexOf('\n');
      const header = nlIdx >= 0 ? block.slice(0, nlIdx).trim() : '';
      const body = nlIdx >= 0 ? block.slice(nlIdx + 1).trim() : block.trim();
      if (!body || /^\(sem turnos/i.test(body)) continue;
      const isUser = /operador|usu[aá]rio|user/i.test(header);
      const tsMatch = header.match(/\[([^\]]+)\]/);
      historicoConversa.push({
        sender: isUser ? 'user' : 'sophira',
        text: body,
        timestamp: tsMatch ? tsMatch[1] : 'retomado',
      });
    }
  }

  return {
    schemaVersion: 'sophira-continuity-v1',
    exportedAt: new Date().toISOString(),
    ecossistema: 'N.O.V.A. · Agente Sophira (SophiRa Beta)',
    avisoVolatilidade: 'Sessão retomada voluntariamente pelo usuário na aba aberta; mensagens enviadas para resposta são processadas por provedor de IA (Google Gemini).',
    modoAtivo: 'standard',
    marchaReferencia: 'M2',
    regimeReferencia: 'LDC-II',
    objetivo: objetivoSec || (!contextoSec ? trimmed.slice(0, 240) : ''),
    contexto: contextoSec || (trimmed.length > 0 && !objetivoSec ? trimmed.slice(0, 2000) : ''),
    fontesUtilizadas: splitSectionBullets(fontesSec),
    registrosConfirmados: splitSectionBullets(registrosSec),
    analises: splitSectionBullets(analisesSec),
    decisoes: splitSectionBullets(decisoesSec),
    hipoteses: splitSectionBullets(hipotesesSec),
    limitacoesLacunas: splitSectionBullets(lacunasSec),
    pendencias: splitSectionBullets(pendenciasSec),
    proximosPassos: splitSectionBullets(passosSec),
    preferencias: { linguagem: 'Português (Brasil)', profundidade: 'Proporcional' },
    documentosAnexadosMeta: [],
    historicoConversa,
  };
}
