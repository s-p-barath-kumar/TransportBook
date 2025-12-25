import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { locations } from "../constants/Mytrips";

export default function SelectLocationScreen({ navigation, route }) {
  const { onSelect, title } = route.params;
  const [search, setSearch] = useState("");

  const filteredData = locations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 🔹 SEARCH BAR */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder={`Search ${title}`}
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* 🔹 LOCATION LIST */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>

      <Text> Suggested Location</Text>
      </View>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => {
              onSelect(item.name);
              navigation.goBack();
            }}
          >
            <View style={styles.avatar}>
            <Ionicons
              name="location-sharp"
              size={20}
              color="#166534"
            />
          </View>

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
    backgroundColor: "#fff",
    padding: 8,
    marginBottom:9,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  searchInput: {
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
  name: {
    fontWeight: "600",
    fontSize: 15,
  },
});
