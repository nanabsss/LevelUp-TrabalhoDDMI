import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { cores, fonte, bisel } from '../tema';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Ionicons name="trophy" size={60} color={cores.ouro} />
      <Text style={styles.title}>SOBRE O LEVEL UP!</Text>

      <View style={styles.caixa}>
        <Text style={styles.texto}>
          ⛏️ Este painel é um checklist das conquistas (advancements) do Minecraft Java Edition,
          separadas nas abas História, Nether, The End, Aventura e Fazenda.
        </Text>
        <Text style={styles.texto}>
          ✅ Toque em uma conquista para desbloqueá-la. Toque de novo para bloquear novamente.
        </Text>
        <Text style={styles.texto}>
          🗑️ Use a lixeira para remover uma conquista da lista.
        </Text>
        <Text style={styles.texto}>
          ➕ Crie conquistas suas pelo campo de texto. Elas aparecem na aba ⭐ Minhas.
        </Text>
        <Text style={styles.texto}>
          📊 A barra de progresso mostra quantas conquistas você já completou.
        </Text>
        <Text style={styles.texto}>
          🔄 Fechou o app? O progresso reinicia (ainda não salvamos os dados).
        </Text>
      </View>

      <TouchableOpacity style={styles.botao} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={18} color="#fff" style={{ marginRight: 6 }} />
        <Text style={styles.botaoTexto}>VOLTAR</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontFamily: fonte,
    fontSize: 16,
    color: cores.verde,
    marginVertical: 16,
    textAlign: 'center',
  },
  caixa: {
    backgroundColor: cores.painel,
    ...bisel('#6b6b6b', '#141414'),
    padding: 16,
    marginBottom: 20,
    width: '100%',
  },
  texto: {
    color: '#fff',
    marginBottom: 14,
    fontSize: 14,
    lineHeight: 20,
  },
  botao: {
    backgroundColor: cores.verdeBotao,
    ...bisel('#7dff7d', '#1f4d1a'),
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  botaoTexto: {
    fontFamily: fonte,
    fontSize: 10,
    color: '#fff',
  },
});