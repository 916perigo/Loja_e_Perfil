import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native'

import {
  router,
  useLocalSearchParams
} from 'expo-router'

export default function DetalhesPerfil() {

  const { nome, idade, cidade } = useLocalSearchParams()

  function voltar() {
    router.back()
  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Detalhes do Perfil
      </Text>

      <Text style={styles.texto}>
        Nome: {nome}
      </Text>

      <Text style={styles.texto}>
        Idade: {idade} anos
      </Text>

      <Text style={styles.texto}>
        Cidade: {cidade}
      </Text>

      <Pressable
        style={styles.botao}
        onPress={voltar}
      >
        <Text style={styles.textoBotao}>
          Voltar
        </Text>
      </Pressable>
    </View>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  texto: {
    fontSize: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    width: '100%', // Garante que as caixas fiquem alinhadas e com tamanho bom na tela
    maxWidth: 300
  },

  botao: {
    backgroundColor: '#2196F3', // Seu azul original mantido
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    maxWidth: 150,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold'
  }

})