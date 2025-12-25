import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
} from "react-native";

const CHARGE_REASONS = [
  { id: "1", name: "Unloading" },
  { id: "2", name: "Detention / Halting" },
  { id: "3", name: "Union" },
  { id: "4", name: "Weight" },
  { id: "5", name: "Other Charges" },
];

const DEDUCTION_REASONS = [
  { id: "1", name: "Brokerage" },
  { id: "2", name: "Material Loss" },
  { id: "3", name: "Material Damage" },
  { id: "4", name: "Late Fees" },
  { id: "5", name: "TDS" },
  { id: "6", name: "Mamul" },
];

export default function SelectChargeTypeScreen({ navigation, route }) {
  const { onSelect, mode = "add" } = route.params;
  const isDeduction = mode === "reduce";

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [customReason, setCustomReason] = useState("");

  const DATA = isDeduction ? DEDUCTION_REASONS : CHARGE_REASONS;

  const filteredData = DATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 🔍 SEARCH */}

      <View style={styles.searchBox}>
        <TextInput
          placeholder={
            isDeduction
              ? "Search deduction reason"
              : "Search charge type"
          }
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>




      {/* ➕ ADD CUSTOM */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addTitle}>
          {isDeduction ? "Add Deduction" : "Add Charge"}
        </Text>
        <Text style={styles.addSub}>
          {isDeduction
            ? "Create custom deduction reason"
            : "Create custom charge type"}
        </Text>
      </TouchableOpacity>
      <Text style={{ padding: 20 }}>RECOMMENDED REASONS</Text>

      {/* 📋 RECOMMENDED LIST */}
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
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {/* 🔽 CUSTOM MODAL */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {isDeduction ? "Add Deduction" : "Add Charge"}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder={
                isDeduction
                  ? "Deduction Reason"
                  : "Charge Type Name"
              }
              value={customReason}
              onChangeText={setCustomReason}
              style={styles.modalInput}
            />

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => {
                if (!customReason.trim()) return;
                onSelect(customReason);
                setCustomReason("");
                setModalVisible(false);
                navigation.goBack();
              }}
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
  container: { flex: 1, backgroundColor: "#F9FAFB" },

  searchBox: {
    backgroundColor: "#fff",
    marginVertical: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    padding: 12,
  },

  addBtn: {
    backgroundColor: "#D1D5DB",
    padding: 16,
  },
  addTitle: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "500",
  },
  addSub: {
    color: "#6B7280",
    marginTop: 2,
  },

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
  avatarText: {
    color: "#166534",
    fontWeight: "700",
  },
  name: {
    fontWeight: "600",
    fontSize: 15,
  },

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
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  confirmBtn: {
    backgroundColor: "#16A34A",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  confirmText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
