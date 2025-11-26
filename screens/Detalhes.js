import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, Linking } from "react-native";

export default function Detalhes({ route }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.img}
        resizeMode="cover"
      />

      <Text style={styles.titulo}>{item.title}</Text>

      <Text style={styles.conteudo}>{item.content}</Text>

      <Text style={styles.link} onPress={() => Linking.openURL(item.url)}>
        Leia mais no site oficial
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#fff",
  },
  img: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginBottom: 15,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  conteudo: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
    marginTop: 20,
    fontSize: 16,
  },
});
