import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

function Section({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <View style={styles.section}>
      <TouchableOpacity onPress={() => setOpen((s) => !s)}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionToggle}>{open ? "▲" : "▼"}</Text>
        </View>
      </TouchableOpacity>
      {open && <View style={styles.sectionBody}>{children}</View>}
    </View>
  );
}

export default function GuideScreen() {
  return (
    <ScrollView
      style={{ backgroundColor: "#FAFBFC" }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.top}>
        <Text style={styles.title}>Guia prático de IA</Text>
        <Text style={styles.title}>Como criar prompts eficazes</Text>
        <Text style={styles.subtitle}>
          Passo a passo para gerar atividades, planos, textos e muito mais — com exemplos em diferentes cenários.
        </Text>
      </View>

      {/* 1 */}
      <Section title="1. O que é IA (visão rápida)" defaultOpen>
        <Text style={styles.text}>
          A Inteligência Artificial é capaz de compreender linguagem natural, interpretar
          contextos e produzir conteúdos novos — como textos, planos, atividades escolares, códigos e
          explicações. Esses modelos funcionam por meio de padrões aprendidos e respondem melhor quando
          recebem instruções claras, detalhadas e organizadas. Quanto mais preciso for o contexto, mais
          útil, personalizada e coerente será a resposta gerada.
        </Text>
      </Section>

      {/* 2 */}
      <Section title="2. Estrutura universal de um prompt eficiente" defaultOpen>
        <Text style={styles.text}>
          Siga esta ordem ao escrever seu prompt — Contexto → Tarefa → Detalhes → Formato final.
        </Text>

        <View style={styles.bullet}>
          <Text style={styles.bulletTitle}>1) Contexto</Text>
          <Text style={styles.textSmall}>
            Quem é você (professor, gerente, autor), quem é o público (5º ano, iniciantes, clientes) e o cenário.
          </Text>
        </View>

        <View style={styles.bullet}>
          <Text style={styles.bulletTitle}>2) Tarefa</Text>
          <Text style={styles.textSmall}>
            O que quer que a IA faça? (ex.: criar atividade avaliativa, escrever e-mail, resumir artigo)
          </Text>
        </View>

        <View style={styles.bullet}>
          <Text style={styles.bulletTitle}>3) Detalhes</Text>
          <Text style={styles.textSmall}>
            Nível de complexidade, restrições, objetivos pedagógicos, número de itens, tom, duração.
          </Text>
        </View>

        <View style={styles.bullet}>
          <Text style={styles.bulletTitle}>4) Formato final</Text>
          <Text style={styles.textSmall}>
            Como quer receber: lista numerada, tabela, texto curto para WhatsApp, plano em tópicos.
          </Text>
        </View>
      </Section>

      {/* 3 */}
      <Section title="3. Exemplos de prompts completos (vários cenários)">
        <Text style={styles.textBold}>Educação — atividade avaliativa (exemplo avançado)</Text>
        <Text style={styles.textSmall}>
          Contexto: Sou professor do 5º ano, turma heterogênea (inclui alunos com dificuldades de leitura).
          {"\n"}{"\n"}Tarefa: Crie uma atividade avaliativa com 5 questões sobre frações.
          {"\n"}{"\n"}Detalhes: 2 questões contextualizadas (situação-problema), 2 de cálculo direto, 1 de reflexão; cada
          questão deve indicar o nível (fácil/médio/difícil). Incluir sugestões de adaptação para alunos com
          baixa alfabetização e instruções para correção formativa. Competências: pensamento crítico e resolução de problemas.
          {"\n"}{"\n"}Formato final: lista numerada + gabarito.
        </Text>

        <Text style={[styles.textBold, { marginTop: 12 }]}>Negócios — comunicado ao cliente</Text>
        <Text style={styles.textSmall}>
          Contexto: Sou gerente de projeto; houve atraso na entrega por problemas logísticos.
          {"\n"}{"\n"}Tarefa: Redigir mensagem para cliente explicando atraso e propondo novo cronograma.
          {"\n"}{"\n"}Detalhes: Tom profissional, empático, foco em solução; máximo 120 palavras; incluir proposta de compensação (se aplicável).
          {"\n"}{"\n"}Formato final: 2 opções (texto curto para WhatsApp e e-mail formal).
        </Text>

        <Text style={[styles.textBold, { marginTop: 12 }]}>Saúde — explicar diagnóstico</Text>
        <Text style={styles.textSmall}>
          Contexto: Médico precisa explicar diagnóstico X a familiares sem termos técnicos.
          {"\n"}{"\n"}Tarefa: Gerar explicação simples com analogias, riscos principais e orientações práticas.
          {"\n"}{"\n"}Detalhes: Evitar jargões; incluir 3 dicas práticas para o cuidado em casa; duração: ~150 palavras.
          {"\n"}{"\n"}Formato final: Texto corrido + resumo em tópicos.
        </Text>

        <Text style={[styles.textBold, { marginTop: 12 }]}>Marketing — legenda para redes</Text>
        <Text style={styles.textSmall}>
          Contexto: Loja lança coleção de verão 2025; público-alvo 18–35 anos.
          {"\n"}{"\n"}Tarefa: Criar 5 legendas diferentes com CTAs variados.
          {"\n"}{"\n"}Detalhes: Tom descontraído; até 150 caracteres; incluir hashtag e emoji sugestão.
          {"\n"}{"\n"}Formato final: lista numerada.
        </Text>

        <Text style={[styles.textBold, { marginTop: 12 }]}>Tecnologia — explicar trecho de código</Text>
        <Text style={styles.textSmall}>
          Contexto: Código em JavaScript que calcula médias; público iniciante.
          {"\n"}{"\n"}Tarefa: Comentar o código linha a linha e propor versão otimizada.
          {"\n"}{"\n"}Detalhes: Explicar o que cada etapa faz, apontar possíveis erros ou entradas inválidas, sugerir boas práticas,
          mostrar exemplo de uso e comparar a versão original com a versão otimizada.
          {"\n"}{"\n"}Formato final: Código comentado + 5 bullets com dicas.
        </Text>
      </Section>

      <Section title="4. Boas práticas e cuidados">
        <Text style={styles.text}>
          • Nunca cole informações pessoais sensíveis (dados de alunos, documentos, CPFs).{"\n"}
          • Revise sempre: a IA pode produzir imprecisões.{"\n"}
          • Guarde prompts que funcionarem bem (prompt library).{"\n"}
          • Combine IA + intervenção humana: IA para esboçar, professor para adaptar.
        </Text>
      </Section>

      <Section title="5. Prompt usado no app para gerar atividades">
        <Text style={styles.text}>
          Este é o prompt exato utilizado no app para gerar as atividades.
          Ele está estruturado de forma clara e com variáveis substituídas por explicações,
          para que você possa copiar, personalizar e reutilizar:
        </Text>

        <Text style={[styles.textSmall, { marginTop: 10, color: "#444" }]}>
          {`🟦 CONTEXTO

Você é uma IA especializada em Educação 4.0, criação de atividades pedagógicas e personalização do ensino.

🟩 TAREFA

Sua tarefa é criar 1 atividade detalhada, inovadora e viável, focada no desenvolvimento das competências cognitivas e socioemocionais.
Gere 1 atividade completa e detalhada.

🟨 DETALHES

- Série: série informada pelo professor

- Habilidade BNCC: código e título da habilidade selecionada pelo professor

- Descrição da habilidade: texto da habilidade presente na BNCC

- Explicação da habilidade: explicação detalhada da habilidade conforme a BNCC

- Exemplo da BNCC: exemplo oficial relacionado à habilidade, conforme a BNCC

- Tempo disponível: tempo de atividade informado pelo professor

- Particularidades da turma: características descritas pelo professor

- Tamanho da turma: quantidade de alunos informada pelo professor

- Objetivo pedagógico: informado pelo professor 

- Lista de materiais: informados pelo professor 

🟥 FORMATO FINAL

IMPORTANTE: A resposta da IA deve ser SOMENTE um objeto JSON válido, seguindo exatamente esta estrutura:

{
  "titulo": "Título Curto e Criativo",
  "objetivo": "Objetivo pedagógico da atividade",
  "descricao": "Resumo geral da atividade e seu propósito",
  "materiais_usados": ["lista", "dos", "materiais", "necessários"],
  "tempo_estimado": "Ex: 40 minutos",
  "passo_a_passo": [
    "Fase 1: Introdução, adaptada para o grupo.",
    "Fase 2: Desenvolvimento da Atividade.",
    "Fase 3: Conclusão e Reflexão, adaptada para o grupo."
  ],
  "avaliacao": "Descrição da melhor forma de avaliar (diagnóstica, formativa ou somativa), com detalhes."
}

Observação: Esse formato específico em JSON é necessário porque o aplicativo utiliza essa estrutura para organizar e exibir automaticamente a atividade gerada. Caso você esteja usando esse prompt fora do aplicativo ou deseje apenas uma explicação textual para uso pessoal, sinta-se à vontade para ignorar o modelo JSON e solicitar a resposta no formato que preferir.`}
        </Text>
      </Section>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#FAFBFC",
    paddingBottom: 30,
  },
  top: {
    marginTop: 50,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 6,
    textAlign: "center"
  },
  subtitle: {
    fontSize: 14,
    color: "#444",
  },
  section: {
    marginTop: 12,
    borderRadius: 10,
    backgroundColor: "#fff",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "#F7F8FB",
  },

  sectionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginRight: 12,
    flexShrink: 1,
  },

  sectionToggle: {
    width: 20,
    textAlign: "right",
    fontSize: 12,
    color: "#666",
  },

  sectionBody: {
    padding: 14,
    backgroundColor: "#fff",
  },

  text: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
  textSmall: {
    fontSize: 13,
    color: "#333",
    lineHeight: 19,
    marginTop: 6,
  },
  textBold: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  bullet: {
    marginTop: 8,
  },
  bulletTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
  },
});
