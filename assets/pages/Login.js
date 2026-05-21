import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

import img from "../images/site.jpg"

export default function Login(){
    const navigation = useNavigation();

    return(
        <ImageBackground source={img}
        style={{width: "100%", height: "100%"}}
        resizeMode="cover">
        <View style={styles.container}>
        <Text style={styles.text1}>Login</Text>
        <TextInput style={styles.textInput} placeholder="Usuario"/>
        <TextInput style={styles.textInput} placeholder="Senha"
        secureTextEntry={true}/>
        <TouchableOpacity style={styles.button}
        onPress={() => navigation.navigate("Home")}>
            <Text>Entrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}
        onPress={() => navigation.navigate("Cadastro")}>
            <Text>Cadastrar</Text>
        </TouchableOpacity>
        </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    textInput:{
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "85%",
        borderRadius: 30,
        marginVertical: 15,
        backgroundColor: "white"
    },
    text1:{
        fontSize: 20,
        fontWeight:400,
        marginVertical: 15
    },
    button:{
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "85%",
        borderRadius: 30,
        backgroundColor: "white",
        marginVertical: 15
    }
})