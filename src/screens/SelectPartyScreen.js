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
import { PartyData } from "../constants/Mytrips";
import Ionicons from "react-native-vector-icons/Ionicons";


export default function SelectPartyScreen({ navigation, route }) {
  const { onSelect } = route.params;

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [partyName, setPartyName] = useState("");
  const [mobile, setMobile] = useState("");

  const filteredData = PartyData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* 🔹 SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search name or number"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <View style={styles.addText}>
          <Text style={styles.addParty}>Add Party</Text>
          <Text style={styles.addNum}>Mobile Number</Text>
        </View>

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


      {/* 🔹 ADD PARTY MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            {/* Header with Title and Close Icon */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Party Details</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Party / Customer Name"
              value={partyName}
              onChangeText={setPartyName}
              style={styles.modalInput}
            />

            <View style={styles.mobileRow}>
              <TextInput
                placeholder="Mobile Number"
                keyboardType="numeric"
                value={mobile}
                onChangeText={setMobile}
                style={[styles.modalInput, { flex: 1 }]}
              />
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
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  // 🔹 SEARCH BAR
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },

  // 🔹 PARTY LIST ITEMS
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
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
    fontSize: 16,
  },
  name: {
    fontWeight: "600",
    fontSize: 16,
  },
  phone: {
    color: "#6B7280",
    marginTop: 2,
    fontSize: 14,
  },

  // 🔹 ADD PARTY BUTTON
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  addText: {
    flexDirection: "column",
  },
  addParty: {
    color: "#007AFF",
    fontWeight: "500",
    fontSize: 16,
  },
  
  addNum: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 2,
  },

  // 🔹 MODAL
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
    fontSize: 16,
    marginBottom: 12,
  },
  mobileRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 12,
  },

  // 🔹 CONFIRM BUTTON
  confirmBtn: {
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  confirmText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
});

