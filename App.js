import React, { useState } from 'react';
import {
  View, Text, SectionList, TextInput,
  TouchableOpacity, Image, Alert, Platform
} from 'react-native';
import { estilos1 } from './src/styleSheet/estilos1';

function App() {
  const [tarefa, setTarefa] = useState('');
  const [data, setData] = useState('');
  const [secoes, setSecoes] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === '' || data.trim() === '') {
      if (Platform.OS === 'web') {
        alert('Preencha a tarefa e a data!');
      } else {
        Alert.alert('Atenção', 'Preencha a tarefa e a data!');
      }
      return;
    }

    const novaSecoes = [...secoes];
    const indice = novaSecoes.findIndex((s) => s.title === data);

    if (indice >= 0) {
      const id = String(Date.now());
      novaSecoes[indice] = {
        ...novaSecoes[indice],
        data: [...novaSecoes[indice].data, { id, nome: tarefa }],
      };
    } else {
      const id = String(Date.now());
      novaSecoes.push({ title: data, data: [{ id, nome: tarefa }] });
    }

    setSecoes(novaSecoes);
    setTarefa('');
    setData('');
  }

  function mostraItem({ item }) {
    return (
      <View style={estilos1.item}>
        <Text style={estilos1.itemTexto}>{item.nome}</Text>
      </View>
    );
  }

  function mostraCabecalho({ section }) {
    return (
      <View style={estilos1.cabecalho}>
        <Text style={estilos1.cabTexto}>{section.title}</Text>
      </View>
    );
  }

  function extrairId(item) {
    return item.id;
  }

  return (
    <View style={estilos1.fundo}>
      <View style={estilos1.topo}>
        <Text style={estilos1.headerTexto}>SECTIONLIST</Text>
        <Image
          source={require('./src/img/icone.png')}
          style={estilos1.icone}
          resizeMode="contain"
        />
        <Text style={estilos1.titulo}>Lista de Tarefas</Text>
      </View>

      <View style={estilos1.formulario}>
        <TextInput
          style={estilos1.input}
          placeholder="Digite a tarefa"
          value={tarefa}
          onChangeText={setTarefa}
        />
        <TextInput
          style={estilos1.input}
          placeholder="Data (ex: 10/05/2026)"
          value={data}
          onChangeText={setData}
        />
        <TouchableOpacity style={estilos1.botao} onPress={adicionarTarefa}>
          <Text style={estilos1.botaoTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={secoes}
        keyExtractor={extrairId}
        renderItem={mostraItem}
        renderSectionHeader={mostraCabecalho}
        style={{ flex: 1 }}
      />

      <View style={estilos1.rodape}>
        <Image
          source={require('./src/img/logo.png')}
          style={estilos1.rodapeImagem}
          resizeMode="contain"
        />
        <Text style={estilos1.rodapeTexto}>New Cleiton</Text>
        <Text style={estilos1.rodapeTexto}>07/05/2026 </Text>
      </View>
    </View>
  );
}

export default App;
