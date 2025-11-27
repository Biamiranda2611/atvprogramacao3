import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from "react-native";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";

export default function MyBidsScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterSelected, setFilterSelected] = useState(null);

  // 🔹 Carregar API
  useEffect(() => {
    axios
      .get("https://economia.awesomeapi.com.br/json/all")
      .then((res) => {
        setData(Object.entries(res.data));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // 🔹 Filtro + Busca
  const filteredData = data.filter(([key]) => {
    const matchSearch = key.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filterSelected ? key === filterSelected : true;
    return matchSearch && matchFilter;
  });

  // 🔹 Cards da horizontal (mock)
  const recentBids = [
    { date: "21 July", sell: "AOA", buy: "USD", sellValue: "KZ 600,000", buyValue: "$1,000" },
    { date: "19 July", sell: "AOA", buy: "USD", sellValue: "KZ 500,000", buyValue: "$900" },
    { date: "17 July", sell: "EUR", buy: "USD", sellValue: "€1,000", buyValue: "$1,200" },
  ];

  // 🔹 Filtros disponíveis
  const currencyFilters = ["USD", "EUR", "GBP", "ARS", "CAD", "BRL"];

  return (
    <View style={styles.screen}>
      {/* =================== HEADER =================== */}
      <View style={styles.header}>
        <Text style={styles.title}>My Bids</Text>

        <TouchableOpacity>
          <Text style={styles.viewAll}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* =================== HORIZONTAL AREA =================== */}
      <View style={styles.horizontalArea}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {recentBids.map((item, index) => (
            <View key={index} style={styles.smallCard}>
              <Text style={styles.date}>{item.date}</Text>

              <View style={styles.row}>
                <Text style={styles.label}>Sell</Text>
                <Text style={styles.label}>Buy</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.currency}>{item.sell}</Text>
                <Ionicons name="arrow-forward-outline" size={20} color="#000" />
                <Text style={styles.currency}>{item.buy}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.value}>{item.sellValue}</Text>
                <Text style={styles.value}>{item.buyValue}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* =================== SEARCH BAR =================== */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color="#999" />

        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-outline" size={22} color="#aaa" />
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={() => setFilterOpen(true)}>
          <Ionicons name="options-outline" size={22} color="#7a5cf5" />
        </TouchableOpacity>
      </View>

      {/* =================== LISTA (API) =================== */}
      {loading ? (
        <ActivityIndicator size="large" color="#7a5cf5" style={{ marginTop: 30 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredData.map(([code, item]) => (
            <View key={code} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.label}>Sell</Text>
                <Text style={styles.label}>Buy</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.currency}>{item.code}</Text>
                <Ionicons name="arrow-forward-outline" size={18} color="#000" />
                <Text style={styles.currency}>{item.codein}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.value}>R$ {item.bid}</Text>
                <Text style={styles.value}>R$ {item.ask}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      {/* =================== MODAL DE FILTROS =================== */}
      <Modal transparent visible={filterOpen} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Filter by currency</Text>

            {currencyFilters.map((f) => (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterItem,
                  filterSelected === f && styles.filterItemSelected,
                ]}
                onPress={() => {
                  setFilterSelected(filterSelected === f ? null : f);
                  setFilterOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    filterSelected === f && styles.filterLabelSelected,
                  ]}
                >
                  {f}
                </Text>
              </TouchableOpacity>
            ))}

            {/* 🔥 BOTÃO PARA LIMPAR */}
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setFilterSelected(null)}
            >
              <Text style={styles.clearButtonText}>Clear filter</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setFilterOpen(false)}>
              <Text style={styles.closeModal}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* =================== FOOTER =================== */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="home-outline" size={22} color="#777" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="shuffle-outline" size={24} color="#7a5cf5" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="settings-outline" size={22} color="#777" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* =================== ESTILOS =================== */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f7f5ff",
    paddingTop: 55,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: { fontSize: 26, fontWeight: "700", color: "#000" },

  viewAll: { color: "#7a5cf5", fontSize: 16, fontWeight: "600" },

  horizontalArea: {
    height: 210,
    backgroundColor: "#ece8ff",
    borderRadius: 20,
    paddingVertical: 12,
    marginBottom: 20,
  },

  smallCard: {
    width: 240,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginRight: 18,
    elevation: 4,
  },

  date: { color: "#777", marginBottom: 10, fontWeight: "600" },

  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },

  label: { fontSize: 14, color: "#888", fontWeight: "500" },

  currency: { fontSize: 26, fontWeight: "700" },

  value: { fontSize: 18, fontWeight: "600", color: "#000" },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "#ece8ff",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 2,
  },

  /* Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: 280,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  filterItem: {
    paddingVertical: 8,
    width: "100%",
    alignItems: "center",
    borderRadius: 10,
    marginVertical: 4,
  },

  filterItemSelected: {
    backgroundColor: "#7a5cf520",
  },

  filterLabel: {
    fontSize: 16,
    color: "#333",
  },

  filterLabelSelected: {
    color: "#7a5cf5",
    fontWeight: "700",
  },

  clearButton: {
    marginTop: 10,
    backgroundColor: "#ffe8e8",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  clearButtonText: {
    color: "#d9534f",
    fontWeight: "700",
    fontSize: 15,
  },

  closeModal: {
    marginTop: 12,
    color: "#7a5cf5",
    fontWeight: "700",
  },

  /* Footer */
  footer: {
    height: 65,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  footerItem: {
    padding: 6,
  },
});
