import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform, // 👈 Importado para verificar a plataforma (iOS)
  ActivityIndicator, // 👈 Importado para o indicador de loading
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { SERIES, COMPETENCIAS_BNCC } from "../../data/bncc";
import { useRouter } from 'expo-router';


// Definição da interface (AJUSTADA: Removidas variacoes e adaptacoes)
interface Atividade {
  titulo: string;
  objetivo: string;
  descricao: string;
  materiais_usados: string[];
  tempo_estimado: string;
  passo_a_passo: string[];
  avaliacao: string;
  desafios_previstos: string;
}

// ⚠️ ATENÇÃO: COLOQUE SUA NOVA CHAVE DE API AQUI!
const GEMINI_API_KEY = "AIzaSyBEyynuNSK7Q5koyop7Wcjcn-5PWUBEEjc";
const MODEL_NAME = "gemini-2.5-flash";

export default function Home() {
  const [serie, setSerie] = useState("");
  const [competencia, setCompetencia] = useState("");
  const [particularidades, setParticularidades] = useState("");
  const [tamanhoTurma, setTamanhoTurma] = useState("");
  const [tempoAtividade, setTempoAtividade] = useState("");
  const [objetivoProfessor, setObjetivoProfessor] = useState("");
  const [materiais, setMateriais] = useState<string[]>([]);
  const [materialInput, setMaterialInput] = useState("");
  const [atividades, setAtividades] = useState<Atividade[]>([]);

  // 🚨 NOVO ESTADO: Para controlar o loading
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const competenciasFiltradas = COMPETENCIAS_BNCC.filter((c) => {
    if (!serie) return true;
    return c.serie === serie || c.serie === null;
  });

  useEffect(() => {
    // Limpando este console.log, pois o foco agora é a navegação:
    // console.log("Atividades atualizadas:", atividades); 
  }, [atividades])

  function adicionaMaterial() {
    if (materialInput.trim() === "") return;

    setMateriais((prev) => [...prev, materialInput.trim()]);
    setMaterialInput("");
  }

  function removerMaterial(item: string) {
    setMateriais((prev) => prev.filter((m) => m !== item));
  }

  async function gerarAtividades() {
    console.log("Gerando atividade (via Gemini API)...");

    const competenciaSelecionada = COMPETENCIAS_BNCC.find(
      (c) => c.titulo === competencia
    );

    if (!serie || !competenciaSelecionada) {
      Alert.alert("Ops!", "Selecione série e competência para continuar.");
      return;
    }

    // 🚨 INÍCIO DO LOADING
    setIsLoading(true);

    const prompt = `
Você é uma IA especializada em Educação 4.0, criação de atividades pedagógicas e personalização do ensino. Sua tarefa é criar **1 atividade detalhada, inovadora e viável**, focada no desenvolvimento das competências cognitivas e socioemocionais.

Gere **1 atividade completa e detalhada**.

====================================================================
📘 Contexto da atividade

- Série: ${serie}
- Habilidade BNCC escolhida: ${competenciaSelecionada?.id} - ${competenciaSelecionada?.titulo}
- Descrição da habilidade: "${competenciaSelecionada?.habilidade}"
- Explicação da habilidade: "${competenciaSelecionada?.explicação}"
- Exemplo da BNCC: "${competenciaSelecionada?.exemplo}"
- Tempo disponível: ${tempoAtividade}

====================================================================
👥 DADOS DA TURMA (A atividade deve ser projetada para estas necessidades)

- Particularidades da turma: ${particularidades || "Nenhuma informação adicionada"}
- Tamanho da turma: ${tamanhoTurma || "Não informado"}
====================================================================

🎯 Objetivo do professor: ${objetivoProfessor || "Nenhum objetivo específico informado"}

====================================================================

🧰 Materiais disponíveis (Use apenas o necessário para a melhor ideia): ${materiais.length > 0 ? materiais.join(", ") : "Nenhum material informado"}

====================================================================

IMPORTANTE: SUA RESPOSTA DEVE SER SOMENTE UM OBJETO JSON VÁLIDO, SEM TEXTO OU MARKDOWN (NÃO ENVOLVA COM \`\`\`). A estrutura OBRIGATÓRIA do JSON é o objeto de atividade em si:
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
  "avaliacao": "Ideias de que forma e como o professor pode avaliar (diagnóstica, formativa e somativa), dando detalhes do processo. Porém não é ncessario utilizar todas as formas de avaliação, e sim a(s) mais adequada(s)",
}
`;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_API_KEY}`;

    const requestBody = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: prompt
            }
          ]
        }
      ],

      generationConfig: {
        responseMimeType: "application/json",
      }
    };

    try {
      console.log("Enviando requisição...");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Erro na Requisição HTTP:", response.status, errorText);
        Alert.alert(`Erro HTTP ${response.status}`, `Verifique o console e sua chave/status de faturamento.`);
        setIsLoading(false); // 🚨 FIM DO LOADING em caso de erro
        return;
      }

      const data = await response.json();
      console.log("Resposta da API Gemini:", data);

      if (data.error) {
        console.error("Erro retornado pela API:", data.error.message);
        Alert.alert("Erro na API", data.error.message);
        setIsLoading(false); // 🚨 FIM DO LOADING em caso de erro
        return;
      }

      const generatedText = data.candidates[0]?.content?.parts[0]?.text;

      if (!generatedText) {
        console.log("Não retornou texto válido ou a resposta está vazia.", data);
        Alert.alert("Falha", "A API Gemini não retornou um conteúdo válido.");
        setIsLoading(false); // 🚨 FIM DO LOADING em caso de falha
        return;
      }

      let textoLimpo = generatedText.trim();
      textoLimpo = textoLimpo.replace(/^```json\s*|```\s*$/g, '');
      textoLimpo = textoLimpo.trim();

      if (!textoLimpo) {
        Alert.alert("Falha no JSON", "O modelo retornou marcadores de código sem conteúdo JSON.");
        setIsLoading(false); // 🚨 FIM DO LOADING em caso de falha
        return;
      }

      const atividade: Atividade = JSON.parse(textoLimpo);

      // setAtividades([atividade]); // Não é mais necessário

      console.log("Atividade gerada e parseada:", atividade);
      setIsLoading(false); // 🚨 FIM DO LOADING em caso de erro

      router.push({
        // 🚨 CORREÇÃO: Removendo a barra inicial conforme instruído
        pathname: '/atividadeDetalhada',
        params: {
          atividadeData: JSON.stringify(atividade)
        }
      });

      // O loading é encerrado pela navegação, mas pode ser adicionado aqui por segurança.
      // setIsLoading(false); 

    } catch (error: any) {
      console.log("Erro ao gerar atividade:", error);
      Alert.alert("Erro Crítico", `Ocorreu um erro no processamento: ${error.message}`);
      setIsLoading(false); // 🚨 FIM DO LOADING em caso de erro
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Gerador de Atividades 4.0</Text>

      <View style={styles.card}>

        {/* Série */}
        <Text style={styles.label}>Série / Ano</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={serie}
            onValueChange={setSerie}
            // 🚨 NOVO: Estilo para reduzir o tamanho da fonte no iOS
            itemStyle={Platform.OS === 'ios' ? styles.pickerItemIos : undefined}
          >
            <Picker.Item label="Selecione a série" value="" />
            {SERIES.map((s) => (
              <Picker.Item key={s.value} label={s.label} value={s.value} />
            ))}
          </Picker>
        </View>

        {/* Competência */}
        <Text style={styles.label}>Competência da BNCC</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={competencia}
            onValueChange={setCompetencia}
            // 🚨 NOVO: Estilo para reduzir o tamanho da fonte no iOS
            itemStyle={Platform.OS === 'ios' ? styles.pickerItemIos : undefined}
          >
            <Picker.Item label="Selecione a competência" value="" />
            {competenciasFiltradas.map((c) => (
              <Picker.Item key={c.id} label={c.titulo} value={c.titulo} />
            ))}
          </Picker>
        </View>

        {/* ... (Outros campos de formulário) ... */}

        {/* Particularidades */}
        <Text style={styles.label}>Particularidades da turma</Text>
        <TextInput
          placeholder="Ex: autismo, dificuldades de leitura..."
          style={styles.input}
          value={particularidades}
          onChangeText={setParticularidades}
        />

        {/* Tamanho da turma */}
        <Text style={styles.label}>Tamanho da turma</Text>
        <TextInput
          placeholder="Ex: 28"
          keyboardType="numeric"
          style={styles.input}
          value={tamanhoTurma}
          onChangeText={setTamanhoTurma}
        />

        {/* Tempo disponível */}
        <Text style={styles.label}>Tempo disponível para a atividade</Text>
        <TextInput
          placeholder="Ex: 50 minutos, 1 aula, 20 minutos..."
          style={styles.input}
          value={tempoAtividade}
          onChangeText={setTempoAtividade}
        />

        {/* Objetivo do professor */}
        <Text style={styles.label}>Objetivo do professor (opcional)</Text>
        <TextInput
          placeholder="Algum objetivo específico?"
          style={styles.input}
          value={objetivoProfessor}
          onChangeText={setObjetivoProfessor}
        />

        {/* Materiais */}
        <Text style={styles.label}>Materiais disponíveis</Text>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
          <TextInput
            placeholder="Digite um material e adicione"
            style={[styles.input, { flex: 1 }]}
            value={materialInput}
            onChangeText={setMaterialInput}
          />

          <TouchableOpacity
            onPress={adicionaMaterial}
            style={styles.addButton}
          >
            <Text style={{ color: "#fff", fontWeight: "600", fontSize: 28 }}>+</Text>
          </TouchableOpacity>
        </View>



        {/* Lista de materiais */}
        <View style={{ marginTop: 12 }}>
          {materiais.map((item) => (
            <View key={item} style={styles.materialItem}>
              <Text>{item}</Text>

              <TouchableOpacity
                onPress={() => removerMaterial(item)}
                style={styles.removeButton}
              >
                <Text style={{ color: "#fff" }}>Remover</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* BOTÃO DE GERAR ATIVIDADE */}
        <TouchableOpacity
          style={styles.button}
          onPress={gerarAtividades}
          disabled={isLoading} // 🚨 Desabilita o botão durante o carregamento
        >
          {isLoading ? (
            // 🚨 Exibe o indicador de carregamento
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Gerar Atividade</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F4F6F9",
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 50,
  },

  label: {
    marginTop: 18,
    marginBottom: 6,
    fontWeight: "600",
    fontSize: 15,
    color: "#333",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D1D1",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#FAFAFA",
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#D1D1D1",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#FAFAFA",
  },

  addButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 10,
  },

  materialItem: {
    flexDirection: "row",
    backgroundColor: "#E0E0E0",
    padding: 10,
    borderRadius: 8,
    marginBottom: 6,
    justifyContent: "space-between",
    alignItems: "center",
  },

  removeButton: {
    backgroundColor: "#FF5252",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#1A73E8",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  // 🚨 NOVO ESTILO: Reduz o tamanho da fonte no Picker (Efeito apenas no iOS)
  pickerItemIos: {
    fontSize: 16, // Reduz a fonte de 17px (padrão) para 14px
    height: 150, // Garante que o item ainda seja alto o suficiente para seleção
  },

  activityOutput: {
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#388E3C',
  }
});