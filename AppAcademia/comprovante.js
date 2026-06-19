import React from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView } from 'react-native';
import { Appbar } from 'react-native-paper';

export default function ComprovanteScreen({ route, navigation }) {
  const { nome, email, telefone } = route.params || {
    nome: 'Usuário',
    email: 'Não informado',
    telefone: 'Não informado',
  };

  const protocolo = Math.floor(100000 + Math.random() * 900000);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Appbar.Header style={styles.appbarComprovante}>
        <Appbar.Content
          title="Comprovante Do Betinha"
          titleStyle={styles.title}
        />
      </Appbar.Header>

      <View style={styles.comprovanteContainer}>
        <Text style={styles.subtitulo}>Login do Beta</Text>

        <View style={styles.divisorPontilhado} />

        <View style={styles.reciboCard}>
          <Text style={styles.reciboLabel}>Protocolo:</Text>
          <Text style={styles.reciboValor}>#{protocolo}</Text>

          <Text style={styles.reciboLabel}>Usuário:</Text>
          <Text style={styles.reciboValor}>{nome}</Text>

          <Text style={styles.reciboLabel}>E-mail:</Text>
          <Text style={styles.reciboValor}>{email}</Text>

          <Text style={styles.reciboLabel}>Telefone:</Text>
          <Text style={styles.reciboValor}>{telefone}</Text>
        </View>

        <View style={styles.divisorPontilhado} />

        <View style={{ width: '100%', marginTop: 10 }}>
          <Button
            title="Acessar a próxima tela, Beta 😚😚"
            onPress={() => navigation.navigate('Home', { nome })}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  appbarComprovante: {
    backgroundColor: '#6200ee',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
  },
  comprovanteContainer: {
    padding: 20,
    alignItems: 'center',
  },
  subtitulo: {
    fontSize: 18,
    marginBottom: 10,
  },
  divisorPontilhado: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    width: '100%',
    marginVertical: 15,
  },
  reciboCard: {
    width: '100%',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
  },
  reciboLabel: {
    fontWeight: 'bold',
    color: '#555',
    marginTop: 5,
  },
  reciboValor: {
    fontSize: 16,
    marginBottom: 5,
  },
});