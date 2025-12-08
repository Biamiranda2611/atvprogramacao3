import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as Notifications from "expo-notifications";
import axios from "axios";

export default function CadastroUsuario({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tokenExpo, setTokenExpo] = useState(null);
  const [loadingToken, setLoadingToken] = useState(true);
  const [saving, setSaving] = useState(false);

  const API = "https://atvprogramacao3.onrender.com/usuarios";

  useEffect(() => {
    let isMounted = true;

    const obterToken = async () => {
      try {
        setLoadingToken(true);
        const { status } = await Notifications.requestPermissionsAsync();

        if (status !== "granted") {
          Alert.alert("Permissão negada", "Ative as notificações.");
          setLoadingToken(false);
          return;
        }

        const tokenObj = await Notifications.getExpoPushTokenAsync();
        const token = (tokenObj && (tokenObj.data ?? tokenObj.token ?? tokenObj)) || null;

        if (isMounted) {
          setTokenExpo(token);
          setLoadingToken(false);
          console.log("Token Expo gerado:", token);
        }
      } catch (err) {
        console.log("Erro ao capturar token:", err);
        setLoadingToken(false);
      }
    };

    obterToken();

    return () => {
      isMounted = false;
    };
  }, []);

  const salvar = async () => {
    if (!nome || !email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert("Erro", "Digite um e-mail válido.");
      return;
    }

    if (loadingToken) {
      Alert.alert("Aguarde", "Ainda estamos obtendo o token de notificações.");
      return;
    }

    try {
      setSaving(true);
      const payload = { nome, email, senha, tokenExpo: tokenExpo ?? "" };
      console.log("Enviando payload:", payload);

      const resp = await axios.post(API, payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("Resposta do servidor:", resp.data);
      Alert.alert("Sucesso", "Usuário cadastrado!");
      navigation.navigate("LoginUsuario");
    } catch (error) {
      console.log("Erro ao salvar:", error.response?.data || error.message || error);
      Alert.alert("Erro", "Não foi possível salvar o usuário.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.header}>Crie sua conta</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Nome completo"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <TextInput
          placeholder="E-mail"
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

      <View style={styles.tokenContainer}>
        <Text style={styles.tokenLabel}>Token Expo</Text>
        {loadingToken ? (
          <View style={styles.loadingToken}>
            <ActivityIndicator size="small" />
            <Text style={styles.tokenText}>Gerando token...</Text>
          </View>
        ) : (
          <Text style={styles.tokenText}>{tokenExpo || "Token não disponível"}</Text>
        )}
      </View>

      <TouchableOpacity
        style={[styles.button, (loadingToken || saving) && { opacity: 0.6 }]}
        onPress={salvar}
        disabled={loadingToken || saving}
      >
        <Text style={styles.buttonText}>{saving ? "Salvando..." : "Cadastrar"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#f2f6fc",
    paddingHorizontal: 25,
    justifyContent: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
    color: "#0d3b66",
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
  tokenContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  tokenLabel: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#0d3b66",
  },
  tokenText: {
    fontSize: 13,
    color: "#333",
  },
  loadingToken: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
