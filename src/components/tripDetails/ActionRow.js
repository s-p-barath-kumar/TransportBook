import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";

export default function ActionRow({ label, value, button, onPress, history = [] }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <View style={styles.rowBetween}>
        <Text style={styles.label}>{label}</Text>

        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.value}>{value}</Text>
        </View>
      </View>
      <View  style={{ marginTop: 4, backgroundColor: '#f9f9f9cc', padding: 8, borderRadius: 8 }}>
      {history.length > 0 && (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.historyRow}>
              <Text style={styles.historyText}>
                {item.date} {item.note ? `- ${item.note}` : ""}
              </Text>
              <Text style={styles.historyText}>
                 ₹{item.amount}
              </Text>
            </View>
          )}
        />
      )}
      {button && (
            <TouchableOpacity onPress={onPress}>
              <Text style={styles.link}>{button}</Text>
            </TouchableOpacity>
          )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  label: { color: "#334155" },
  value: { fontWeight: "600" },
  link: { color: "#2563eb", fontSize: 12 },

  historyRow: {
    marginVertical: 4,
    justifyContent: "space-between",
    flexDirection: "row",
  },
  historyText: {
    fontSize: 12,
    color: "#64748b",
  },
});
