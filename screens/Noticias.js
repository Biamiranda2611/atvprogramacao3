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
          "https://gnews.io/api/v4/top-headlines?country=br&lang=pt&apikey=07ce46ae1ea0e74f391988237787ac04"
        );
        const data = await response.json();
        setNoticias(data.articles || []);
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
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {noticias.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate("Detalhes", { item })}
        >
          <Image
            source={{
              uri: item.image || "https://via.placeholder.com/500x300?text=Sem+Imagem",
            }}
            style={styles.img}
          />

          <Text style={styles.titulo}>{item.title}</Text>
          <Text style={styles.descricao} numberOfLines={3}>
            {item.description}
          </Text>

          <Text style={styles.data}>
            {new Date(item.publishedAt).toLocaleDateString("pt-BR")}
          </Text>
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
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  img: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#111",
  },

  descricao: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },

  data: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
    textAlign: "right",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
