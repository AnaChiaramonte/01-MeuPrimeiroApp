import { StyleSheet, Text, View } from "react-native";




export default function App(){
    //O componente retorna uma estrutura de UI (interface do Usuario) em JSX
    return(
        //"View" é um conteiner flexivel, equivalente a uma <div>
      
        <View style={styles.container}>
        {/* 'text' é um componente para utilização de texto */}
        <Text style={styles.title}>Meu Primero App</Text>
        {/* outro componente de texto */}
        <Text style={styles.subtitle}>Bem-vindo ao react-native!</Text>
   </View>

    );
}

//Cria um objeto de estilo usando a API  'Stylesheet'
//Isso otimiza o desempenho e facilita a organização  de estilo
const styles = StyleSheet.create({
    container: {
        flex  :1,
        backgroundColor:"#1E93AB",
        alignItems:"center",
        justifyContent: "center",
    },
    title: {
        fontSize: 24,
      fontWeight:"bold",
        color: "#DCDCDC",
        marginBottom: 20,

    },
    subtitle: {
        fontSize: 24,
        color: "#D9D9D9",
    }
});