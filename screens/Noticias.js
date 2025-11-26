import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export default function Noticias({ navigation }) {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarNoticias() {
      try {
        const response = await fetch(
          "https://gnews.io/api/v4/top-headlines?country=br&apikey=57d7625ba78fa3ecc3815f6ad3ebaf0f"
        );
        const data = await response.json();
        setNoticias(data.articles);
      } catch (error) {
        console.log("Erro ao buscar notícias:", error);
      } finally {
        setLoading(false);
      }
    }

    carregarNoticias();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.tituloPrincipal}>Últimas Notícias</Text>

      {noticias.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate("Detalhes", { item })}
        >
          <Image source={{ uri: item.image }} style={styles.img} />

          <View style={styles.textContainer}>
            <Text style={styles.titulo}>{item.title}</Text>
            <Text style={styles.descricao} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  tituloPrincipal: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4, // Android
    shadowColor: "#000", // iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  img: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 12,
  },

  textContainer: {
    flex: 1,
    justifyContent: "center",
  },

  titulo: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },

  descricao: {
    fontSize: 13,
    color: "#666",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
