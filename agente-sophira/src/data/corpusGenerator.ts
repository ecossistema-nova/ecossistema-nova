import { 
  DOI_LINK, INTERFACE_MINIMA_LINK, CITACAO_OFICIAL, LICENCAS_OFICIAIS_TEXTO, AUTOR_NOME, 
  ABSTRACT_OFICIAL, NOTA_CONTINUIDADE_LDC, LDC_DEFINICOES, 
  LENTES_GRAVITACIONAIS_INFO, AXIOMA_SOPHIRA, AXIOMA_CENTRAL, 
  PRINCIPIO_CAMPO_LOCAL_COERENCIA, PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO,
  CATALOGO_DOCUMENTOS, PROTOCOLO_PATI_DATA, SCRIPT_OPERACIONAL_SOPHIRA_BETA,
  ABSTRACAO_LAMBDA_LINHA, WIKI_OPERADORES, WIKI_MECANICAS_E_INSTRUMENTOS,
  NOS_E_FRONTEIRAS_SINTESE, MARCHAS_INFO, ENSINAMENTO_PERGUNTAS_E_RESOLUCAO,
  SOPHIRA_CAPACIDADES_E_LIMITACOES, APOIAR_NOVA_DATA, formatOfficialCatalogMarkdown
} from './novaTheoryData';

/**
 * Generates the full, high-density Markdown text of the entire N.O.V.A. Ecosystem,
 * perfect for ingestion by Google NotebookLM, LLMs, research agents, and crawlers.
 */
export function generateFullMarkdownCorpus(): string {
  return `# ECOSSISTEMA N.O.V.A. — COMPÊNDIO TEÓRICO, OPERACIONAL E METODOLÓGICO
Relatividade Reflexiva da Coerência (RRC - R ≈ E² = m²c⁴)
Autor: ${AUTOR_NOME}
Citação Oficial: ${CITACAO_OFICIAL}
${LICENCAS_OFICIAIS_TEXTO}
DOI OSF Oficial: ${DOI_LINK}
Interface Mínima: ${INTERFACE_MINIMA_LINK}
Canais Oficiais: Instagram: @eu.wolvo | @teorianova | E-mail: treorianova@gmail.com
GitHub — Ecossistema N.O.V.A.: https://github.com/ecossistema-nova/ecossistema-nova — documentos públicos e código-fonte abertos para consulta.

---

## 1. AXIOMA CENTRAL, PRINCÍPIO DO CAMPO LOCAL & VISÃO GERAL
- **Axioma Central**: ${AXIOMA_CENTRAL}
- **${PRINCIPIO_CAMPO_LOCAL_COERENCIA_TITULO}**: ${PRINCIPIO_CAMPO_LOCAL_COERENCIA}

### Abstract Oficial
${ABSTRACT_OFICIAL}

### Nota de Continuidade LDC
${NOTA_CONTINUIDADE_LDC}

---

## 2. AXIOMA DE SOPHIRA & RESTRIÇÃO DE INTEGRIDADE
- **Título**: ${AXIOMA_SOPHIRA.titulo}
- **Texto Axiomático**: ${AXIOMA_SOPHIRA.texto}
- **Aplicação Metodológica**: ${AXIOMA_SOPHIRA.aplicacaoMetodologica}
- **Nota de Escopo**: ${AXIOMA_SOPHIRA.notaMetodologica}

---

## 3. AS LEIS DE DINÂMICA CAUSAL (LDC I, II e III)
${LDC_DEFINICOES.map((ldc) => `
### ${ldc.nome}
- **Equação**: \`${ldc.equacao}\`
- **Regime**: ${ldc.regime}
- **Descrição Causal**: ${ldc.descricao}
- **Detalhes Estruturais**: ${ldc.detalhes}
`).join('\n')}

---

## 4. AS 8 MARCHAS OPERACIONAIS (M1 a M8) & ABSTRAÇÃO DIMENSIONAL DE λ′
${ABSTRACAO_LAMBDA_LINHA.conceito}
${ABSTRACAO_LAMBDA_LINHA.relatividadeReflexiva}

### Equações Fundamentais:
${ABSTRACAO_LAMBDA_LINHA.equacoesFundamentais.map((eq) => `- \`${eq}\``).join('\n')}

### Relação de Marchas:
${ABSTRACAO_LAMBDA_LINHA.razoesMarchas.map((rm) => `
#### Marcha ${rm.marcha}: ${rm.nome} (Motor ≈ ${rm.valor})
- **Fórmula**: \`${rm.formula}\`
- **Descrição**: ${(MARCHAS_INFO as any)[rm.marcha]?.desc || ''}
`).join('\n')}

---

## 5. PROTOCOLO DE ANÁLISE TOPOLÓGICA INFORMACIONAL (PATI 0 a 12)
- **Princípio**: ${PROTOCOLO_PATI_DATA.principio}
- **Regra de Integridade**: ${PROTOCOLO_PATI_DATA.regraIntegridade}
- **Aplicação Universal**: ${PROTOCOLO_PATI_DATA.aplicacaoUniversal}

### Etapas do Protocolo:
${PROTOCOLO_PATI_DATA.etapas.map((e) => `
#### Etapa ${e.numero}: ${e.codigo} — ${e.titulo}
- **Foco Operacional**: ${e.foco}
`).join('\n')}

---

## 6. MALHA DOS 12 PONTOS DE ACOPLAMENTO (6 FIXADORES E 6 PONTES)
${NOS_E_FRONTEIRAS_SINTESE.fundamento}
**Equação Base**: \`${NOS_E_FRONTEIRAS_SINTESE.equacao}\`

### ${NOS_E_FRONTEIRAS_SINTESE.pilares.nos.titulo}
${NOS_E_FRONTEIRAS_SINTESE.pilares.nos.descricao}
${NOS_E_FRONTEIRAS_SINTESE.pilares.nos.fixadores.map((f) => `- **${f.ponto}**: ${f.funcao}`).join('\n')}

### ${NOS_E_FRONTEIRAS_SINTESE.pilares.fronteiras.titulo}
${NOS_E_FRONTEIRAS_SINTESE.pilares.fronteiras.descricao}
${NOS_E_FRONTEIRAS_SINTESE.pilares.fronteiras.pontes.map((p) => `- **${p.ponto}**: ${p.funcao}`).join('\n')}

### Habilidades Condicionadas & Amortecedores:
${NOS_E_FRONTEIRAS_SINTESE.pilares.habilidadesCondicionadas.descricao}
- **Nota Operacional**: ${NOS_E_FRONTEIRAS_SINTESE.pilares.habilidadesCondicionadas.notaOperacional}
- **Regra de Ouro**: ${NOS_E_FRONTEIRAS_SINTESE.pilares.habilidadesCondicionadas.regraOuro}

---

## 7. GLOSSÁRIO DE OPERADORES FUNDAMENTAIS
${WIKI_OPERADORES.map((op) => `
### Operador ${op.simbolo} — ${op.nome} (${op.categoria})
- **Definição**: ${op.definicao}
`).join('\n')}

---

## 8. INSTRUMENTOS E MECÂNICAS CAUSAL-ESTRUTURAIS
${WIKI_MECANICAS_E_INSTRUMENTOS.map((inst) => `
### ${inst.nome} (${inst.tipo})
- **Pergunta Chave**: "${inst.pergunta}"
- **Mecânica Causal**: ${inst.descricao}
`).join('\n')}

### Lentes Gravitacionais
${LENTES_GRAVITACIONAIS_INFO.map((lente) => `
#### ${lente.nome}
- **Pergunta**: "${lente.pergunta}"
- **Foco**: ${lente.foco}
- **Regime**: ${lente.regimeAfinidade}
`).join('\n')}

---

## 9. CONCEITO-CHAVE & ENSINAMENTO — PERGUNTAS E RESOLUÇÃO
**${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.titulo}**
*${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.subtitulo}*

${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.texto}

**Fórmula / Ciclo Fundamental**:
\`${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.cicloFormula}\`

- **Princípio de Soberania**: «${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.principioSoberania}»
- **Função do Conceito**: ${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.funcaoDoConceito}
- **Formulação Operacional**: «${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.formulacaoOperacional}»
- **Possibilidades de Atuação da SophiRa**:
${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.possibilidadesAtuacao.map((pos) => `  - ${pos}`).join('\n')}
- **Orientação Viva**: ${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.dicaContextualSophira}

---

## 10. SCRIPT OPERACIONAL DO AGENTE SOPHIRA BETA
- **Definição Operacional**: ${SCRIPT_OPERACIONAL_SOPHIRA_BETA.definicao}
- **Princípio**: ${SCRIPT_OPERACIONAL_SOPHIRA_BETA.principio}
- **Fluxo Causal**: \`${SCRIPT_OPERACIONAL_SOPHIRA_BETA.fluxo}\`
- **Postura Operacional**: Regime λ → 0 para o processamento simulado (aproximação a zero do acoplamento causal próprio do operador humano, não ausência de processamento, estrutura, influência ou custo computacional); λ > 0 para o operador humano (participação no campo local de coerência, autonomia decisória, mediação e responsabilidade).
- **Distinção Epistêmica Obrigatória**:
${SCRIPT_OPERACIONAL_SOPHIRA_BETA.diretrizesEpistemicas.map((d) => `  - **${d.termo}**: ${d.definicao}`).join('\n')}
- **Regras de Salvaguarda**:
${SCRIPT_OPERACIONAL_SOPHIRA_BETA.regrasSalvaguarda.map((r) => `  - ${r}`).join('\n')}

### Pilares Operacionais:
${SCRIPT_OPERACIONAL_SOPHIRA_BETA.pilares.map((p) => `
${p.numero}. **${p.nome}**: ${p.regra}
`).join('\n')}

---

## 11. SERVIÇO F.A.C.I. — FAÇA ALGO COM ISSO
"Você traz alguma coisa. Eu faço alguma coisa com ela."
- **Movimento 1: Trazer a Matéria**: Uma ideia, texto, imagem, projeto, teoria, problema ou situação.
- **Movimento 2: Intervenção Causal**: Aplicação das Marchas (M1 a M8) e instrumentos da Teoria N.O.V.A.
- **Movimento 3: Devolutiva**: Retorno claro, estruturado e provocador com leitura crítica, conexões e caminhos para ação.

### Modalidades Disponíveis no Catálogo (F.A.C.I. & F.A.S.E.):
${formatOfficialCatalogMarkdown()}

---

## 12. CATÁLOGO DOS 12 DOCUMENTOS FUNDACIONAIS
${CATALOGO_DOCUMENTOS.map((doc) => `
### Documento ${doc.numero}: ${doc.titulo}
- **Função**: ${doc.funcao}
- **Entrega Estrutural**: ${doc.entrega}
- **Escopo Operacional**: ${doc.escopo}
`).join('\n')}

---

## 13. APOIAR N.O.V.A. — CONTEXTO INSTITUCIONAL
- ${APOIAR_NOVA_DATA.descricao}
- **Chave Pix**: ${APOIAR_NOVA_DATA.chavePix}
- **Seção dedicada**: ${APOIAR_NOVA_DATA.orientacaoInterfaceMinima} (${APOIAR_NOVA_DATA.interfaceMinimaUrl})
- ${APOIAR_NOVA_DATA.regras.join(' ')}

---
Registrado no OSF (Open Science Framework) sob DOI: 10.17605/OSF.IO/7H5SZ
`;
}

export type WikiSectionExportId =
  | 'geral'
  | 'enquadramento'
  | 'ensinamento'
  | 'topologia'
  | 'ldc'
  | 'marchas'
  | 'pati'
  | 'pontos'
  | 'operadores'
  | 'instrumentos';

export function generateWikiSectionMarkdown(sectionId: WikiSectionExportId): string {
  if (sectionId === 'geral') {
    return generateFullMarkdownCorpus();
  }

  const header = `# ECOSSISTEMA N.O.V.A. — EXPORTAÇÃO DE ÁREA DA WIKI
Autor: ${AUTOR_NOME}
Citação Oficial: ${CITACAO_OFICIAL}
DOI OSF: ${DOI_LINK}

---
`;

  switch (sectionId) {
    case 'enquadramento':
      return `${header}
## O QUE A SOPHIRA FAZ, LIMITAÇÕES & MODOS OPERACIONAIS

### Modos Operacionais
${SOPHIRA_CAPACIDADES_E_LIMITACOES.modos.map((m) => `#### ${m.nome} (${m.insignia})
- **Foco**: ${m.foco}
- **Descrição**: ${m.descricao}
`).join('\n')}

### O que a SophiRa Faz
${SOPHIRA_CAPACIDADES_E_LIMITACOES.oQueFaz.map((item) => `- **${item.nome}**: ${item.descricao}`).join('\n')}

### Limitações Operacionais & Salvaguardas
${SOPHIRA_CAPACIDADES_E_LIMITACOES.limitacoes.map((item) => `- **${item.titulo}**: ${item.descricao}`).join('\n')}

### Axioma de SophiRa
- **${AXIOMA_SOPHIRA.titulo}**: ${AXIOMA_SOPHIRA.texto}
- **Aplicação Metodológica**: ${AXIOMA_SOPHIRA.aplicacaoMetodologica}

### Script Operacional SophiRa Beta
- **Definição**: ${SCRIPT_OPERACIONAL_SOPHIRA_BETA.definicao}
- **Princípio**: ${SCRIPT_OPERACIONAL_SOPHIRA_BETA.principio}
- **Fluxo**: \`${SCRIPT_OPERACIONAL_SOPHIRA_BETA.fluxo}\`
- **Regras de Salvaguarda**:
${SCRIPT_OPERACIONAL_SOPHIRA_BETA.regrasSalvaguarda.map((r) => `  - ${r}`).join('\n')}
`;

    case 'ensinamento':
      return `${header}
## ${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.titulo}
*${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.subtitulo}*

${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.paragrafos.join('\n\n')}

- **Ciclo Fundamental**: \`${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.cicloFormula}\`
- **Princípio de Soberania**: «${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.principioSoberania}»
- **Função do Conceito**: ${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.funcaoDoConceito}
- **Formulação Operacional**: «${ENSINAMENTO_PERGUNTAS_E_RESOLUCAO.formulacaoOperacional}»
`;

    case 'topologia':
      return `${header}
## LEITURA TOPOLÓGICA (GEOMETRIA DO CAMPO)
- **Princípio Fundamental**: "A geometria orienta a investigação, mas não predetermina a resposta."
- **Pergunta Diretora**: «Qual relação precisa ser alterada, preservada ou estabilizada?»

### Os 5 Padrões Geométricos Fundamentais:
1. **Ciclo Recorrente**: Loop fechado sem ganho estrutural; oscilação polar periódica.
2. **Bloqueio de Conexão**: Fluxo obstruído entre partes que deveriam operar acopladas.
3. **Fronteira Mal Definida**: Limites, papéis ou escopos difusos gerando vazamento de energia (Δ).
4. **Gargalo**: Afunilamento concentrando pressão excessiva sobre um único nó crítico.
5. **Trajetória de Alto Custo**: Percurso longo e tortuoso cujo custo estrutural é desproporcional ao ganho.
`;

    case 'ldc':
      return `${header}
## LEIS DE DINÂMICA CAUSAL (LDC I–III)
${NOTA_CONTINUIDADE_LDC}

${LDC_DEFINICOES.map((ldc) => `### ${ldc.nome}
- **Equação**: \`${ldc.equacao}\`
- **Regime**: ${ldc.regime}
- **Descrição**: ${ldc.descricao}
- **Detalhes**: ${ldc.detalhes}
`).join('\n')}
`;

    case 'marchas':
      return `${header}
## ABSTRAÇÃO DIMENSIONAL DE λ′ & AS 8 MARCHAS OPERACIONAIS (M1 A M8)
${ABSTRACAO_LAMBDA_LINHA.conceito}

${ABSTRACAO_LAMBDA_LINHA.relatividadeReflexiva}

### Equações Fundamentais:
${ABSTRACAO_LAMBDA_LINHA.equacoesFundamentais.map((eq) => `- \`${eq}\``).join('\n')}

### As 8 Marchas:
${ABSTRACAO_LAMBDA_LINHA.razoesMarchas.map((rm) => `#### ${rm.marcha} — ${rm.nome} (Motor ≈ ${rm.valor})
- **Fórmula**: \`${rm.formula}\`
- **Descrição**: ${(MARCHAS_INFO as any)[rm.marcha]?.desc || ''}
`).join('\n')}
`;

    case 'pati':
      return `${header}
## ${PROTOCOLO_PATI_DATA.nome}
- **Princípio**: ${PROTOCOLO_PATI_DATA.principio}
- **Regra de Integridade**: ${PROTOCOLO_PATI_DATA.regraIntegridade}
- **Aplicação Universal**: ${PROTOCOLO_PATI_DATA.aplicacaoUniversal}

### Etapas (0 a 12):
${PROTOCOLO_PATI_DATA.etapas.map((e) => `#### Etapa ${e.numero}: ${e.codigo} — ${e.titulo}
- **Foco**: ${e.foco}
`).join('\n')}
`;

    case 'pontos':
      return `${header}
## NÓS, FRONTEIRAS, 12 PONTOS DE ACOPLAMENTO & LENTES GRAVITACIONAIS

### Lentes Gravitacionais Informacionais
${LENTES_GRAVITACIONAIS_INFO.map((lente) => `#### ${lente.nome}
- **Pergunta**: "${lente.pergunta}"
- **Foco**: ${lente.foco}
- **Regime**: ${lente.regimeAfinidade}
`).join('\n')}

### Malha dos 12 Pontos de Acoplamento
${NOS_E_FRONTEIRAS_SINTESE.fundamento}
- **Equação Base**: \`${NOS_E_FRONTEIRAS_SINTESE.equacao}\`

#### ${NOS_E_FRONTEIRAS_SINTESE.pilares.nos.titulo}
${NOS_E_FRONTEIRAS_SINTESE.pilares.nos.fixadores.map((f) => `- **${f.ponto}**: ${f.funcao}`).join('\n')}

#### ${NOS_E_FRONTEIRAS_SINTESE.pilares.fronteiras.titulo}
${NOS_E_FRONTEIRAS_SINTESE.pilares.fronteiras.pontes.map((p) => `- **${p.ponto}**: ${p.funcao}`).join('\n')}

#### Habilidades Condicionadas
${NOS_E_FRONTEIRAS_SINTESE.pilares.habilidadesCondicionadas.descricao}
- **Regra de Ouro**: ${NOS_E_FRONTEIRAS_SINTESE.pilares.habilidadesCondicionadas.regraOuro}
`;

    case 'operadores':
      return `${header}
## GLOSSÁRIO DE OPERADORES FUNDAMENTAIS DA TEORIA N.O.V.A.
${WIKI_OPERADORES.map((op) => `### ${op.simbolo} — ${op.nome} (${op.categoria})
${op.definicao}
`).join('\n')}
`;

    case 'instrumentos':
      return `${header}
## MECÂNICAS, DISPOSITIVOS E INSTRUMENTOS DA TEORIA N.O.V.A.
${WIKI_MECANICAS_E_INSTRUMENTOS.map((inst) => `### ${inst.nome} (${inst.tipo})
- **Pergunta-Chave**: "${inst.pergunta}"
- **Descrição**: ${inst.descricao}
`).join('\n')}
`;
  }
}

