import axios from "axios";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginUsuario({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const API = "https://atvprogramacao3.onrender.com/usuarios";

  const entrar = async () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha email e senha!");
      return;
    }

    try {
      const response = await axios.get(API);
      const usuario = response.data.find(
        (u) => u.email === email && u.senha === senha
      );

      if (!usuario) {
        Alert.alert("Erro", "Usuário ou senha inválidos!");
        return;
      }

      Alert.alert("Sucesso", `Bem-vindo, ${usuario.nome}!`);
      navigation.reset({
        index: 0,
        routes: [{ name: "EnvioNotificacao" }],
      });
    } catch (err) {
      console.log("Erro ao logar:", err);
      Alert.alert("Erro ao conectar", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bem-vindo</Text>
      <Text style={styles.subHeader}>Faça login para continuar</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Senha"
          secureTextEntry
          style={styles.input}
          value={senha}
          onChangeText={setSenha}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={entrar}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkContainer}
        onPress={() => navigation.navigate("CadastroUsuario")}
      >
        <Text style={styles.linkText}>Criar nova conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f6fc",
    justifyContent: "center",
    padding: 25,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    color: "#0d3b66",
  },
  subHeader: {
    textAlign: "center",
    fontSize: 16,
    color: "#555",
    marginBottom: 25,
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
  linkContainer: {
    marginTop: 20,
  },
  linkText: {
    textAlign: "center",
    color: "#1e90ff",
    fontSize: 16,
    fontWeight: "500",
  },
});
