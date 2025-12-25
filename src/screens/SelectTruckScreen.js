import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  StyleSheet,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { TruckDATA } from "../constants/Mytrips";

export default function SelectTruckScreen({ navigation, route }) {
  const { onSelect } = route.params;

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [truckName, setTruckName] = useState("");
  const [truckType, setTruckType] = useState("my");

  const filteredData = TruckDATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 🔹 SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search Truck Number"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addParty}>Add New Truck</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => {
              onSelect(item.name);
              navigation.goBack();
            }}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>

            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.loc}>{item.loc}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* 🔹 ADD TRUCK MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Truck</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Truck Registration Number"
              value={truckName}
              onChangeText={setTruckName}
              style={styles.modalInput}
            />

            <View style={styles.radioGroup}>
              <TouchableOpacity
                style={styles.radioRow}
                onPress={() => setTruckType("my")}
              >
                <View style={styles.radioOuter}>
                  {truckType === "my" && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioText}>My Truck</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioRow}
                onPress={() => setTruckType("market")}
              >
                <View style={styles.radioOuter}>
                  {truckType === "market" && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioText}>Market Truck</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.confirmText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,  backgroundColor: "#F9FAFB" },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: { flex: 1, padding: 12 },

  listItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: { color: "#166534", fontWeight: "700" },
  name: { fontWeight: "600" },
  loc: { color: "#6B7280", marginTop: 2 },

  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#D1D5DB",
    padding: 16,
  },
  addParty: { color: "#007AFF", fontWeight: "400", fontSize: 16 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: { fontSize: 18, fontWeight: "600" },

  modalInput: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  radioGroup: {
    marginVertical: 15,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  radioRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#16A34A",
  },
  radioText: { fontSize: 16, color: "#111" },

  confirmBtn: {
    backgroundColor: "#16A34A",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  confirmText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
