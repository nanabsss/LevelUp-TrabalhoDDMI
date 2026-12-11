import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import BarraProgresso from '../components/BarraProgresso';
import { conquistasIniciais, categorias, Conquista } from '../data/conquistas';
import { cores, fonte, bisel } from '../tema';

export default function HomeScreen() {
  const router = useRouter();

  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState('todas');
  const [filtro, setFiltro] = useState('todas'); 
  const [aviso, setAviso] = useState(''); 
  const [conquistas, setConquistas] = useState<Conquista[]>(conquistasIniciais);

  const emojis = ['⛏️', '🗡️', '🏹', '🧱', '🍖', '🧪', '🔥', '🌲', '💎', '🐷'];

  function adicionarConquista() {
    if (!texto.trim()) return;

    const nova: Conquista = {
      id: Date.now(),
      categoria: 'custom',
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      nome: texto,
      descricao: 'Conquista personalizada criada por você.',
      concluida: false,
    };

    setConquistas([nova, ...conquistas]);
    setTexto('');
  }

  function concluirConquista(id: number) {
    const alvo = conquistas.find((item) => item.id === id);

    if (alvo && !alvo.concluida) {
      setAviso(alvo.nome);
      setTimeout(() => setAviso(''), 2500);
    }

    setConquistas(
      conquistas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item
      )
    );
  }

  function excluirConquista(id: number) {
    setConquistas(conquistas.filter((item) => item.id !== id));
  }

  const total = conquistas.length;
  const totalConcluidas = conquistas.filter((item) => item.concluida).length;
  const totalPendentes = total - totalConcluidas;
  const percentual = total === 0 ? 0 : Math.round((totalConcluidas / total) * 100);

  function contarCategoria(id: string) {
    const daCategoria = conquistas.filter((item) => item.categoria === id);
    const feitas = daCategoria.filter((item) => item.concluida).length;
    return `${feitas}/${daCategoria.length}`;
  }

  function mensagemDoPainel() {
    if (total === 0) return '🌱 Mundo vazio... crie sua primeira conquista!';
    if (totalConcluidas === total) return '🎉 100% completo! Você é uma lenda do Minecraft!';
    if (totalConcluidas === 0) return '⛏️ Bora minerar! Nenhuma conquista ainda.';
    if (percentual >= 75) return '🐉 Quase lá! O Ender Dragon já está com medo!';
    if (percentual >= 50) return '🔥 Mais da metade! Continue assim!';
    if (percentual >= 25) return '💎 Você já achou diamantes. Segue o jogo!';
    return '✨ Mais uma etapa concluída!';
  }

  const listaFiltrada = conquistas.filter((item) => {
    if (categoria !== 'todas' && item.categoria !== categoria) return false;
    if (filtro === 'pendentes') return !item.concluida;
    if (filtro === 'concluidas') return item.concluida;
    return true;
  });

  return (
    <View style={styles.tela}>
      <ScrollView contentContainerStyle={styles.container}>
        {}
        <View style={styles.tituloContainer}>
          <Ionicons name="cube" size={30} color={cores.verde} />
          <Text style={styles.title}>LEVEL UP!</Text>
        </View>
        <Text style={styles.subtitulo}>Conquistas do Minecraft Java Edition</Text>

        {}
        <View style={styles.mensagemBox}>
          <Text style={styles.mensagemTexto}>{mensagemDoPainel()}</Text>
        </View>

        {}
        <Text style={styles.rotulo}>PROGRESSO TOTAL</Text>
        <BarraProgresso valor={totalConcluidas} total={total} />

        {}
        <View style={styles.contadorContainer}>
          <View style={[styles.badge, styles.badgePendente]}>
            <Ionicons name="lock-closed" size={16} color={cores.ouro} />
            <Text style={styles.badgeTexto}>{totalPendentes} bloqueadas</Text>
          </View>
          <View style={[styles.badge, styles.badgeConcluida]}>
            <Ionicons name="trophy" size={16} color={cores.verde} />
            <Text style={styles.badgeTexto}>{totalConcluidas} desbloqueadas</Text>
          </View>
        </View>

        {}
        <View style={styles.inputContainer}>
          <Ionicons name="create-outline" size={20} color="#aaaaaa" style={{ marginLeft: 10 }} />
          <TextInput
            style={styles.input}
            placeholder="Nova conquista:"
            placeholderTextColor="#777"
            value={texto}
            onChangeText={setTexto}
            onSubmitEditing={adicionarConquista}
          />
        </View>

        <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarConquista}>
          <Ionicons name="add-circle" size={20} color="#fff" style={{ marginRight: 6 }} />
          <Text style={styles.botaoTexto}>ADICIONAR</Text>
        </TouchableOpacity>

        {}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriasScroll}
        >
          {categorias.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.categoriaBotao, categoria === cat.id && styles.categoriaAtiva]}
              onPress={() => setCategoria(cat.id)}
            >
              <Text style={styles.categoriaEmoji}>{cat.emoji}</Text>
              <Text
                style={[styles.categoriaTexto, categoria === cat.id && styles.categoriaTextoAtivo]}
              >
                {cat.nome}
              </Text>
              {cat.id !== 'todas' && (
                <Text style={styles.categoriaContagem}>{contarCategoria(cat.id)}</Text>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {}
        <View style={styles.filtroContainer}>
          {['todas', 'pendentes', 'concluidas'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filtroBotao, filtro === f && styles.filtroAtivo]}
              onPress={() => setFiltro(f)}
            >
              <Text style={[styles.filtroTexto, filtro === f && styles.filtroTextoAtivo]}>
                {f === 'todas' ? 'Todas' : f === 'pendentes' ? 'Bloqueadas' : 'Desbloqueadas'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.rotulo}>MOSTRANDO {listaFiltrada.length} CONQUISTAS</Text>

        {}
        {listaFiltrada.length === 0 && (
          <View style={styles.vazioContainer}>
            <Ionicons name="cube-outline" size={40} color="#777" />
            <Text style={styles.vazioTexto}>Nenhuma conquista por aqui!</Text>
          </View>
        )}

        {}
        {listaFiltrada.map((item) => (
          <View
            key={item.id}
            style={[styles.itemContainer, item.concluida && styles.itemContainerConcluido]}
          >
            <TouchableOpacity style={styles.itemTexto} onPress={() => concluirConquista(item.id)}>
              {}
              <View style={[styles.iconeBox, item.concluida && styles.iconeBoxConcluido]}>
                <Text style={styles.emoji}>{item.emoji}</Text>
              </View>

              <View style={styles.itemInfo}>
                <Text style={[styles.item, item.concluida && styles.itemConcluido]}>
                  {item.nome}
                </Text>
                <Text style={styles.descricao}>{item.descricao}</Text>
              </View>

              <Ionicons
                name={item.concluida ? 'checkmark-circle' : 'lock-closed-outline'}
                size={24}
                color={item.concluida ? cores.verde : cores.ouro}
                style={{ marginHorizontal: 8 }}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => excluirConquista(item.id)}>
              <Ionicons name="trash-outline" size={20} color={cores.vermelho} />
            </TouchableOpacity>
          </View>
        ))}

        {}
        <TouchableOpacity style={styles.botaoExplore} onPress={() => router.push('/explore')}>
          <Ionicons name="help-circle" size={18} color="#fff" style={{ marginRight: 6 }} />
          <Text style={styles.botaoTexto}>COMO JOGAR</Text>
        </TouchableOpacity>
      </ScrollView>

      {}
      {aviso !== '' && (
        <View style={styles.toast}>
          <Text style={styles.toastEmoji}>🏆</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.toastTitulo}>Conquista desbloqueada!</Text>
            <Text style={styles.toastNome}>{aviso}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  tituloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontFamily: fonte,
    fontSize: 20,
    marginLeft: 10,
    color: cores.verde,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  subtitulo: {
    color: cores.textoSuave,
    fontSize: 12,
    marginBottom: 14,
  },
  mensagemBox: {
    backgroundColor: cores.terra,
    ...bisel('#8a6540', '#1f150b'),
    padding: 12,
    marginBottom: 14,
  },
  mensagemTexto: {
    color: '#ffffaa',
    fontWeight: 'bold',
    fontSize: 13,
  },
  rotulo: {
    fontFamily: fonte,
    fontSize: 8,
    color: cores.textoSuave,
    marginBottom: 6,
    marginTop: 4,
  },
  contadorContainer: {
    flexDirection: 'row',
    marginTop: 12,
    marginBottom: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 2,
  },
  badgePendente: {
    backgroundColor: '#3a2f10',
    borderColor: cores.ouro,
  },
  badgeConcluida: {
    backgroundColor: '#12330f',
    borderColor: cores.verde,
  },
  badgeTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ffffff',
    marginLeft: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderTopColor: '#0d0d0d',
    borderLeftColor: '#0d0d0d',
    borderBottomColor: '#777',
    borderRightColor: '#777',
    marginBottom: 10,
    backgroundColor: '#000',
  },
  input: {
    flex: 1,
    padding: 12,
    color: '#fff',
  },
  botaoAdicionar: {
    backgroundColor: cores.verdeBotao,
    ...bisel('#7dff7d', '#1f4d1a'),
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  botaoTexto: {
    fontFamily: fonte,
    fontSize: 10,
    color: '#fff',
  },
  categoriasScroll: {
    marginBottom: 12,
  },
  categoriaBotao: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    backgroundColor: cores.painel,
    ...bisel('#7a7a7a', '#1a1a1a'),
  },
  categoriaAtiva: {
    backgroundColor: cores.verdeEscuro,
    ...bisel('#7dff7d', '#0d2a0b'),
  },
  categoriaEmoji: {
    fontSize: 20,
  },
  categoriaTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: '#bbb',
    marginTop: 2,
  },
  categoriaTextoAtivo: {
    color: '#fff',
  },
  categoriaContagem: {
    fontFamily: fonte,
    fontSize: 7,
    color: cores.ouro,
    marginTop: 4,
  },
  filtroContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  filtroBotao: {
    flex: 1,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: cores.borda,
    backgroundColor: cores.painel,
    alignItems: 'center',
  },
  filtroAtivo: {
    backgroundColor: '#555',
    borderColor: cores.verde,
  },
  filtroTexto: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
  },
  filtroTextoAtivo: {
    color: '#fff',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: cores.painel,
    ...bisel('#6b6b6b', '#141414'),
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  itemContainerConcluido: {
    backgroundColor: '#1b3a1b',
    ...bisel('#55ff55', '#0d2a0b'),
  },
  itemTexto: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconeBox: {
    width: 46,
    height: 46,
    backgroundColor: '#1a1a1a',
    ...bisel('#000', '#6b6b6b'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconeBoxConcluido: {
    backgroundColor: '#5a4300',
    ...bisel('#000', '#ffcc33'),
  },
  emoji: {
    fontSize: 24,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 10,
  },
  item: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  itemConcluido: {
    color: cores.amarelo,
  },
  descricao: {
    fontSize: 12,
    color: cores.textoSuave,
    marginTop: 2,
  },
  vazioContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  vazioTexto: {
    color: '#777',
    marginTop: 8,
  },
  botaoExplore: {
    backgroundColor: '#555',
    ...bisel('#aaa', '#222'),
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  toast: {
    position: 'absolute',
    top: 10,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    ...bisel('#ffcc33', '#5a4300'),
    padding: 10,
  },
  toastEmoji: {
    fontSize: 28,
    marginRight: 10,
  },
  toastTitulo: {
    fontFamily: fonte,
    fontSize: 8,
    color: cores.amarelo,
    marginBottom: 4,
  },
  toastNome: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});