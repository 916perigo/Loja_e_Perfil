import {
        View, 
        Text, 
        Pressable,
        StyleSheet,
        FlatList
    } from 'react-native'

    import { router } from 'expo-router'

    export default function Produtos(){
        
        const produtos = [
            {
                id: 1,
                nome: 'Computador',
                preco: 5000,
                cor: 'Branco'
            },
            {
                id: 2,
                nome: 'Teclado',
                preco: 500,
                cor: 'Preto'
            },
            {
                id: 3,
                nome: 'Mouse',
                preco: 450,
                cor: 'Branco'
            }
        ]

        function abrirDetalhes(produto){

            router.push({
                pathname: '/produtos/detalhes',
                params: {
                    nome: produto.nome,
                    preco: produto.preco,
                    cor: produto.cor
                }
            })
        }

        return (

            <View style={styles.container}>

            <Text style={styles.titulo}>
                Lista de Produtos
            </Text>

            <FlatList
                data={produtos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (

                <Pressable
                    style={styles.card}
                    onPress={() => abrirDetalhes(item)}
                >

                    <Text style={styles.nome}>
                    {item.nome}
                    </Text>

                    <Text>
                    R$ {item.preco}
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