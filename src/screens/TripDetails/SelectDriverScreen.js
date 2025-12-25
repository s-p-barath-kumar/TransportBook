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
import { useDispatch } from "react-redux";
import { assignDriver } from "../../redux/tripSlice"; // adjust path
import { DriverList } from "../../constants/Mytrips";


export default function SelectDriverScreen({ navigation, route }) {
  const { tripId } = route.params;
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [driverName, setDriverName] = useState("");
  const [mobile, setMobile] = useState("");

  const filteredData = DriverList.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (driver) => {
    dispatch(assignDriver({ tripId, driver }));
    // onSelect?.(driver);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* SEARCH */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search driver name or number"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* ADD DRIVER */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <View>
          <Text style={styles.addParty}>Add Driver</Text>
          <Text style={styles.addNum}>Mobile Number</Text>
        </View>
      </TouchableOpacity>

      {/* DRIVER LIST */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => handleSelect(item)}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name.charAt(0)}
              </Text>
            </View>

            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* ADD DRIVER MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Driver Details</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Driver Name"
              value={driverName}
              onChangeText={setDriverName}
              style={styles.modalInput}
            />

            <TextInput
              placeholder="Mobile Number"
              keyboardType="numeric"
              value={mobile}
              onChangeText={setMobile}
              style={styles.modalInput}
            />

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => {
                handleSelect({
                  id: Date.now().toString(),
                  name: driverName,
                  phone: mobile,
                });
                setModalVisible(false);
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

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    padding: 12,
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
  name: { fontWeight: "600" },
  phone: { color: "#6B7280", marginTop: 2 },

  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "start",
    backgroundColor: "#D1D5DB",
    padding: 16,
  },
  addParty: {
    color: "#007AFF",
    fontWeight: "400",
    marginLeft: 6,
    fontSize: 16,
  },
  addNum: {
    color: "#90919b",
    fontWeight: "600",
    marginLeft: 6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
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
  mobileRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  plusBtn: {
    backgroundColor: "#16A34A",
    padding: 14,
    borderRadius: 10,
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