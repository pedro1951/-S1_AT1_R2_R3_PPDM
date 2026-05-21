import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

import img from "../images/site.jpg"
import { useRoute } from "@react-navigation/native";

export default function Home(){
    const navigation = useNavigation();

    const route = useRoute()
    const { user } = route.params || {}

    

    return(
        <ImageBackground source={img}
        style={{width: "100%", height: "100%"}}
        resizeMode="cover">
        <View style={styles.containerHome}>
        <Text style={styles.text3}>Bem-vindo</Text>
        <Text style={styles.user}>{user}</Text>
        <TouchableOpacity style={styles.button3}
        onPress={() => navigation.navigate("Login")}>
            <Text>Voltar para o login</Text>
        </TouchableOpacity>
        </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    containerHome:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    text3:{
        fontSize: 20,
        fontWeight:400,
        marginVertical: 15
    },
    button3:{
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "85%",
        borderRadius: 30,
        backgroundColor: "white",
        marginVertical: 15
    },
    
})