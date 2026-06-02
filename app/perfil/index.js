import {
    View, 
    Text, 
    Pressable,
    StyleSheet,
    FlatList
} from 'react-native'

import { router } from 'expo-router'

export default function Perfis(){
    
    const perfis = [
        {
            id: 1,
            nome: 'Cauã Mikael Munhoz',
            idade: 17,
            cidade: 'Sanrita do Passa Quatro'
        },
        {
            id: 2,
            nome: 'Guilherme Calori',
            idade: 17,
            cidade: 'Santa Rita do Passa Quatro'
        },
        {
            id: 3,
            nome: 'Eduardo Teixeira',
            idade: 17,
            cidade: 'Porto Ferreira'
        }
    ]

    function abrirDetalhes(perfil){
        router.push({
            pathname: '/perfil/detalhes',
            params: {
                nome: perfil.nome,
                idade: perfil.idade,
                cidade: perfil.cidade
            }
        })
    }

    return (

        <View style={styles.container}>

        <Text style={styles.titulo}>
            Lista de Perfis
        </Text>

        <FlatList
            data={perfis}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (

            <Pressable
                style={styles.card}
                onPress={() => abrirDetalhes(item)}
            >

                <Text style={styles.nome}>
                {item.nome}
                </Text>

            </Pressable>

            )}
        />

        </View>

    )
}

const styles = StyleSheet.create({  

    container: {
        flex: 1,
        padding: 20,
        marginTop: 50
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20
    },

    card: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 20,
        borderRadius: 10,
        marginBottom: 10
    },

    nome: {
        fontSize: 18,
        fontWeight: 'bold'
    }

})