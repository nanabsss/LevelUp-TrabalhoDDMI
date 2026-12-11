import { View, Text, StyleSheet } from 'react-native';
import { cores, fonte } from '../tema';

type Props = {
  valor: number; 
  total: number; 
  altura?: number; 
};

export default function BarraProgresso({ valor, total, altura = 22 }: Props) {

  const percentual = total === 0 ? 0 : Math.round((valor / total) * 100);

  return (
    <View style={[styles.trilha, { height: altura }]}>
      <View
        style={[
          styles.preenchimento,
          { width: `${percentual}%` as `${number}%` },
        ]}
      />
      <Text style={styles.texto}>
        {valor}/{total} ({percentual}%)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  trilha: {
    backgroundColor: '#0d0d0d',
    borderWidth: 3,
    borderColor: '#000',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  preenchimento: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: cores.verde,
  },
  texto: {
    textAlign: 'center',
    fontFamily: fonte,
    fontSize: 8,
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
});