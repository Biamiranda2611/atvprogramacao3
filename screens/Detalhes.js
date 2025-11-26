import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Linking } from "react-native";

export default function Detalhes({ route }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image
        source={{
          uri: item.image || "https://via.placeholder.com/500x300?text=Sem+Imagem",
        }}
        style={styles.img}
      />

      <Text style={styles.titulo}>{item.title}</Text>

      <Text style={styles.autor}>
        {item.source?.name ? `Fonte: ${item.source.name}` : "Fonte desconhecida"}
      </Text>

      <Text style={styles.data}>
        {new Date(item.publishedAt).toLocaleDateString("pt-BR")}
      </Text>

      <Text style={styles.descricao}>{item.content || item.description}</Text>

      <Text style={styles.link} onPress={() => Linking.openURL(item.url)}>
        Ler matéria completa
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  img: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 15,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  autor: {
    fontSize: 14,
    color: "#444",
  },

  data: {
    fontSize: 12,
    color: "#666",
    marginBottom: 20,
  },

  descricao: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },

  link: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    color: "#1d4ed8",
  },
});
