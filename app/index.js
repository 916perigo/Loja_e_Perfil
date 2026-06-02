import {
    View,
    Text,
    Pressable,
    StyleSheet
} from 'react-native';  

import {router} from 'expo-router';

export default function Home() {


  function abrirProdutos() {

    router.push('/produtos');
    
  }

  function irParaPerfil() {
  router.push({
    pathname: '/perfil',
    params: {
      nome: 'Cauã Mikael Munhoz',
      idade: 17,
      cidade: 'Santa Rita do Passa Quatro'
    }
  })
}

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tela Inicial</Text>
      <Pressable 
      style={styles.botao} 
      onPress={abrirProdutos}>
        <Text
        style={styles.botaoTexto}>
        Ir para Produtos
        </Text>
      </Pressable>

        <Pressable style={styles.botao} onPress={irParaPerfil}>
            <Text style={styles.botaoTexto}>Ver Meu Perfil</Text>
        </Pressable>
        
    </View>
  );
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  titulo: {
    fontSize: 28,
    marginBottom: 20,
    fontWeight: 'bold'
  },

  botao: {
    backgroundColor: '#8800f7',
    padding: 15,
    borderRadius: 10
  },

  
  botaoTexto: {
    color: '#FFF',
    fontWeight: 'bold'
  }

});