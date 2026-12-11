export const cores = {
  fundo: '#1a1a1a',
  painel: '#313131',
  painelEscuro: '#232323',
  borda: '#555555',
  texto: '#ffffff',
  textoSuave: '#a0a0a0',
  verde: '#55ff55',
  verdeBotao: '#3a8f2e',
  verdeEscuro: '#1f4d1a',
  ouro: '#ffaa00',
  amarelo: '#ffff55',
  vermelho: '#ff5555',
  terra: '#3b2a1a',
  terraBorda: '#6b4a2b',
};

export const fonte = 'PressStart2P_400Regular';

export function bisel(claro: string, escuro: string) {
  return {
    borderWidth: 3,
    borderTopColor: claro,
    borderLeftColor: claro,
    borderBottomColor: escuro,
    borderRightColor: escuro,
  };
}