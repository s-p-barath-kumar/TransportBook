import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";

/* 🔹 DO NOT CHANGE THESE */
const DRIVER_GOT_REASONS = [
  { id: "1", name: "Trip Payment" },
  { id: "2", name: "Party Advance" },
  { id: "3", name: "Party Payment" },
  { id: "4", name: "Driver Payment" },
];

const DRIVER_GAVE_REASONS = [
  { id: "1", name: "Settlement" },
  { id: "2", name: "Cash Returned" },
  { id: "3", name: "Fuel Adjustment" },
  { id: "4", name: "Other Deduction" },
];

export default function SelectReasonScreen({ navigation, route }) {
  const { onSelect, type } = route.params; // type = add | reduce
  const [search, setSearch] = useState("");

  /* 🔹 Select correct reason list */
  const DATA =
    type === "add" ? DRIVER_GOT_REASONS : DRIVER_GAVE_REASONS;

  const filteredData = DATA.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* 🔹 SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search reason"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* 🔹 REASON LIST */}
      <Text style={styles.sectionTitle}>RECOMMENDED REASONS</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginVertical: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
    flex: 1,
    padding: 12,
  },
    sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 6,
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
});
