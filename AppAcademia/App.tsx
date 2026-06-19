import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  SafeAreaView,
  FlatList,
  Image,
  Dimensions,
  Alert,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Appbar } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
const { width } = Dimensions.get('window');

// Texto que vai ficar no card lá, como se fosse um (a href)
const infoTemas = {
  Treino: {
    titulo: 'Guia de Treinos',
    subtitulo: 'Construindo a sua melhor versão',
    conteudo:
      'O treino resistido (musculação) é a base para a hipertrofia e o emagrecimento saudável. Para evoluir, foque na progressão de carga, na execução correta de cada movimento e na constância. Divida seus treinos de forma inteligente (como ABC ou Push/Pull/Legs) e garanta que cada grupo muscular tenha o descanso necessário para se recuperar e crescer.',
  },
  Alimentação: {
    titulo: 'Nutrição Esportiva',
    subtitulo: 'Combustível para os seus músculos',
    conteudo:
      'Seus resultados na academia são reflexo direto do que você come. Para ganhar massa muscular, é necessário um superávit calórico limpo. Para perder gordura, um déficit calórico estratégico. Mantenha uma boa ingestão de carboidratos complexos para ter energia nos treinos e gorduras boas para a regulação hormonal.',
  },
  Suplementos: {
    titulo: 'Suplementação Inteligente',
    subtitulo: 'Maximizando sua performance',
    conteudo:
      'Suplementos servem para complementar sua dieta, não para substituí-la. Os pilares principais da suplementação de academia são: Whey Protein (auxilia a bater as metas diárias de proteína), Creatina (aumenta a força e a explosão muscular) e Pré-treinos (ajudam no foco e na energia para os dias mais cansativos).',
  },
  Saúde: {
    titulo: 'Saúde & Bem-Estar',
    subtitulo: 'O equilíbrio por trás do shape',
    conteudo:
      'Estética é consequência de um corpo saudável. Monitore a qualidade do seu sono, pois é nele que a reconstrução muscular acontece. Beba pelo menos 35ml de água por quilo corporal diariamente e faça exames de rotina. Lembre-se: a mente sã é o motor que te mantém focado na rotina de treinos.',
  },
};

// Parte dos Treinos
const rotinasDeTreino = {
  Costa:
    '• Puxada Alta: 4x10\n• Remada Curvada: 4x8\n• Remada Baixa: 3x12\n• Pulldown: 3x15',
  Triceps:
    '• Tríceps Pulley: 4x12\n• Tríceps Testa: 4x10\n• Tríceps Coice: 3x12',
  Peito:
    '• Supino Reto: 4x8\n• Supino Inclinado com Halteres: 4x10\n• Crucifixo Máquina: 3x12\n• Crossover: 3x15',
  Biceps:
    '• Rosca Direta: 4x10\n• Rosca Alternada Inclinada: 3x12\n• Rosca Concentrada: 3x10',
  Perna:
    '• Agachamento Livre: 4x8\n• Leg Press 45°: 4x10\n• Cadeira Extensora: 3x12\n• Mesa Flexora: 4x10\n• Gêmeos Sentado: 4x15',
  Ombro:
    '• Desenvolvimento com Halteres: 4x10\n• Elevação Lateral: 4x12\n• Crucifixo Invertido: 3x15',
  Abdomen:
    '• Abdominal Infra: 4x15\n• Abdominal Supra na Polia: 4x12\n• Prancha Isométrica: 3x 1 min',
};

// Botão lá do treino (SÓ COLOQUEI OS TREINOS DE ALFA :)
const listaMusculos = [
  'Costa',
  'Triceps',
  'Peito',
  'Biceps',
  'Perna',
  'Ombro',
  'Abdomen',
];

// PRIMEIRO CARROSSEL
const carouselData = [
  { id: '1', source: require('./assets/academia 1.jpg') },
  { id: '2', source: require('./assets/academia 2.jpg') },
  { id: '3', source: require('./assets/academia 3.webp') },
  { id: '4', source: require('./assets/academia 4.jpg') },
  { id: '5', source: require('./assets/academia 5.webp') },
  { id: '6', source: require('./assets/academia 6.webp') },
  { id: '7', source: require('./assets/academia 7.jpg') },
  { id: '8', source: require('./assets/academia 8.jpg') },
  { id: '9', source: require('./assets/academia 9.jpg') },
  { id: '10', source: require('./assets/academia 10.webp') },
];

// SEGUNDO CARROSSEL
const carouselData2 = [
  { id: '1', source: require('./fotos - suplementos/suplementos 1.jpg') },
  { id: '2', source: require('./fotos - suplementos/suplementos 2.jpg') },
  { id: '3', source: require('./fotos - suplementos/suplemento 3.webp') },
  { id: '4', source: require('./fotos - suplementos/suplemento 4.webp') },
  { id: '5', source: require('./fotos - suplementos/suplemento5.jpg') },
  { id: '6', source: require('./fotos - suplementos/suplemento 6.jpg') },
];

// CARDS Da opção Lá
const cardsData = [
  { id: '1', titulo: 'Treino' },
  { id: '2', titulo: 'Alimentação' },
  { id: '3', titulo: 'Suplementos' },
  { id: '4', titulo: 'Saúde' },
];

// TELA DETALHES CARD
function DetalhesScreen({ route, navigation }) {
  const { tema } = route.params;
  const info = infoTemas[tema] || {
    titulo: tema,
    subtitulo: '',
    conteudo: 'Informação não encontrada.',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Appbar.Header style={styles.appbarLaranja}>
        <Appbar.BackAction onPress={() => navigation.goBack()} color="#fff" />
        <Appbar.Content title={info.titulo} titleStyle={styles.title} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.detalhesContainer}>
        <View style={styles.detalhesCard}>
          <Text style={styles.detalhesSubtitulo}>{info.subtitulo}</Text>
          <View style={styles.divisorLaranja} />
          <Text style={styles.detalhesTexto}>{info.conteudo}</Text>
        </View>
        <Button
          title="Voltar para o Menu"
          color="#FF6F00"
          onPress={() => navigation.goBack()}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

// TELA DE LOGIN


//Uma opção para tirar o autopreenchimento | Meu colega de trabalho que me deu essa dica OBS: Ele é nerd 
<TextInput
  autoComplete="off"
  autoCorrect={false}
  importantForAutofill="no"
/>

function LoginScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');

  const handleEntrar = () => {
    if (!email.includes('@')) {
      Alert.alert(
        'E-mail Inválido',
        'COLOCA UM E-MAIL VALIDO 🐷🐽contendo "@".'
      );
      return;
    }
    navigation.navigate('Comprovante', { nome, email, telefone });
  };

  return (
    <ImageBackground
      source={require('./assets/OS MAIS FORTES.png')}
      style={styles.loginBackground}
      resizeMode="cover">
      <View style={styles.loginCardAjuste}>
        <Text style={styles.loginTitle}>
          Venha conhecer o melhor aplicativo de academia
        </Text>

        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />

        <TextInput
          placeholder="Digite seu e-mail"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite seu telefone"
          placeholderTextColor="#888"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite sua senha"
          placeholderTextColor="#888"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          style={styles.input}
        />

        <Button
          title="Entrar no MELHOR APP do 2MDS"
          color="#FF6F00"
          onPress={handleEntrar}
        />
      </View>
    </ImageBackground>
  );
}

// TELA DE COMPROVANTE
function ComprovanteScreen({ route, navigation }) {
  const { nome, email, telefone } = route.params || {
    nome: 'Usuário',
    email: 'Não informado',
    telefone: 'Não informado',
  };

  const protocolo = Math.floor(100000 + Math.random() * 900000);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Appbar.Header style={styles.appbarLaranja}>
        <Appbar.Content
          title="Comprovante Do Betinha"
          titleStyle={styles.title}
        />
      </Appbar.Header>

      <View style={styles.comprovanteContainer}>
        <Text style={{ fontWeight: 'bold', fontSize: 18, color: '#333' }}>
          Login do Beta
        </Text>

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
            title="Acessar Próxima Tela, para ficar forte igual o ,Matheus Santos 😁"
            color="#FF6F00"
            onPress={() => navigation.navigate('Home', { nome })}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// TELA HOME
function HomeScreen({ route, navigation }) {
  const { nome } = route.params || { nome: 'Usuário' };

  // Função quando clicar
  const handleSelecionarTreino = (musculo) => {
    const treino = rotinasDeTreino[musculo];
    Alert.alert(`Foco de Hoje: ${musculo} `, treino, [
      { text: 'Ta pago ?' },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarPadding} />
      <Appbar.Header style={styles.appbarLaranja}>
        <Appbar.Action icon="menu" onPress={() => {}} color="#fff" />
        <Appbar.Content title={`Olá, ${nome}`} titleStyle={styles.title} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.homeScrollContent}>
        <View style={styles.carouselContainer}>
          <FlatList
            data={carouselData}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardContainer}>
                <Image source={item.source} style={styles.image} />
              </View>
            )}
          />
        </View>

        <View style={styles.cardsGrid}>
          {cardsData.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuCardSimples}
              onPress={() =>
                navigation.navigate('Detalhes', { tema: item.titulo })
              }>
              <Text style={styles.menuCardTitleSimples}>{item.titulo}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Suplementos</Text>
        <View style={styles.carouselContainer}>
          <FlatList
            data={carouselData2}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardContainer}>
                <Image source={item.source} style={styles.image} />
              </View>
            )}
          />
        </View>

        <Text style={styles.sectionTitle}>Qual o Treino de Hoje?</Text>
        <View style={styles.treinoGridContainer}>
          {listaMusculos.map((musculo, index) => (
            <TouchableOpacity
              key={index}
              style={styles.botaoTreinoMusculo}
              onPress={() => handleSelecionarTreino(musculo)}>
              <Text style={styles.textoBotaoTreino}>{musculo}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Appbar style={styles.footerLaranja}></Appbar>
    </SafeAreaView>
  );
}

// FUNÇÃO ROTAS
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Comprovante" component={ComprovanteScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Detalhes" component={DetalhesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// CSS
const styles = StyleSheet.create({
  loginBackground: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  loginCardAjuste: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginTitle: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#FF6F00',
  },
  input: {
    borderWidth: 1,
    borderColor: '#FFCC80',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    color: '#000',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  statusBarPadding: {
    height: 20,
    backgroundColor: '#FF6F00',
  },
  appbarLaranja: {
    backgroundColor: '#FF6F00',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
  },
  homeScrollContent: {
    paddingBottom: 110,
  },
  carouselContainer: {
    height: 200,
    marginTop: 20,
    marginBottom: 10,
  },
  cardContainer: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6F00',
    marginLeft: 20,
    marginTop: 25,
    marginBottom: 10,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 5,
  },
  menuCardSimples: {
    width: '46%',
    height: 90,
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFB74D',
    elevation: 2,
  },
  menuCardTitleSimples: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    textAlign: 'center',
    paddingHorizontal: 5,
  },
  footerLaranja: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FF6F00',
    justifyContent: 'space-around',
    height: 60,
  },
  comprovanteContainer: {
    flex: 1,
    padding: 25,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  divisorPontilhado: {
    width: '100%',
    height: 1,
    borderWidth: 1,
    borderColor: '#FFB74D',
    borderStyle: 'dashed',
    marginVertical: 15,
  },
  reciboCard: {
    width: '100%',
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFB74D',
  },
  reciboLabel: {
    fontSize: 11,
    color: '#E65100',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginTop: 8,
  },
  reciboValor: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
    fontWeight: '500',
  },
  detalhesContainer: {
    padding: 20,
    alignItems: 'center',
  },
  detalhesCard: {
    width: '100%',
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: '#FFB74D',
    marginBottom: 20,
    elevation: 3,
  },
  detalhesSubtitulo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E65100',
    textAlign: 'center',
    marginBottom: 10,
  },
  divisorLaranja: {
    height: 2,
    backgroundColor: '#FF6F00',
    width: '60%',
    alignSelf: 'center',
    marginBottom: 15,
  },
  detalhesTexto: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    textAlign: 'justify',
  },
  treinoGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  botaoTreinoMusculo: {
    backgroundColor: '#FF6F00',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: '#E65100',
    elevation: 2,
  },
  textoBotaoTreino: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
