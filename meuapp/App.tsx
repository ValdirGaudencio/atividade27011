// App.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function CadastroScreen({ navigation }: { navigation: any }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [curso, setCurso] = useState('');

  function enviarDados() {
    navigation.navigate('Perfil', {
      nome,
      idade,
      curso,
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela de Cadastro</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Digite seu curso"
        value={curso}
        onChangeText={setCurso}
      />

      <Button title="Enviar" onPress={enviarDados} />
    </View>
  );
}

function PerfilScreen({ route }: { route: any }) {
  const { nome, idade, curso } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela de Perfil</Text>

      <Text style={styles.texto}>Nome: {nome}</Text>
      <Text style={styles.texto}>Idade: {idade}</Text>
      <Text style={styles.texto}>Curso: {curso}</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Cadastro"
          component={CadastroScreen}
        />

        <Stack.Screen
          name="Perfil"
          component={PerfilScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },

  texto: {
    fontSize: 18,
    marginBottom: 10,
  },
});