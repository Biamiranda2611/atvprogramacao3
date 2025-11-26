import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import SHA1 from "crypto-js/sha1";

export default function App() {
  // Estados principais
  const [galleryImage, setGalleryImage] = useState(null);
  const [cloudImages, setCloudImages] = useState([]);
  const [sending, setSending] = useState(false);

  // Configurações do Cloudinary
  const CLOUD_NAME = "dpqb4qamr";
  const UPLOAD_PRESET = "Atividade"; // atenção: só funciona se for UNSIGNED
  const API_KEY = "674421124667256";
  const API_SECRET = "NyIUBLdqSu0CofmxTwcLsDVn068";

  // Solicita permissão ao abrir o app
  useEffect(() => {
    requestGalleryPermission();
    fetchCloudImages();
  }, []);

  // Pede acesso à galeria
  const requestGalleryPermission = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (perm.status !== "granted") {
      Alert.alert("Permissão negada", "É necessário liberar acesso à galeria.");
    }
  };

  // Carrega imagens já enviadas
  const fetchCloudImages = async () => {
    try {
      const authHeader = `Basic ${btoa(`${API_KEY}:${API_SECRET}`)}`;

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/image`,
        {
          method: "GET",
          headers: { Authorization: authHeader },
        }
      );

      const json = await res.json();

      if (json.resources) {
        const formatted = json.resources.map((img) => ({
          url: img.secure_url,
          id: img.public_id,
        }));
        setCloudImages(formatted);
      }
    } catch (err) {
      console.log("Erro ao buscar imagens:", err);
    }
  };

  // Abre galeria
  const chooseImage = async () => {
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!picked.canceled) {
      setGalleryImage(picked.assets[0].uri);
    }
  };

  // Envia imagem ao Cloudinary
  const sendToCloud = async () => {
    if (!galleryImage) return;

    try {
      setSending(true);

      const file = await fetch(galleryImage);
      const blob = await file.blob();

      const form = new FormData();
      const id = `ifpe_${Date.now()}`;

      form.append("file", blob);
      form.append("public_id", id);
      form.append("upload_preset", UPLOAD_PRESET);
      form.append("folder", "ifpe");
      form.append("tags", "ifpeaula");

      const upload = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        { method: "POST", body: form }
      );

      const result = await upload.json();

      if (result.secure_url) {
        setCloudImages((prev) => [
          ...prev,
          { url: result.secure_url, id: result.public_id },
        ]);
        setGalleryImage(null);
      } else {
        Alert.alert("Erro", "Falha ao enviar imagem.");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro no upload", "Não foi possível enviar a imagem.");
    } finally {
      setSending(false);
    }
  };

  // Remove imagem do Cloudinary
  const removeImage = async (publicId) => {
    try {
      const timestamp = Math.floor(Date.now() / 1000);

      const sign = SHA1(
        `public_id=${publicId}&timestamp=${timestamp}${API_SECRET}`
      ).toString();

      const form = new FormData();
      form.append("public_id", publicId);
      form.append("signature", sign);
      form.append("api_key", API_KEY);
      form.append("timestamp", timestamp);

      const req = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/destroy`,
        { method: "POST", body: form }
      );

      const out = await req.json();

      if (out.result === "ok") {
        setCloudImages((imgs) => imgs.filter((img) => img.id !== publicId));
        Alert.alert("Removido", "Imagem deletada com sucesso.");
      } else {
        Alert.alert("Erro", "Não foi possível excluir.");
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Falha ao excluir imagem.");
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Envio de Imagens - IFPE</Text>

      <Button
        title={sending ? "Enviando..." : "Selecionar Imagem"}
        onPress={chooseImage}
      />

      {galleryImage && (
        <>
          <Image source={{ uri: galleryImage }} style={styles.preview} />
          <Button title="Enviar para Cloudinary" onPress={sendToCloud} />
        </>
      )}

      <FlatList
        data={cloudImages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.url }} style={styles.cardImage} />
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeImage(item.id)}
            >
              <Text style={{ color: "#FFF" }}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 12,
    backgroundColor: "#f4f4f4",
  },
  header: {
    textAlign: "center",
    fontSize: 22,
    marginBottom: 15,
    fontWeight: "600",
  },
  preview: {
    width: 240,
    height: 240,
    alignSelf: "center",
    borderRadius: 10,
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#e8e8e8",
    padding: 12,
    marginVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  cardImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  deleteButton: {
    marginTop: 10,
    backgroundColor: "#e53935",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
});
