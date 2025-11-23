import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

// 1. ✅ INTERFACE ATUALIZADA
interface Atividade {
    titulo: string;
    objetivo: string;
    descricao: string;
    materiais_usados: string[];
    tempo_estimado: string;
    passo_a_passo: string[];
    // 'variacoes' e 'adaptacoes' removidas, conforme a estrutura do novo prompt
    avaliacao: string;
    desafios_previstos: string; // Mantido para ser exibido junto com Avaliação
}

const DetalheAtividade = () => {
    const params = useLocalSearchParams();
    let atividadeData: Atividade | null = null;

    try {
        const jsonString = params.atividadeData;

        if (typeof jsonString === 'string' && jsonString) {
            atividadeData = JSON.parse(jsonString);
        } else {
            Alert.alert("Erro de Rota", "Os dados da atividade não foram recebidos corretamente.");
            return (
                <View style={styles.container}><Text style={styles.errorText}>Erro: Não foi possível carregar os dados. Tente gerar a atividade novamente.</Text></View>
            );
        }
    } catch (e) {
        console.error("Erro ao fazer parse do JSON da atividade:", e);
        Alert.alert("Erro de JSON", "Não foi possível ler os dados da atividade.");
        return (
            <View style={styles.container}><Text style={styles.errorText}>Erro: Os dados recebidos estão corrompidos.</Text></View>
        );
    }

    if (!atividadeData) return null;

    // Função auxiliar para renderizar listas
    const renderList = (items: string[]) => (
        items.map((item, index) => (
            <Text key={index} style={styles.listItem}>
                • {item.trim()}
            </Text>
        ))
    );

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>📘 {atividadeData.titulo}</Text>
            <Text style={styles.subtitle}>{atividadeData.objetivo}</Text>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>🎯 Visão Geral</Text>
                <Text style={styles.bodyText}>{atividadeData.descricao}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>⏱ Materiais & Tempo</Text>
                <Text style={styles.label}>Tempo Estimado:</Text>
                <Text style={styles.bodyText}>{atividadeData.tempo_estimado}</Text>

                <Text style={[styles.label, { marginTop: 10 }]}>Materiais Necessários:</Text>
                {atividadeData.materiais_usados.map((m, i) => (
                    <Text key={i} style={styles.materialsItem}>
                        - {m}
                    </Text>
                ))}
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>👣 Passo a Passo para Aplicação</Text>
                {/* O novo prompt garante que este passo a passo já inclui a adaptação da turma */}
                {renderList(atividadeData.passo_a_passo)} 
            </View>

            {/* 2. ✅ NOVO BLOCO CONSOLIDADO: AVALIAÇÃO E DESAFIOS */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>📊 Avaliação</Text>
                
                <Text style={styles.label}>Formas de Avaliação:</Text>
                <Text style={styles.bodyText}>{atividadeData.avaliacao}</Text>

            </View>
            {/* ❌ REMOVIDO: O Bloco "Variações e Adaptações" foi excluído */}
            
            <View style={{ height: 50 }} />
        </ScrollView>
    );
};

// Mantenha os estilos inalterados
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6F9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A73E8',
    marginTop: 10,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#555',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    marginTop: 8,
    color: '#555',
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 5,
  },
  listItem: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginLeft: 5,
    paddingLeft: 5,
    borderLeftWidth: 2,
    borderLeftColor: '#1A73E850', // Cor de destaque suave
  },
  materialsItem: {
    fontSize: 16,
    marginLeft: 10,
    color: '#1A73E8',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 18,
    textAlign: 'center',
    padding: 20,
  }
});

export default DetalheAtividade;