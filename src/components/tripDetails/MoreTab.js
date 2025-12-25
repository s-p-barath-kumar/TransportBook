import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function MoreTab({ trip }) {
  return (
    <>
      <Text style={styles.material}>Material: {trip.material}</Text>

      <TouchableOpacity style={styles.requestBtn}>
        <Text style={styles.requestText}>Request Money</Text>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  material: { marginTop: 6 },
  requestBtn: {
    borderWidth: 1,
    borderColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    marginTop: 14,
  },
  requestText: {
    textAlign: "center",
    color: "#2563eb",
    fontWeight: "600",
  },
});
