import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  TextInput,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import img from "../images/site.jpg";

export default function Cadastro() {
  const navigation = useNavigation();

  const [user, setUser] = useState("")

  return (
    <ImageBackground
      source={img}
      style={{ width: "100%", height: "100%" }}
      resizeMode="cover"
    >
      <View style={styles.containerCad}>
        <Text style={styles.text2}>Cadastro</Text>
        <TextInput style={styles.textInput2} placeholder="Nome" value={user} onChangeText={(value) => setUser(value)} />
        <TextInput style={styles.textInput2} placeholder="Email" keyboardType="email-address" />
        <TextInput
          style={styles.textInput2}
          placeholder="Senha"
          secureTextEntry={true}
        />
        <TouchableOpacity
          style={styles.button2}
          onPress={() => navigation.navigate("Home", {user: user})}
        >
          <Text>Cadastrar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button2}
          onPress={() => navigation.navigate("Login")}
        >
          <Text>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  containerCad: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  textInput2:{
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "85%",
        borderRadius: 30,
        marginVertical: 15,
        backgroundColor: "white"
    },
    text2:{
        fontSize: 20,
        fontWeight:400,
        marginVertical: 15
    },
    button2:{
        justifyContent: "center",
        alignItems: "center",
        padding: 15,
        width: "85%",
        borderRadius: 30,
        backgroundColor: "white",
        marginVertical: 15
    }
});
