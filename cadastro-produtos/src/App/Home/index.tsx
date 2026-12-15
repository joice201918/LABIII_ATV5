
//Biblioteca para criar interfaces (React), Armazena informações e controla estados(useState), Executa ações em determinados momentos do ciclo de vida da tela (useEffect)
import React, { useState, useEffect } from 'react';

//import dos componentes
import {
  Text, //exibe textos
  TextInput, //cria campos para digitação
  TouchableOpacity, //cria botões clicáveis
  ScrollView, //permite rolar a tela
  Alert, //permite rolar a tela
  View, //funciona como um contêiner para organizar elementos
} from 'react-native';

//import para salva os dados no celular
import AsyncStorage from '@react-native-async-storage/async-storage';

//import do style que criamos separadamente
import { styles } from './styles';

//definindo quais informações um produto precisa ter
type Produto = {
  id: string;//variavel seguida do tipo
  nome: string;
  descricao: string;
  preco: string;
  quantidade: number;
  categoria: string;
};

//chave do armazenamento localizar os dados no AsyncStorage
const CHAVE_ARMAZENAMENTO = '@cadastro_produtos';

//useState cria uma variável que pode mudar durante a utilização do aplicativo
export function Home() {

    //- nome: guarda o texto digitado.
   //setNome: altera o valor de nome.
  //useState(''): começa vazio.
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [categoria, setCategoria] = useState('');
  
  //cria uma lista de produtos
  const [produtos, setProdutos] = useState<Produto[]>([]);

  // Recupera os produtos salvos
  useEffect(() => {
    carregarProdutos();
  }, []);

//async: permite trabalhar com operações assíncronas.  
async function carregarProdutos() {
    try {
     //await: espera a operação terminar
     //getItem: recupera os dados salvos
      const dados = await AsyncStorage.getItem(CHAVE_ARMAZENAMENTO);

      if (dados !== null) {
        //JSON.parse: transforma o texto armazenado novamente em dados JavaScript
        //setProdutos: atualiza a lista de produtos
        setProdutos(JSON.parse(dados));
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    }//try/catch: trata possíveis erros
  }

  // Cadastro de produto
  async function cadastrarProduto() {
    //verificar os campos obrigatórios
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
      Alert.alert('Atenção', 'Informe uma quantidade inteira igual ou maior que zero.');
      return;
    }

    const novoProduto: Produto = {
      id: Date.now().toString(), //gera um identificador baseado na data e hora atual
      nome: nome.trim(),
      descricao,
      preco,
      quantidade: qtd,
      categoria: categoria.trim(),
    };

    try {
      const novaLista = [...produtos, novoProduto];
      //Salvando no AsyncStorage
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
      //percorre a lista de produtos
      {produtos.map((produto) => (
        <View key={produto.id} style={styles.produto}>

          <Text style={styles.nomeProduto}>
            {produto.nome}
          </Text>

          <Text>Descrição: {produto.descricao || 'Não informada'}</Text>
          <Text>Preço: {produto.preco || 'Não informado'}</Text>
          <Text>Quantidade: {produto.quantidade}</Text>
          <Text>Categoria: {produto.categoria}</Text>

        </View>
      ))}

    </ScrollView>
  );
}
