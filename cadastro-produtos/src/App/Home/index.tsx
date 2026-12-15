
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { styles } from './styles';

// Informações necessárias para cada produto
export type Produto = {
  id: string;
  nome: string;
  descricao: string;
  preco: string;
  quantidade: number;
  categoria: string;
};

// Chave para armazenar os produtos
const CHAVE_ARMAZENAMENTO = '@cadastro_produtos';

export function Home() {
  // Permite navegar entre as telas
  const navigation = useNavigation<any>();

  // Estados dos campos do formulário
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [categoria, setCategoria] = useState('');

  // Lista de produtos
  const [produtos, setProdutos] = useState<Produto[]>([]);

  // Carrega os produtos quando a tela é aberta
  useEffect(() => {
    carregarProdutos();
  }, []);

  // Recupera os produtos salvos
  async function carregarProdutos() {
    try {
      const dados = await AsyncStorage.getItem(CHAVE_ARMAZENAMENTO);

      if (dados !== null) {
        setProdutos(JSON.parse(dados));
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    }
  }

  // Cadastra um novo produto
  async function cadastrarProduto() {
    if (!nome.trim() || !categoria.trim()) {
      Alert.alert('Atenção', 'Preencha o nome e a categoria.');
      return;
    }

    const qtd = Number(quantidade);

    if (
      quantidade.trim() === '' ||
      !Number.isInteger(qtd) ||
      qtd < 0
    ) {
      Alert.alert(
        'Atenção',
        'Informe uma quantidade inteira igual ou maior que zero.'
      );
      return;
    }

    const novoProduto: Produto = {
      id: Date.now().toString(),
      nome: nome.trim(),
      descricao,
      preco,
      quantidade: qtd,
      categoria: categoria.trim(),
    };

    try {
      const novaLista = [...produtos, novoProduto];

      await AsyncStorage.setItem(
        CHAVE_ARMAZENAMENTO,
        JSON.stringify(novaLista)
      );

      setProdutos(novaLista);

      setNome('');
      setDescricao('');
      setPreco('');
      setQuantidade('');
      setCategoria('');

      Alert.alert('Sucesso', 'Produto cadastrado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível cadastrar o produto.');
    }
  }

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>Cadastro de Produtos</Text>

      <Text style={styles.label}>Nome *</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o nome do produto"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a descrição"
        value={descricao}
        onChangeText={setDescricao}
      />

      <Text style={styles.label}>Preço</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o preço"
        value={preco}
        onChangeText={setPreco}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Quantidade *</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a quantidade"
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Categoria *</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a categoria"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={cadastrarProduto}
      >
        <Text style={styles.textoBotao}>
          Cadastrar Produto
        </Text>
      </TouchableOpacity>

      <Text style={styles.subtitulo}>
        Produtos cadastrados ({produtos.length})
      </Text>

      {/* Exibe a lista de produtos */}
      {produtos.map((produto) => (
        <TouchableOpacity
          key={produto.id}
          style={styles.produto}
          onPress={() => navigation.navigate('Detalhes', { produto })}
        >
          <Text style={styles.nomeProduto}>
            {produto.nome}
          </Text>

          <Text>
            Descrição: {produto.descricao || 'Não informada'}
          </Text>

          <Text>
            Preço: {produto.preco || 'Não informado'}
          </Text>

          <Text>
            Quantidade: {produto.quantidade}
          </Text>

          <Text>
            Categoria: {produto.categoria}
          </Text>
        </TouchableOpacity>
      ))}

    </ScrollView>
  );
}
