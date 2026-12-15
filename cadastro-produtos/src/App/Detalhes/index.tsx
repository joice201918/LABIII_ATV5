
import React from 'react';
import { View, Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import { Produto } from '../Home';
import { styles } from './styles';

type ParametrosNavegacao = {
  Detalhes: {
    produto: Produto;
  };
};

export function Detalhes() {
  const route = useRoute<RouteProp<ParametrosNavegacao, 'Detalhes'>>();

  const { produto } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Produto</Text>

      <Text style={styles.label}>Nome:</Text>
      <Text style={styles.valor}>{produto.nome}</Text>

      <Text style={styles.label}>Descrição:</Text>
      <Text style={styles.valor}>
        {produto.descricao || 'Não informada'}
      </Text>

      <Text style={styles.label}>Preço:</Text>
      <Text style={styles.valor}>
        {produto.preco || 'Não informado'}
      </Text>

      <Text style={styles.label}>Quantidade:</Text>
      <Text style={styles.valor}>{produto.quantidade}</Text>

      <Text style={styles.label}>Categoria:</Text>
      <Text style={styles.valor}>{produto.categoria}</Text>
    </View>
  );
}
