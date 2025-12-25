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

const EXPENSE_TYPES = [
  { id: "1", name: "Fuel" },
  { id: "2", name: "Driver Allowance" },
  { id: "3", name: "Toll" },
  { id: "4", name: "Maintenance" },
  { id: "5", name: "Other" },
];

export default function SelectExpenseTypeScreen({ navigation, route }) {
  const { onSelect } = route.params;

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [customExpense, setCustomExpense] = useState("");

  const filteredData = EXPENSE_TYPES.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search expense type"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Add Custom */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addTitle}>Add Custom Expense</Text>
        <Text style={styles.addSub}>Create a custom expense type</Text>
      </TouchableOpacity>

      <Text style={{ padding: 20 }}>RECOMMENDED EXPENSE TYPES</Text>

      {/* Expense List */}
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

      {/* Custom Modal */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Custom Expense</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Expense Type Name"
              value={customExpense}
              onChangeText={setCustomExpense}
              style={styles.modalInput}
            />
            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => {
                if (!customExpense.trim()) return;
                onSelect(customExpense);
                setCustomExpense("");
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
  searchInput: { padding: 12 },
  addBtn: { backgroundColor: "#D1D5DB", padding: 16 },
  addTitle: { color: "#007AFF", fontSize: 16, fontWeight: "500" },
  addSub: { color: "#6B7280", marginTop: 2 },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },
  name: { fontWeight: "600", fontSize: 15 },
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
  modalTitle: { fontSize: 18, fontWeight: "600", marginBottom: 16 },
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
  confirmText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
